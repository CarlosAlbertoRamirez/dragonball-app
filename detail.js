// Obtener el ID del personaje desde la URL
const params = new URLSearchParams(window.location.search);
const characterId = params.get("id");

const API_URL = `https://dragonball-api.com/api/characters/${characterId}`;
const characterDetailContainer = document.getElementById("character-detail");

async function getCharacterDetail() {
    try {
        const response = await fetch(API_URL);
        const character = await response.json();

        characterDetailContainer.innerHTML = `
            <div class="character-card">
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p><strong>Ki:</strong> ${character.ki}</p>
                <p>${character.description}</p>
            </div>
        `;
    } catch (error) {
        console.error("Error al obtener el personaje:", error);
        characterDetailContainer.innerHTML = "<p>Error al cargar el personaje.</p>";
    }
}

// Ejecutar al cargar la página
getCharacterDetail();
