# Jelson Rodrigues — portfólio

[![Deploy](https://github.com/JelsonJr/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/JelsonJr/portfolio/actions/workflows/deploy.yml)

Meu site pessoal: projetos, experiência profissional e serviços de desenvolvimento freelance.

**[jelsonrodrigues.com.br](https://jelsonrodrigues.com.br)**

![Página inicial do portfólio](public/screenshot.webp)

## Sobre o projeto

É um site estático em Nuxt 4, sem backend. A seção de projetos é alimentada pelo próprio GitHub: durante o build,
um script busca os meus repositórios públicos marcados com o tópico `portfolio` e combina os dados da API com uma
curadoria em JSON (título, resumo, stack e ordem). Como o site é gerado de novo todos os dias, um repositório passa a
aparecer no portfólio só de receber o tópico.

## Decisões técnicas

- **Geração estática.** `nuxt generate` produz o HTML de todas as páginas, inclusive a 404. Nada roda no servidor.
- **Projetos vindos do GitHub.** [`scripts/fetch-github.ts`](scripts/fetch-github.ts) roda antes do build com o
  Node 24 executando TypeScript direto, sem etapa de compilação. Ele ignora forks e repositórios arquivados e, se a
  API falhar, reaproveita a última resposta salva em vez de quebrar o deploy.
- **CSS sem framework.** Estilos escritos à mão em BEM, apoiados em tokens de design (cores, tipografia,
  espaçamentos) definidos como variáveis CSS. O tema escuro só troca os valores dos tokens.
- **Tema claro e escuro.** Segue a preferência do sistema e guarda a escolha do visitante, sem piscar na carga e
  sem divergência de hidratação.
- **Acessibilidade.** Contraste mínimo de 4.5:1 nos dois temas, navegação completa por teclado, link para pular ao
  conteúdo, áreas de toque de 44px e respeito a `prefers-reduced-motion`.
- **SEO.** Sitemap, `robots.txt`, URL canônica, Open Graph e dados estruturados (`WebSite` e `Person`) gerados no
  build.
- **Desempenho.** Fontes servidas pelo próprio domínio, imagens em WebP e cache longo para os arquivos com hash.
- **Formulário de contato.** Envia JSON para um endpoint configurável ou, sem ele, abre o e-mail já preenchido. Um
  campo invisível barra envios automáticos.
- **Conteúdo separado do código.** Os textos ficam em [`data/content.ts`](data/content.ts) e a configuração em
  [`app/app.config.ts`](app/app.config.ts); os componentes só exibem.
- **Qualidade.** TypeScript estrito (incluindo o script de build), ESLint e Prettier. O CI roda `npm audit` e o lint
  antes de publicar.

## Stack

- Nuxt 4, Vue 3 e TypeScript
- CSS puro com variáveis
- `@nuxtjs/color-mode`, `@nuxt/fonts`, `@nuxtjs/sitemap` e `@nuxt/eslint`
- GitHub Actions e Hostinger

## Deploy

O workflow [`deploy.yml`](.github/workflows/deploy.yml) roda a cada push na `main`, uma vez por dia e sob demanda.
Ele instala as dependências, audita, faz o lint e gera o site, e publica o resultado como um commit no branch
`deploy`. A Hostinger acompanha esse branch pela integração com Git, então nenhuma credencial do servidor fica no
GitHub.

## Rodando localmente

Requisito: Node 24 ou superior.

```bash
npm install
npm run dev
```

| Comando             | O que faz                                                        |
| ------------------- | ---------------------------------------------------------------- |
| `npm run dev`       | busca os repositórios e sobe o servidor de desenvolvimento       |
| `npm run generate`  | busca os repositórios e gera o site estático em `.output/public` |
| `npm run preview`   | serve a versão gerada                                            |
| `npm run lint`      | ESLint                                                           |
| `npm run typecheck` | checagem de tipos                                                |

O `npm run generate` precisa de `NUXT_SITE_URL`, usada no sitemap e nas URLs canônicas. `GITHUB_TOKEN` é opcional e
só aumenta o limite de requisições à API do GitHub. As duas variáveis estão em [`.env.example`](.env.example).

## Estrutura

```
app/
  components/   layout/, home/ (uma seção por componente) e ui/
  composables/  useProjects, useContactLinks, useSiteHead
  assets/css/   tokens de design e estilos globais
  pages/        página inicial
  error.vue     página 404
data/
  content.ts    textos do site
  projects.json curadoria dos projetos
scripts/        busca dos repositórios no build
server/routes/  robots.txt gerado no build
public/         foto, currículo, ícones e imagem de compartilhamento
```

## Licença

O código está sob a licença [MIT](LICENSE). Os textos, a foto e o currículo são do autor e não fazem parte dessa
licença.
