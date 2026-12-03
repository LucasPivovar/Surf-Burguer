export const SHOP_INFO = {
  name: 'Surf Burguer Lanches',
  shortName: 'Surf Burguer',
  tagline: 'Lanche raiz, hambúrguer artesanal e maionese da casa no Alto Boqueirão.',
  motto: 'Que o sorriso, a paz e o amor te acompanhe, onde você esteja... Aloha!',
  phoneDisplay: '(41) 3149-4243',
  phoneHref: 'tel:+554131494243',
  whatsappNumber: '554131494243',
  address: 'Rua Francisco Derosso, 4439',
  neighborhood: 'Alto Boqueirão',
  cityState: 'Curitiba - PR',
  cep: '81770-000',
  fullAddress: 'Rua Francisco Derosso, 4439 — Alto Boqueirão, Curitiba - PR',
  hoursWeek: 'Segunda a Sábado: 18h30 às 00h00',
  hoursSunday: 'Domingo: 18h30 às 23h30',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Francisco+Derosso,+4439+-+Alto+Boqueirao,+Curitiba+-+PR'
}

export function formatBRL(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const COMBOS_INDIVIDUAIS = [
  {
    id: 'combo-01',
    name: 'Combo 01',
    price: 23.0,
    category: 'Combos Individuais',
    image: '/images/lanches-raiz.jpg',
    description: 'X-Salada (Artesanal) ou X-Frango + Refrigerante 200 ml.'
  },
  {
    id: 'combo-02',
    name: 'Combo 02',
    price: 37.0,
    category: 'Combos Individuais',
    image: '/images/lanches-raiz.jpg',
    description: 'X-Salada (Artesanal) ou X-Frango + Refrigerante Lata + Fritas 200 g.'
  },
  {
    id: 'combo-03',
    name: 'Combo 03 — Duplo Costela',
    price: 39.0,
    category: 'Combos Individuais',
    featured: true,
    image: '/images/combo-costela.jpg',
    description: 'Hambúrguer Duplo Costela com Cheddar + Refrigerante Lata + Fritas 200 g.'
  },
  {
    id: 'combo-04',
    name: 'Combo 04 — X-Bacon',
    price: 39.0,
    category: 'Combos Individuais',
    image: '/images/hero-burger.jpg',
    description: 'X-Bacon artesanal (pão brioche e maionese da casa) + Refrigerante Lata + Fritas 200 g.'
  }
]

export const COMBOS_FAMILIA = [
  {
    id: 'familia-01',
    name: 'Família 01',
    price: 54.0,
    category: 'Combos Família',
    image: '/images/combo-familia.jpg',
    description: '4 X-Salada (Tradicional) ou 4 Hot Dog (Tradicional) + Gasosa Cini 2 Litros.'
  },
  {
    id: 'familia-02',
    name: 'Família 02',
    price: 110.0,
    category: 'Combos Família',
    featured: true,
    image: '/images/combo-familia.jpg',
    description: '4 X-Salada (Artesanal) + Gasosa Cini 2 Litros + Fritas 400 g.'
  },
  {
    id: 'familia-03',
    name: 'Família 03',
    price: 79.0,
    category: 'Combos Família',
    image: '/images/combo-familia.jpg',
    description: '2 X-Bacon + 2 X-Salada (Tradicional) + Gasosa Cini 2 Litros.'
  },
  {
    id: 'familia-04',
    name: 'Família 04',
    price: 55.0,
    category: 'Combos Família',
    image: '/images/combo-familia.jpg',
    description: '2 X-Salada (Artesanal) + Gasosa Cini 600 ml + Fritas 200 g.'
  }
]

export const LANCHES_DESTAQUE = [
  {
    id: 'x-carioca',
    name: 'X-Carioca (~600 g)',
    price: 34.0,
    category: 'Lanches Artesanais',
    image: '/images/lanches-raiz.jpg',
    description: 'Um dos mais pedidos da casa: pão brioche grande, recheio caprichado e maionese artesanal.'
  },
  {
    id: 'x-bacon-artesanal',
    name: 'X-Bacon Artesanal (~500 g)',
    price: 31.0,
    category: 'Lanches Artesanais',
    image: '/images/hero-burger.jpg',
    description: 'Pão brioche grande, hambúrguer artesanal 120 g, bacon crocante, queijo, presunto, alface, tomate, milho e maionese artesanal.'
  },
  {
    id: 'duplo-costela',
    name: 'Duplo Costela com Cheddar',
    price: 33.0,
    category: 'Lanches Artesanais',
    image: '/images/combo-costela.jpg',
    description: 'Dois hambúrgueres suculentos de costela, cheddar cremoso derretido e pão brioche selado na chapa.'
  }
]

export const BEBIDAS = [
  { id: 'agua-500', name: 'Água Mineral 500 ml', price: 3.5, group: 'Refrigerantes e Águas' },
  { id: 'caculinha-200', name: 'Refrigerante Caçulinha 200 ml', price: 3.0, group: 'Refrigerantes e Águas' },
  { id: 'refri-lata', name: 'Refrigerante Lata', price: 6.0, group: 'Refrigerantes e Águas' },
  { id: 'cini-600', name: 'Gasosa Cini 600 ml', price: 6.0, group: 'Refrigerantes e Águas' },
  { id: 'cini-2l', name: 'Gasosa Cini 2 Litros', price: 10.0, group: 'Refrigerantes e Águas' },
  { id: 'coca-guarana-600', name: 'Coca-Cola / Guaraná 600 ml', price: 8.0, group: 'Refrigerantes e Águas' },
  { id: 'refri-2l-sabores', name: 'Refrigerante 2 Litros Sabores', price: 12.0, group: 'Refrigerantes e Águas' },
  { id: 'coca-2l', name: 'Coca-Cola 2 Litros', price: 15.0, group: 'Refrigerantes e Águas' },
  { id: 'cha-copo', name: 'Chá Copo', price: 6.0, group: 'Sucos e Chás' },
  { id: 'suco-lata', name: 'Suco Lata 350 ml', price: 6.0, group: 'Sucos e Chás' },
  {
    id: 'suco-natural-copo',
    name: 'Suco Natural Laranja / Polpa 300 ml',
    price: 10.0,
    group: 'Sucos e Chás',
    note: 'Com leite: + R$ 2,00'
  },
  {
    id: 'suco-natural-jarra',
    name: 'Suco Natural Laranja / Polpa Jarra 1 L',
    price: 28.0,
    group: 'Sucos e Chás',
    note: 'Com leite: + R$ 6,00'
  },
  { id: 'cerveja-trad', name: 'Cerveja Lata (Skol / Brahma / Amstel)', price: 6.0, group: 'Cervejas e Drinks' },
  { id: 'cerveja-prem', name: 'Cerveja Lata (Eisenbahn / Heineken / Original)', price: 8.0, group: 'Cervejas e Drinks' },
  { id: 'long-neck', name: 'Cerveja Long Neck', price: 10.0, group: 'Cervejas e Drinks' },
  { id: 'caipirinha', name: 'Caipirinha (Vodka ou Vinho)', price: 15.0, group: 'Cervejas e Drinks' },
  { id: 'taca-vinho', name: 'Taça de Vinho', price: 12.0, group: 'Cervejas e Drinks' }
]
