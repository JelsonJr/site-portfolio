<script setup lang="ts">
useHead({
  link: [{ rel: 'canonical', href: 'https://jelsonrodrigues.com.br/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Jelson Rodrigues',
        url: 'https://jelsonrodrigues.com.br/',
        image: 'https://jelsonrodrigues.com.br/foto-perfil.webp',
        jobTitle: 'Desenvolvedor Full Stack',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ponta Grossa',
          addressRegion: 'PR',
          addressCountry: 'BR',
        },
        sameAs: ['https://www.linkedin.com/in/jelsonrodrigues/', 'https://github.com/JelsonJr'],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <TechStrip />
    <ProjectsSection />
    <ExperienceSection />
    <ServicesSection />
    <TestimonialsSection />
    <ContactSection />
  </div>
</template>
