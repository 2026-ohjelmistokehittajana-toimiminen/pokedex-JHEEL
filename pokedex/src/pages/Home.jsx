import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import Clock from "../components/clock";
import PokemonOfTheDay from "../components/PokemonOfTheDay";

const Page = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
`;

const Screen = styled.div`
  text-align: center;
  padding: 18px;
  margin-bottom: 20px;
  background: #1f2a44;
  color: #7cfc9a;
  border: 6px solid #222;
  border-radius: 16px;
  box-shadow: 0 6px 0 #222;
  font-family: "Press Start 2P", monospace;
  line-height: 1.8;
`;

const ScreenTitle = styled.p`
  margin: 0;
  font-size: 1rem;
  color: #fff;
`;

const ScreenCount = styled.p`
  margin: 8px 0 0;
  font-size: 0.75rem;
`;

const Tagline = styled.p`
  text-align: center;
  margin: 0 0 20px;
  opacity: 0.7;
  font-style: italic;
`;

const SearchForm = styled.form`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;

  input,
  button {
    padding: 8px 12px;
    font: inherit;
  }

  input {
    background: var(--surface-background);
    color: var(--text-color);
    border: 2px solid var(--accent);
    border-radius: 999px;
    min-width: 220px;
  }

  button {
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: 999px;
    cursor: pointer;
  }

  button:hover {
    background: var(--accent-dark);
  }
`;

const SearchError = styled.p`
  text-align: center;
  color: #c92a2a;
`;

const Results = styled.p`
  text-align: center;
  opacity: 0.8;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
`;

const PokemonLink = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background: var(--surface-background);
  border: 2px solid var(--muted-border);
  border-radius: 12px;
  box-shadow: 0 2px 10px var(--shadow-color);
  text-decoration: none;
  color: var(--text-color);
  transition:
    transform 0.2s,
    border-color 0.2s;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
  }
`;

const Number = styled.span`
  font-size: 12px;
  opacity: 0.6;
`;

const Name = styled.p`
  margin: 0;
  font-weight: bold;
  text-transform: capitalize;
`;

const Sprite = styled.img`
  width: 96px;
  height: 96px;
  image-rendering: pixelated;
`;

const Home = ({ pokemons }) => {
  const [pokemonName, setPokemonName] = useState("");
  const [searchError, setSearchError] = useState("");
  const navigate = useNavigate();
  const searchTerm = pokemonName.trim().toLowerCase();
  const filteredPokemons = pokemons.filter(({ name }) =>
    name.toLowerCase().includes(searchTerm),
  );

  const searchPokemon = (event) => {
    event.preventDefault();
    const name = pokemonName.trim().toLowerCase();

    if (!name) {
      setSearchError("Enter a Pokémon name.");
      return;
    }

    setSearchError("");
    navigate(`/pokemon/${encodeURIComponent(name)}`);
  };

  return (
    <Page>
      <Screen>
        <Clock />
        <ScreenTitle>NATIONAL DEX</ScreenTitle>
        <ScreenCount>
          {pokemons.length > 0 ? `${pokemons.length} POKÉMON` : "LOADING..."}
        </ScreenCount>
      </Screen>

      <PokemonOfTheDay pokemons={pokemons} />
      <Tagline>Gotta catch 'em all!</Tagline>

      <SearchForm onSubmit={searchPokemon}>
        <label htmlFor="pokemon-name" style={{ display: "none" }}>
          Search Pokémon by name
        </label>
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
        <Results aria-live="polite">
          {filteredPokemons.length
            ? `Showing ${filteredPokemons.length} of ${pokemons.length} Pokémon`
            : "No matching Pokémon found."}
        </Results>
      )}

      <Grid>
        {filteredPokemons.map(({ id, name }) => (
          <PokemonLink to={`/${id}`} key={id}>
            <Number>#{String(id).padStart(4, "0")}</Number>
            <Sprite
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
              alt={name}
            />
            <Name>{name}</Name>
          </PokemonLink>
        ))}
      </Grid>
    </Page>
  );
};

export default Home;
