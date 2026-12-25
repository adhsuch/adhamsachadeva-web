import { useEffect, useRef } from 'react'

/*
  Port of "Structure Flow" from ThreeUI to plain WebGL, so the site does not ship three.js.
  Copyright (c) 2026 Meng To, MIT License: https://github.com/MengTo/threeui/blob/main/LICENSE
*/
const COUNT = 15000
const vertex = `
attribute vec3 p;
uniform float turn, aspect, size, zoom;
void main() {
  float c = cos(turn), s = sin(turn);
  vec3 q = vec3(p.x * c + p.z * s, p.y - 5., p.z * c - p.x * s - 30.);
  gl_Position = vec4(q.x * zoom / aspect, q.y * zoom, 0., -q.z);
  gl_PointSize = size / -q.z;
}`
const fragment = `precision mediump float; void main() { gl_FragColor = vec4(.45); }`

function start(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false })
  if (!gl) return () => {}
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  gl.useProgram(program)

  // Random points on the upper cap of a sphere: the curve of a horizon.
  const points = new Float32Array(COUNT * 3)
  for (let i = 0; i < points.length; i += 3) {
    const around = Math.random() * 2 * Math.PI
    const up = Math.random() * 0.8 + 0.2
    const ring = 25 * Math.sqrt(1 - up * up)
    points.set([ring * Math.cos(around), 25 * up - 20, ring * Math.sin(around)], i)
  }
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 3, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)

  const uniform = (name) => gl.getUniformLocation(program, name)
  const [turn, aspect, size, zoom] = ['turn', 'aspect', 'size', 'zoom'].map(uniform)
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let visible = false

  const draw = (time) => {
    gl.uniform1f(turn, still.matches ? 0 : time * 0.00005)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, COUNT)
    frame = visible && !still.matches ? requestAnimationFrame(draw) : 0
  }
  const redraw = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(draw)
  }
  const resize = new ResizeObserver(([{ contentRect: { width, height } }]) => {
    const ratio = Math.min(devicePixelRatio, 2)
    canvas.width = width * ratio
    canvas.height = height * ratio
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform1f(aspect, width / height)
    gl.uniform1f(size, 0.055 * canvas.height)
    // Wide screens zoom in, so the curve reads as a horizon and not as a ball.
    gl.uniform1f(zoom, 1.732 * Math.max(1, Math.min(2.4, (0.8 * width) / height)))
    redraw()
  })
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) redraw()
  })
  resize.observe(canvas)
  view.observe(canvas)
  still.addEventListener('change', redraw)
  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    view.disconnect()
    still.removeEventListener('change', redraw)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }
}

export default function Horizon() {
  const ref = useRef(null)
  useEffect(() => {
    let stop = () => {}
    // Nothing is set up until the visitor gets close to the end of the page.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        stop = start(ref.current)
      },
      { rootMargin: '600px' },
    )
    near.observe(ref.current)
    return () => {
      near.disconnect()
      stop()
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="horizon" />
}
