<template>
  <div class="app-shell">
    <div ref="progressRef" class="scroll-progress" aria-hidden="true"></div>
    <AppHeader />
    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in" @after-enter="onAfterEnter">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
    <CartDrawer />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import CartDrawer from '@/components/CartDrawer.vue'

gsap.registerPlugin(ScrollTrigger)

const progressRef = ref(null)
const route = useRoute()

let lenis = null
let rafCallback = null

onMounted(() => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!prefersReduced) {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2
    })

    lenis.on('scroll', ({ progress }) => {
      ScrollTrigger.update()
      if (progressRef.value) {
        progressRef.value.style.transform = `scaleX(${progress})`
      }
    })

    rafCallback = (time) => {
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)
  }
})

watch(
  () => route.fullPath,
  () => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    if (progressRef.value) {
      progressRef.value.style.transform = 'scaleX(0)'
    }
  }
)

function onAfterEnter() {
  ScrollTrigger.refresh()
}

onUnmounted(() => {
  if (rafCallback) gsap.ticker.remove(rafCallback)
  if (lenis) lenis.destroy()
})
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 1200;
  background: linear-gradient(90deg, var(--surf-red), var(--surf-yellow));
  transform-origin: left center;
  transform: scaleX(0);
  pointer-events: none;
}

main {
  flex: 1;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
