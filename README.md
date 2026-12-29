# AF Academia

Aplicação web da AF Academia desenvolvida com Nuxt 4 e Vue 3.

O projeto apresenta os cursos, áreas de formação, informações institucionais, notícias, galeria e contactos da academia.

## Tecnologias

- Nuxt 4
- Vue 3
- Vue Router
- CSS personalizado
- TypeScript

## Pré-requisitos

- Node.js 20 ou superior
- npm

## Instalação

No diretório do projeto:

```powershell
npm install
```

## Desenvolvimento

Inicie o servidor local:

```powershell
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Build de produção

Gere a build de produção:

```powershell
npm run build
```

Pré-visualize o resultado:

```powershell
npm run preview
```

## Estrutura

```text
app/
  app.vue              # Estrutura global da aplicação
  assets/
    css/               # Estilos gerais e fontes
    icons/             # Ícones do tema
    logos/             # Logótipos
  components/
    CourseCard.vue     # Cartão e detalhe de curso
    ContactForm.vue    # Formulário de contacto
    SiteHeader.vue     # Cabeçalho e navegação
    SiteFooter.vue     # Rodapé e contactos
  data/
    courses.ts         # Dados do catálogo de cursos
  pages/               # Páginas e rotas Nuxt
public/
  fonts/               # Famílias tipográficas
  images/courses/      # Imagens dos cursos e da galeria
```

## Rotas principais

| Rota | Página |
| --- | --- |
| `/` | Página inicial |
| `/formacoes` | Catálogo detalhado |
| `/sobre-nos` | Informação institucional |
| `/galeria` | Galeria de imagens |
| `/noticias-e-novidades` | Notícias e artigos |
| `/contactos` | Localização e contactos |

## Catálogo de cursos

Os cursos são mantidos em [app/data/courses.ts](app/data/courses.ts).

Cada curso pode conter:

- título e slug
- área
- duração
- formato/modalidade
- investimento
- imagem e posicionamento
- descrição e lista de conteúdos
- local
- público-alvo

## Estilos

Os estilos globais estão em [app/assets/css/main.css](app/assets/css/main.css).

As fontes são definidas em [app/assets/css/fonts.css](app/assets/css/fonts.css) e utilizam os ficheiros colocados em `public/fonts`.

## Dados e conteúdo

O catálogo utilizado pela interface é atualmente estático e definido em TypeScript. Para integrar um backend, substitua o ficheiro de dados por uma consulta à API, REST, base de dados ou CMS.

O formulário de contacto demonstra o estado de submissão no frontend. O envio real requer uma API, serviço de e-mail ou integração posterior.
