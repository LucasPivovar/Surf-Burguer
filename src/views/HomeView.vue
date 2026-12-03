<template>
  <div ref="pageRef">
    <!-- 1. HERO FULL-BLEED -->
    <section class="hero">
      <img
        src="/images/hero-burger.jpg"
        alt="X-Bacon artesanal da Surf Burguer Lanches"
        class="hero-bg"
        data-parallax
      />
      <div class="hero-scrim" aria-hidden="true"></div>

      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="hero-quote" data-hero>“A felicidade está nas coisas mais simples.”</p>
          <h1 data-hero>
            LANCHE ARTESANAL<br />
            <span>NO ALTO BOQUEIRÃO.</span>
          </h1>
          <p class="hero-lead" data-hero>
            Pão brioche grande, carne artesanal de 120 g na chapa, maionese caseira e combos família
            com Gasosa Cini 2 litros.
          </p>

          <div class="hero-actions" data-hero>
            <button type="button" class="btn btn-yellow btn-lg" @click="scrollToMenu">
              Ver cardápio e pedir
            </button>
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp btn-lg"
            >
              Pedir no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. MARQUEE VERMELHO -->
    <section class="ticker-band" aria-label="Destaques da Surf Burguer">
      <div class="ticker-track">
        <span v-for="n in 2" :key="n" class="ticker-group">
          <span>LANCHES DE 500G A 600G</span>
          <span class="dot">•</span>
          <span>MAIONESE VERDE CASEIRA</span>
          <span class="dot">•</span>
          <span>COMBOS FAMÍLIA COM CINI 2L</span>
          <span class="dot">•</span>
          <span>RUA FRANCISCO DEROSSO, 4439</span>
          <span class="dot">•</span>
          <span>ALOHA!</span>
          <span class="dot">•</span>
        </span>
      </div>
    </section>

    <!-- 3. FAIXA CLARA — A CASA + FOTO REAL + 4 DIFERENCIAIS -->
    <section class="section light-band">
      <div class="container story-grid">
        <div class="photo-framed" data-reveal>
          <span class="corner-tl" aria-hidden="true"></span>
          <span class="corner-br" aria-hidden="true"></span>
          <img
            src="/images/real-lanche.jpg"
            alt="Lanche artesanal da Surf Burguer Lanches servido com fritas e maionese da casa"
            class="real-photo"
            loading="lazy"
          />
        </div>

        <div class="story-copy">
          <h2 data-text>O VERDADEIRO LANCHE <span>DO ALTO BOQUEIRÃO.</span></h2>
          <p data-text>
            Feito na hora com pão brioche grande, hambúrguer artesanal de 120 g, milho, salada
            fresca, maionese caseira temperada e porção caprichada de batata frita crocante.
          </p>

          <div class="craft-grid" data-stagger>
            <div class="craft-cell" data-stagger-item>
              <Flame :size="20" :stroke-width="2" />
              <div>
                <strong>Carne Artesanal 120 g</strong>
                <span>Selada na chapa na hora do pedido</span>
              </div>
            </div>
            <div class="craft-cell" data-stagger-item>
              <Sparkles :size="20" :stroke-width="2" />
              <div>
                <strong>Maionese da Casa</strong>
                <span>Receita própria cremosa e temperada</span>
              </div>
            </div>
            <div class="craft-cell" data-stagger-item>
              <Users :size="20" :stroke-width="2" />
              <div>
                <strong>Lanches de 500 g a 600 g</strong>
                <span>Montagem generosa que mata a fome</span>
              </div>
            </div>
            <div class="craft-cell" data-stagger-item>
              <Clock :size="20" :stroke-width="2" />
              <div>
                <strong>Aberto Todos os Dias</strong>
                <span>A partir das 18h30 no Alto Boqueirão</span>
              </div>
            </div>
          </div>

          <RouterLink to="/sobre" class="btn btn-red story-btn" data-text>
            Conhecer nosso espaço e história
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 4. CARROSSEL INTERATIVO DO CARDÁPIO (Setas nas laterais das fotos!) -->
    <section ref="menuSectionRef" class="section carousel-band">
      <div class="container">
        <div class="carousel-head">
          <div data-text>
            <h2>ESCOLHA SEU <span>PEDIDO.</span></h2>
            <p>
              Filtre por categoria, navegue pelas setas laterais e adicione direto na sacola para
              fechar pelo WhatsApp.
            </p>
          </div>

          <div class="board-tabs" role="tablist" aria-label="Categorias" data-text>
            <button
              v-for="tab in boardTabs"
              :key="tab"
              type="button"
              role="tab"
              :aria-selected="activeTab === tab"
              class="board-tab"
              :class="{ 'is-active': activeTab === tab }"
              @click="selectTab(tab)"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <div class="carousel-stage">
          <button
            type="button"
            class="side-arrow side-prev"
            aria-label="Slide anterior"
            @click="slideCarousel(-1)"
          >
            <ChevronLeft :size="24" :stroke-width="2.3" />
          </button>

          <div ref="trackRef" class="carousel-track" data-stagger @scroll.passive="onTrackScroll">
            <article
              v-for="item in carouselItems"
              :key="item.id"
              data-stagger-item
              data-card
              class="dish-card"
              :class="{ 'is-featured': item.featured }"
            >
              <div class="dish-img-wrap">
                <img :src="item.image" :alt="item.name" loading="lazy" />
                <span class="dish-price-tag tabular-nums">{{ formatBRL(item.price) }}</span>
              </div>
              <div class="dish-body">
                <span class="dish-cat">{{ item.category }}</span>
                <h3>{{ item.name }}</h3>
                <p>{{ item.description }}</p>
                <button type="button" class="btn btn-red dish-btn" @click="addAndOpen(item)">
                  <Plus :size="15" :stroke-width="2.4" />
                  Adicionar à sacola
                </button>
              </div>
            </article>
          </div>

          <button
            type="button"
            class="side-arrow side-next"
            aria-label="Próximo slide"
            @click="slideCarousel(1)"
          >
            <ChevronRight :size="24" :stroke-width="2.3" />
          </button>
        </div>

        <div class="carousel-footer">
          <div class="dash-dots" aria-hidden="true">
            <span
              v-for="(item, idx) in carouselItems"
              :key="item.id"
              class="dash"
              :class="{ 'is-active': idx === activeSlide }"
            ></span>
          </div>
          <RouterLink to="/cardapio" class="btn btn-outline">
            Ver cardápio completo e bebidas
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 5. COMBOS FAMÍLIA EM DESTAQUE (Faixa Clara com Card Âncora Escuro) -->
    <section class="section light-band">
      <div class="container">
        <div class="family-head" data-text>
          <div>
            <h2>COMBOS FAMÍLIA <span>COM CINI 2L.</span></h2>
            <p>Feitos para reunir a casa inteira com economia e muito sabor.</p>
          </div>
          <RouterLink to="/combos" class="btn btn-red">Ver todos os combos</RouterLink>
        </div>

        <div class="family-cards" data-stagger>
          <article
            v-for="combo in COMBOS_FAMILIA"
            :key="combo.id"
            data-stagger-item
            data-card
            class="family-card"
            :class="{ 'is-anchor': combo.featured }"
          >
            <span v-if="combo.featured" class="anchor-tag">MAIS PEDIDO DA GALERA</span>
            <h3>{{ combo.name }}</h3>
            <div class="family-price tabular-nums">{{ formatBRL(combo.price) }}</div>
            <p>{{ combo.description }}</p>
            <button
              type="button"
              class="btn family-btn"
              :class="combo.featured ? 'btn-yellow' : 'btn-red'"
              @click="addAndOpen(combo)"
            >
              <Plus :size="15" :stroke-width="2.4" />
              Pedir {{ combo.name }}
            </button>
          </article>
        </div>
      </div>
    </section>

    <!-- 6. NOSSO ESPAÇO & CHAPA (Galeria visual Dark) -->
    <section class="section space-band">
      <div class="container">
        <div class="space-head" data-text>
          <h2>CLIMA DE BAIRRO <span>E CHAPA QUENTE.</span></h2>
          <p>Retire no balcão na Rua Francisco Derosso, 4439 ou receba quentinho em casa.</p>
        </div>

        <div class="space-grid" data-stagger>
          <figure class="space-card" data-stagger-item data-card>
            <img src="/images/maps-fachada.jpg" alt="Fachada da Surf Burguer Lanches no Alto Boqueirão" loading="lazy" />
            <figcaption>Nossa fachada na Rua Francisco Derosso, 4439</figcaption>
          </figure>
          <figure class="space-card" data-stagger-item data-card>
            <img src="/images/maps-salao.jpg" alt="Salão interno da Surf Burguer Lanches com prancha de surf" loading="lazy" />
            <figcaption>Salão temático acolhedor para reunir a família</figcaption>
          </figure>
          <figure class="space-card" data-stagger-item data-card>
            <img src="/images/maps-balcao.jpg" alt="Balcão de atendimento da Surf Burguer Lanches" loading="lazy" />
            <figcaption>Balcão pronto para retirada rápida e atendimento local</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 7. DEPOIMENTOS DO BAIRRO (Faixa Clara) -->
    <section class="section light-band">
      <div class="container">
        <div class="reviews-head" data-text>
          <h2>QUEM PROVA NO ALTO BOQUEIRÃO <span>VOLTA SEMPRE.</span></h2>
        </div>

        <div class="reviews-grid" data-stagger>
          <article
            v-for="rev in reviews"
            :key="rev.name"
            data-stagger-item
            data-card
            class="review-card"
          >
            <div class="stars" aria-label="5 estrelas">
              <Star v-for="n in 5" :key="n" :size="15" fill="#f4c430" color="#f4c430" />
            </div>
            <p class="review-quote">“{{ rev.quote }}”</p>
            <div class="review-author">
              <span class="monogram">{{ rev.initials }}</span>
              <div>
                <strong>{{ rev.name }}</strong>
                <span>{{ rev.order }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 8. FAIXA ALOHA + MAPA COM FUNDO DE PÔR DO SOL NA PRAIA -->
    <section class="aloha-band">
      <img src="/images/praia-sunset.jpg" alt="" class="aloha-bg" aria-hidden="true" />
      <div class="aloha-overlay" aria-hidden="true"></div>
      <div class="container aloha-grid" data-reveal>
        <div class="aloha-copy">
          <p class="aloha-motto">“{{ SHOP_INFO.motto }}”</p>
          <h2>PASSE NO BALCÃO OU RECEBA EM CASA</h2>
          <p class="aloha-addr">
            {{ SHOP_INFO.fullAddress }} — CEP {{ SHOP_INFO.cep }}<br />
            {{ SHOP_INFO.hoursWeek }} · {{ SHOP_INFO.hoursSunday }}
          </p>
          <div class="aloha-actions">
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp btn-lg"
            >
              Pedir no WhatsApp · {{ SHOP_INFO.phoneDisplay }}
            </a>
            <a
              :href="SHOP_INFO.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-aloha-outline btn-lg"
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div class="map-wrap">
          <iframe
            title="Localização Surf Burguer Lanches"
            src="https://maps.google.com/maps?q=Rua%20Francisco%20Derosso%2C%204439%20-%20Alto%20Boqueirao%2C%20Curitiba%20-%20PR&t=&z=16&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, Clock, Flame, Plus, Sparkles, Star, Users } from 'lucide-vue-next'
import {
  COMBOS_FAMILIA,
  COMBOS_INDIVIDUAIS,
  LANCHES_DESTAQUE,
  SHOP_INFO,
  buildWhatsAppUrl,
  formatBRL
} from '@/data/menuData'
import { useCart } from '@/stores/cartStore'
import { useMotion } from '@/composables/useMotion'

const pageRef = ref(null)
const trackRef = ref(null)
const menuSectionRef = ref(null)
useMotion(pageRef)

const { addItem, openDrawer } = useCart()

const whatsappUrl = buildWhatsAppUrl('Aloha! Gostaria de fazer um pedido na Surf Burguer Lanches.')

const boardTabs = ['Todos', 'Combos Individuais', 'Combos Família', 'Lanches Artesanais']
const activeTab = ref('Todos')
const activeSlide = ref(0)

const allDishes = [...COMBOS_INDIVIDUAIS, ...LANCHES_DESTAQUE, ...COMBOS_FAMILIA]

const carouselItems = computed(() => {
  if (activeTab.value === 'Combos Individuais') return COMBOS_INDIVIDUAIS
  if (activeTab.value === 'Combos Família') return COMBOS_FAMILIA
  if (activeTab.value === 'Lanches Artesanais') return LANCHES_DESTAQUE
  return allDishes
})

const reviews = [
  {
    initials: 'RM',
    name: 'Rafael M.',
    order: 'Combo 03 — Duplo Costela',
    quote: 'Lanche gigante de verdade, carne artesanal suculenta e a maionese caseira é a melhor do Alto Boqueirão.'
  },
  {
    initials: 'CS',
    name: 'Camila S.',
    order: 'Família 02 com Cini 2L',
    quote: 'Pedimos o combo família e serviu todo mundo com sobra. Chegou quentinho e as fritas bem crocantes.'
  },
  {
    initials: 'LP',
    name: 'Lucas P.',
    order: 'X-Carioca Artesanal',
    quote: 'Atendimento super gente boa, clima de lanchonete raiz e preço super justo pelo tamanho do lanche.'
  }
]

function scrollToMenu() {
  menuSectionRef.value?.scrollIntoView({ behavior: 'smooth' })
}

async function selectTab(tab) {
  activeTab.value = tab
  activeSlide.value = 0
  await nextTick()
  if (trackRef.value) {
    gsap.to(trackRef.value, { scrollLeft: 0, duration: 0.45, ease: 'power3.out' })
    const cards = trackRef.value.querySelectorAll('.dish-card')
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0.35 },
      { y: 0, opacity: 1, duration: 0.48, stagger: 0.05, ease: 'expo.out', clearProps: 'transform,opacity' }
    )
  }
}

function getCardStep() {
  if (!trackRef.value) return 340
  const card = trackRef.value.querySelector('.dish-card')
  if (!card) return 340
  const gap = parseFloat(getComputedStyle(trackRef.value).columnGap || getComputedStyle(trackRef.value).gap) || 18
  return card.offsetWidth + gap
}

function onTrackScroll() {
  if (!trackRef.value) return
  const step = getCardStep()
  const idx = Math.round(trackRef.value.scrollLeft / step)
  const maxIdx = Math.max(0, carouselItems.value.length - 1)
  activeSlide.value = Math.min(maxIdx, Math.max(0, idx))
}

function slideCarousel(dir) {
  if (!trackRef.value) return
  const step = getCardStep()
  const maxScroll = Math.max(0, trackRef.value.scrollWidth - trackRef.value.clientWidth)
  const next = trackRef.value.scrollLeft + dir * step
  const target = Math.min(maxScroll, Math.max(0, next))
  gsap.to(trackRef.value, {
    scrollLeft: target,
    duration: 0.55,
    ease: 'power3.out',
    overwrite: 'auto'
  })
}

function addAndOpen(item) {
  addItem(item)
  openDrawer()
}
</script>

<style scoped>
/* 1. Hero Full-Bleed */
.hero {
  position: relative;
  min-height: 460px;
  display: flex;
  align-items: center;
  padding-block: 52px 60px;
  overflow: hidden;
  background-color: var(--bg-canvas);
}

@media (min-width: 640px) {
  .hero {
    min-height: 540px;
    padding-block: 76px 88px;
  }
}

@media (min-width: 1024px) {
  .hero {
    min-height: 76vh;
    padding-block: 96px 108px;
  }
}

.hero-bg {
  position: absolute;
  inset: -6% 0 0 0;
  width: 100%;
  height: 114%;
  object-fit: cover;
  object-position: center;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 10, 9, 0.76) 0%,
    rgba(10, 10, 9, 0.86) 62%,
    rgba(10, 10, 9, 0.96) 100%
  );
}

@media (min-width: 768px) {
  .hero-scrim {
    background: linear-gradient(
      90deg,
      rgba(10, 10, 9, 0.94) 0%,
      rgba(10, 10, 9, 0.72) 56%,
      rgba(10, 10, 9, 0.22) 100%
    );
  }
}

.hero-inner {
  position: relative;
  z-index: 2;
}

.hero-copy {
  max-width: 820px;
}

.hero-quote {
  font-family: 'Caveat', cursive;
  font-size: clamp(1.35rem, 4.6vw, 2.15rem);
  font-weight: 700;
  color: var(--surf-yellow);
  margin-bottom: 8px;
}

.hero-copy h1 {
  font-size: clamp(1.75rem, 6vw, 3.65rem);
  line-height: 1.08;
  color: #ffffff;
  margin-bottom: 16px;
}

.hero-copy h1 span {
  color: var(--surf-yellow);
}

.hero-lead {
  font-size: clamp(0.95rem, 1.3vw, 1.12rem);
  color: var(--text-secondary);
  max-width: 54ch;
  margin-bottom: 24px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 479px) {
  .hero-actions .btn {
    width: 100%;
  }
}

.btn-lg {
  padding: 13px 24px;
  font-size: 14.5px;
}

/* 2. Marquee */
.ticker-band {
  background-color: var(--surf-red);
  color: #ffffff;
  padding-block: 12px;
  overflow: hidden;
  white-space: nowrap;
}

.ticker-track {
  display: inline-flex;
  animation: ticker-move 24s linear infinite;
}

.ticker-group {
  display: inline-flex;
  align-items: center;
  gap: 24px;
  padding-right: 24px;
  font-family: var(--font-display);
  font-size: 13.5px;
  letter-spacing: 0.05em;
}

.ticker-group .dot {
  color: var(--surf-yellow);
}

@keyframes ticker-move {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}

/* 3. Faixas Claras */
.light-band {
  background-color: #faf7f2;
  color: #16181a;
}

.light-band h2 {
  color: #16181a;
}

.light-band h2 span {
  color: var(--surf-red);
}

.story-grid {
  display: grid;
  gap: 32px;
  align-items: center;
}

@media (min-width: 960px) {
  .story-grid {
    grid-template-columns: 0.95fr 1.05fr;
    gap: 64px;
  }
}

.photo-framed {
  position: relative;
  padding: 12px;
}

.corner-tl,
.corner-br {
  position: absolute;
  width: 44px;
  height: 44px;
  pointer-events: none;
}

.corner-tl {
  top: 0;
  left: 0;
  border-top: 4px solid var(--surf-red);
  border-left: 4px solid var(--surf-red);
}

.corner-br {
  right: 0;
  bottom: 0;
  border-right: 4px solid var(--surf-yellow);
  border-bottom: 4px solid var(--surf-yellow);
}

.real-photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 6px;
  filter: contrast(1.09) saturate(1.16) brightness(1.03);
  box-shadow: 0 20px 44px rgba(22, 24, 26, 0.16);
}

.story-copy h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  margin-bottom: 14px;
}

.story-copy > p {
  color: #4f555b;
  margin-bottom: 24px;
  max-width: 58ch;
}

.craft-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;
  padding-block: 20px;
  border-top: 1px solid rgba(22, 24, 26, 0.12);
  border-bottom: 1px solid rgba(22, 24, 26, 0.12);
}

@media (min-width: 560px) {
  .craft-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 18px 24px;
  }
}

.craft-cell {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.craft-cell svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--surf-red);
}

.craft-cell strong {
  display: block;
  font-size: 14.5px;
  color: #16181a;
}

.craft-cell span {
  display: block;
  font-size: 13px;
  color: #5b6167;
}

.story-btn {
  margin-top: 24px;
}

@media (max-width: 479px) {
  .story-btn {
    width: 100%;
  }
}

/* 4. Carrossel com Setas nas Laterais das Fotos */
.carousel-band {
  background-color: var(--bg-canvas);
}

.carousel-head {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 28px;
}

@media (min-width: 1024px) {
  .carousel-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
}

.carousel-head h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  margin-bottom: 6px;
}

.carousel-head h2 span {
  color: var(--surf-yellow);
}

.carousel-head p {
  color: var(--text-secondary);
  max-width: 52ch;
}

.board-tabs {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 4px;
}

.board-tabs::-webkit-scrollbar {
  display: none;
}

@media (min-width: 640px) {
  .board-tabs {
    flex-wrap: wrap;
    overflow-x: visible;
    padding-bottom: 0;
  }
}

.board-tab {
  flex-shrink: 0;
  white-space: nowrap;
  min-height: 40px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: var(--bg-surface);
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.board-tab.is-active {
  background-color: var(--surf-yellow);
  border-color: var(--surf-yellow);
  color: #141311;
}

.carousel-stage {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
}

.side-arrow {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1.5px solid rgba(244, 196, 48, 0.45);
  background-color: rgba(23, 22, 20, 0.94);
  color: var(--surf-yellow);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5);
  transition: background-color 160ms ease-out, border-color 160ms ease-out, color 160ms ease-out,
    transform 80ms ease-out;
}

.side-arrow:active {
  transform: scale(0.95);
}

@media (hover: hover) {
  .side-arrow:hover {
    background-color: var(--surf-red);
    border-color: var(--surf-red);
    color: #ffffff;
  }
}

@media (max-width: 640px) {
  .carousel-stage {
    gap: 0;
  }
  .side-arrow {
    position: absolute;
    top: 102px;
    width: 38px;
    height: 38px;
    background-color: rgba(15, 15, 14, 0.84);
    backdrop-filter: blur(6px);
  }
  .side-prev {
    left: 6px;
  }
  .side-next {
    right: 6px;
  }
}

.carousel-track {
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 4px;
  padding: 8px 4px 16px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

@media (min-width: 640px) {
  .carousel-track {
    gap: 22px;
    padding: 10px 4px 18px;
  }
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.dish-card {
  flex: 0 0 min(320px, 84vw);
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 180ms ease-out, box-shadow 220ms ease-out;
}

@media (min-width: 640px) {
  .dish-card {
    flex: 0 0 340px;
  }
}

.dish-card.is-featured {
  border-top: 3px solid var(--surf-yellow);
}

@media (hover: hover) {
  .dish-card:hover {
    border-color: var(--surf-yellow);
    box-shadow: 0 18px 38px rgba(0, 0, 0, 0.55);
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
  background-color: rgba(15, 15, 14, 0.92);
  color: var(--surf-yellow);
  border: 1px solid rgba(244, 196, 48, 0.5);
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

.carousel-footer {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 14px;
}

@media (min-width: 640px) {
  .carousel-footer {
    margin-top: 22px;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
}

.dash-dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

@media (min-width: 640px) {
  .dash-dots {
    justify-content: flex-start;
  }
}

.dash {
  width: 20px;
  height: 4px;
  border-radius: 2px;
  background-color: rgba(248, 244, 236, 0.22);
  transition: width 200ms ease-out, background-color 200ms ease-out;
}

.dash.is-active {
  width: 36px;
  background-color: var(--surf-red);
}

/* 5. Combos Família (Com Card Âncora Escuro estilo Spartans) */
.family-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 26px;
}

@media (max-width: 479px) {
  .family-head .btn {
    width: 100%;
  }
}

.family-head h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.55rem);
  margin-bottom: 6px;
}

.family-head p {
  color: #5b6167;
}

.family-cards {
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .family-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .family-cards {
    grid-template-columns: repeat(4, 1fr);
  }
}

.family-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid rgba(22, 24, 26, 0.12);
  border-top: 3px solid var(--surf-red);
  border-radius: 10px;
  padding: 26px 22px;
  box-shadow: 0 10px 26px rgba(22, 24, 26, 0.06);
}

.family-card.is-anchor {
  background-color: #161614;
  border-color: #161614;
  border-top: 4px solid var(--surf-yellow);
  color: #ffffff;
}

.anchor-tag {
  display: inline-block;
  align-self: flex-start;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  background-color: var(--surf-red);
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 4px;
  margin-bottom: 12px;
}

.family-card h3 {
  font-size: 1.25rem;
  color: #16181a;
  margin-bottom: 8px;
}

.family-card.is-anchor h3 {
  color: #ffffff;
}

.family-price {
  font-family: var(--font-display);
  font-size: 2rem;
  color: var(--surf-red);
  margin-bottom: 12px;
}

.family-card.is-anchor .family-price {
  color: var(--surf-yellow);
}

.family-card p {
  font-size: 14px;
  color: #5b6167;
  flex: 1;
  margin-bottom: 20px;
}

.family-card.is-anchor p {
  color: var(--text-secondary);
}

.family-btn {
  width: 100%;
}

/* 6. Espaço & Chapa */
.space-band {
  background-color: var(--bg-canvas);
}

.space-head {
  margin-bottom: 32px;
}

.space-head h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.55rem);
  margin-bottom: 6px;
}

.space-head h2 span {
  color: var(--surf-yellow);
}

.space-head p {
  color: var(--text-secondary);
}

.space-grid {
  display: grid;
  gap: 22px;
  grid-template-columns: 1fr;
}

@media (min-width: 820px) {
  .space-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.space-card {
  margin: 0;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: 12px;
  overflow: hidden;
}

.space-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

@media (hover: hover) {
  .space-card:hover img {
    transform: scale(1.05);
  }
}

.space-card figcaption {
  padding: 16px 18px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

/* 7. Depoimentos */
.reviews-head {
  margin-bottom: 32px;
}

.reviews-head h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
}

.reviews-grid {
  display: grid;
  gap: 22px;
  grid-template-columns: 1fr;
}

@media (min-width: 820px) {
  .reviews-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.review-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid rgba(22, 24, 26, 0.1);
  border-top: 3px solid var(--surf-red);
  border-radius: 10px;
  padding: 24px;
  box-shadow: 0 10px 26px rgba(22, 24, 26, 0.06);
}

.stars {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.review-quote {
  font-size: 14.5px;
  color: #2c3136;
  flex: 1;
  margin-bottom: 18px;
}

.review-author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid rgba(22, 24, 26, 0.08);
}

.monogram {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: #16181a;
  color: var(--surf-yellow);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.review-author strong {
  display: block;
  font-size: 14px;
  color: #16181a;
}

.review-author span {
  display: block;
  font-size: 12.5px;
  color: #636970;
}

/* 8. Faixa Aloha + Mapa com Pôr do Sol na Praia */
.aloha-band {
  position: relative;
  overflow: hidden;
  background-color: #1c0c08;
  color: #ffffff;
  padding-block: clamp(64px, 7vw, 96px);
}

.aloha-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.aloha-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 9, 6, 0.88) 0%,
    rgba(96, 18, 14, 0.8) 52%,
    rgba(20, 8, 5, 0.92) 100%
  );
}

@media (min-width: 960px) {
  .aloha-overlay {
    background: linear-gradient(
      95deg,
      rgba(24, 9, 6, 0.88) 0%,
      rgba(110, 22, 16, 0.72) 52%,
      rgba(24, 10, 6, 0.82) 100%
    );
  }
}

.aloha-grid {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 28px;
  align-items: center;
}

@media (min-width: 960px) {
  .aloha-grid {
    grid-template-columns: 1fr 1fr;
    gap: 56px;
  }
}

.aloha-motto {
  font-family: 'Caveat', cursive;
  font-size: clamp(1.45rem, 4.4vw, 2.2rem);
  font-weight: 700;
  color: #fff2b2;
  margin-bottom: 10px;
}

.aloha-copy h2 {
  color: #ffffff;
  font-size: clamp(1.6rem, 5vw, 2.5rem);
  margin-bottom: 12px;
}

.aloha-addr {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14.5px;
  margin-bottom: 22px;
}

.aloha-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 479px) {
  .aloha-actions .btn {
    width: 100%;
  }
}

.btn-aloha-outline {
  background-color: transparent;
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.5);
}

.map-wrap {
  position: relative;
  z-index: 1;
  height: 260px;
  border-radius: 12px;
  overflow: hidden;
  border: 3px solid rgba(255, 255, 255, 0.3);
}

@media (min-width: 768px) {
  .map-wrap {
    height: 340px;
  }
}

.map-wrap iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
