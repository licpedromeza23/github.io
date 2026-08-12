const url = 'https://pokeapi.co/api/v2/pokemon/';
const searchInput = document.getElementById('search');
const pokedexContainer = document.getElementById('pokedex');

//fucion para mostrar errores
  function showError(message){
        pokedexContainer.innerHTML=`<p class="error">${message}</p>`;
        }

async function searchPokemon() {
    const searchedPokemon = searchInput.value.toLowerCase();
    try {
        const response = await fetch(url + searchedPokemon);
        if (!response.ok){
            showError (`No se encuentra el Pokemon llamado "${searchedPokemon}"`);
            return;
        }
    const data = await response.json();

    //mostrar el contenido del json en el html
    pokedexContainer.innerHTML=
     `
     <h2>${data.name.toUpperCase()}</h2>
     <img src="${data.sprites.front_default}" alt="${data.name}">
     <p>Número: ${data.id}</p>
    <p>Altura: ${data.height}</p>
    <p>Peso: ${data.weight}</p>
     `;    
    }
    
    catch(error){
        showError('Há ocurrido un error al buscar el Pokemon');
        console.error(error);
    }
}
  
    
document.querySelector('button').addEventListener('click',searchPokemon);
