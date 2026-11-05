import { useParams, useNavigate } from 'react-router-dom'
import pokemonService from '../service/pokemon'
import { useState, useEffect } from 'react'
import styled from 'styled-components'

const Page = styled.div`
  max-width: 480px;
  margin: 0 auto;
  padding: 24px;

  button {
    background: none;
    color: var(--text-color);
    border: 1px solid var(--muted-border);
    border-radius: 6px;
    padding: 6px 14px;
    cursor: pointer;
    transition: background 0.2s;
  }

  button:hover {
    background: var(--hover-background);
  }

  img {
    display: block;
    width: 160px;
    height: 160px;
    margin: 16px auto;
    image-rendering: pixelated;
  }
`

const Card = styled.div`
  margin-top: 16px;
  background: var(--surface-background);
  border-radius: 16px;
  box-shadow: 0 2px 10px var(--shadow-color);
  padding: 24px;
  text-align: center;
`

const Name = styled.p`
  font-size: 1.8rem;
  font-weight: bold;
  text-transform: capitalize;
  margin: 0;
`

const Stat = styled.p`
  display: flex;
  justify-content: space-between;
  margin: 0;
  padding: 8px 0;
  border-bottom: 1px solid var(--muted-border);
  text-align: left;

  &:last-child {
    border-bottom: none;
  }
`

const Types = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
`

const TypeTag = styled.p`
  margin: 0;
  padding: 4px 12px;
  border-radius: 999px;
  background: #ffe3ec;
  color: #a61e4d;
  text-transform: capitalize;
  font-size: 14px;
`

const PokemonInfo = () => {
  const { id, name } = useParams()
  const [pokemon, setPokemon] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let cancelled = false

    const request = name
      ? pokemonService.getPokemonByName(name)
      : pokemonService.getPokemonById(id)

    request
      .then(data => {
        if (!cancelled) {
          setPokemon(data)
          setError('')
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPokemon(null)
          setError(`Could not find Pokémon ${name ? `named "${name}"` : `with ID ${id}`}.`)
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, name])

  const navigate = useNavigate()

  return (
    <Page>
      <h1>Pokemon Info</h1>
      <button onClick={() => navigate('/')}>back</button>

      {error && <p role="alert">{error}</p>}
      {pokemon && <Card>
        <Name>{pokemon.name}</Name>
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />

        <Stat>
          <span>Height</span>
          <strong>{pokemon.height}</strong>
        </Stat>
        <Stat>
          <span>Weight</span>
          <strong>{pokemon.weight}</strong>
        </Stat>

        <Types>
          {pokemon.types.map(t => <TypeTag key={t.type.name}>{t.type.name}</TypeTag>)}
        </Types>
      </Card>}
    </Page>
  )
}

export default PokemonInfo