import { useState, useEffect } from 'react'
import styled from 'styled-components'
import pokemonService from '../service/pokemon'
import { typeColors, flavorColors } from '../theme/pokemon'

const Container = styled.div`
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 32px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
`

const Title = styled.h1`
  width: 100%;
  font-family: 'Press Start 2P', monospace;
  font-size: 1.1rem;
  line-height: 1.6;
  text-align: center;
  color: var(--accent);
  margin: 16px 0 8px;
`

const ListBox = styled.div`
  flex: 0 0 260px;
  max-height: 70vh;
  overflow-y: auto;
  background: var(--surface-background);
  border: 3px solid var(--accent);
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 6px 0 var(--accent-dark);

  p {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 6px 0;
    padding: 8px 12px;
    border-radius: 8px;
    border: 2px solid transparent;
    text-transform: capitalize;
    transition: background 0.2s, border-color 0.2s;
  }

  p:hover {
    background: var(--hover-background);
  }

  p.active {
    border-color: var(--accent);
    background: var(--hover-background);
  }

  button {
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: 999px;
    padding: 6px 12px;
    cursor: pointer;
    transition: background 0.2s;
  }

  button:hover {
    background: var(--accent-dark);
  }

  button:active {
    transform: scale(0.97);
  }
`

const DetailsBox = styled.div`
  min-width: 250px;
  flex: 1;
  background: var(--surface-background);
  color: var(--text-color);
  border-top: 8px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px var(--shadow-color);

  h2 {
    margin: 0 0 12px;
    text-transform: capitalize;
    font-family: 'Press Start 2P', monospace;
    font-size: 0.9rem;
    line-height: 1.6;
  }

  img {
    width: 64px;
    height: 64px;
    image-rendering: pixelated;
    vertical-align: middle;
  }

  p {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0;
    padding: 8px 0;
    border-bottom: 1px solid var(--muted-border);
  }

  p:last-child {
    border-bottom: none;
  }
`

const Pill = styled.span`
  padding: 4px 12px;
  border-radius: 999px;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  text-transform: capitalize;
  font-size: 14px;
  background: ${({ $color }) => $color};
`

const FlavorBar = styled.div`
  height: 10px;
  margin-top: 4px;
  border-radius: 999px;
  background: var(--muted-border);
  overflow: hidden;
`

const FlavorFill = styled.div`
  height: 100%;
  width: ${({ $percent }) => $percent}%;
  background: ${({ $color }) => $color};
`

const Hint = styled.p`
  display: block !important;
  opacity: 0.7;
  text-align: center;
`

const Berries = () => {
  const [berries, setBerries] = useState([])
  const [selectedBerry, setSelectedBerry] = useState(null)
  const [berryDetails, setBerryDetails] = useState(null)
  const [berrySprite, setBerrySprite] = useState(null)
  const [loadingDetails, setLoadingDetails] = useState(false)

  useEffect(() => {
    pokemonService
      .getBerries()
      .then((data) => setBerries(data))
      .catch((error) => console.log(error))
  }, [])

  useEffect(() => {
    if (!selectedBerry) return
    let cancelled = false

    setLoadingDetails(true)
    setBerryDetails(null)

    pokemonService
      .getBerryById(selectedBerry)
      .then((data) => {
        if (!cancelled) setBerryDetails(data)
      })
      .catch((error) => console.log(error))
      .finally(() => {
        if (!cancelled) setLoadingDetails(false)
      })

    return () => {
      cancelled = true
    }
  }, [selectedBerry])

  useEffect(() => {
    setBerrySprite(null)
    const itemUrl = berryDetails?.item?.url
    if (!itemUrl) return
    let cancelled = false

    pokemonService
      .getItemByUrl(itemUrl)
      .then((item) => {
        if (!cancelled) setBerrySprite(item.sprites.default)
      })
      .catch((error) => console.log(error))

    return () => {
      cancelled = true
    }
  }, [berryDetails])

  const naturalType = berryDetails?.natural_gift_type?.name
  const flavors = berryDetails?.flavors?.filter(({ potency }) => potency > 0) ?? []

  return (
    <div>
      <Title>Berry Dex</Title>

      <Container>
        <ListBox>
          {berries.map((berry) => (
            <p key={berry.id} className={selectedBerry === berry.id ? 'active' : ''}>
              {berry.name}{' '}
              <button onClick={() => setSelectedBerry(berry.id)}>View Details</button>
            </p>
          ))}
        </ListBox>

        {!selectedBerry && <Hint>Pick a berry to inspect it.</Hint>}

        {selectedBerry && loadingDetails && <p>Loading berry…</p>}

        {berryDetails && (
          <DetailsBox>
            <h2>{berryDetails.name}</h2>
            {berrySprite && <img src={berrySprite} alt={berryDetails.item.name} />}

            <p>
              <span>Growth Time</span>
              <strong>{berryDetails.growth_time}h</strong>
            </p>
            <p>
              <span>Max Harvest</span>
              <strong>{berryDetails.max_harvest}</strong>
            </p>
            <p>
              <span>Size</span>
              <strong>{berryDetails.size}</strong>
            </p>
            <p>
              <span>Smoothness</span>
              <strong>{berryDetails.smoothness}</strong>
            </p>
            <p>
              <span>Soil Dryness</span>
              <strong>{berryDetails.soil_dryness}</strong>
            </p>
            <p>
              <span>Firmness</span>
              <strong style={{ textTransform: 'capitalize' }}>
                {berryDetails.firmness?.name.replace(/-/g, ' ')}
              </strong>
            </p>
            <p>
              <span>Natural Gift</span>
              <Pill $color={typeColors[naturalType] ?? '#888'}>
                {naturalType} · {berryDetails.natural_gift_power} PWR
              </Pill>
            </p>

            <h3 style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>Flavors</h3>
            {flavors.length === 0 && <p>No flavor. Pure power.</p>}
            {flavors.map(({ flavor, potency }) => (
              <div key={flavor.name} style={{ margin: '8px 0', textTransform: 'capitalize' }}>
                <span>
                  {flavor.name} · {potency}
                </span>
                <FlavorBar>
                  <FlavorFill
                    $percent={Math.min((potency / 40) * 100, 100)}
                    $color={flavorColors[flavor.name] ?? '#888'}
                  />
                </FlavorBar>
              </div>
            ))}
          </DetailsBox>
        )}
      </Container>
    </div>
  )
}

export default Berries