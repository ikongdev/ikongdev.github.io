// Measure the original text run so kerning, stroke and the shared gradient stay intact.
export function letterMask(word) {
  const text = word.firstChild
  const box = word.getBoundingClientRect()
  const range = document.createRange()
  const edges = [0]
  for (let i = 1; i < text.length; i++) {
    range.setStart(text, i)
    range.setEnd(text, i + 1)
    const x = range.getBoundingClientRect().left - box.left
    edges.push(100 * x / box.width)
  }
  edges.push(100)

  // Each step in the polygon is a vertical mask for one letter. The browser
  // interpolates the keyframes without reading layout during the animation.
  const duration = 0.7
  const stagger = 0.055
  const total = duration + stagger * (text.length - 1)
  const frames = Array.from({ length: 33 }, (_, frame) => {
    const time = total * frame / 32
    const points = ['0% 100%']
    for (let i = 0; i < text.length; i++) {
      const progress = Math.min(1, Math.max(0, (time - i * stagger) / duration))
      const top = 100 * (1 - progress) ** 3
      points.push(`${edges[i]}% ${top}%`, `${edges[i + 1]}% ${top}%`)
    }
    return `polygon(${points.join(', ')}, 100% 100%)`
  })
  return { frames, duration: total }
}
