<template>
  <div ref="pageRef">
    <section class="page-banner">
      <img src="/images/praia-sunset.jpg" alt="" class="banner-bg" data-parallax aria-hidden="true" />
      <div class="banner-scrim" aria-hidden="true"></div>
      <div class="container banner-inner">
        <h1 data-hero>HORÁRIOS E LOCALIZAÇÃO</h1>
        <p data-hero>
          Venha nos visitar no Alto Boqueirão ou peça seu lanche pelo WhatsApp e telefone.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <div class="info-card" data-reveal>
          <p class="aloha-quote">“{{ SHOP_INFO.motto }}”</p>
          <dl class="details">
            <div>
              <dt>Endereço</dt>
              <dd>{{ SHOP_INFO.fullAddress }} — CEP {{ SHOP_INFO.cep }}</dd>
            </div>
            <div>
              <dt>Telefone / WhatsApp</dt>
              <dd>
                <a :href="SHOP_INFO.phoneHref" class="tabular-nums">{{ SHOP_INFO.phoneDisplay }}</a>
              </dd>
            </div>
            <div>
              <dt>Horário de Atendimento</dt>
              <dd>{{ SHOP_INFO.hoursWeek }}<br />{{ SHOP_INFO.hoursSunday }}</dd>
            </div>
          </dl>

          <div class="actions">
            <a :href="waHref" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
              Chamar no WhatsApp
            </a>
            <a :href="SHOP_INFO.mapsUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div class="map-box" data-reveal>
          <iframe
            title="Mapa Surf Burguer Lanches"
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
import { ref } from 'vue'
import { SHOP_INFO, buildWhatsAppUrl } from '@/data/menuData'
import { useMotion } from '@/composables/useMotion'

const pageRef = ref(null)
useMotion(pageRef)

const waHref = buildWhatsAppUrl('Aloha! Gostaria de fazer um pedido na Surf Burguer Lanches.')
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
  height: 100%;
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
}

.contact-grid {
  display: grid;
  gap: 28px;
  align-items: start;
}

@media (min-width: 900px) {
  .contact-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 52px;
  }
}

.info-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-top: 4px solid var(--surf-red);
  border-radius: 12px;
  padding: 20px 18px;
}

@media (min-width: 640px) {
  .info-card {
    padding: 28px;
  }
}

.aloha-quote {
  font-family: 'Caveat', cursive;
  font-size: clamp(1.35rem, 4vw, 1.55rem);
  font-weight: 700;
  color: var(--surf-yellow);
  margin-bottom: 16px;
}

.details {
  margin: 0 0 24px;
  display: grid;
  gap: 16px;
  border-top: 1px solid var(--border-hairline);
  padding-top: 18px;
}

.details dt {
  font-size: 12.5px;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.details dd {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 479px) {
  .actions .btn {
    width: 100%;
  }
}

.map-box {
  position: relative;
  z-index: 1;
  height: 280px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-strong);
}

@media (min-width: 768px) {
  .map-box {
    height: 380px;
  }
}

.map-box iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
