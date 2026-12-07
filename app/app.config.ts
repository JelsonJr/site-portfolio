export default defineAppConfig({
  site: {
    name: 'Jelson Rodrigues',
    role: 'Desenvolvedor Full Stack',
    location: 'Ponta Grossa, PR · remoto',
    email: 'jelson.rodrigues.junior@gmail.com',
    whatsapp: '+55 42 99136-1180',
    resume: '/curriculo-jelson-rodrigues.pdf',
    photo: '/foto-perfil.webp',
    shareImage: '/og-image.jpg',
    available: true,
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/jelsonrodrigues/',
    github: 'https://github.com/JelsonJr',
  },
  form: { endpoint: '' },
  navigation: [
    { label: 'Projetos', to: '/#projetos' },
    { label: 'Experiência', to: '/#experiencia' },
    { label: 'Serviços', to: '/#servicos' },
  ],
})
