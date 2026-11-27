# padariadoleo

# Padaria do Leo

Site de uma padaria artesanal, criado como projeto final da disciplina de front-end do curso de Análise e Desenvolvimento de Sistemas.

**Site no ar:** https://leozaosouzasilva-source.github.io/padariadoleo/

**Autor:** Leonardo de Souza Silva

## Sobre o projeto

A Padaria do Leo é um site de apresentação e encomendas. O visual vem do protótipo que fiz no Figma, com o leão de chapéu de padeiro como mascote, a fonte Playfair Display e uma paleta de marrom, creme e dourado.

O site foi feito apenas com HTML, CSS e JavaScript, sem bibliotecas ou frameworks.

## Funcionalidades

- **Tela de abertura:** logo do leão piscando antes do site aparecer. Ela some quando a página termina de carregar (mínimo de 3 segundos e máximo de 10).
- **Menu responsivo:** no celular o menu vira um botão que abre e fecha.
- **Filtro do cardápio:** mostra todos os produtos ou só pães, doces ou bebidas.
- **Pedido:** adiciona e remove itens, soma o total e guarda tudo no navegador (`localStorage`), então o pedido continua se a página for atualizada.
- **Formulário de encomenda:** valida nome, telefone, data e detalhes, mostrando a mensagem de erro de cada campo.
- **Layout responsivo:** a grade do cardápio se adapta ao tamanho da tela, do computador ao celular.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da página com tags semânticas |
| CSS3 | Variáveis, flexbox, grid, media queries e animações |
| JavaScript | Menu, filtro, pedido, formulário e tela de abertura |
| SVG | Logo do mascote, com versão animada |
| GitHub Pages | Hospedagem do site |

## Estrutura de pastas

```
padariadoleo/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    ├── logo.svg
    └── logo-animado.svg
```

## Como executar

1. Baixe ou clone o repositório:
   ```
   git clone https://github.com/leozaosouzasilva-source/padariadoleo.git
   ```
2. Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

## Como o código está organizado

- **`index.html`** monta a estrutura e dá nome aos elementos com `id`, `class` e atributos `data-*`.
- **`css/style.css`** guarda as cores em variáveis no `:root` e organiza o estilo em blocos (cabeçalho, botões, cardápio, pedido, formulário, tela de abertura e responsivo).
- **`js/script.js`** usa os mesmos nomes do HTML para dar comportamento: menu, filtro, pedido, validação do formulário e tela de abertura.

## Autor

Leonardo de Souza Silva, estudante de Análise e Desenvolvimento de Sistemas.
