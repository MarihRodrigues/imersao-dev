let cardConteiner = document.querySelector('.card-container');
let searchInput = document.querySelector('#search-input');

let todosOsLivros = []; // Armazenará todos os livros do data.json

async function carregarLivros() {
    let resposta = await fetch('data.json');
    todosOsLivros = await resposta.json();
    renderizarCard(todosOsLivros); // Renderiza todos os livros inicialmente
}

function filtrarErenderizar() {
    const termoBuscado = searchInput.value.toLowerCase();
    const livrosFiltrados = todosOsLivros.filter(livro =>
        livro.nome.toLowerCase().includes(termoBuscado) ||
        livro.descricao.toLowerCase().includes(termoBuscado) ||
        (livro.autor && livro.autor.toLowerCase().includes(termoBuscado)) || // Garante que o autor existe
        (livro.tags && livro.tags.some(tag => tag.toLowerCase().includes(termoBuscado))) // Busca também nas tags
    );
    renderizarCard(livrosFiltrados);
}

function renderizarCard(livros) {
    cardConteiner.innerHTML = ''; // Limpa o container para evitar duplicatas
    for (let livro of livros) {
        let article = document.createElement('article');
        article.classList.add('card');
        article.innerHTML = `
        <img src="${livro.imagem}" alt="Capa do livro ${livro.nome}">
        <h2>${livro.nome}</h2>
        <p>${livro.descricao}</p>
        <p>Autor: ${livro.autor}</p>
        <p>Lançamento: ${livro.data_lancamento}</p>
        <div class="tags-container">
            ${livro.tags ? livro.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : ''}
        </div>
        <a href="${livro.link}" target="_blank">Saiba mais</a>`;

        cardConteiner.appendChild(article);
    }
}

searchInput.addEventListener('input', filtrarErenderizar);

carregarLivros(); // Chama a função para carregar os dados iniciais