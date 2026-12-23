import {
  BoxGeometry, CanvasTexture, Color, ConeGeometry, CylinderGeometry, Fog, Group, LinearFilter, Mesh,
  MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry, Texture, WebGLRenderer, BackSide,
  type BufferGeometry, type Quaternion,
} from 'three';
import { CFG } from '../config';
import { dirFrom } from '../util';
import type { Eye } from './camera';

/** Нарисованный двор вместо камеры. Нужен только для компьютера и тестов. */
export class TestYard implements Eye {
  readonly image = document.createElement('canvas');
  readonly texture: Texture;
  readonly width = 540;
  readonly height = 960;
  readonly lag = 0;
  closed = false;

  private readonly gl: WebGLRenderer;
  private readonly out: CanvasRenderingContext2D;
  private readonly scene = new Scene();
  private readonly cam = new PerspectiveCamera(CFG.fov, 540 / 960, 0.1, 500);
  /** Тележка есть только при калибровке: по ней видно, что в квадрате прошлое. */
  private readonly cart = new Group();

  constructor() {
    this.image.width = this.width;
    this.image.height = this.height;
    this.out = this.image.getContext('2d')!;
    this.gl = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.gl.setSize(this.width, this.height, false);
    this.texture = new CanvasTexture(this.image);
    this.texture.generateMipmaps = false;
    this.texture.minFilter = LinearFilter;
    this.build();
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyC' && !e.repeat) this.closed = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'KeyC') this.closed = false;
    });
  }

  set past(on: boolean) {
    this.cart.visible = on;
  }

  private add(g: BufferGeometry, color: string, yaw: number, dist: number, y: number, to: Scene | Group = this.scene) {
    const m = new Mesh(g, new MeshBasicMaterial({ color }));
    dirFrom(yaw, 0, m.position).multiplyScalar(dist).setY(y);
    m.rotation.y = (-yaw * Math.PI) / 180;
    to.add(m);
    return m;
  }

  private build() {
    this.scene.fog = new Fog(new Color('#c9cdcb'), 25, 190);
    const sky = document.createElement('canvas');
    sky.width = 512;
    sky.height = 256;
    const g = sky.getContext('2d')!;
    const grad = g.createLinearGradient(0, 0, 0, 140);
    grad.addColorStop(0, '#8f9ba3');
    grad.addColorStop(1, '#d6d5cd');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = `rgba(${i % 2 ? '236,234,226' : '150,158,163'},0.05)`;
      g.beginPath();
      g.ellipse((i * 137) % 512, 50 + ((i * 53) % 70), 60, 9, 0, 0, 7);
      g.fill();
    }
    const map = new CanvasTexture(sky);
    map.colorSpace = 'srgb';
    this.scene.add(new Mesh(new SphereGeometry(240, 40, 20), new MeshBasicMaterial({ map, side: BackSide, fog: false })));
    const ground = new Mesh(new PlaneGeometry(500, 500), new MeshBasicMaterial({ color: '#76786f' }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.6;
    this.scene.add(ground);

    // Дома вокруг двора
    const walls = ['#9d978c', '#8d8f8c', '#a59f93', '#87857f', '#989a97'];
    for (let i = 0; i < 15; i++) {
      const yaw = i * 24 + (i % 3) * 3;
      const h = 11 + ((i * 7) % 5) * 3.4;
      const dist = 62 + ((i * 11) % 4) * 9;
      const house = this.add(new BoxGeometry(19, h, 8), walls[i % 5], yaw, dist, h / 2 - 1.6);
      for (let f = 0; f < Math.floor(h / 3.4); f++)
        for (let w = -3; w <= 3; w++) {
          const win = new Mesh(new PlaneGeometry(1.2, 1.6), new MeshBasicMaterial({ color: (f * 5 + w + i) % 6 ? '#4f5557' : '#b9b3a2' }));
          win.position.set(w * 2.5, f * 3.3 + 2.4 - h / 2, 4.05);
          house.add(win);
        }
    }
    for (let i = 0; i < 11; i++) {
      const yaw = i * 33 + 9;
      const dist = 26 + ((i * 5) % 4) * 5;
      this.add(new CylinderGeometry(0.16, 0.26, 5, 7), '#4b463f', yaw, dist, 0.9);
      this.add(new ConeGeometry(1.7, 5.2, 7), i % 2 ? '#5b6455' : '#656b5a', yaw, dist, 4.8);
    }
    for (let i = 0; i < 40; i++) {
      const p = this.add(new PlaneGeometry(3 + (i % 4), 1.3), i % 2 ? '#6c6e66' : '#80827a', i * 47, 6 + ((i * 7) % 25), -1.59);
      p.rotation.set(-Math.PI / 2, 0, i);
    }
    // Четыре цветных предмета
    this.add(new BoxGeometry(2.6, 2.6, 1.4), '#d9a520', -35, 6, -0.3);
    this.add(new BoxGeometry(2.7, 0.24, 1.5), '#b98a18', -35, 6, 1.1);
    this.add(new BoxGeometry(3.6, 4.4, 0.4), '#2f5fa8', 160, 8, 0.6);
    this.add(new BoxGeometry(0.12, 0.7, 0.1), '#c9c9c9', 151, 7.6, 0.2);
    this.add(new BoxGeometry(2.6, 2.6, 0.2), '#b52a22', -105, 6, 0.9);
    this.add(new CylinderGeometry(0.09, 0.09, 4, 8), '#5c5c5a', -105, 6.2, -0.7);

    this.add(new BoxGeometry(2.6, 2.8, 0.3), '#2f7a45', 115, 6, 0.1);

    for (const side of [70, -70]) {
      this.add(new BoxGeometry(4.6, 1.5, 0.3), '#c7c1b0', side + 5, 24, -0.1, this.cart);
      this.add(new BoxGeometry(0.3, 4.6, 0.3), '#3e3c38', side + 11, 24, 0.6, this.cart);
    }
    this.scene.add(this.cart);
  }

  update(q: Quaternion, time: number) {
    const o = this.out;
    if (this.closed) {
      // Ладонь на свету: тёмно-красный с шумом.
      const g = o.createRadialGradient(300, 380, 40, 270, 480, 620);
      g.addColorStop(0, `rgb(${58 + Math.sin(time * 40) * 3},9,6)`);
      g.addColorStop(1, '#120302');
      o.fillStyle = g;
      o.fillRect(0, 0, this.width, this.height);
    } else {
      this.cam.quaternion.copy(q);
      this.gl.render(this.scene, this.cam);
      o.drawImage(this.gl.domElement, 0, 0);
    }
    this.texture.needsUpdate = true;
  }
}
