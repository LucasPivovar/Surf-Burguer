<template>
  <div ref="pageRef">
    <!-- Banner -->
    <section class="page-banner">
      <img src="/images/maps-salao.jpg" alt="" class="banner-bg" data-parallax aria-hidden="true" />
      <div class="banner-scrim" aria-hidden="true"></div>
      <div class="container banner-inner">
        <p class="banner-quote" data-hero>“A felicidade está nas coisas mais simples.”</p>
        <h1 data-hero>SOBRE A <span>SURF BURGUER.</span></h1>
        <p class="banner-sub" data-hero>
          Lanche artesanal de bairro, chapa quente e o espírito Aloha no Alto Boqueirão, Curitiba.
        </p>
      </div>
    </section>

    <!-- História sobre Faixa Clara -->
    <section class="section light-band">
      <div class="container about-split">
        <div class="photo-framed" data-reveal>
          <span class="corner-tl" aria-hidden="true"></span>
          <span class="corner-br" aria-hidden="true"></span>
          <img
            src="/images/real-lanche.jpg"
            alt="Lanche artesanal da Surf Burguer Lanches servido com fritas"
            class="about-photo"
            loading="lazy"
          />
        </div>

        <div class="about-copy">
          <h2 data-text>LANCHE BEM SERVIDO <span>E CLIMA DE BAIRRO.</span></h2>
          <p data-text>
            A <strong>Surf Burguer Lanches</strong> nasceu no Alto Boqueirão com uma proposta
            direta: entregar lanches artesanais generosos (de 500 g a 600 g), preparados na chapa na
            hora, com pão brioche grande, carne artesanal de 120 g e a nossa maionese caseira.
          </p>
          <p data-text>
            Aqui você encontra desde o X-Salada artesanal e o famoso X-Carioca até combos família
            feitos para dividir com Gasosa Cini 2 litros bem gelada.
          </p>
          <RouterLink to="/cardapio" class="btn btn-red" data-text>
            Conhecer o cardápio completo
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Galeria do Espaço & Chapa (Dark) -->
    <section class="section gallery-band">
      <div class="container">
        <div class="gallery-head" data-text>
          <h2>NOSSO ESPAÇO <span>E NOSSA CHAPA.</span></h2>
          <p>
            Ambiente acolhedor na Rua Francisco Derosso, 4439 — pronto para você retirar seu pedido
            ou aproveitar com a família.
          </p>
        </div>

        <div class="gallery-grid" data-stagger>
          <figure class="gallery-card" data-stagger-item data-card>
            <img src="/images/maps-fachada.jpg" alt="Fachada oficial da Surf Burguer Lanches no Alto Boqueirão" loading="lazy" />
            <figcaption>
              <strong>Nossa Fachada</strong>
              <span>Fácil acesso na Rua Francisco Derosso, 4439 — Alto Boqueirão.</span>
            </figcaption>
          </figure>

          <figure class="gallery-card" data-stagger-item data-card>
            <img src="/images/maps-salao.jpg" alt="Salão interno temático da Surf Burguer Lanches" loading="lazy" />
            <figcaption>
              <strong>Salão Temático</strong>
              <span>Ambiente descontraído com clima de surf para curtir com a família.</span>
            </figcaption>
          </figure>

          <figure class="gallery-card" data-stagger-item data-card>
            <img src="/images/maps-balcao.jpg" alt="Balcão de atendimento e retirada da Surf Burguer Lanches" loading="lazy" />
            <figcaption>
              <strong>Balcão e Retirada</strong>
              <span>Atendimento próximo e retirada rápida todos os dias a partir das 18h30.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Dúvidas Frequentes (Accordion estilo Spartans) -->
    <section class="section light-band">
      <div class="container faq-grid">
        <div data-text>
          <h2>DÚVIDAS <span>FREQUENTES.</span></h2>
          <p class="faq-sub">
            Tudo o que você precisa saber antes de pedir seu lanche no Alto Boqueirão.
          </p>
        </div>

        <div class="faq-list" data-stagger>
          <div
            v-for="(item, idx) in faqs"
            :key="item.q"
            data-stagger-item
            class="faq-item"
          >
            <button
              type="button"
              class="faq-trigger"
              :aria-expanded="openFaq === idx"
              @click="openFaq = openFaq === idx ? -1 : idx"
            >
              <span>{{ item.q }}</span>
              <span class="faq-icon">{{ openFaq === idx ? '×' : '+' }}</span>
            </button>
            <p v-if="openFaq === idx" class="faq-answer">{{ item.a }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Faixa Aloha -->
    <section class="motto-band">
      <div class="container motto-inner" data-reveal>
        <p>“{{ SHOP_INFO.motto }}”</p>
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">
          Pedir no WhatsApp · {{ SHOP_INFO.phoneDisplay }}
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SHOP_INFO, buildWhatsAppUrl } from '@/data/menuData'
import { useMotion } from '@/composables/useMotion'

const pageRef = ref(null)
useMotion(pageRef)

const openFaq = ref(0)
const whatsappUrl = buildWhatsAppUrl('Aloha! Gostaria de fazer um pedido na Surf Burguer Lanches.')

const faqs = [
  {
    q: 'Qual o horário de funcionamento da Surf Burguer?',
    a: 'Funcionamos de segunda a sábado das 18h30 às 00h00, e aos domingos das 18h30 às 23h30.'
  },
  {
    q: 'Vocês fazem entrega no Alto Boqueirão e região?',
    a: 'Sim! Você pode montar seu pedido direto na sacola aqui do site e enviar para o nosso WhatsApp (41) 3149-4243 para entrega ou retirada no balcão.'
  },
  {
    q: 'Os lanches artesanais acompanham maionese caseira?',
    a: 'Sim, nossos lanches artesanais vão com a maionese caseira temperada da casa. Você também pode pedir maionese extra nas observações do pedido.'
  },
  {
    q: 'Onde fica o endereço para retirada?',
    a: 'Estamos na Rua Francisco Derosso, 4439 — Alto Boqueirão, Curitiba - PR (CEP 81770-000).'
  }
]
</script>

<style scoped>
.page-banner {
  position: relative;
  padding-block: 44px 36px;
  overflow: hidden;
  border-bottom: 3px solid var(--surf-red);
}

@media (min-width: 768px) {
  .page-banner {
    padding-block: 68px 56px;
  }
}

.banner-bg {
  position: absolute;
  inset: -6% 0 0 0;
  width: 100%;
  height: 114%;
  object-fit: cover;
}

.banner-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10, 10, 9, 0.94), rgba(10, 10, 9, 0.72));
}

.banner-inner {
  position: relative;
  z-index: 2;
}

.banner-quote {
  font-family: 'Caveat', cursive;
  font-size: clamp(1.35rem, 4.4vw, 1.7rem);
  font-weight: 700;
  color: var(--surf-yellow);
  margin-bottom: 6px;
}

.banner-inner h1 {
  font-size: clamp(1.7rem, 5.8vw, 3.3rem);
  margin-bottom: 10px;
}

.banner-inner h1 span {
  color: var(--surf-yellow);
}

.banner-sub {
  color: var(--text-secondary);
  max-width: 58ch;
}

/* Faixa Clara */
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

.about-split {
  display: grid;
  gap: 44px;
  align-items: center;
}

@media (min-width: 960px) {
  .about-split {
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

.about-photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 6px;
  filter: contrast(1.09) saturate(1.16) brightness(1.03);
}

.about-copy h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  margin-bottom: 16px;
}

.about-copy p {
  color: #4f555b;
  margin-bottom: 16px;
  max-width: 56ch;
}

.about-copy .btn {
  margin-top: 8px;
}

@media (max-width: 479px) {
  .about-copy .btn,
  .motto-inner .btn {
    width: 100%;
  }
}

/* Galeria do Espaço */
.gallery-band {
  background-color: var(--bg-canvas);
}

.gallery-head {
  margin-bottom: 32px;
}

.gallery-head h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  margin-bottom: 8px;
}

.gallery-head h2 span {
  color: var(--surf-yellow);
}

.gallery-head p {
  color: var(--text-secondary);
  max-width: 56ch;
}

.gallery-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
}

@media (min-width: 820px) {
  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.gallery-card {
  margin: 0;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 180ms ease-out;
}

@media (hover: hover) {
  .gallery-card:hover {
    border-color: var(--surf-yellow);
  }
  .gallery-card:hover img {
    transform: scale(1.05);
  }
}

.gallery-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 460ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.gallery-card figcaption {
  padding: 18px 20px;
}

.gallery-card strong {
  display: block;
  font-size: 1.05rem;
  color: var(--surf-yellow);
  margin-bottom: 4px;
}

.gallery-card span {
  font-size: 13.5px;
  color: var(--text-secondary);
}

/* FAQ */
.faq-grid {
  display: grid;
  gap: 36px;
  align-items: start;
}

@media (min-width: 900px) {
  .faq-grid {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 56px;
  }
}

.faq-grid h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  margin-bottom: 10px;
}

.faq-sub {
  color: #5b6167;
  max-width: 44ch;
}

.faq-list {
  border-top: 1px solid rgba(22, 24, 26, 0.14);
}

.faq-item {
  border-bottom: 1px solid rgba(22, 24, 26, 0.14);
}

.faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-block: 18px;
  background: transparent;
  border: 0;
  text-align: left;
  font-family: var(--font-sans);
  font-size: 15.5px;
  font-weight: 700;
  color: #16181a;
  cursor: pointer;
}

.faq-icon {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--surf-red);
  flex-shrink: 0;
}

.faq-answer {
  padding-bottom: 18px;
  font-size: 14.5px;
  color: #4f555b;
}

/* Motto */
.motto-band {
  background-color: var(--surf-red);
  padding-block: 52px;
}

.motto-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
}

.motto-inner p {
  font-family: 'Caveat', cursive;
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  font-weight: 700;
  color: #fff3bd;
  max-width: 36ch;
}

.btn-lg {
  padding: 13px 26px;
  font-size: 14.5px;
}
</style>
