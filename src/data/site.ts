/** Todo o conteúdo editável do site mora neste arquivo. */

export const site = {
  nick: 'zeno',
  titulo: 'Zeno',
  papel: 'Desenvolvedor',
  /** Linhas que o terminal digita, em loop. Frases longas quebram em mais de uma linha. */
  linhas: [
    'uma árvore que queira tocar os céus precisa ter raízes tão profundas a ponto de tocar os infernos',
    'o caminho para cima e para baixo é um só',
    'é preciso ter caos dentro de si para dar à luz uma estrela dançante',
    'a vida só se entende olhando para trás, mas se vive olhando para a frente',
  ],
  /** Selo verde da janela. Deixe '' para esconder. */
  disponibilidade: 'aberto a freelas',
  /** A pilha do dia a dia, em ordem de uso. Aparece como `~/stack`. */
  stack: ['java', 'spring boot', 'aws', 'react', 'typescript'],
  cidade: 'São Paulo, BR',
} as const

/** Foto de perfil: recorte quadrado de 1080x1080 de brand/kaneki.jpg,
 *  centrado na cabeça (x=966), usando a altura inteira do original. O
 *  vermelho do fundo aparece embaixo, dos dois lados do pescoço. */
export const perfil = {
  imagem: '/perfil.webp',
  alt: 'Kaneki, de Tokyo Ghoul, sobre fundo vermelho',
} as const

export type Trabalho = {
  nome: string
  host: string
  url: string
  descricao: string
}

export const tituloTrabalhos = 'My work'

/** Só entra aqui site que está no ar. Os entregues sem domínio público
 *  (e os apps) ficam fora da lista por enquanto. */
export const trabalhos: Trabalho[] = [
  {
    nome: 'CleduArt',
    host: 'cleduart.com.br',
    url: 'https://www.cleduart.com.br/',
    descricao: 'Acervo de antiguidades e coleções',
  },
  {
    nome: 'Natalie Calegari',
    host: 'nataliecalegari.com.br',
    url: 'https://www.nataliecalegari.com.br/',
    descricao: 'Estética e injetáveis, em São Paulo',
  },
  {
    nome: 'Narakaito Lab',
    host: 'narakaito.com',
    url: 'https://narakaito.com/',
    descricao: 'Figures em resina pintadas à mão',
  },
  {
    nome: 'Ste Sunshine',
    host: 'stesunshine.com.br',
    url: 'https://stesunshine.com.br/',
    descricao: 'Ímãs personalizados sob encomenda',
  },
  {
    nome: 'Filiposo',
    host: 'site-filiposo.workers.dev',
    url: 'https://site-filiposo.kevinbaradelli.workers.dev/',
    descricao: 'Aulas particulares de Exatas e Inglês',
  },
]

export type Dominio = {
  host: string
  url: string
  descricao: string
  /** true no domínio em que a página está sendo servida — não vira link. */
  atual?: boolean
  /** Texto do selo à direita. */
  estado: string
}

export const dominios: Dominio[] = [
  {
    host: 'zeno.net.br',
    url: 'https://zeno.net.br',
    descricao: 'aqui — a porta de entrada',
    atual: true,
    estado: 'você está aqui',
  },
]

/** Contato mostrado no rodapé da janela. `whatsapp` só com dígitos (DDI+DDD+número). */
export const contato = {
  telefone: '+55 11 97873-3134',
  whatsapp: '5511978733134',
} as const
