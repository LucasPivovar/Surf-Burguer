<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="state.drawerOpen" class="drawer-backdrop" @click.self="closeDrawer">
        <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Sacola de pedido">
        <div class="drawer-head">
          <h2>Sua Sacola</h2>
          <button type="button" class="close-btn" aria-label="Fechar sacola" @click="closeDrawer">
            <X :size="20" :stroke-width="2" />
          </button>
        </div>

        <div v-if="state.items.length === 0" class="drawer-empty">
          <ShoppingBag :size="32" :stroke-width="1.5" />
          <p>Sua sacola está vazia.</p>
          <span>Adicione combos, lanches ou bebidas do cardápio para montar seu pedido.</span>
        </div>

        <template v-else>
          <ul class="cart-items">
            <li v-for="item in state.items" :key="item.id" class="cart-row">
              <div class="cart-info">
                <strong>{{ item.name }}</strong>
                <span class="tabular-nums">{{ formatBRL(item.price * item.qty) }}</span>
              </div>
              <div class="qty-controls">
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Diminuir quantidade"
                  @click="updateQty(item.id, -1)"
                >
                  <Minus :size="14" :stroke-width="2.2" />
                </button>
                <span class="qty-val tabular-nums">{{ item.qty }}</span>
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Aumentar quantidade"
                  @click="updateQty(item.id, 1)"
                >
                  <Plus :size="14" :stroke-width="2.2" />
                </button>
              </div>
            </li>
          </ul>

          <div class="checkout-form">
            <div class="mode-row">
              <button
                type="button"
                class="mode-btn"
                :class="{ 'is-active': deliveryMode === 'entrega' }"
                @click="deliveryMode = 'entrega'"
              >
                Entrega
              </button>
              <button
                type="button"
                class="mode-btn"
                :class="{ 'is-active': deliveryMode === 'retirada' }"
                @click="deliveryMode = 'retirada'"
              >
                Retirada no balcão
              </button>
            </div>

            <div class="field">
              <label for="cart-name">Seu nome</label>
              <input id="cart-name" v-model.trim="customerName" type="text" placeholder="Como podemos te chamar?" />
            </div>

            <div v-if="deliveryMode === 'entrega'" class="field">
              <label for="cart-address">Endereço de entrega</label>
              <input
                id="cart-address"
                v-model.trim="address"
                type="text"
                placeholder="Rua, número e complemento"
              />
            </div>

            <div class="field">
              <label for="cart-notes">Observações (opcional)</label>
              <input
                id="cart-notes"
                v-model.trim="notes"
                type="text"
                placeholder="Ex.: sem cebola, maionese extra, troco..."
              />
            </div>
          </div>

          <div class="drawer-footer">
            <div class="total-row">
              <span>Total estimado</span>
              <strong class="tabular-nums">{{ formatBRL(subtotal) }}</strong>
            </div>
            <a
              :href="orderWhatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp send-btn"
            >
              Finalizar pedido no WhatsApp
            </a>
            <button type="button" class="clear-link" @click="clearCart">Limpar sacola</button>
          </div>
        </template>
      </aside>
    </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Minus, Plus, ShoppingBag, X } from 'lucide-vue-next'
import { formatBRL } from '@/data/menuData'
import { useCart } from '@/stores/cartStore'

const { state, subtotal, updateQty, clearCart, closeDrawer, buildOrderUrl } = useCart()

const customerName = ref('')
const deliveryMode = ref('entrega')
const address = ref('')
const notes = ref('')

const orderWhatsappHref = computed(() =>
  buildOrderUrl({
    customerName: customerName.value,
    deliveryMode: deliveryMode.value,
    address: address.value,
    notes: notes.value
  })
)
</script>

<style scoped>
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background-color: rgba(0, 0, 0, 0.72);
  display: flex;
  justify-content: flex-end;
}

.drawer-panel {
  width: 100%;
  max-width: 420px;
  height: 100%;
  height: 100dvh;
  background-color: var(--bg-surface);
  border-left: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px;
  border-bottom: 1px solid var(--border-hairline);
  position: sticky;
  top: 0;
  z-index: 2;
  background-color: var(--bg-surface);
}

@media (min-width: 480px) {
  .drawer-head {
    padding: 20px 22px;
  }
}

.drawer-head h2 {
  font-size: 1.35rem;
}

.close-btn {
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  cursor: pointer;
}

.drawer-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 36px 24px;
  color: var(--text-secondary);
  gap: 10px;
}

.drawer-empty p {
  font-weight: 700;
  color: var(--text-primary);
}

.drawer-empty span {
  font-size: 14px;
  max-width: 30ch;
}

.cart-items {
  list-style: none;
  margin: 0;
  padding: 0 18px;
}

.cart-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-block: 14px;
  border-bottom: 1px solid var(--border-hairline);
}

.cart-info {
  min-width: 0;
  flex: 1;
}

.cart-info strong {
  display: block;
  font-size: 14.5px;
}

.cart-info span {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--surf-yellow);
}

.qty-controls {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.qty-btn {
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  cursor: pointer;
}

.qty-val {
  min-width: 22px;
  text-align: center;
  font-size: 14px;
  font-weight: 700;
}

.checkout-form {
  padding: 16px 18px;
  display: grid;
  gap: 12px;
}

.mode-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.mode-btn {
  min-height: 44px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
}

.mode-btn.is-active {
  background-color: var(--surf-red);
  border-color: var(--surf-red);
  color: #ffffff;
}

.field label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 5px;
}

.drawer-footer {
  margin-top: auto;
  padding: 16px 18px max(24px, env(safe-area-inset-bottom));
  border-top: 1px solid var(--border-hairline);
  display: grid;
  gap: 12px;
}

@media (min-width: 480px) {
  .cart-items {
    padding: 0 22px;
  }
  .checkout-form {
    padding: 18px 22px;
  }
  .drawer-footer {
    padding: 18px 22px 24px;
  }
}

.total-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.total-row span {
  color: var(--text-secondary);
  font-size: 14px;
}

.total-row strong {
  font-size: 1.4rem;
  color: var(--surf-yellow);
}

.send-btn {
  width: 100%;
}

.clear-link {
  background: transparent;
  border: 0;
  color: var(--text-muted);
  font-size: 13px;
  cursor: pointer;
  padding: 4px;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(100%);
}
</style>
