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
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-whatsapp header-wa hide-sm"
          >
            <MessageCircle :size="15" :stroke-width="2.2" />
            <span>Pedir no WhatsApp</span>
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
            @click="mobileOpen = true"
          >
            <Menu :size="22" :stroke-width="2" />
          </button>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="side-menu">
        <div v-if="mobileOpen" class="mobile-overlay" @click.self="mobileOpen = false">
          <aside class="mobile-panel" role="dialog" aria-modal="true" aria-label="Menu de navegação">
            <div class="mobile-panel-head">
              <RouterLink to="/" class="brand" @click="mobileOpen = false">
                <img
                  src="/images/surf-logo.png"
                  alt="Surf Burguer Lanches"
                  class="drawer-logo"
                  width="180"
                  height="32"
                />
              </RouterLink>
              <button
                type="button"
                class="drawer-close"
                aria-label="Fechar menu"
                @click="mobileOpen = false"
              >
                <X :size="20" :stroke-width="2" />
              </button>
            </div>

            <nav class="mobile-nav" aria-label="Navegação móvel">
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
            </nav>

            <div class="mobile-panel-footer">
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-whatsapp mobile-wa-btn"
                @click="mobileOpen = false"
              >
                <MessageCircle :size="17" :stroke-width="2.2" />
                <span>Pedir no WhatsApp</span>
              </a>
              <p class="mobile-meta">
                {{ SHOP_INFO.hoursWeek }}<br />
                {{ SHOP_INFO.hoursSunday }}
              </p>
            </div>
          </aside>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-vue-next'
import { SHOP_INFO, buildWhatsAppUrl } from '@/data/menuData'
import { useCart } from '@/stores/cartStore'

const mobileOpen = ref(false)
const route = useRoute()
const { totalItems, openDrawer } = useCart()

const whatsappUrl = buildWhatsAppUrl('Aloha! Gostaria de fazer um pedido na Surf Burguer Lanches.')

function onKeydown(e) {
  if (e.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})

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
    gap: 12px;
  }
}

.header-wa {
  min-height: 40px;
  padding: 8px 16px;
  font-size: 13.5px;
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

/* Side Drawer Mobile com Overlay */
.mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 1500;
  background-color: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: flex-end;
}

.mobile-panel {
  width: min(320px, 84vw);
  height: 100%;
  height: 100dvh;
  background-color: var(--bg-surface);
  border-left: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
  box-shadow: -16px 0 40px rgba(0, 0, 0, 0.55);
}

.mobile-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--border-hairline);
}

.drawer-logo {
  height: 32px;
  width: auto;
  object-fit: contain;
}

.drawer-close {
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  cursor: pointer;
  flex-shrink: 0;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 14px;
}

.mobile-link {
  padding: 13px 14px;
  border-radius: var(--radius-sm);
  font-size: 15.5px;
  font-weight: 600;
  color: var(--text-secondary);
  transition: background-color 140ms ease-out, color 140ms ease-out;
}

.mobile-link.is-active {
  background-color: rgba(244, 196, 48, 0.14);
  color: var(--surf-yellow);
}

.mobile-panel-footer {
  margin-top: auto;
  padding: 18px 18px max(24px, env(safe-area-inset-bottom));
  border-top: 1px solid var(--border-hairline);
  display: grid;
  gap: 14px;
}

.mobile-wa-btn {
  width: 100%;
}

.mobile-meta {
  font-size: 12.5px;
  color: var(--text-muted);
  line-height: 1.5;
}

.side-menu-enter-active,
.side-menu-leave-active {
  transition: opacity 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.side-menu-enter-active .mobile-panel,
.side-menu-leave-active .mobile-panel {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.side-menu-enter-from,
.side-menu-leave-to {
  opacity: 0;
}

.side-menu-enter-from .mobile-panel,
.side-menu-leave-to .mobile-panel {
  transform: translateX(100%);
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
  .menu-toggle {
    display: none;
  }
}
</style>
