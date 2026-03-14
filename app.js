const pokedexContainer = document.getElementById('pokedexContainer');
const searchInput = document.getElementById('pokemonSearch');
const loader = document.getElementById('loader');
const modal = document.getElementById('pokemonModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');

let allPokemon = [];

// Color map for types
const typeColors = {
    fire: '#ff9c54',
    grass: '#63bb5b',
    water: '#4e90d5',
    bug: '#90c12c',
    normal: '#9099a1',
    poison: '#ab6ac8',
    electric: '#f3d23b',
    ground: '#d97746',
    fairy: '#ec8fe6',
    fighting: '#ce4069',
    psychic: '#f97176',
    rock: '#c7b78b',
    ghost: '#5269ac',
    ice: '#74cec0',
    dragon: '#0a6dc4'
};

const fetchPokemon = async () => {
    try {
        const promises = [];
        for (let i = 1; i <= 100; i++) {
            promises.push(fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then(res => res.json()));
        }

        allPokemon = await Promise.all(promises);
        loader.style.display = 'none';
        displayPokemon(allPokemon);
    } catch (error) {
        console.error("Error fetching Pokemon:", error);
        loader.innerHTML = '<p>Error al cargar el sistema...</p>';
    }
};

const displayPokemon = (pokemonArray) => {
    pokedexContainer.innerHTML = '';
    
    pokemonArray.forEach(pokemon => {
        const card = document.createElement('div');
        card.className = 'pokemon-card';
        card.innerHTML = `
            <span class="id">#${pokemon.id.toString().padStart(3, '0')}</span>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <h3>${pokemon.name}</h3>
            <div class="types">
                ${pokemon.types.map(t => `
                    <span class="type-badge" style="background-color: ${typeColors[t.type.name] || '#777'}">${t.type.name}</span>
                `).join('')}
            </div>
        `;
        card.addEventListener('click', () => showDetails(pokemon));
        pokedexContainer.appendChild(card);
    });
};

const showDetails = (pokemon) => {
    modalBody.innerHTML = `
        <div class="modal-header" style="text-align: center; margin-bottom: 2rem;">
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" style="width: 200px;" alt="${pokemon.name}">
            <h2 style="text-transform: capitalize; font-size: 2.5rem; margin: 1rem 0;">${pokemon.name}</h2>
            <div class="types" style="justify-content: center;">
                ${pokemon.types.map(t => `<span class="type-badge" style="background-color: ${typeColors[t.type.name] || '#777'}">${t.type.name}</span>`).join('')}
            </div>
        </div>
        <div class="stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="stat-item">
                <strong>Altura:</strong> ${pokemon.height / 10} m
            </div>
            <div class="stat-item">
                <strong>Peso:</strong> ${pokemon.weight / 10} kg
            </div>
            ${pokemon.stats.map(s => `
                <div class="stat-item" style="grid-column: 1 / -1;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span style="text-transform: capitalize;">${s.stat.name}</span>
                        <span>${s.base_stat}</span>
                    </div>
                    <div style="height: 8px; background: #334155; border-radius: 4px; overflow: hidden;">
                        <div style="width: ${Math.min(s.base_stat, 100)}%; height: 100%; background: var(--primary);"></div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    modal.style.display = 'block';
};

// Search filtering
searchInput.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = allPokemon.filter(p => p.name.includes(value));
    displayPokemon(filtered);
});

// Close modal
closeModal.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };

// Initialize
fetchPokemon();
