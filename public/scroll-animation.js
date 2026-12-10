(() => {
  const initialize = () => {
    const main = document.querySelector('main')
    if (!main) return false

    if (!window.gsap || !window.ScrollTrigger) {
      console.error('GSAP and ScrollTrigger must load before scroll-animation.js.')
      return true
    }

    const { gsap, ScrollTrigger } = window
    gsap.registerPlugin(ScrollTrigger)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true

    const mobile = window.matchMedia('(max-width: 680px)').matches
    const distance = mobile ? 24 : 68
    const sectionAnimations = [
      { selector: '#about', x: -distance, y: 0 },
      { selector: '#toolkit', x: 0, y: distance * 0.75 },
      { selector: '#projects', x: distance, y: 0 },
      { selector: '#contact', x: 0, y: distance * 0.65 },
    ]

    sectionAnimations.forEach(({ selector, x, y }) => {
      const section = main.querySelector(selector)
      if (!section) return

      gsap.fromTo(
        section,
        { opacity: 0.12, x, y, scale: mobile ? 0.985 : 0.97 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 28%',
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        },
      )
    })

    ScrollTrigger.refresh()
    return true
  }

  if (initialize()) return

  const root = document.getElementById('root')
  if (!root) {
    console.error('The portfolio root element was not found.')
    return
  }

  const observer = new MutationObserver(() => {
    if (initialize()) observer.disconnect()
  })
  observer.observe(root, { childList: true, subtree: true })
})()
