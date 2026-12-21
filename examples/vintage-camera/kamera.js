import * as T from 'three';
import { RoundedBoxGeometry as Box } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { setting as defaults } from './setting';
const tau = Math.PI * 2,
  ink = 0x162229,
  silver = 0xcad5d3,
  rubber = 0x253641,
  red = 0xef4425,
  cream = 0xfff1c9,
  brass = 0xe39936;
export function createStage(options = {}) { const setting = {...defaults, ...options};
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(31, 9 / 16, .1, 80);
  const group = p => {
    const g = new T.Group();
    p.add(g);
    return g;
  };
  const root = group(scene),
    body = group(root);
  const mat = c => new T.MeshStandardMaterial({
    color: c,
    metalness: c === silver ? .38 : .12,
    roughness: .39
  });
  const add = (p, g, c, x, y, z) => {
    let m = new T.Mesh(g, c.isMaterial ? c : mat(c));
    m.position.set(x, y, z);
    p.add(m);
    return m;
  };
  const block = (p, c, x, y, z, w, h, d, r = .05) => add(p, new Box(w, h, d, 2, r), c, x, y, z);
  const disc = (p, c, x, y, z, r, h) => {
    let a = add(p, new T.CylinderGeometry(r, r, h, 64), c, x, y, z);
    a.rotation.x = Math.PI / 2;
    return a;
  };
  const ring = (p, c, r, t, z) => add(p, new T.TorusGeometry(r, t, 10, 72), c, 0, 0, z);
  function label(p, str, x, y, z, w, h, col = '#fff9e0') {
    const cv = document.createElement('canvas');
    cv.width = 768;
    cv.height = 120;
    const ctx = cv.getContext('2d');
    ctx.font = 'bold 96px Arial';
    ctx.fillStyle = col;
    ctx.textAlign = 'center';
    ctx.fillText(str, 384, 95, 739);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    add(p, new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false
    }), x, y, z);
  }
  const light = {
    sunCol: '#fff4de'
  };
  scene.add(new T.HemisphereLight(0xfff7e8, 0xa8bcc9, 1.63));
  for (let [x, y, z, c, i] of [[-5, 6, 4, light.sunCol, 3.1], [5, 1, -3, 0xbceeff, 3.8], [0, -4, 4, 0xffcfa9, 1.15]]) {
    const l = new T.DirectionalLight(c, i);
    l.position.set(x, y, z);
    scene.add(l);
  }
  scene.background = new T.Color(setting.latar);
  block(body, ink, 0, 0, 0, 4, 2.34, 1.13, .23);
  block(body, silver, 0, 1.01, 0, 4.03, .57, 1.16, .145);
  block(body, silver, 0, -1.06, 0, 4.02, .26, 1.16, .105);
  block(body, setting.bodi, 0, -.104, .5, 3.99, 1.7, .20, .095);
  for (let j = 0; j < 19; j++) block(body, setting.grip, -1.89 + j * .042, -.113, .62, .023, 1.46, .053, .01);
  block(body, ink, 1.29, 1, .594, 1.1, .479, .124, .055);
  block(body, 0x467584, 1.29, 1, .66, .76, .319, .038);
  block(body, 0xb8e4e3, 1.06, 1.06, .685, .19, .037, .02);
  block(body, red, -.23, 1, .60, .15, .151, .031);
  label(body, setting.nama, -1.05, 1, .609, 1.18, .244, '#14202a');
  label(body, 'F  3 5', 1.48, -.66, .61, .56, .134);
  const button = group(body);
  button.position.set(-1.5, 1.34, 0);
  for (let [x, r, y, h, c] of [[0, .344, 1.375, .147, ink], [1.37, .367, 1.399, .199, silver], [-.88, .209, 1.365, .13, ink]]) disc(body, c, x, y, 0, r, h).rotation.x = 0;
  disc(button, red, 0, .04, 0, .227, .235).rotation.x = 0;
  for (let i = 0; i < 32; i++) {
    let a = i * tau / 32;
    block(body, ink, 1.37 + .36 * Math.sin(a), 1.4, .36 * Math.cos(a), .021, .132, .017, .006).rotation.y = a;
  }
  const barrel = group(root);
  barrel.position.set(.06, -.094, .61);
  const parts = [];
  for (let j = 0; j < 7; j++) {
    let o = group(barrel);
    parts.push(o);
    const r = [.962, .841, .82, .898, .798, .753, .712][j];
    const c = [silver, ink, brass, rubber, silver, ink, rubber][j];
    if (j === 6) {
      disc(o, ink, 0, 0, 0, r, .14);
      ring(o, silver, .672, .017, .074);
      ring(o, brass, .459, .021, .084);
      for (let i = 0; i < 6; i++) disc(o, [0x23424c, 0x152236, 0x305773, 0x154256, 0x0a152b, 0x081524][i], 0, 0, .084 + .012 * i, .439 - i * .057, .015);
      disc(o, 0xb8f5ff, -.128, .165, .16, .068, .008);
      disc(o, 0x86abcb, .151, -.162, .16, .029, .01);
      for (let i = 0; i < 40; i++) {
        let a = i * tau / 40;
        block(o, i % 5 ? cream : red, .589 * Math.cos(a), .589 * Math.sin(a), .08, .014, i % 5 ? .036 : .078, .005, .001).rotation.z = a + Math.PI / 2;
      }
    } else {
      const sh = new T.Shape();
      sh.absarc(0, 0, r, 0, tau, false);
      let hole = new T.Path();
      hole.absarc(0, 0, r * .68, 0, tau, true);
      sh.holes.push(hole);
      const d = j === 3 ? .33 : .115;
      add(o, new T.ExtrudeGeometry(sh, {
        depth: d,
        bevelThickness: .012,
        bevelSize: .012,
        bevelSegments: 2,
        curveSegments: 32
      }), c, 0, 0, -d / 2);
      ring(o, j % 2 ? silver : ink, r * .71, .014, d * .5 + .014);
      if (j === 3 || j === 1) for (let i = 0; i < 64; i++) {
        let a = i * tau / 64;
        block(o, i === 0 ? red : ink, r * Math.sin(a), r * Math.cos(a), 0, .047, .06, d, .009).rotation.z = -a;
      }
      if (j === 4 || j === 2) disc(o, new T.MeshStandardMaterial({
        color: 0x48bdd3,
        transparent: true,
        opacity: .47
      }), 0, 0, 0, r * .69, .043);
    }
  }
  const smooth = x => {
    x = T.MathUtils.clamp(x, 0, 1);
    return x * x * (3 - 2 * x);
  };
  function seek(t) {
    let a = t * tau / 10;
    let reveal = smooth((t - .34) / 2.22) - smooth((t - 6.03) / 2.36);
    let tilt = .33 + .61 * reveal - .57 * Math.sin(Math.PI * smooth((t - 2.32) / 3.62)) + .09 * Math.sin(a);
    root.rotation.order = 'YXZ';
    root.rotation.set(.12 + .75 * reveal + .43 * Math.sin(Math.PI * smooth((t - 2.32) / 3.62)) + .104 * Math.sin(a), tilt, -.125 + .25 * Math.sin(a));
    let press = smooth((t - 8.48) / .12) - smooth((t - 8.61) / .22);
    button.position.y = 1.34 - .136 * press;
    let last = 0;
    parts.forEach((o, j) => {
      const spread = smooth((t - .35 - (6 - j) * setting.jedaBuka) / 1.40) - smooth((t - 6.05 - j * setting.jedaTutup) / 1.44);
      o.position.z = [.082, .23, .38, .636, .884, 1.026, 1.17][j] + (j + .35) * .629 * spread;
      o.rotation.z = (j % 2 ? 1 : -1) * spread * (.65 + j * .31) + .095 * Math.sin(a);
      last = o.position.z;
    });
    root.position.set(0, 0, 0);
    root.updateMatrixWorld(true);
    const focal = barrel.localToWorld(new T.Vector3(0, 0, last));
    root.position.sub(focal.multiplyScalar(.34 + .11 * reveal));
    root.position.y += .2 * Math.sin(a);
    camera.position.set(0, 0, 20.55 + 6.55 * reveal - .65 * Math.sin(a * 2) ** 2);
    camera.lookAt(0, 0, 0);
  }
  return {
    scene,
    camera,
    seek
  };
}
export function makeRenderer(canvas) {
  return new T.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true
  });
}
