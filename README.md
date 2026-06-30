# Catálogo Interativo de Pokémons

Projeto desenvolvido para a Avaliação Prática AP2, utilizando React, consumo de API REST, gerenciamento de estado e estilização moderna com Tailwind CSS.

## Descrição

A aplicação exibe uma lista de Pokémons obtidos através da PokeAPI. O usuário pode buscar Pokémons pelo nome e clicar em um card para visualizar detalhes como altura, peso e tipo.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS
- PokeAPI

## API utilizada

API: PokeAPI

Endpoint principal:

```txt
https://pokeapi.co/api/v2/pokemon?limit=24
```

Endpoint de detalhes:

```txt
https://pokeapi.co/api/v2/pokemon/{id}
```

## Funcionalidades

- Listagem de Pokémons
- Busca por nome
- Cards reutilizáveis com props
- Seleção de Pokémon
- Exibição de detalhes do item selecionado
- Formulário controlado
- Custom hook `useFetch`
- Consumo de API com `useEffect`
- Gerenciamento de estado com `useState`
- Estilização responsiva com Tailwind CSS

## Estrutura do projeto

```txt
src/
├── components/
│   ├── ItemCard.jsx
│   ├── ItemList.jsx
│   ├── SearchForm.jsx
│   ├── ItemDetails.jsx
│   └── LoadingSpinner.jsx
├── hooks/
│   └── useFetch.js
├── pages/
│   └── Home.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Execute o projeto:

```bash
npm run dev
```

3. Acesse no navegador:

```txt
http://localhost:5173
```

## Observação

A pasta `node_modules` não deve ser enviada para o GitHub ou compactada para entrega.
