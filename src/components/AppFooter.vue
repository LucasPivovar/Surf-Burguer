<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <RouterLink to="/" class="footer-logo-link">
          <img
            src="/images/surf-logo.png"
            alt="Surf Burguer Lanches"
            class="footer-logo"
            width="240"
            height="42"
          />
        </RouterLink>
        <p class="footer-motto">“{{ SHOP_INFO.motto }}”</p>
      </div>

      <div>
        <h3>Navegação</h3>
        <ul class="footer-links">
          <li><RouterLink to="/">Início</RouterLink></li>
          <li><RouterLink to="/sobre">Sobre a Casa</RouterLink></li>
          <li><RouterLink to="/cardapio">Cardápio Completo</RouterLink></li>
          <li><RouterLink to="/combos">Combos Individuais e Família</RouterLink></li>
          <li><RouterLink to="/contato">Horários e Localização</RouterLink></li>
        </ul>
      </div>

      <div>
        <h3>Atendimento</h3>
        <ul class="footer-links">
          <li>{{ SHOP_INFO.fullAddress }}</li>
          <li>{{ SHOP_INFO.hoursWeek }}</li>
          <li>{{ SHOP_INFO.hoursSunday }}</li>
          <li>
            <a :href="SHOP_INFO.phoneHref" class="tabular-nums">{{ SHOP_INFO.phoneDisplay }}</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ year }} Surf Burguer Lanches — Alto Boqueirão, Curitiba - PR.</p>
    </div>
  </footer>
</template>

<script setup>
import { SHOP_INFO } from '@/data/menuData'

const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  background-color: var(--bg-surface);
  border-top: 2px solid var(--surf-red);
  padding-top: 40px;
  padding-bottom: max(28px, env(safe-area-inset-bottom));
}

@media (min-width: 768px) {
  .site-footer {
    padding-top: 52px;
    padding-bottom: 32px;
  }
}

.footer-grid {
  display: grid;
  gap: 28px;
  grid-template-columns: 1fr;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--border-hairline);
}

@media (min-width: 768px) {
  .footer-grid {
    gap: 32px;
    padding-bottom: 36px;
    grid-template-columns: 1.4fr 0.8fr 1.1fr;
  }
}

.footer-logo-link {
  display: inline-block;
  margin-bottom: 12px;
}

.footer-logo {
  height: 38px;
  width: auto;
  object-fit: contain;
}

@media (min-width: 768px) {
  .footer-logo {
    height: 46px;
  }
}

.footer-motto {
  color: var(--text-secondary);
  font-size: 14.5px;
  max-width: 42ch;
}

.site-footer h3 {
  font-size: 14px;
  color: var(--surf-yellow);
  margin-bottom: 14px;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 9px;
  font-size: 14px;
  color: var(--text-secondary);
}

@media (hover: hover) {
  .footer-links a:hover {
    color: var(--surf-yellow);
  }
}

.footer-bottom {
  padding-top: 20px;
  font-size: 13px;
  color: var(--text-muted);
}
</style>
