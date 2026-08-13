# Guitarra Store (React + Vite)

Versão em React do site estático (`../index.html`, `home.html`, `caio.html`, etc.), usando React Router para navegar entre as páginas. Feito para simular um deploy na Vercel.

## Páginas

- `/` — splash de entrada com a guitarra animada, redireciona para `/home` após 3s
- `/home` — página inicial
- `/caio` — página do Caio
- `/vitor` — página do Vitor
- `/apartdado` — página do apartamento
- `/guitarra` — página de venda da guitarra
- `/faq` — perguntas frequentes

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy na Vercel

1. Suba esta pasta (`site-react`) para um repositório no GitHub (ou use `vercel --cwd site-react` via CLI).
2. Na Vercel, importe o repositório — o framework Vite é detectado automaticamente (build command `npm run build`, output `dist`).
3. O arquivo `vercel.json` já configura o rewrite necessário para as rotas do React Router funcionarem em produção.
