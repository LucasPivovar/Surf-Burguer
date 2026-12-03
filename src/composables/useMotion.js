import { nextTick, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useMotion(rootRef) {
  let ctx = null

  onMounted(async () => {
    await nextTick()

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !rootRef.value) return

    ctx = gsap.context(() => {
      // Silky Hero entrance (no opacity: 0 flash on initial paint)
      const heroItems = rootRef.value.querySelectorAll('[data-hero]')
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 26,
          duration: 0.85,
          stagger: 0.09,
          ease: 'expo.out',
          force3D: true,
          clearProps: 'transform'
        })
      }

      // Inertial smooth parallax on hero/banner photos
      const parallaxEls = rootRef.value.querySelectorAll('[data-parallax]')
      parallaxEls.forEach((el) => {
        gsap.to(el, {
          yPercent: 14,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2
          }
        })
      })

      // Fluid text reveals
      const textEls = rootRef.value.querySelectorAll('[data-text]')
      textEls.forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        })
      })

      // Section reveals
      const reveals = rootRef.value.querySelectorAll('[data-reveal]')
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'expo.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        })
      })

      // Staggered card grids
      const groups = rootRef.value.querySelectorAll('[data-stagger]')
      groups.forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]')
        if (!items.length) return
        gsap.from(items, {
          y: 34,
          opacity: 0,
          scale: 0.96,
          duration: 0.72,
          stagger: 0.08,
          ease: 'expo.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 90%',
            once: true
          }
        })
      })

      // Buttery hover elevation on pointer devices
      if (window.matchMedia('(hover: hover)').matches) {
        const cards = rootRef.value.querySelectorAll('[data-card]')
        cards.forEach((card) => {
          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              y: -8,
              scale: 1.012,
              duration: 0.32,
              ease: 'power3.out',
              force3D: true,
              overwrite: 'auto'
            })
          })
          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              y: 0,
              scale: 1,
              duration: 0.38,
              ease: 'power3.out',
              force3D: true,
              overwrite: 'auto'
            })
          })
        })
      }
    }, rootRef.value)

    ScrollTrigger.refresh()
  })

  onUnmounted(() => {
    if (ctx) ctx.revert()
  })
}
