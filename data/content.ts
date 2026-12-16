import type {
  ContactContent,
  ErrorPageContent,
  ExperienceContent,
  FooterContent,
  HeroContent,
  LinkLabels,
  ProjectsContent,
  SeoContent,
  ServicesContent,
  TechStack,
  TestimonialsContent,
  UiContent,
} from '~/types'

export const ui: UiContent = {
  brandMark: 'JR',
  skipLink: 'Pular para o conteúdo',
  mainNavigation: 'Principal',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  enableDarkMode: 'Ativar modo escuro',
  enableLightMode: 'Ativar modo claro',
  requestQuote: 'Pedir orçamento',
}

export const linkLabels: LinkLabels = {
  email: 'E-mail',
  whatsapp: 'WhatsApp',
  linkedin: 'LinkedIn',
  github: 'GitHub',
}

export const hero: HeroContent = {
  greeting: 'Oi, eu sou o Jelson.',
  title: 'Desenvolvedor Full Stack que constrói',
  highlight: 'sistemas web, apps e APIs.',
  intro:
    'Há 4 anos levo produtos do protótipo à produção com TypeScript, Node.js, Vue, React e AWS. Também desenvolvo apps mobile com React Native e Expo e aplicativos desktop. Hoje trabalho em um ERP na DevHero e aceito projetos freelance.',
  viewProjects: 'Ver projetos',
  resume: 'Currículo (PDF)',
  proofs: ['4 anos em produção', 'Bacharel em Engenharia de Software (UEPG)', 'Ponta Grossa, PR · remoto'],
  availability: 'Disponível para projetos',
  photoAlt: 'Foto de Jelson Rodrigues',
  photoPlaceholder: '[SUA FOTO]',
  avatarPlaceholder: 'FOTO',
}

export const techStack: TechStack = {
  title: 'Tecnologias',
  primary: {
    label: 'Principais',
    items: ['TypeScript', 'Node.js', 'Vue.js', 'React', 'AWS Serverless'],
  },
  secondary: {
    label: 'Também',
    items: ['React Native', 'Expo', 'Java', 'Spring Boot', 'Kotlin', 'PostgreSQL', 'Docker'],
  },
}

export const projectsSection: ProjectsContent = {
  title: 'Projetos em destaque',
  subtitle: 'Cada projeto tem uma página com o problema, a solução e o resultado.',
  episodePrefix: 'EP.',
  githubLink: 'Ver tudo no GitHub',
  viewCode: 'Ver código',
  openApp: 'Abrir app',
  privateLabel: 'Código privado',
}

export const experienceSection: ExperienceContent = {
  title: 'Experiência',
  subtitle: 'Quatro anos desenvolvendo produtos usados por clientes reais, do front-end à nuvem.',
  resume: 'Baixar currículo (PDF)',
  items: [
    {
      period: '2024 — hoje',
      role: 'Desenvolvedor Full Stack',
      organization: 'DevHero',
      description:
        'ERP com Vue.js, TypeScript e back-end serverless na AWS. Projetos de clientes no módulo financeiro.',
    },
    {
      period: '2022 — 2024',
      role: 'Desenvolvedor Full Stack',
      organization: 'BestUse',
      description:
        'Sistemas de mensagens via WhatsApp, integrações com APIs e webhooks, microsserviços. De júnior a pleno.',
    },
    {
      period: '2022 — 2023',
      role: 'Desenvolvedor Front-end',
      organization: 'Pixie (Empresa Júnior UEPG)',
      description: 'Protótipos no Figma e interfaces em React para clientes.',
    },
    {
      period: '2022 — 2026',
      role: 'Bacharelado em Engenharia de Software',
      organization: 'UEPG',
      description:
        'TCC sobre o uso de MCP (Model Context Protocol) para apoiar o desenvolvimento de software, aprovado com nota 9,7.',
    },
  ],
}

export const servicesSection: ServicesContent = {
  title: 'Serviços para o seu negócio',
  subtitle:
    'Da web ao celular e ao computador: projetos freelance com escopo claro, entregas ao longo do caminho e código fácil de manter.',
  items: [
    {
      icon: 'window',
      title: 'Sistemas web sob medida',
      description: 'Painéis, ferramentas internas e sistemas de gestão, do banco de dados à interface.',
    },
    {
      icon: 'phone',
      title: 'Apps mobile',
      description: 'Aplicativos para Android e iOS com React Native e Expo, conectados às suas APIs.',
    },
    {
      icon: 'monitor',
      title: 'Apps desktop',
      description: 'Aplicativos instaláveis para computador, com instaladores para Windows, Mac e Linux.',
    },
    {
      icon: 'code',
      title: 'APIs e integrações',
      description: 'APIs REST, webhooks e conexão entre sistemas, pagamentos e WhatsApp.',
    },
    {
      icon: 'cycle',
      title: 'Automação de processos',
      description: 'Tarefas repetitivas viram rotinas automáticas com Node.js e serviços em nuvem.',
    },
    {
      icon: 'globe',
      title: 'Sites e landing pages',
      description: 'Páginas rápidas e otimizadas para busca, prontas para divulgar o seu negócio.',
    },
  ],
  processTitle: 'Como funciona',
  process: [
    {
      title: 'Conversa inicial',
      description: 'Entendo o problema, o público e o que precisa estar pronto primeiro.',
    },
    {
      title: 'Proposta',
      description: 'Escopo, prazo e valor por escrito, antes de qualquer código.',
    },
    {
      title: 'Entregas e publicação',
      description: 'Versões para você testar ao longo do caminho, até a publicação final.',
    },
  ],
}

export const testimonialsSection: TestimonialsContent = {
  title: 'O que dizem sobre o meu trabalho',
  items: [
    {
      quote: 'Ele cresceu significativamente como programador, passando de Junior a Pleno.',
      author: 'Jordan Gonçalves',
      role: 'Gerente de Tecnologia, BestUse',
    },
    {
      quote: 'Desenvolveu do zero o novo site de pedidos e controle de estoque do Farmácia Escola.',
      author: 'Thais Fabiana Haus',
      role: 'Analista de Testes (QA)',
    },
  ],
}

export const contactSection: ContactContent = {
  title: 'Vamos conversar sobre o seu projeto?',
  text: 'Conte o que você precisa: site, sistema, app mobile ou desktop. Respondo com perguntas e os próximos passos.',
  form: {
    label: 'Pedir orçamento',
    fields: {
      name: 'Nome',
      email: 'E-mail',
      projectType: 'Tipo de projeto',
      message: 'Sobre o projeto',
      trap: 'Deixe este campo em branco',
    },
    messageHint:
      'Conte o objetivo, quem vai usar, as principais funcionalidades e, se já tiver, prazo e orçamento.',
    messagePlaceholder:
      'Ex.: Controlo os pedidos da loja em planilhas. Quero um sistema para os vendedores lançarem pedidos pelo celular e eu acompanhar tudo em um painel, até março.',
    projectTypes: [
      'Sistema web',
      'App mobile',
      'App desktop',
      'API ou integração',
      'Automação',
      'Site ou landing page',
    ],
    submit: 'Enviar mensagem',
    subjectPrefix: 'Orçamento: ',
    status: {
      sending: 'Enviando…',
      sent: 'Mensagem enviada. Respondo em breve.',
      error: 'Não foi possível enviar agora. Tente de novo em instantes.',
      mailto: 'Abrindo o seu aplicativo de e-mail com a mensagem preenchida.',
    },
  },
}

export const footer: FooterContent = {
  continues: 'CONTINUA…',
  socialLabel: 'Redes e contato',
}

export const errorPage: ErrorPageContent = {
  label: 'GAME OVER',
  notFound: {
    title: 'Essa fase não existe.',
    text: 'O endereço pode ter mudado ou nunca ter existido. Volte ao início para continuar de onde parou.',
  },
  unexpected: {
    title: 'Algo saiu do roteiro.',
    text: 'Aconteceu um erro inesperado. Volte ao início e tente de novo.',
  },
  backHome: 'Voltar ao início',
}

export const seo: SeoContent = {
  title: 'Jelson Rodrigues — Desenvolvedor Full Stack',
  description:
    'Desenvolvedor full stack em Ponta Grossa, PR. Sistemas web, apps mobile e desktop, APIs e integrações com TypeScript, Node.js, Vue, React e AWS.',
  shareImageAlt: 'Jelson Rodrigues, desenvolvedor full stack que constrói sistemas web, apps e APIs.',
  alumniOf: 'Universidade Estadual de Ponta Grossa',
  address: {
    locality: 'Ponta Grossa',
    region: 'PR',
    country: 'BR',
  },
}
