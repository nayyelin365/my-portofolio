/**
 * Draws a photo as a grid of small tiles that can be pushed around.
 * At rest the tiles line up into the original picture, apart from one edge that
 * breaks up into loose grains. Displaced tiles turn round, keep the photo's real
 * colours, and spring back to where they started.
 */

const VERTEX = `
attribute vec2 home;
attribute vec2 offset;
attribute vec3 scatter; // resting offset, then grain scale
uniform vec2 view;
uniform float size;
uniform vec2 origin;
uniform float radius;
uniform float before;
uniform float after;
varying vec2 vHome;
varying float vMoved;
varying float vColor;
void main() {
  vec2 p = (home + offset) / view * 2.0 - 1.0;
  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
  gl_PointSize = size * scatter.z;
  vHome = home;
  vMoved = smoothstep(1.0, 22.0, length(offset));
  float pushed = smoothstep(1.0, 22.0, distance(offset, scatter.xy));
  float passed = step(distance(home, origin), radius);
  vColor = max(mix(before, after, passed), pushed);
}`;

const FRAGMENT = `
precision highp float;
uniform sampler2D photo;
uniform vec4 cover;
uniform float cell;
varying vec2 vHome;
varying float vMoved;
varying float vColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  if (length(c) > mix(0.75, 0.42, vMoved)) discard;
  vec3 rgb = texture2D(photo, (vHome + c * cell - cover.xy) / cover.zw).rgb;
  float gray = dot(rgb, vec3(0.299, 0.587, 0.114));
  gl_FragColor = vec4(mix(vec3(gray), rgb, vColor), 1.0);
}`;

const MAX_PARTICLES = 70_000;
const WAVE_SPEED = 1500; // px per second
/** Matches `object-position: 50% 88%` on the fallback image. */
const POSITION = { x: 0.5, y: 0.88 };

export type ParticlePhoto = {
  /** Push grains near this point. Consecutive calls also drag them along. */
  push(x: number, y: number): void;
  release(): void;
  /** Send a wave out from a point, leaving the photo in colour or in grey. */
  wave(x: number, y: number, color: boolean): void;
  destroy(): void;
};

export function createParticlePhoto(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  still: boolean,
): ParticlePhoto | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    view: uniform("view"),
    size: uniform("size"),
    origin: uniform("origin"),
    radius: uniform("radius"),
    before: uniform("before"),
    after: uniform("after"),
    cover: uniform("cover"),
    cell: uniform("cell"),
  };

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

  const homeBuffer = gl.createBuffer();
  const offsetBuffer = gl.createBuffer();
  const scatterBuffer = gl.createBuffer();
  const homeAt = gl.getAttribLocation(program, "home");
  const offsetAt = gl.getAttribLocation(program, "offset");
  const scatterAt = gl.getAttribLocation(program, "scatter");
  gl.enableVertexAttribArray(homeAt);
  gl.enableVertexAttribArray(scatterAt);
  gl.enableVertexAttribArray(offsetAt);

  let width = 0;
  let height = 0;
  let count = 0;
  let home = new Float32Array(0);
  let scatter = new Float32Array(0);
  let offset = new Float32Array(0);
  let speed = new Float32Array(0);
  let spring = new Float32Array(0);
  let weight = new Float32Array(0);

  let pointer: { x: number; y: number; fromX: number; fromY: number } | null = null;
  let wave = { x: 0, y: 0, radius: 0, reach: 0, before: 1, after: 1 };
  let frame = 0;
  let last = 0;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl!.viewport(0, 0, canvas.width, canvas.height);

    const cell = Math.max(3, Math.ceil(Math.sqrt((width * height) / MAX_PARTICLES)));
    const columns = Math.ceil(width / cell);
    const most = columns * Math.ceil(height / cell);
    home = new Float32Array(most * 2);
    scatter = new Float32Array(most * 3);
    spring = new Float32Array(most);
    weight = new Float32Array(most);
    count = 0;

    // The edge that meets the text dissolves into loose grains: the left edge
    // beside the text, or the top edge when the photo is stacked below it.
    const beside = canvas.getBoundingClientRect().left > 1;
    const fray = beside ? width * 0.36 : height * 0.26;
    for (let i = 0; i < most; i++) {
      const x = ((i % columns) + 0.5) * cell;
      const y = (Math.floor(i / columns) + 0.5) * cell;
      // Uneven waves and a little noise keep the start of the break-up from
      // reading as a straight line.
      const along = beside ? y : x;
      const ragged =
        Math.sin(along * 0.012) * 0.13 +
        Math.sin(along * 0.031 + 1.7) * 0.08 +
        (Math.random() - 0.5) * 0.3;
      const depth = (beside ? x : y) / fray;
      const loose = Math.min(1, Math.max(0, 1 - depth - ragged * Math.min(1, depth * 2)));
      if (Math.random() < loose ** 1.5 * 1.05) continue;
      const spread = loose ** 1.5 * 70;
      home[count * 2] = x;
      home[count * 2 + 1] = y;
      scatter[count * 3] = (Math.random() - 0.5) * spread;
      scatter[count * 3 + 1] = (Math.random() - 0.5) * spread;
      scatter[count * 3 + 2] = 1 - loose * Math.random() * 0.6;
      spring[count] = 0.008 + Math.random() * 0.018;
      // Mostly heavy grains with a few light ones, so a push scatters unevenly.
      weight[count] = 0.12 + Math.random() ** 2 * 1.1;
      count++;
    }
    offset = new Float32Array(count * 2);
    speed = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      offset[i * 2] = scatter[i * 3];
      offset[i * 2 + 1] = scatter[i * 3 + 1];
    }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, homeBuffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, home, gl!.STATIC_DRAW);
    gl!.vertexAttribPointer(homeAt, 2, gl!.FLOAT, false, 0, 0);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, scatterBuffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, scatter, gl!.STATIC_DRAW);
    gl!.vertexAttribPointer(scatterAt, 3, gl!.FLOAT, false, 0, 0);

    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    gl!.uniform4f(u.cover, (width - w) * POSITION.x, (height - h) * POSITION.y, w, h);
    gl!.uniform2f(u.view, width, height);
    gl!.uniform1f(u.size, Math.ceil(cell * dpr));
    gl!.uniform1f(u.cell, cell);
    draw();
  }

  function draw() {
    gl!.uniform2f(u.origin, wave.x, wave.y);
    gl!.uniform1f(u.radius, wave.radius);
    gl!.uniform1f(u.before, wave.before);
    gl!.uniform1f(u.after, wave.after);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, offsetBuffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, offset, gl!.DYNAMIC_DRAW);
    gl!.vertexAttribPointer(offsetAt, 2, gl!.FLOAT, false, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.POINTS, 0, count);
  }

  function step(now: number) {
    // Elapsed time in 60 Hz frames, so 120 Hz screens move at the same speed.
    const t = Math.min((now - last) / (1000 / 60), 2.5);
    last = now;
    const drag = Math.pow(0.9, t);
    const reach = width < 600 ? 62 : 95;
    const waving = wave.radius < wave.reach;
    if (waving) wave.radius += (WAVE_SPEED * t) / 60;

    let dragX = 0;
    let dragY = 0;
    let lengthSquared = 0;
    if (pointer) {
      dragX = pointer.x - pointer.fromX;
      dragY = pointer.y - pointer.fromY;
      lengthSquared = dragX * dragX + dragY * dragY;
    }

    let moving = waving;
    for (let i = 0; i < count * 2; i += 2) {
      const x = home[i] + offset[i];
      const y = home[i + 1] + offset[i + 1];

      if (pointer) {
        // Nearest point on the path since the last frame, so fast swipes leave no gaps.
        let along = 1;
        if (lengthSquared > 0) {
          along = ((x - pointer.fromX) * dragX + (y - pointer.fromY) * dragY) / lengthSquared;
          along = Math.max(0, Math.min(1, along));
        }
        const dx = x - (pointer.fromX + dragX * along);
        const dy = y - (pointer.fromY + dragY * along);
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < reach) {
          const near = (1 - d / reach) * weight[i / 2];
          const out = (near * 2.6 * t) / (d || 1);
          speed[i] += dx * out + dragX * near * 0.28;
          speed[i + 1] += dy * out + dragY * near * 0.28;
        }
      }

      if (waving) {
        const dx = home[i] - wave.x;
        const dy = home[i + 1] - wave.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (Math.abs(d - wave.radius) < 45) {
          const kick = (spring[i / 2] * 95 * t) / (d || 1);
          speed[i] += dx * kick;
          speed[i + 1] += dy * kick;
        }
      }

      const k = spring[i / 2] * t;
      const restX = scatter[(i / 2) * 3];
      const restY = scatter[(i / 2) * 3 + 1];
      speed[i] = (speed[i] - (offset[i] - restX) * k) * drag;
      speed[i + 1] = (speed[i + 1] - (offset[i + 1] - restY) * k) * drag;
      offset[i] += speed[i] * t;
      offset[i + 1] += speed[i + 1] * t;

      if (
        Math.abs(speed[i]) + Math.abs(speed[i + 1]) > 0.02 ||
        Math.abs(offset[i] - restX) + Math.abs(offset[i + 1] - restY) > 0.1
      ) {
        moving = true;
      } else {
        speed[i] = speed[i + 1] = 0;
        offset[i] = restX;
        offset[i + 1] = restY;
      }
    }

    if (pointer) {
      pointer.fromX = pointer.x;
      pointer.fromY = pointer.y;
    }
    draw();
    frame = moving ? requestAnimationFrame(step) : 0;
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    push(x, y) {
      if (still) return;
      if (pointer) {
        pointer.x = x;
        pointer.y = y;
      } else {
        pointer = { x, y, fromX: x, fromY: y };
      }
      wake();
    },
    release() {
      pointer = null;
    },
    wave(x, y, color) {
      const reach = Math.hypot(width, height) + 60;
      wave = { x, y, radius: still ? reach : 0, reach, before: wave.after, after: Number(color) };
      if (still) draw();
      else wake();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
