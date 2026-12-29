import { useEffect, useRef } from 'react'

/* A figure on canvas: sized to its box, animated only while on screen, one still frame under reduced motion.
   const { ref, paint } = useStage((ctx, width, height, seconds) => { ... }, { animate: true })
   <canvas ref={ref} role="img" aria-label="What it shows" style={{ height: 300 }} />
   Call paint() after changing state when animate is false or motion is reduced. */
export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function useStage(draw, { animate = true } = {}) {
  const ref = useRef(null)
  const drawRef = useRef(draw)
  drawRef.current = draw
  const paintRef = useRef(() => {})
  useEffect(() => {
    const el = ref.current
    const ctx = el.getContext('2d')
    let w = 0, h = 0, d = 1, seen = false, raf = 0
    const paint = () => {
      if (!w || !h) return
      ctx.setTransform(d, 0, 0, d, 0, 0)
      ctx.clearRect(0, 0, w, h)
      drawRef.current(ctx, w, h, performance.now() / 1000)
    }
    paintRef.current = paint
    const loop = () => { paint(); raf = requestAnimationFrame(loop) }
    const run = () => {
      cancelAnimationFrame(raf)
      if (seen && animate && !reducedMotion()) raf = requestAnimationFrame(loop)
    }
    const size = new ResizeObserver(() => {
      d = Math.min(2, window.devicePixelRatio || 1)
      w = el.clientWidth; h = el.clientHeight
      el.width = w * d; el.height = h * d
      paint()
    })
    const view = new IntersectionObserver(e => { seen = e[0].isIntersecting; run() })
    size.observe(el); view.observe(el)
    document.fonts?.ready.then(paint)
    return () => { size.disconnect(); view.disconnect(); cancelAnimationFrame(raf) }
  }, [animate])
  return { ref, paint: () => paintRef.current() }
}

export function box(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r) }
export function text(c, s, x, y, size = 15, col = '#fff', weight = 600, align = 'left') {
  c.font = `${weight} ${size}px "DM Sans",Arial,sans-serif`; c.fillStyle = col
  c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillText(s, x, y)
}
