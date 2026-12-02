# App Multi-páginas com React Router + Tailwind

Atividade de React sobre rotas, `NavLink`, `Outlet` e `useParams`.

Link do repositório: _(colocar aqui o link do GitHub)_

## Como rodar

```bash
npm install
npm run dev
```

O `react-router-dom` já está no `package.json`. Num projeto novo, a instalação é `npm install react-router-dom`.

## O que tem no projeto

- **Parte 1 - Configuração:** o `BrowserRouter` envolve o app em `src/main.jsx`, e as `Routes` e `Route` ficam em `src/App.jsx`.
- **Parte 2 - Páginas e layout:** `Home`, `Listagem` e `Detalhes`. O `Layout` tem a `NavBar` fixa no topo, o `<Outlet />` onde as páginas aparecem e um rodapé. A `NavBar` usa `NavLink` e muda o estilo do link da rota atual. O Tailwind deixa tudo responsivo (a navbar empilha no celular e a listagem muda de 1 para 3 colunas).
- **Parte 3 - Rota dinâmica:** `/item/:id`. Em `Detalhes.jsx`, o `useParams` pega o id da URL, mostra na tela e usa para achar o produto.

## Parte 4 - Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA com React Router?**

No HTML tradicional cada página é um arquivo `.html` diferente. Quando clicamos num link, o navegador faz uma nova requisição ao servidor, baixa o arquivo e **recarrega a página inteira**, com CSS, JavaScript e tudo, e o estado da página anterior se perde.

Numa SPA existe um único `index.html`. O React Router intercepta o clique no link, muda a URL pela History API e renderiza o componente da rota correspondente, **sem pedir uma página nova ao servidor e sem recarregar**. Só a parte que muda é atualizada, então a navegação fica mais rápida e fluida, e o estado do app é mantido. Em compensação, ao entrar direto numa URL como `/item/3`, o servidor precisa devolver o `index.html` para o React Router tratar a rota, e o SEO exige mais cuidado.
