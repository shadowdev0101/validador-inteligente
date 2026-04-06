# Validador Inteligente

Aplicacao web desenvolvida com `Next.js` para servir como base do projeto Validador Inteligente, com interface moderna, visual cyberpunk e estrutura pronta para evoluir com validacoes automatizadas e fluxos inteligentes.

## Acesso

Projeto online:
`https://validador-inteligente.vercel.app`

Repositorio:
`https://github.com/shadowdev0101/validador-inteligente`

## Stack utilizada

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `Radix UI`
- `Lucide React`
- `Vercel Analytics`

## Estrutura atual

O projeto atualmente possui:

- tela inicial com identidade visual personalizada
- secoes de apresentacao, habilidades, projetos e contato
- componentes reutilizaveis em `components/ui`
- endpoint de envio em `app/api/send-email/route.ts`
- base preparada para receber a logica principal do produto

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois, acesse `http://localhost:3000`.

## Scripts

- `npm run dev`: inicia o ambiente de desenvolvimento
- `npm run build`: gera a build de producao
- `npm run start`: inicia a aplicacao em modo de producao
- `npm run lint`: executa a verificacao de lint

## Estrutura de pastas

```text
app/          rotas e layout da aplicacao
components/   secoes, efeitos visuais e componentes reutilizaveis
hooks/        hooks customizados
lib/          utilitarios
public/       arquivos estaticos
styles/       estilos globais adicionais
```

## Proximos passos

- conectar a interface ao fluxo real de validacao
- adicionar regras inteligentes para analise de dados
- exibir resultados, correcoes e sugestoes de forma clara
- ampliar a documentacao conforme novas funcionalidades forem entrando

## Autor

Gustavo Melo Silva

- GitHub: `https://github.com/shadowdev0101`
- LinkedIn: `https://www.linkedin.com/in/gustavo-software-br`
