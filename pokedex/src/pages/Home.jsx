import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Page = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  color: #222;
`

const Title = styled.p`
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  color: #d6336c;
  margin: 0 0 24px;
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
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: #222;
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
  return (
    <Page>
      <Title>Pokedex</Title>
      <Grid>
        {
          pokemons.map(({ id, name }) => (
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