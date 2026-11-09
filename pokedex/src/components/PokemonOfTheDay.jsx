import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Box = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
  padding: 16px;
  background: var(--surface-background);
  border: 3px solid var(--accent);
  border-radius: 12px;
  box-shadow: 0 4px 0 var(--accent-dark);
`

const Label = styled.p`
  margin: 0;
  font-family: 'Press Start 2P', monospace;
  font-size: 0.6rem;
  color: var(--accent);
  width: 100%;
  text-align: center;
`

const PokemonLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text-color);
  text-decoration: none;
  text-transform: capitalize;
  font-weight: bold;
`

const Sprite = styled.img`
  width: 72px;
  height: 72px;
  image-rendering: pixelated;
`

const getDayNumber = () => {
  const today = new Date()
  const utcMidnight = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.floor(utcMidnight / 86400000)
}

const PokemonOfTheDay = ({ pokemons }) => {
  if (pokemons.length === 0) return null

  const index = getDayNumber() % pokemons.length
  const { id, name } = pokemons[index]

  return (
    <Box>
      <Label>POKÉMON OF THE DAY</Label>
      <PokemonLink to={`/${id}`}>
        <Sprite
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
          alt={name}
        />
        <span>{name}</span>
      </PokemonLink>
    </Box>
  )
}

export default PokemonOfTheDay