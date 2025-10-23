interface Pokemon {
	name: string;
	imgSrc?: string;
}

interface NavBarProps {
	pokemonList: Pokemon[];
	setPokemonName: (name: string) => void;
}

function NavBar({ pokemonList, setPokemonName }: NavBarProps) {
	return (
		<nav>
			{pokemonList.map((pokemon) => (
				<button
					key={pokemon.name}
					type="button"
					onClick={() => {
						setPokemonName(pokemon.name);
						if (pokemon.name === "pikachu") {
							alert("pika pikachu!!!");
						}
					}}
				>
					{pokemon.name}
				</button>
			))}
		</nav>
	);
}

export default NavBar;
