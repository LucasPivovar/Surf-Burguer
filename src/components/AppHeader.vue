<template>
  <header class="site-header">
    <div class="nav-bar">
      <div class="container nav-inner">
        <RouterLink to="/" class="brand" @click="mobileOpen = false">
          <img
            src="/images/surf-logo.png"
            alt="Surf Burguer Lanches"
            class="brand-logo"
            width="240"
            height="38"
          />
        </RouterLink>

        <nav class="desktop-nav" aria-label="Navegação principal">
          <RouterLink to="/" class="nav-link" active-class="is-active">Início</RouterLink>
          <RouterLink to="/sobre" class="nav-link" active-class="is-active">Sobre</RouterLink>
          <RouterLink to="/cardapio" class="nav-link" active-class="is-active">Cardápio</RouterLink>
          <RouterLink to="/combos" class="nav-link" active-class="is-active">Combos</RouterLink>
          <RouterLink to="/contato" class="nav-link" active-class="is-active">Localização</RouterLink>
        </nav>

        <div class="nav-actions">
          <a :href="SHOP_INFO.phoneHref" class="header-phone tabular-nums hide-sm">
            <Phone :size="15" :stroke-width="2" />
            <span>{{ SHOP_INFO.phoneDisplay }}</span>
          </a>

          <button
            type="button"
            class="btn btn-yellow cart-trigger"
            aria-label="Abrir sacola de pedido"
            @click="openDrawer"
          >
            <ShoppingBag :size="16" :stroke-width="2.1" />
            <span class="cart-label">Sacola</span>
            <span v-if="totalItems > 0" class="cart-count tabular-nums">{{ totalItems }}</span>
          </button>

          <button
            type="button"
            class="menu-toggle"
            :aria-expanded="mobileOpen"
            aria-label="Abrir menu"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" :size="22" :stroke-width="2" />
            <Menu v-else :size="22" :stroke-width="2" />
          </button>
        </div>
      </div>
    </div>

    <Transition name="mobile-menu">
      <div v-if="mobileOpen" class="mobile-drawer">
        <nav class="container mobile-nav" aria-label="Navegação móvel">
          <RouterLink to="/" class="mobile-link" active-class="is-active" @click="mobileOpen = false">
            Início
          </RouterLink>
          <RouterLink to="/sobre" class="mobile-link" active-class="is-active" @click="mobileOpen = false">
            Sobre a Casa
          </RouterLink>
          <RouterLink to="/cardapio" class="mobile-link" active-class="is-active" @click="mobileOpen = false">
            Cardápio Completo
          </RouterLink>
          <RouterLink to="/combos" class="mobile-link" active-class="is-active" @click="mobileOpen = false">
            Combos Individuais e Família
          </RouterLink>
          <RouterLink to="/contato" class="mobile-link" active-class="is-active" @click="mobileOpen = false">
            Horários e Localização
          </RouterLink>
          <a :href="SHOP_INFO.phoneHref" class="mobile-phone tabular-nums">
            <Phone :size="16" :stroke-width="2.1" />
            <span>Ligar / WhatsApp: {{ SHOP_INFO.phoneDisplay }}</span>
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, Phone, ShoppingBag, X } from 'lucide-vue-next'
import { SHOP_INFO } from '@/data/menuData'
import { useCart } from '@/stores/cartStore'

const mobileOpen = ref(false)
const route = useRoute()
const { totalItems, openDrawer } = useCart()

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  }
)
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  isolation: isolate;
  background-color: rgba(12, 12, 11, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(248, 244, 236, 0.1);
}

.nav-bar {
  padding-block: 10px;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.brand {
  display: inline-flex;
  align-items: center;
  flex-shrink: 1;
  min-width: 0;
}

.brand-logo {
  height: 32px;
  max-width: 175px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45));
}

@media (min-width: 480px) {
  .nav-inner {
    gap: 16px;
  }
  .brand-logo {
    height: 40px;
    max-width: none;
  }
}

@media (min-width: 768px) {
  .nav-inner {
    gap: 20px;
  }
  .brand-logo {
    height: 46px;
  }
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 6px;
}

.nav-link {
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  transition: color 140ms ease-out, background-color 140ms ease-out;
}

.nav-link.is-active {
  color: var(--surf-yellow);
  background-color: rgba(244, 196, 48, 0.12);
}

@media (hover: hover) {
  .nav-link:hover {
    color: #ffffff;
    background-color: rgba(255, 255, 255, 0.06);
  }
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .nav-actions {
    gap: 14px;
  }
}

.header-phone {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--surf-yellow);
  white-space: nowrap;
}

.cart-trigger {
  min-height: 40px;
  padding: 8px 12px;
  font-size: 13px;
}

@media (min-width: 480px) {
  .cart-trigger {
    padding: 8px 16px;
    font-size: 14px;
  }
}

@media (max-width: 359px) {
  .cart-label {
    display: none;
  }
}

.cart-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding-inline: 6px;
  border-radius: 999px;
  background-color: var(--surf-red);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}

.menu-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  cursor: pointer;
}

.mobile-drawer {
  border-top: 1px solid var(--border-hairline);
  background-color: var(--bg-surface);
  padding-block: 14px 20px;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-link {
  padding: 12px;
  border-radius: var(--radius-sm);
  font-size: 15px;
  font-weight: 600;
  color: var(--text-secondary);
}

.mobile-link.is-active {
  background-color: rgba(244, 196, 48, 0.14);
  color: var(--surf-yellow);
}

.mobile-phone {
  margin-top: 8px;
  padding: 12px;
  border-top: 1px solid var(--border-hairline);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--surf-yellow);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 180ms ease-out, transform 180ms ease-out;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.hide-sm {
  display: none;
}

@media (min-width: 1120px) {
  .hide-sm {
    display: inline-flex;
  }
}

@media (min-width: 960px) {
  .desktop-nav {
    display: flex;
  }
  .menu-toggle,
  .mobile-drawer {
    display: none;
  }
}
</style>
