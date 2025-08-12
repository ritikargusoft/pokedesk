document.getElementById('searchBtn').addEventListener('click', getPokemon);
document.getElementById('searchName').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        getPokemon();
    }
    });


   async function getPokemon() {
    const searchInput = document.getElementById('searchName');
    const pokemonName = searchInput.value.trim().toLowerCase();
    const errorElement = document.getElementById('error');
    const statsContainer = document.getElementById('stats');


    if (!pokemonName) {
        errorElement.textContent = "Please enter a Pokémon name!";
        errorElement.style.display = "block";
        statsContainer.style.display = "none";
        return;
    }


    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);


        if (!response.ok) {
            throw new Error('Pokémon not found!');
        }


        const data = await response.json();
        displayPokemon(data);
        errorElement.style.display = "none";
        statsContainer.style.display = "block";
        } catch (error) {
            console.error(error);
            errorElement.textContent = error.message;
            errorElement.style.display = "block";
            statsContainer.style.display = "none";
                    }
                }            


function displayPokemon(pokemon) {
    const imgElement = document.getElementById('pokemonImg');
    const nameElement = document.getElementById('pokemonName');
    const typeElement = document.getElementById('pokemonType');
    const defaultScreen = document.querySelector('.default-screen');
    const statsContainer = document.getElementById('stats');


    imgElement.src = pokemon.sprites.front_default;
    imgElement.style.display = "block";
    defaultScreen.style.display = "none";


    const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    nameElement.textContent = pokemonName;


    const types = pokemon.types.map(type => type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1));
    typeElement.textContent = types.join(" / ");


    document.getElementById('hp').textContent = pokemon.stats[0].base_stat;
    document.getElementById('attack').textContent = pokemon.stats[1].base_stat;
    document.getElementById('defense').textContent = pokemon.stats[2].base_stat;
    document.getElementById('speed').textContent = pokemon.stats[5].base_stat;
}


function resetDisplay() {
    const imgElement = document.getElementById('pokemonImg');
    const nameElement = document.getElementById('pokemonName');
    const typeElement = document.getElementById('pokemonType');
    const defaultScreen = document.querySelector('.default-screen');


    imgElement.style.display = "none";
    defaultScreen.style.display = "block";
    nameElement.textContent = "-";
    typeElement.textContent = "-";
}


document.getElementById('searchName').value = 'pikachu';
getPokemon();
               