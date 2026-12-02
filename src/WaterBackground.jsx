import { useEffect, useRef } from 'react'

// Soft water caustics with pointer ripples, drawn in one fragment shader.
// Fixed behind the whole page; pauses when the tab is hidden; one still frame under reduced motion.

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPaper;
uniform vec3 uLilac;
uniform vec3 uUltra;
uniform vec3 uHi;
uniform float uScroll; // page scroll in viewport heights
uniform vec4 uRip[8]; // x, y (0..1), start time, strength

float wave(vec2 p, float t) {
  float v = sin(p.x * 1.7 + t * 0.9 + sin(p.y * 1.3 + t * 0.6));
  v += sin(p.y * 2.1 - t * 0.7 + sin(p.x * 1.1 - t * 0.5) * 1.4);
  v += sin((p.x + p.y) * 1.3 + t * 0.5 + sin(p.x * 0.8 - p.y * 1.6 + t * 0.8));
  return v / 3.0;
}

// Thin bright ridges where the wave field crosses zero read as caustic light.
float caustic(vec2 p, float t) {
  float a = pow(1.0 - abs(wave(p, t)), 7.0);
  float b = pow(1.0 - abs(wave(p * 1.9 + 3.1, t * 1.3)), 9.0);
  return a * 0.7 + b * 0.5;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * 3.2;
  p.y -= uScroll * 1.6; // water drifts at half the scroll speed: parallax
  float t = uTime * 0.35;

  float ring = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (r.w <= 0.0 || age < 0.0 || age > 3.0) continue;
    vec2 d = vec2((uv.x - r.x) * aspect, uv.y - r.y);
    float dist = length(d);
    float front = exp(-abs(dist - age * 0.28) * 14.0);
    float w = sin(dist * 42.0 - age * 9.0) * front * exp(-age * 1.3) * r.w;
    p += normalize(d + 1e-4) * w * 0.12;
    ring += w;
  }

  // Past the hero the water calms down so body text stays easy to read.
  float calm = mix(1.0, 0.45, smoothstep(0.3, 1.0, uScroll));
  float c = caustic(p, t) * calm;
  float glow = smoothstep(1.2, -0.2, uv.y + 0.25 * sin(uv.x * 2.0 + t));
  vec3 base = mix(uPaper, uLilac, (0.55 * glow + 0.25) * calm);
  vec3 col = base + uHi * (c * 0.38 + max(ring, 0.0) * 0.18);
  col = mix(col, uUltra, (1.0 - c) * 0.035 + max(-ring, 0.0) * 0.05);
  gl_FragColor = vec4(col, 1.0);
}
`

function cssColor(name) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
  return s
}

export default function WaterBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return // CSS gradient behind the canvas stays as the fallback

    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(prog)
      gl.useProgram(prog)
    } catch (e) {
      console.warn('Water background disabled:', e)
      return
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const u = (n) => gl.getUniformLocation(prog, n)
    const uRes = u('uRes'), uTime = u('uTime'), uRip = u('uRip'), uScroll = u('uScroll')

    const dark = matchMedia('(prefers-color-scheme: dark)')
    const setColors = () => {
      gl.uniform3fv(u('uPaper'), cssColor('--paper'))
      gl.uniform3fv(u('uLilac'), cssColor('--lilac'))
      gl.uniform3fv(u('uUltra'), cssColor('--ultra'))
      gl.uniform3fv(u('uHi'), dark.matches ? cssColor('--ultra').map((v) => v * 0.45) : [1, 1, 1])
    }
    setColors()

    // Render below native resolution: caustics are soft, so the GPU saving is free.
    const resize = () => {
      const scale = Math.min(devicePixelRatio, 1.5) * 0.6
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    resize()

    const ripples = new Float32Array(32)
    let next = 0
    const start = performance.now()
    const now = () => (performance.now() - start) / 1000
    const addRipple = (x, y, strength) => {
      ripples.set([x, y, now(), strength], next * 4)
      next = (next + 1) % 8
    }

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      gl.uniform1f(uTime, reduce ? 4 : now())
      gl.uniform1f(uScroll, scrollY / innerHeight)
      gl.uniform4fv(uRip, ripples)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    let raf = 0
    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (!reduce && !document.hidden && !raf) raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    // Under reduced motion the still frame still follows the scroll position.
    const onScroll = () => reduce && draw()

    let last = { x: -1, y: -1, t: 0 }
    const toUv = (e) => {
      const r = canvas.getBoundingClientRect()
      return [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]
    }
    const onMove = (e) => {
      if (reduce) return
      const [x, y] = toUv(e)
      if (x < 0 || x > 1 || y < 0 || y > 1) return
      const t = now()
      if (Math.hypot(x - last.x, y - last.y) > 0.04 || t - last.t > 0.25) {
        addRipple(x, y, 0.55)
        last = { x, y, t }
      }
    }
    const onDown = (e) => {
      if (reduce) return
      const [x, y] = toUv(e)
      if (y >= 0 && y <= 1) addRipple(x, y, 1.4)
    }
    const onScheme = () => {
      setColors()
      draw()
    }
    const onVisibility = () => (document.hidden ? pause() : play())

    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    dark.addEventListener('change', onScheme)

    if (!reduce) addRipple(0.72, 0.62, 1.0) // one welcome ripple on load
    draw()
    play()

    return () => {
      pause()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      dark.removeEventListener('change', onScheme)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 -z-10 size-full" />
}
