const API_URL = "https://dragonball-api.com/api/characters";
const charactersContainer = document.getElementById("characters");

async function getCharacters() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        data.items.forEach(character => {
            const card = document.createElement("div");
            card.classList.add("character-card");

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">
                <h3>${character.name}</h3>
            `;

            // 
            card.addEventListener("click", () => {
                window.location.href = `detail.html?id=${character.id}`;
            });

            charactersContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Error al obtener personajes:", error);
    }
}

// Ejecutar al cargar la página
getCharacters();

