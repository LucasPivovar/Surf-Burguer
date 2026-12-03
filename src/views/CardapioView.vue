<template>
  <div ref="pageRef">
    <section class="page-banner">
      <img src="/images/combo-costela.jpg" alt="" class="banner-bg" data-parallax aria-hidden="true" />
      <div class="banner-scrim" aria-hidden="true"></div>
      <div class="container banner-inner">
        <h1 data-hero>CARDÁPIO COMPLETO</h1>
        <p data-hero>
          Escolha seus lanches artesanais, combos individuais, combos família com Cini 2L e bebidas
          geladas.
        </p>

        <div class="controls-bar" data-hero>
          <div class="tab-row" role="tablist" aria-label="Categorias do cardápio">
            <button
              v-for="tab in tabs"
              :key="tab"
              type="button"
              role="tab"
              :aria-selected="activeTab === tab"
              class="tab-btn"
              :class="{ 'is-active': activeTab === tab }"
              @click="activeTab = tab"
            >
              {{ tab }}
            </button>
          </div>
          <input
            v-model.trim="query"
            type="search"
            class="search-input"
            placeholder="Buscar lanche, combo ou bebida..."
            aria-label="Buscar no cardápio"
          />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div v-if="filteredFoods.length" class="dishes-grid" data-stagger>
          <article
            v-for="item in filteredFoods"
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
              <span class="dish-cat">{{ item.category }}</span>
              <h2>{{ item.name }}</h2>
              <p>{{ item.description }}</p>
              <button type="button" class="btn btn-red dish-btn" @click="addAndOpen(item)">
                <Plus :size="15" :stroke-width="2.4" />
                Adicionar à sacola
              </button>
            </div>
          </article>
        </div>

        <div v-if="showDrinks && filteredDrinks.length" class="drinks-section">
          <h2 class="group-heading">BEBIDAS GELADAS</h2>
          <div class="drinks-board">
            <div v-for="bebida in filteredDrinks" :key="bebida.id" class="drink-row">
              <div>
                <strong>{{ bebida.name }}</strong>
                <small v-if="bebida.note">{{ bebida.note }}</small>
              </div>
              <div class="drink-right">
                <span class="price tabular-nums">{{ formatBRL(bebida.price) }}</span>
                <button type="button" class="btn btn-outline btn-xs" @click="addAndOpen(bebida)">
                  <Plus :size="14" :stroke-width="2.4" />
                  Pedir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import {
  BEBIDAS,
  COMBOS_FAMILIA,
  COMBOS_INDIVIDUAIS,
  LANCHES_DESTAQUE,
  formatBRL
} from '@/data/menuData'
import { useCart } from '@/stores/cartStore'
import { useMotion } from '@/composables/useMotion'

const pageRef = ref(null)
useMotion(pageRef)

const { addItem, openDrawer } = useCart()

const tabs = ['Todos', 'Combos Individuais', 'Combos Família', 'Lanches Artesanais', 'Bebidas']
const activeTab = ref('Todos')
const query = ref('')

const allFoods = [...COMBOS_INDIVIDUAIS, ...COMBOS_FAMILIA, ...LANCHES_DESTAQUE]

const filteredFoods = computed(() => {
  if (activeTab.value === 'Bebidas') return []
  const q = query.value.toLowerCase()
  return allFoods.filter((item) => {
    const matchTab = activeTab.value === 'Todos' || item.category === activeTab.value
    const matchQuery =
      !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
    return matchTab && matchQuery
  })
})

const showDrinks = computed(() => activeTab.value === 'Todos' || activeTab.value === 'Bebidas')

const filteredDrinks = computed(() => {
  const q = query.value.toLowerCase()
  return BEBIDAS.filter((b) => !q || b.name.toLowerCase().includes(q))
})

function addAndOpen(item) {
  addItem(item)
  openDrawer()
}
</script>

<style scoped>
.page-banner {
  position: relative;
  padding-block: 56px 40px;
  overflow: hidden;
  border-bottom: 2px solid var(--surf-red);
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
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 8px;
}

.banner-inner p {
  color: var(--text-secondary);
  max-width: 56ch;
  margin-bottom: 24px;
}

.controls-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.tab-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tab-btn {
  min-height: 40px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: rgba(15, 15, 14, 0.85);
  color: var(--text-secondary);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}

.tab-btn.is-active {
  background-color: var(--surf-yellow);
  border-color: var(--surf-yellow);
  color: #141311;
}

.search-input {
  max-width: 300px;
}

.dishes-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
  margin-bottom: 56px;
}

@media (min-width: 640px) {
  .dishes-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1120px) {
  .dishes-grid {
    grid-template-columns: repeat(4, 1fr);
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

.dish-cat {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.dish-body h2 {
  font-family: var(--font-sans);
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

.group-heading {
  font-size: 1.5rem;
  color: var(--surf-yellow);
  margin-bottom: 18px;
}

.drinks-board {
  display: grid;
  grid-template-columns: 1fr;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  padding: 8px 24px;
}

@media (min-width: 860px) {
  .drinks-board {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 44px;
  }
}

.drink-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-block: 14px;
  border-bottom: 1px dashed rgba(248, 244, 236, 0.16);
}

.drink-row strong {
  display: block;
  font-size: 14.5px;
}

.drink-row small {
  font-size: 12px;
  color: var(--surf-yellow);
}

.drink-right {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}

.price {
  color: var(--surf-yellow);
  font-size: 1.05rem;
  font-weight: 800;
}

.btn-xs {
  min-height: 34px;
  padding: 6px 12px;
  font-size: 12.5px;
}
</style>
