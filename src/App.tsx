import { useState } from "react";
import { useEffect } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import PokemonCard from "./components/PokemonCard";

function App() {
	const [pokemonName, setPokemonName] = useState("bulbasaur");
	useEffect(() => {
		alert("hello pokemon trainer :)");
	}, []);

	const pokemonList = [
		{
			name: "bulbasaur",
			imgSrc:
				"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
		},
		{
			name: "charmander",
			imgSrc:
				"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
		},
		{
			name: "squirtle",
			imgSrc:
				"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
		},
		{
			name: "pikachu",
			imgSrc:
				"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
		},
		{
			name: "mew",
		},
	];
	const selectedPokemon = pokemonList.find(
		(pokemon) => pokemon.name === pokemonName,
	);
	if (selectedPokemon == null) {
		throw new Error("Invalid pokemon name");
	}

	return (
		<div>
			<NavBar pokemonList={pokemonList} setPokemonName={setPokemonName} />

			<PokemonCard pokemon={selectedPokemon} />
		</div>
	);
}

export default App;
