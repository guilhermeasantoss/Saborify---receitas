# Saborify

## Visão geral
Saborify é um projeto de site estático focado em gastronomia, receitas e experiência de usuário responsiva. Foi construído com HTML, CSS, JavaScript e Bootstrap para criar uma navegação simples entre páginas, carrossel de imagens e um sistema de receitas dinâmico.

## Páginas principais
- `index.html`
  - Página inicial com apresentação, missão, visão, valores e carrossel de imagens.
  - Menu de navegação para `receitas.html` e `login.html`.
  - Rodapé com links para redes sociais e informações de contato.

- `receitas.html`
  - Lista de receitas divididas em abas `Doces` e `Salgados`.
  - Conteúdo carregado dinamicamente por `receitas.js`.
  - Responsivo para dispositivos maiores e menores.

- `login.html`
  - Formulário de login com campos de e-mail e senha.
  - Botões de acesso social (Google, Facebook, X) apenas como interface visual.
  - Navegação para outras páginas do site.

- `doces.html` e `salgados.html`
  - Páginas provavelmente destinadas à exibição de receitas específicas ou categorias.
  - Complementam a navegação do site.

## Arquivos de estilo
- `style.css`
  - Estilos globais e layout principal do site.
- `receitas.css`
  - Estilos específicos para a página de receitas.
- `login.css`
  - Estilos do formulário de login.
- `doces.css`
  - Estilos possivelmente usados para a página de doces.

## JavaScript
- `receitas.js`
  - Contém dados das receitas, incluindo ingredientes, preparo e informações de tempo.
  - Renderiza cards de receita dinamicamente na página de receitas.
  - Suporta alternância entre abas de `doces` e `salgados`.
  - Utiliza `localStorage` para salvar receitas favoritas e melhorar a experiência do usuário.

## Recursos extras
- Carrossel de imagens usando Bootstrap 5.
- Menu responsivo com versão desktop e navbar móvel.
- Links de redes sociais no rodapé.
- Conteúdo voltado para gastronomia e culinária, com foco em receitas caseiras e diversidade de sabores.

## Como usar
1. Abra `index.html` no navegador.
2. Navegue entre as páginas usando o menu superior.
3. Acesse `receitas.html` para ver receitas carregadas dinamicamente.
4. Veja `login.html` para a interface de acesso.

## Tecnologias utilizadas
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

## Observações
- O projeto é estático e não possui backend.
- A página de login não realiza autenticação real; é apenas um protótipo visual.
- As imagens e ícones são carregados localmente e via URLs externas.
