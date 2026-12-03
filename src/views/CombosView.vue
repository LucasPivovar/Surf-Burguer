<template>
  <div ref="pageRef">
    <section class="page-banner">
      <img src="/images/combo-familia.jpg" alt="" class="banner-bg" data-parallax aria-hidden="true" />
      <div class="banner-scrim" aria-hidden="true"></div>
      <div class="container banner-inner">
        <h1 data-hero>COMBOS INDIVIDUAIS E FAMÍLIA</h1>
        <p data-hero>
          Lanches artesanais bem servidos acompanhados de fritas crocantes e refrigerante ou Gasosa
          Cini 2 litros gelada.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="group-heading" data-reveal>COMBOS INDIVIDUAIS</h2>
        <div class="dishes-grid" data-stagger>
          <article
            v-for="item in COMBOS_INDIVIDUAIS"
            :key="item.id"
            data-stagger-item
            data-card
            class="dish-card"
          >
            <div class="dish-img-wrap">
              <img :src="item.image" :alt="item.name" loading="lazy" />
              <span class="dish-price-tag tabular-nums">{{ formatBRL(item.price) }}</span>
            </div>
            <div class="dish-body">
              <h3>{{ item.name }}</h3>
              <p>{{ item.description }}</p>
              <button type="button" class="btn btn-red dish-btn" @click="addAndOpen(item)">
                <Plus :size="15" :stroke-width="2.4" />
                Adicionar à sacola
              </button>
            </div>
          </article>
        </div>

        <h2 class="group-heading mt-56" data-reveal>COMBOS FAMÍLIA</h2>
        <div class="dishes-grid" data-stagger>
          <article
            v-for="item in COMBOS_FAMILIA"
            :key="item.id"
            data-stagger-item
            data-card
            class="dish-card"
          >
            <div class="dish-img-wrap">
              <img :src="item.image" :alt="item.name" loading="lazy" />
              <span class="dish-price-tag tabular-nums">{{ formatBRL(item.price) }}</span>
            </div>
            <div class="dish-body">
              <h3>{{ item.name }}</h3>
              <p>{{ item.description }}</p>
              <button type="button" class="btn btn-yellow dish-btn" @click="addAndOpen(item)">
                <Plus :size="15" :stroke-width="2.4" />
                Adicionar à sacola
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { COMBOS_FAMILIA, COMBOS_INDIVIDUAIS, formatBRL } from '@/data/menuData'
import { useCart } from '@/stores/cartStore'
import { useMotion } from '@/composables/useMotion'

const pageRef = ref(null)
useMotion(pageRef)

const { addItem, openDrawer } = useCart()

function addAndOpen(item) {
  addItem(item)
  openDrawer()
}
</script>

<style scoped>
.page-banner {
  position: relative;
  padding-block: 40px 32px;
  overflow: hidden;
  border-bottom: 2px solid var(--surf-red);
}

@media (min-width: 768px) {
  .page-banner {
    padding-block: 56px 44px;
  }
}

.banner-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 115%;
  object-fit: cover;
}

.banner-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10, 10, 9, 0.92), rgba(10, 10, 9, 0.78));
}

.banner-inner {
  position: relative;
  z-index: 2;
}

.banner-inner h1 {
  font-size: clamp(1.65rem, 5.5vw, 3rem);
  margin-bottom: 8px;
}

.banner-inner p {
  color: var(--text-secondary);
  max-width: 56ch;
}

.group-heading {
  font-size: clamp(1.3rem, 4vw, 1.55rem);
  color: var(--surf-yellow);
  margin-bottom: 18px;
}

.mt-56 {
  margin-top: 40px;
}

@media (min-width: 768px) {
  .mt-56 {
    margin-top: 56px;
  }
}

.dishes-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;
}

@media (min-width: 600px) {
  .dishes-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
  }
}

@media (min-width: 920px) {
  .dishes-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1220px) {
  .dishes-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
}

.dish-card {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 180ms ease-out, box-shadow 220ms ease-out;
}

@media (hover: hover) {
  .dish-card:hover {
    border-color: var(--surf-yellow);
    box-shadow: 0 18px 36px rgba(0, 0, 0, 0.5);
  }
  .dish-card:hover .dish-img-wrap img {
    transform: scale(1.06);
  }
}

.dish-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: var(--bg-elevated);
}

.dish-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 460ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.dish-price-tag {
  position: absolute;
  right: 12px;
  bottom: 12px;
  background-color: rgba(15, 15, 14, 0.9);
  color: var(--surf-yellow);
  border: 1px solid rgba(244, 196, 48, 0.45);
  padding: 5px 11px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 800;
}

.dish-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 18px 20px 20px;
}

.dish-body h3 {
  font-size: 1.12rem;
  margin-bottom: 8px;
}

.dish-body p {
  font-size: 13.5px;
  color: var(--text-secondary);
  flex: 1;
  margin-bottom: 18px;
}

.dish-btn {
  width: 100%;
}
</style>
