import { useParams, useNavigate } from 'react-router-dom'
import pokemonService from '../service/pokemon'
import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { typeColors } from '../theme/pokemon'

const Page = styled.div`
  max-width: 520px;
  margin: 0 auto;
  padding: 24px;
`

const BackButton = styled.button`
  background: none;
  color: var(--text-color);
  border: 2px solid var(--muted-border);
  border-radius: 999px;
  padding: 6px 14px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--hover-background);
  }
`

const Card = styled.div`
  margin-top: 16px;
  background: var(--surface-background);
  color: var(--text-color);
  border-top: 8px solid ${({ $color }) => $color};
  border-radius: 16px;
  box-shadow: 0 2px 10px var(--shadow-color);
  padding: 24px;
  text-align: center;
`

const Number = styled.p`
  margin: 0;
  opacity: 0.6;
  font-size: 14px;
`

const Name = styled.h1`
  font-family: 'Press Start 2P', monospace;
  font-size: 1.1rem;
  text-transform: capitalize;
  margin: 8px 0 0;
`

const Sprite = styled.img`
  display: block;
  width: 160px;
  height: 160px;
  margin: 16px auto;
  image-rendering: pixelated;
`

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 16px;
`

const ActionButton = styled.button`
  padding: 8px 14px;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--accent-dark);
  }

  &:disabled {
    background: #888;
    cursor: not-allowed;
  }
`

const Types = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 8px;
`

const TypeTag = styled.span`
  padding: 4px 14px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  text-transform: capitalize;
  font-size: 14px;
`

const Facts = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 16px 0;
  padding: 12px 0;
  border-top: 1px solid var(--muted-border);
  border-bottom: 1px solid var(--muted-border);

  span {
    display: block;
    opacity: 0.6;
    font-size: 13px;
  }
`

const SectionTitle = styled.h3`
  margin: 20px 0 8px;
  color: var(--accent);
  font-family: 'Press Start 2P', monospace;
  font-size: 0.75rem;
  text-align: left;
`

const StatRow = styled.div`
  display: grid;
  grid-template-columns: 110px 40px 1fr;
  align-items: center;
  gap: 10px;
  margin: 8px 0;
  text-align: left;
  text-transform: capitalize;
`

const BarTrack = styled.div`
  height: 12px;
  border-radius: 999px;
  background: var(--muted-border);
  overflow: hidden;
`

const BarFill = styled.div`
  height: 100%;
  width: ${({ $percent }) => $percent}%;
  background: ${({ $color }) => $color};
`

const AbilityList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`

const AbilityTag = styled.span`
  padding: 4px 12px;
  border: 2px solid var(--accent);
  border-radius: 999px;
  text-transform: capitalize;
  font-size: 14px;
`

const PokemonInfo = () => {
  const { id, name } = useParams()
  const navigate = useNavigate()
  const [pokemon, setPokemon] = useState(null)
  const [error, setError] = useState('')
  const [showShiny, setShowShiny] = useState(false)

  useEffect(() => {
    let cancelled = false
    setPokemon(null)
    setError('')
    setShowShiny(false)

    const request = name
      ? pokemonService.getPokemonByName(name)
      : pokemonService.getPokemonById(id)

    request
      .then((data) => {
        if (!cancelled) setPokemon(data)
      })
      .catch(() => {
        if (!cancelled) {
          setError(`Could not find Pokémon ${name ? `named "${name}"` : `with ID ${id}`}.`)
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, name])

  const primaryType = pokemon?.types[0]?.type.name
  const accent = typeColors[primaryType] ?? '#e3350d'
  const sprite = showShiny ? pokemon?.sprites.front_shiny : pokemon?.sprites.front_default
  const cry = pokemon?.cries?.latest

  const playCry = () => {
    if (cry) new Audio(cry).play()
  }

  return (
    <Page>
      <BackButton onClick={() => navigate('/')}>← Back to Pokédex</BackButton>

      {error && <p role="alert">{error}</p>}
      {!pokemon && !error && <p>Loading…</p>}

      {pokemon && (
        <Card $color={accent}>
          <Number>#{String(pokemon.id).padStart(4, '0')}</Number>
          <Name>{pokemon.name}</Name>

          <Sprite src={sprite} alt={pokemon.name} />

          <Controls>
            <ActionButton
              type="button"
              onClick={() => setShowShiny((shiny) => !shiny)}
              disabled={!pokemon.sprites.front_shiny}
            >
              {showShiny ? 'Normal form' : ' Shiny'}
            </ActionButton>
            <ActionButton type="button" onClick={playCry} disabled={!cry}>
              Cry
            </ActionButton>
          </Controls>

          <Types>
            {pokemon.types.map((t) => (
              <TypeTag key={t.type.name} $color={typeColors[t.type.name] ?? '#888'}>
                {t.type.name}
              </TypeTag>
            ))}
          </Types>

          <Facts>
            <div>
              <span>Height</span>
              <strong>{pokemon.height / 10} m</strong>
            </div>
            <div>
              <span>Weight</span>
              <strong>{pokemon.weight / 10} kg</strong>
            </div>
          </Facts>

          <SectionTitle>Base Stats</SectionTitle>
          {pokemon.stats.map(({ base_stat, stat }) => (
            <StatRow key={stat.name}>
              <span>{stat.name.replace('-', ' ')}</span>
              <strong>{base_stat}</strong>
              <BarTrack>
                <BarFill
                  $percent={Math.min((base_stat / 255) * 100, 100)}
                  $color={accent}
                />
              </BarTrack>
            </StatRow>
          ))}

          <SectionTitle>Abilities</SectionTitle>
          <AbilityList>
            {pokemon.abilities.map(({ ability, is_hidden }) => (
              <AbilityTag key={ability.name}>
                {ability.name.replace('-', ' ')}
                {is_hidden ? ' (hidden)' : ''}
              </AbilityTag>
            ))}
          </AbilityList>
        </Card>
      )}
    </Page>
  )
}

export default PokemonInfo