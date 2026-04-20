let input = document.getElementById('input-busca');
let buscar = document.getElementById('btn-buscar');
let containerFilmes = document.getElementById('container-filmes');



buscar.addEventListener('click', async function() {
    try {
        let valorBusca = input.value;
        let resposta = await fetch(`https://www.omdbapi.com/?s=${valorBusca}&apikey=6afeda2d`);
        let dados = await resposta.json();

        //validação para verificar se o valor de busca é vazio, caso seja, exibir um alerta para o usuário e sair da função
        if (!valorBusca) {
            alert('Por favor, digite um título de filme para buscar.');
            return; //esse return serve para sair da função caso o valor de busca seja vazio, evitando que a requisição seja feita sem um título de filme válido
        }

        //validação para verificar se a resposta da API é válida, caso não seja, exibir um alerta para o usuário e sair da função
        if (dados.Response === "False") {
            alert('Nenhum filme encontrado. Por favor, tente novamente com outro título.');
            return; //esse return serve para sair da função caso a resposta da API seja inválida, evitando que o código continue a ser executado e tente acessar dados que não existem, o que causaria um erro
        } 

        /* todas as informações dos filmes encontrados estão no array Search, então podemos usar o map para extrair as informações que queremos, como o título, o poster, o ano, o imdbID e o tipo do filme
        console.log(dados.Search.map(filme => filme.Title));
        console.log(dados.Search.map(filme => filme.Poster));
        console.log(dados.Search.map(filme => filme.Year));
        console.log(dados.Search.map(filme => filme.imdbID));
        console.log(dados.Search.map(filme => filme.Type));
         */
        containerFilmes.innerHTML = '';
        dados.Search.forEach(filme => { // para cada filme encontrado, criar um elemento div e adicionar ao container
            //forEach serve para percorrer cada elemento do array e executar uma função para cada um deles, sem retornar um novo array como o map
            let divFilme = document.createElement('div');
            divFilme.classList.add('card'); //adiciona a classe filme para a div criada
            divFilme.innerHTML = ` 
                <img src="${filme.Poster}" alt="${filme.Title}">
                <div class="card-info">
                    <h3>${filme.Title}</h3>
                    <span>${filme.Year}</span>
                </div>
            `;
            containerFilmes.appendChild(divFilme);
        });
    } catch (error) {
        console.error('Erro ao buscar filmes:', error);
    }
    
})

input.addEventListener('keydown', function(event) { //input por que é quem recebe o evento de teclado.
    if (event.key === 'Enter') {
        buscar.click(); //simula um clique no botão de busca quando a tecla Enter é pressionada, permitindo que o usuário inicie a busca sem precisar clicar no botão
    }
});