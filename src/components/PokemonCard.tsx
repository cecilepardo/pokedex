// interface Pokemon {
// 	name: string;
// 	imgSrc?: string;
// }
// interface PokemonCard {
//   pokemon: Pokemon
// }
interface PokemonCard {
  pokemon: {
    name: string; 
    imgSrc?: string;}
}
function PokemonCard({ pokemon }: PokemonCard) {
	return (
		<figure>
			{pokemon.imgSrc ? (
				<img src={pokemon.imgSrc} alt={`Ce Pokemon est ${pokemon.name}.`} />
			) : (
				<p>???</p>
			)}
			<figcaption>{pokemon.name}</figcaption>
		</figure>
	);
}

export default PokemonCard;
