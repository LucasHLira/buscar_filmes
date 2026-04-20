# 🎬 Busca de Filmes

Aplicação web simples para buscar filmes utilizando a API pública da OMDb. O usuário digita o nome de um filme e recebe uma lista com título, imagem (poster) e ano de lançamento.

## 🚀 Funcionalidades

* 🔎 Busca de filmes por nome
* 🎥 Exibição de resultados com:

  * Poster do filme
  * Título
  * Ano de lançamento
* ⌨️ Busca ao pressionar **Enter**
* ⚠️ Tratamento de erros:

  * Campo vazio
  * Nenhum resultado encontrado
  * Falha na requisição

## 🛠️ Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* API: OMDb (Open Movie Database)

## 📂 Estrutura do projeto

```
📁 projeto
 ├── index.html   # Estrutura da aplicação
 └── app.js       # Lógica de busca e manipulação da API
```

## Link para vizualização

https://lucashlira.github.io/buscar_filmes/

## ▶️ Como executar

1. Clone o repositório ou baixe os arquivos
2. Abra o arquivo `index.html` no navegador

> Não é necessário instalar dependências.

## 🔑 API utilizada

A aplicação utiliza a API da OMDb:

```
https://www.omdbapi.com/
```

A chave usada está diretamente no código (`app.js`).

## ⚙️ Como funciona

1. O usuário digita o nome do filme no input
2. Ao clicar em "Buscar" (ou pressionar Enter):

   * Uma requisição é feita para a API
   * Os dados retornados são convertidos em JSON
3. Os resultados são renderizados dinamicamente na tela

## 📌 Melhorias futuras

* Paginação de resultados
* Loading (indicador de carregamento)
* Exibição de mais detalhes do filme
* Melhor tratamento de erros visuais (em vez de `alert`)
* Responsividade aprimorada

## 📄 Licença

Este projeto é livre para uso e aprendizado.
