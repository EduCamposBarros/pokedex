const pokemonName  = document.querySelector('.pokemonName');
const pokemonNumber  = document.querySelector('.pokemonNumber');
const pokemonImage  = document.querySelector('.pokemonImage');

const searchForm  = document.querySelector('.searchForm');
const searchInput  = document.querySelector('.searchInput');
const prevButton  = document.querySelector('.prevButton');
const nextButton  = document.querySelector('.nextButton');

let  searchPokemon  = 1;


const  fetchPokemon  = async (pokemon)  =>  {
    const apiResponse  = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

    if(apiResponse.status  === 200){
    const data  = await apiResponse.json();
    return data;
    }
}

const renderPokemon  = async (pokemon)  =>  {

    pokemonName.innerHTML  = 'Loading...';
    pokemonNumber.innerHTML  = '';
    const data  = await fetchPokemon(pokemon);

    if(data){
        pokemonImage.style.display  = 'block';
        pokemonName.innerHTML  = data.name;
        pokemonNumber.innerHTML  = data.id;
        pokemonImage.src  = data['sprites']['versions']['generation-v']['black-white']['animated']['front_default'];

        searchInput.value = '';
        searchPokemon  = data.id;
    } else{
        pokemonImage.style.display  = 'none';
        pokemonName.innerHTML  = 'Not Found';
        pokemonNumber.innerHTML  = '';
    }
}

searchForm.addEventListener('submit', (event)  =>  {
    event.preventDefault();
    
    renderPokemon(searchInput.value.toLowerCase());

});

prevButton.addEventListener('click', ()  =>  { 
    searchPokemon -= 1;
    if(searchPokemon  <  1){
        searchPokemon  =  1;
    }
    renderPokemon(searchPokemon);
});

nextButton.addEventListener('click', ()  =>  { 
    searchPokemon += 1;
    renderPokemon(searchPokemon);
});
renderPokemon(searchPokemon);