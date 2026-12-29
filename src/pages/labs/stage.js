// What the moving figures need from their page: a canvas that is redrawn only while it is on screen.
import { reducedMotion } from '../../shared/canvas.js'

export const still = reducedMotion()
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 4)

export function stage(el, draw) {
  const ctx = el.getContext('2d')
  const observers = []
  let w = 0, h = 0, d = 1, raf = 0
  const paint = () => {
    if (!w || !h) return
    ctx.setTransform(d, 0, 0, d, 0, 0)
    ctx.clearRect(0, 0, w, h)
    draw(ctx, w, h, performance.now() / 1000)
  }
  const loop = () => { paint(); raf = requestAnimationFrame(loop) }
  const watch = (callback, options) => {
    const o = new IntersectionObserver(callback, options)
    o.observe(el)
    observers.push(o)
  }
  const size = new ResizeObserver(() => {
    d = Math.min(2, window.devicePixelRatio || 1)
    w = el.clientWidth
    h = el.clientHeight
    el.width = w * d
    el.height = h * d
    paint()
  })
  size.observe(el)
  watch(([e]) => {
    cancelAnimationFrame(raf)
    if (e.isIntersecting && !still) raf = requestAnimationFrame(loop)
  })
  document.fonts?.ready.then(paint)
  const stop = () => {
    cancelAnimationFrame(raf)
    size.disconnect()
    observers.forEach(o => o.disconnect())
  }
  return { paint, watch, stop }
}
