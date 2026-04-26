let listaPersonagens = [];

// URL da API
const API_URL = "https://rickandmortyapi.com/api/character";

// Seleciona o container dos cards
const cardsContainer = document.getElementById("cards-container");

// Função para buscar os dados da API
function buscarPersonagens() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            listaPersonagens = data.results; // salva no array
            criarCards(listaPersonagens);
        })
        .catch(error => {
            console.error("Erro ao buscar dados da API:", error);
        });
}


// Função para criar os cards dinamicamente
function criarCards(personagens) {
    cardsContainer.innerHTML = ""; // limpa os cards

    personagens.forEach(personagem => {
        const card = document.createElement("div");
        card.classList.add("card");

        const imagem = document.createElement("img");
        imagem.src = personagem.image;
        imagem.alt = personagem.name;

        const cardContent = document.createElement("div");
        cardContent.classList.add("card-content");

        const nome = document.createElement("h3");
        nome.textContent = personagem.name;

        const status = document.createElement("p");
        status.textContent = "Status: " + personagem.status;

        const especie = document.createElement("p");
        especie.textContent = "Espécie: " + personagem.species;

        cardContent.appendChild(nome);
        cardContent.appendChild(status);
        cardContent.appendChild(especie);

        card.appendChild(imagem);
        card.appendChild(cardContent);

        cardsContainer.appendChild(card);
    });
}

// Chamada inicial
buscarPersonagens();

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    const textoDigitado = searchInput.value.toLowerCase();

    const personagensFiltrados = listaPersonagens.filter(personagem =>
        personagem.name.toLowerCase().includes(textoDigitado)
    );

    criarCards(personagensFiltrados);
});