import { computed, reactive } from 'vue'
import { buildWhatsAppUrl, formatBRL } from '@/data/menuData'

const state = reactive({
  items: [],
  drawerOpen: false
})

export function useCart() {
  const totalItems = computed(() =>
    state.items.reduce((acc, item) => acc + item.qty, 0)
  )

  const subtotal = computed(() =>
    state.items.reduce((acc, item) => acc + item.price * item.qty, 0)
  )

  function addItem(product) {
    const existing = state.items.find((i) => i.id === product.id)
    if (existing) {
      existing.qty += 1
    } else {
      state.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: 1
      })
    }
  }

  function updateQty(id, delta) {
    const idx = state.items.findIndex((i) => i.id === id)
    if (idx === -1) return
    const next = state.items[idx].qty + delta
    if (next <= 0) {
      state.items.splice(idx, 1)
    } else {
      state.items[idx].qty = next
    }
  }

  function removeItem(id) {
    const idx = state.items.findIndex((i) => i.id === id)
    if (idx !== -1) state.items.splice(idx, 1)
  }

  function clearCart() {
    state.items.splice(0, state.items.length)
  }

  function openDrawer() {
    state.drawerOpen = true
  }

  function closeDrawer() {
    state.drawerOpen = false
  }

  function buildOrderUrl({ customerName, deliveryMode, address, notes }) {
    const lines = [
      'Aloha! Gostaria de fazer um pedido na Surf Burguer Lanches:',
      '',
      ...state.items.map(
        (i) => `• ${i.qty}x ${i.name} — ${formatBRL(i.price * i.qty)}`
      ),
      '',
      `Total estimado: ${formatBRL(subtotal.value)}`,
      `Tipo: ${deliveryMode === 'entrega' ? 'Entrega' : 'Retirada no balcão'}`
    ]

    if (customerName) lines.push(`Nome: ${customerName}`)
    if (deliveryMode === 'entrega' && address) lines.push(`Endereço: ${address}`)
    if (notes) lines.push(`Observações: ${notes}`)

    return buildWhatsAppUrl(lines.join('\n'))
  }

  return {
    state,
    totalItems,
    subtotal,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    openDrawer,
    closeDrawer,
    buildOrderUrl
  }
}
