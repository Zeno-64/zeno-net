/** Todo o conteúdo editável do site mora neste arquivo. */

export const site = {
  nick: 'zeno',
  titulo: 'Zeno',
  papel: 'Desenvolvedor',
  /** Linhas que o terminal digita, em loop. Mantenha curtas (~40 caracteres). */
  linhas: [
    'construindo coisas para a web',
    'backend de dia, front de noite',
    'aprendendo em público',
    'três domínios, um nick',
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
 *  (e os apps) ficam no portfólio, em zeno.dev.br/projetos. */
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

/** A última telinha da grade: leva para a lista completa no portfólio. */
export const todosOsTrabalhos = {
  rotulo: 'ver todos',
  host: 'zeno.dev.br/projetos',
  url: 'https://zeno.dev.br/projetos',
  descricao: 'Sites, apps, extensão e o que está no forno',
}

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
  {
    host: 'zeno.dev.br',
    url: 'https://zeno.dev.br',
    descricao: 'portfólio: projetos, código e serviços',
    estado: 'portfólio',
  },
  {
    host: 'zeno.blog.br',
    url: 'https://zeno.blog.br',
    descricao: 'estudos, anotações e trilhas',
    estado: 'blog',
  },
]

/** O que está em andamento — vira o bloco "Agora". Uma linha por item,
 *  curta; o `tag` aparece em azul na frente. */
export const agora = [
  { tag: 'trabalho', texto: 'engenharia de backend na Hotmart' },
  { tag: 'app', texto: 'app clínico para nutricionista, com área do paciente' },
  { tag: 'app', texto: 'receitas e estoque da casa, offline e em família' },
  { tag: 'extensão', texto: 'ZapFlow: CRM dentro do WhatsApp Web' },
  { tag: 'estudo', texto: 'jogos antigos rodando no navegador' },
]

/** Preencher a `url` para o link aparecer; item com url vazia é ignorado. */
export const redes = [
  { nome: 'GitHub', url: 'https://github.com/Zeno-64' },
  { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/kevin-baradelli/' },
  { nome: 'E-mail', url: '' },
].filter((rede) => rede.url !== '')
