import { useParams, useNavigate} from 'react-router-dom'
import pokemonService from '../service/pokemon'
import { useState, useEffect } from 'react'

const PokemonInfo = () => {
  const { id } = useParams()
  const [pokemon, setPokemon] = useState(null)
  useEffect(() => {
 pokemonService
    .getPokemonById(id)
    .then(data => setPokemon(data))
}, [id])

const navigate = useNavigate()

if (!pokemon)
  return null
  return (
    <div>
      <h1>Pokemon Info</h1>
      <button onClick={()=> navigate('/')}>back</button>
      <p>{pokemon.name}</p>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />

      <p>Height: {pokemon.height}</p>
      <p>Weight: {pokemon.weight}</p>
      <div>Types: {pokemon.types.map(t => <p key={t.type.name}>{t.type.name}</p>)}</div>

    </div>
  )
}


export default PokemonInfo