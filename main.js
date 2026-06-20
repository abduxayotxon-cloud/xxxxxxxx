const cardContainer = document.querySelector('#cards');
const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const sortSelect = document.getElementById('sortSelect');
const searchBtn = document.getElementById('searchBtn');

function renderPokemons() {
    const searchText = searchInput.value.toLowerCase();
    const selectedType = typeFilter.value;
    const sortValue = sortSelect.value;

    let filtered = pokemons.filter(pokemon => {
        const matchName = pokemon.name.toLowerCase().includes(searchText);
        const matchType = selectedType === 'all' || pokemon.type.map(t => t.toLowerCase()).includes(selectedType);
        return matchName && matchType;
    });

    filtered.sort((a, b) => {
        if (sortValue === 'id-asc') return a.id - b.id;
        if (sortValue === 'id-desc') return b.id - a.id;
        if (sortValue === 'name-asc') return a.name.localeCompare(b.name);
        if (sortValue === 'name-desc') return b.name.localeCompare(a.name);
        return 0;
    });

    cardContainer.innerHTML = filtered
        .map(pokemon => `
            <div class="card">
                <span class="card-id">#${pokemon.num}</span>
                <h2>${pokemon.name}</h2>
                <img src="${pokemon.img}" alt="${pokemon.name}" />
                <div class="type">${pokemon.type.join(' ')}</div>
                <p><strong>Candy count:</strong> ${pokemon.candy_count ?? 'N/A'}</p>
                <p><strong>Weight:</strong> ${pokemon.weight}</p>
                <p class="weaknesses">${pokemon.weaknesses.join(' ')}</p>
                <div class="spawn-time">${pokemon.spawn_time}</div>
            </div>
        `)
        .join('');
}

searchBtn.addEventListener('click', renderPokemons);
searchInput.addEventListener('input', renderPokemons);
typeFilter.addEventListener('change', renderPokemons);
sortSelect.addEventListener('change', renderPokemons);

renderPokemons();