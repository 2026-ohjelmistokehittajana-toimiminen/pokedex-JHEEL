import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Page = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
`

const Title = styled.p`
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  color: #d6336c;
  margin: 0 0 24px;
`

const SearchForm = styled.form`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;

  input,
  button {
    padding: 8px 12px;
    font: inherit;
  }
`

const SearchError = styled.p`
  text-align: center;
  color: #c92a2a;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
`

const PokemonLink = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background: var(--surface-background);
  border-radius: 12px;
  box-shadow: 0 2px 10px var(--shadow-color);
  text-decoration: none;
  color: var(--text-color);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  }
`

const Name = styled.p`
  margin: 0;
  font-weight: bold;
  text-transform: capitalize;
`

const Sprite = styled.img`
  width: 96px;
  height: 96px;
  image-rendering: pixelated;
`

const Home = ({ pokemons }) => {
  const [pokemonName, setPokemonName] = useState('')
  const [searchError, setSearchError] = useState('')
  const navigate = useNavigate()
  const searchTerm = pokemonName.trim().toLowerCase()
  const filteredPokemons = pokemons.filter(({ name }) =>
    name.toLowerCase().includes(searchTerm)
  )

  const searchPokemon = (event) => {
    event.preventDefault()
    const name = pokemonName.trim().toLowerCase()

    if (!name) {
      setSearchError('Enter a Pokémon name.')
      return
    }

    setSearchError('')
    navigate(`/pokemon/${encodeURIComponent(name)}`)
  }

  return (
    <Page>
      <Title>Pokedex</Title>
      <SearchForm onSubmit={searchPokemon}>
        <label htmlFor="pokemon-name">Search Pokémon by name</label>
        <input
          id="pokemon-name"
          type="search"
          value={pokemonName}
          onChange={(event) => setPokemonName(event.target.value)}
          placeholder="e.g. pikachu"
          required
        />
        <button type="submit">Search</button>
      </SearchForm>
      {searchError && <SearchError role="alert">{searchError}</SearchError>}
      {searchTerm && (
        <p aria-live="polite">
          {filteredPokemons.length
            ? `${filteredPokemons.length} matching Pokémon`
            : 'No matching Pokémon found.'}
        </p>
      )}
      <Grid>
        {
          filteredPokemons.map(({ id, name }) => (
            <PokemonLink to={`/${id}`} key={id}>
              <Name>{name}</Name>
              <Sprite
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={name}
              />
            </PokemonLink>
          ))
        }
      </Grid>
    </Page>
  )
}

export default Home