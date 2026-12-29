// El pliegue de Relieve Vivo (04) en una sola llamada de dibujo. Cada instancia es una
// lámina elíptica; el sombreador calcula su relleno, su filo y la luz que la recorre.
const vertex = `#version 300 es
precision highp float;
uniform vec2 uSize, uFocus;
uniform float uScale, uTime, uIntro, uCount;
uniform vec2 uPointer;
uniform vec2 uTurn;
uniform float uFlip;
out vec2 vPos; flat out vec2 vRadius; flat out float vLight, vAlpha;
const float TAU = 6.2831853;
void main() {
  float t = float(gl_InstanceID) / (uCount - 1.0);
  float a = t * TAU;
  // Despliegue inicial: las láminas se abren de arriba abajo.
  float k = clamp(uIntro * 1.9 - t * .9, 0.0, 1.0);
  k = 1.0 - pow(1.0 - k, 4.0);
  float wave = sin(uTime * .48 - a * .8);
  float drift = sin(uTime * .31 + a * .55);

  vec2 center = vec2(950.0 - t * 140.0 + sin(a * 1.26 + 1.85) * 156.0, -166.0 + t * 815.0);
  center += vec2(drift * 9.0 + uPointer.x * 16.0 * sin(t * 3.1416), wave * 6.0);
  float tilt = -23.0 + 54.0 * cos(a * 1.29 + .55) + wave * 7.0 + uPointer.y * 5.0 - (1.0 - k) * 38.0;
  vRadius = vec2(205.0 + cos(a * 2.1) * 55.0, (72.0 + sin(a * 1.7) * 24.0) * (1.0 + drift * .09) * mix(.25, 1.0, k));

  float r = radians(tilt);
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vPos = corner * (vRadius + 3.0 / uScale);
  vec2 p = center + mat2(cos(r), sin(r), -sin(r), cos(r)) * vPos;
  vec2 q = (p - uFocus) * vec2(uFlip, 1);
  vec2 screen = vec2(q.x * uTurn.x - q.y * uTurn.y, q.x * uTurn.y + q.y * uTurn.x) * uScale + uSize * .5;
  gl_Position = vec4(screen / uSize * vec2(2, -2) + vec2(-1, 1), 0, 1);

  // Una franja de luz recorre el volumen cada 12 s.
  float d = fract(uTime / 12.0) * 1.7 - .35 - t;
  vLight = exp(-d * d * 42.0);
  vAlpha = k;
}`

const fragment = `#version 300 es
precision highp float;
uniform float uScale, uLine;
in vec2 vPos; flat in vec2 vRadius; flat in float vLight, vAlpha;
out vec4 color;
const vec3 RED = vec3(1.0, .180, .243), DEEP = vec3(.467, .051, .141), TINT = vec3(1.0, .678, .647),
  WINE = vec3(.188, .02, .071), INK = vec3(.063, .059, .071);
vec3 edge(float x) {
  vec3 c = mix(DEEP, RED, smoothstep(0.0, .18, x));
  c = mix(c, TINT, smoothstep(.18, .36, x));
  c = mix(c, RED, smoothstep(.36, .48, x));
  c = mix(c, DEEP, smoothstep(.48, .70, x));
  return mix(c, RED, smoothstep(.70, 1.0, x));
}
void main() {
  vec2 q = vPos / vRadius;
  float f = length(q);
  // Distancia al borde en píxeles, para que el filo mida igual en cualquier pantalla.
  float d = (f - 1.0) * f / max(length(vPos / (vRadius * vRadius)), 1e-5) * uScale;
  float body = clamp(.5 - d, 0.0, 1.0);
  float rim = clamp(uLine * .5 + .5 - abs(d + uLine * .5), 0.0, 1.0);
  if (body <= 0.0) discard;
  float s = length((q * .5 + .5 - vec2(.3, .27)) / .85);
  vec3 fill = mix(RED, DEEP, smoothstep(0.0, .47, s));
  fill = mix(fill, WINE, smoothstep(.47, .88, s));
  fill = mix(fill, INK, smoothstep(.88, 1.0, s)) * (.82 + vLight * .4);
  vec2 g = q * .5 + .5;
  vec3 line = mix(edge(clamp(g.x * .87 + (g.y - .23) * .37, 0.0, 1.0)), TINT, vLight * .45);
  float alpha = body * vAlpha;
  color = vec4(mix(fill, line, rim) * alpha, alpha);
}`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

// Cada encuadre devuelve la escala y el punto de la figura que queda en el centro del lienzo.
// En la portada va a la derecha del texto; en el teléfono se ve el bucle inferior.
export const heroView = (w, h, narrow) => {
  const scale = narrow ? Math.max(w / 700, h / 440) : Math.min(h / 440, w * .56 / 660)
  return narrow
    ? { scale, x: 835, y: 470 - h / 2 / scale }
    : { scale, x: 1195 - w / 2 / scale, y: 232 }
}

// En el contacto la misma figura se refleja: sube desde el borde inferior, detrás del pie.
export const contactView = (w, h, narrow) => {
  const scale = narrow ? Math.max(w / 640, h / 470) : Math.min(h / 400, w * .5 / 660)
  return { scale, angle: Math.PI, flip: -1, x: narrow ? 850 : 1195 - w / 2 / scale, y: narrow ? 215 : 60 + h / 2 / scale }
}

const INTRO = 1.5

/** Si el navegador no ofrece WebGL2 avisa con onFail y no devuelve nada. */
export function createFold(canvas, { view = heroView, once = false, still, onStill, onFail }) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return onFail()
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return onFail()
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const at = Object.fromEntries(['uSize', 'uFocus', 'uScale', 'uTime', 'uIntro', 'uCount', 'uPointer', 'uLine', 'uTurn', 'uFlip']
    .map(name => [name, gl.getUniformLocation(program, name)]))

  let time = 4
  let intro = still ? 1 : .22
  let playing = false
  let frame = 0
  let last = 0
  let count = 0
  let quality = 1
  let samples = 0
  let elapsed = 0
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

  function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(at.uTime, time)
    gl.uniform1f(at.uIntro, intro)
    gl.uniform2f(at.uPointer, pointer.x, pointer.y)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count)
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    const narrow = matchMedia('(max-width: 800px)').matches
    const dpr = Math.min(devicePixelRatio || 1, narrow ? 1.75 : 1.5) * quality
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    const { scale, x, y, angle = 0, flip = 1 } = view(w, h, narrow)
    count = Math.round(Math.min(190, Math.max(110, 118 * scale)))
    gl.uniform1f(at.uCount, count)
    gl.uniform1f(at.uScale, scale * dpr)
    gl.uniform1f(at.uLine, 1.25 * dpr)
    gl.uniform2f(at.uSize, canvas.width, canvas.height)
    gl.uniform2f(at.uFocus, x, y)
    gl.uniform2f(at.uTurn, Math.cos(angle), Math.sin(angle))
    gl.uniform1f(at.uFlip, flip)
    draw()
  }

  // Si el equipo no sostiene la animación baja la resolución; si aun así va lenta, la deja fija.
  function adapt(delta) {
    elapsed += delta
    if (++samples < 45) return
    const average = elapsed / samples
    samples = elapsed = 0
    if (average < .026) return
    if (quality > .6) {
      quality = quality === 1 ? .75 : .55
      resize()
    } else if (average > .045) onStill()
  }

  function tick(now) {
    const delta = Math.min((now - last) / 1000, .25)
    last = now
    // Con `once` el movimiento se frena junto con el despliegue y termina en reposo.
    time += Math.min(delta, .05) * (once ? 1 - intro : 1)
    if (intro < 1) intro = Math.min(1, intro + delta / INTRO)
    else adapt(delta)
    const ease = 1 - Math.exp(-delta * 4)
    pointer.x += (pointer.tx - pointer.x) * ease
    pointer.y += (pointer.ty - pointer.y) * ease
    draw()
    if (!once || intro < 1) frame = requestAnimationFrame(tick)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  return {
    play(next) {
      if (next === playing) return
      playing = next
      cancelAnimationFrame(frame)
      if (!next) return
      last = performance.now()
      samples = elapsed = 0
      frame = requestAnimationFrame(tick)
    },
    // Al detenerse a mitad del despliegue se muestra la figura completa.
    settle() { intro = 1; draw() },
    point(x, y) { pointer.tx = x; pointer.ty = y },
    dispose() { cancelAnimationFrame(frame); observer.disconnect() },
  }
}
