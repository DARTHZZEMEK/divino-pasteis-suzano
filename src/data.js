export const BUSINESS = {
  slug: 'divino-pasteis-suzano',
  storageKey: 'divino_pasteis_cart_v1',
  name: 'Divino Pastéis',
  shortName: 'Divino Pastéis',
  neighborhood: 'Jardim Santa Helena · Suzano - SP',
  tagline: 'Pastéis grandes e super recheados fritos na hora (inclusive Pastel de Camarão!), coxinhas, salada de frutas e sucos naturais.',
  heroImage: '/images/hero-divino.webp',
  heroAlt: 'Pastel dourado de camarão cremoso partido ao meio do Divino Pastéis em Suzano',
  heroOverlay:
    'linear-gradient(100deg,rgba(20,15,10,0.93)_0%,rgba(20,15,10,0.74)_52%,rgba(20,15,10,0.42)_100%)',
  address: 'R. Nove de Julho, 1255 — Jardim Santa Helena, Suzano - SP (CEP 08674-230)',
  mapsUrl:
    'https://www.google.com/maps/place/Divino+Past%C3%A9is/@-23.505127,-46.3361519,14z/data=!4m10!1m2!2m1!1sesfiharia+pastelaria+Suzano+SP!3m6!1s0x94ce737716d85b5d:0x27e84dbd5304f04a!8m2!3d-23.550041!4d-46.3168847',
  hoursText: 'Aberto a partir das 09h',
  openLabel: 'Atendimento ativo',
  closedLabel: 'Abre às 09h',
  rating: '4,9',
  ratingLabel: '4,9 no Google · R. Nove de Julho',
  // WhatsApp de demonstração (substituir por 5511943327508 na ativação oficial do Divino Pastéis)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Pastéis na Hora', categoryId: 'pasteis' },
  secondaryCta: { label: 'Salada de Frutas & Sucos', categoryId: 'frutas_sucos' },
  searchPlaceholder: 'Buscar pastel camarão, carne, queijo, coxinha, salada de frutas, maracujá...',
  emptySearchHint: 'Tente buscar por camarão, carne, queijo, coxinha, salada de frutas ou suco.',
  footerSubtext: 'Na Rua Nove de Julho — consumo no local, retirada rápida e entrega em Suzano.',
  paymentSummary: 'Pix, Crédito, Débito e Dinheiro',
  orderTypes: [
    { id: 'retirada', label: 'Retirada' },
    { id: 'mesa', label: 'No balcão' },
    { id: 'delivery', label: 'Entrega' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'Dinheiro'],
  highlights: [
    'Pastéis super recheados fritos na hora — destaque para o Pastel de Camarão',
    'Salada de Frutas fresquinha e Sucos Naturais de Maracujá, Goiaba e Laranja',
    'Coxinhas douradas e quentinhas para lanchar no caminho ou pedir pelo WhatsApp',
  ],
  upgradeOffer: null,
  tutorialTitle: 'Como este cardápio faz o Divino Pastéis vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Link oficial no Google Maps (nota 4,9 ★)',
      title: 'Mostra seus pastéis, sucos e salada de frutas em 2 segundos',
      desc: 'Quem busca pastelaria na Nove de Julho já vê o Divino Pastéis com todos os sabores, inclusive o famoso Pastel de Camarão, prontos para pedir direto no WhatsApp.',
      tip: 'Funciona no Google Maps, Instagram, WhatsApp e QR Code no balcão.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Suco natural e salada de frutas vendem juntos',
      title: 'Sugestão automática que aumenta o valor do pedido',
      desc: 'Ao pedir o pastel ou coxinha, o cliente recebe sugestão automática de Suco Natural (Maracujá/Goiaba) ou Salada de Frutas direto na comanda.',
      tip: 'Aumenta o ticket médio sem esforço.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Pedido mastigado direto pro WhatsApp',
      title: 'Sabores, adicionais e retirada/entrega organizados',
      desc: 'Chega pronto para fritar na hora sem erro de sabor.',
      sample: [
        '*NOVO PEDIDO - DIVINO PASTÉIS*',
        '*Cliente:* Mariana · *Modalidade:* Retirada',
        '- 1x Pastel Especial de Camarão (R$ 18,00)',
        '- 1x Salada de Frutas Frescas (R$ 14,00)',
        '- 1x Suco Natural 500ml (R$ 10,00) > Maracujá',
        '*Total:* R$ 42,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + atualização rápida',
      title: '100% do lucro fica com o Divino Pastéis',
      desc: 'Sem pagar comissão de apps e com manutenção mensal inclusa para ajustar qualquer preço ou sabor.',
      tip: 'Teste agora montar um Pastel de Camarão + Suco Natural!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'pasteis', name: 'Pastéis & Salgados', subtitle: 'Massa crocante frita na hora e recheios bem caprichados' },
  { id: 'frutas_sucos', name: 'Salada de Frutas & Sucos', subtitle: 'Frutas frescas selecionadas e sucos batidos na hora' },
]

export const FEATURED_IDS = ['pastel-camarao', 'pastel-tradicional', 'salada-frutas', 'coxinha-divino']
export const CROSS_SELL_DRINK_IDS = ['suco-divino', 'caldo-cana-divino', 'refri-lata']

export const ITEMS = [
  {
    id: 'pastel-camarao',
    category: 'pasteis',
    name: 'Pastel Especial de Camarão',
    price: 18.0,
    tag: 'Mais elogiado',
    image: '/images/pastel-camarao.webp',
    desc: 'Muito elogiado pelos clientes! Recheio farto de camarão bem temperado com opção de catupiry ou queijo.',
    options: [
      { id: 'opc-cam', label: 'Combinação', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Camarão Tradicional', delta: 0 }, { label: 'Camarão c/ Catupiry', delta: 2 }, { label: 'Camarão c/ Queijo', delta: 2 }] },
    ],
  },
  {
    id: 'pastel-tradicional',
    category: 'pasteis',
    name: 'Pastel Tradicional Frito na Hora',
    price: 10.0,
    tag: 'Bem recheado',
    image: '/images/pastel-simples.webp',
    desc: 'Massa dourada com bolhinhas crocantes e recheio generoso de ponta a ponta.',
    options: [
      { id: 'sabor-p', label: 'Escolha o sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Carne', 'Queijo', 'Pizza', 'Frango c/ Catupiry', 'Calabresa c/ Queijo', 'Bauru'] },
    ],
  },
  {
    id: 'pastel-especial',
    category: 'pasteis',
    name: 'Pastel Especial da Casa',
    price: 14.0,
    image: '/images/pastel-turbinado.webp',
    desc: 'Recheios combinados bem caprichados com queijo derretido e bacon ou carne seca.',
    options: [
      { id: 'sabor-e', label: 'Escolha o sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Carne c/ Queijo e Bacon', 'Carne Seca c/ Queijo', 'Frango c/ Cheddar e Bacon'] },
    ],
  },
  {
    id: 'coxinha-divino',
    category: 'pasteis',
    name: 'Coxinha de Frango c/ Catupiry',
    price: 8.5,
    image: '/images/coxinha.webp',
    desc: 'Coxinha dourada, massa macia e recheio cremoso de frango com catupiry.',
  },
  {
    id: 'salada-frutas',
    category: 'frutas_sucos',
    name: 'Salada de Frutas Frescas',
    price: 14.0,
    tag: 'Destaque',
    image: '/images/salada-frutas.webp',
    desc: 'Mix colorido e refrescante de frutas da estação cortadas na hora (leite condensado opcional).',
    options: [
      { id: 'opc-sf', label: 'Adicionais', hint: 'Opcional · Pago', type: 'multi', defaults: [], choices: [{ label: 'Leite condensado', delta: 2 }, { label: 'Granola crocante', delta: 2 }] },
    ],
  },
  {
    id: 'suco-divino',
    category: 'frutas_sucos',
    name: 'Suco Natural da Fruta 500ml',
    price: 10.0,
    tag: 'Natural',
    image: '/images/suco.webp',
    desc: 'Feito na hora com fruta fresca — destaque para Maracujá e Goiaba.',
    options: [
      { id: 'sabor-s', label: 'Escolha o sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Maracujá', 'Goiaba', 'Laranja', 'Morango', 'Abacaxi c/ Hortelã'] },
    ],
  },
  {
    id: 'caldo-cana-divino',
    category: 'frutas_sucos',
    name: 'Caldo de Cana Gelado 500ml',
    price: 10.0,
    image: '/images/caldo-cana.webp',
    desc: 'Refrescante e geladinho para acompanhar seu pastel.',
  },
  {
    id: 'refri-lata',
    category: 'frutas_sucos',
    name: 'Refrigerante Lata 350ml',
    price: 7.0,
    image: '/images/refri-lata.webp',
    desc: 'Bem gelado.',
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const h = new Date().getHours()
  return h >= 9 && h < 21
}
