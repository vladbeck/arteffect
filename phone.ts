import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Plugin } from 'vite';

/** Сертификат на текущие адреса компьютера: с чужим именем Safari блокирует файлы страницы. */
function certificate() {
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i?.family === 'IPv4').map((i) => i!.address).sort();
  const dir = path.resolve('node_modules/.phone-cert');
  const file = (n: string) => path.join(dir, n);
  const names = ['DNS:localhost', ...ips.map((ip) => `IP:${ip}`)].join(',');
  const fresh =
    fs.existsSync(file('names')) &&
    fs.readFileSync(file('names'), 'utf8') === names &&
    Date.now() - fs.statSync(file('names')).mtimeMs < 300 * 864e5;
  if (!fresh) {
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    fs.writeFileSync(file('conf'), `[req]
distinguished_name=dn
x509_extensions=ext
prompt=no
[dn]
CN=Ostatok local
[ext]
subjectAltName=${names}
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
`);
    execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-sha256', '-days', '365',
      '-keyout', file('key.pem'), '-out', file('cert.pem'), '-config', file('conf')], { stdio: 'ignore' });
    fs.chmodSync(file('key.pem'), 0o600);
    fs.writeFileSync(file('names'), names);
  }
  return { key: fs.readFileSync(file('key.pem')), cert: fs.readFileSync(file('cert.pem')) };
}

// Сообщает серверу на этом же компьютере, докуда дошла страница. В обычную сборку не попадает.
const REPORT = `<script>
(function () {
  var say = function (t) { try { fetch('./__log', { method: 'POST', body: String(t).slice(0, 600) }).catch(function () {}); } catch (e) {} };
  addEventListener('error', function (e) { say('ОШИБКА ' + e.message + ' ' + (e.lineno || '')); });
  addEventListener('unhandledrejection', function (e) { say('ОШИБКА ' + (e.reason && e.reason.message || e.reason)); });
  addEventListener('load', function () {
    var b = document.querySelector('#entry button');
    say('страница загружена, кнопка ' + (b ? 'есть' : 'НЕ ПОЯВИЛАСЬ') + ', защищённая: ' + isSecureContext + ', камера доступна: ' + !!navigator.mediaDevices);
  });
  addEventListener('click', function (e) {
    if (!e.target.closest('.start')) return;
    say('нажата кнопка');
    [3, 8, 20].forEach(function (s) { setTimeout(function () {
      var en = document.getElementById('entry');
      say('через ' + s + ' с: ' + (en.hidden || en.className === 'gone' ? 'игра идёт' : en.innerText.replace(/\\s+/g, ' ')));
    }, s * 1000); });
  }, true);
})();
</script>`;

/** Режим phone: HTTPS, весь код внутри index.html и журнал телефона в терминале. */
export function phone(): Plugin {
  return {
    name: 'phone',
    enforce: 'post',
    config: () => ({ preview: { https: certificate() }, server: { https: certificate() } }),
    // После записи файлов: раньше код сборщика ещё не окончательный.
    writeBundle({ dir }, bundle) {
      const page = path.join(dir!, 'index.html');
      let html = fs.readFileSync(page, 'utf8');
      for (const [name, f] of Object.entries(bundle)) {
        const file = path.join(dir!, name);
        if (f.type === 'chunk' && f.isEntry) {
          const code = fs.readFileSync(file, 'utf8').replaceAll('</script', '<\\/script');
          html = html
            .replace(/<script type="module"[^>]*><\/script>/, '')
            .replace('</body>', () => `<script type="module">${code}</script></body>`);
          fs.rmSync(file);
        } else if (name.endsWith('.css')) {
          const css = fs.readFileSync(file, 'utf8');
          html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);
          fs.rmSync(file);
        }
      }
      fs.writeFileSync(page, html.replace('<head>', () => `<head>${REPORT}`));
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const at = new Date().toLocaleTimeString('ru');
        if (req.url?.endsWith('/__log') && req.method === 'POST') {
          let body = '';
          req.on('data', (d) => (body.length < 4000 ? (body += d) : 0));
          req.on('end', () => {
            console.log(`${at}  телефон: ${body.replace(/[\x00-\x1f]/g, ' ')}`);
            res.statusCode = 204;
            res.end();
          });
          return;
        }
        console.log(`${at}  запрос ${req.url} от ${req.socket.remoteAddress}`);
        res.setHeader('Cache-Control', 'no-store');
        next();
      });
    },
  };
}
