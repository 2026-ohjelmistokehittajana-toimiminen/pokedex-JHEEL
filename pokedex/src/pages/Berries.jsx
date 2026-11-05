import { useState, useEffect } from 'react'
import styled from 'styled-components'
import pokemonService from '../service/pokemon'

const Container = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 60px;
  padding: 24px;
`

const ListBox = styled.div`
  flex: 0 0 260px;
  max-height: 70vh;
  overflow-y: auto;
  background: var(--surface-background);
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 2px 10px var(--shadow-color);

  p {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 6px 0;
    padding: 8px 12px;
    border-radius: 8px;
    text-transform: capitalize;
    transition: background 0.2s;
  }

  p:hover {
    background: var(--hover-background);
  }

  button {
    background: #d6336c;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 6px 12px;
    cursor: pointer;
    transition: background 0.2s;
  }

  button:hover {
    background: #a61e4d;
  }

  button:active {
    transform: scale(0.97);
  }
`

const DetailsBox = styled.div`
  min-width: 250px;
  flex: 1;
  background: var(--surface-background);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px var(--shadow-color);

  h2 {
    margin: 0 0 12px;
    text-transform: capitalize;
  }

  img {
    width: 48px;
    height: 48px;
    image-rendering: pixelated;
    vertical-align: middle;
  }

  p {
    display: flex;
    justify-content: space-between;
    margin: 0;
    padding: 8px 0;
    border-bottom: 1px solid var(--muted-border);
  }

  p:last-child {
    border-bottom: none;
  }
`

const Berries = () => {
  const [berries, setBerries] = useState([])
  const [selectedBerry, setSelectedBerry] = useState(null)
  const [berryDetails, setBerryDetails] = useState(null)
  const [berrySprite, setBerrySprite] = useState(null)

  useEffect(() => {
    pokemonService
      .getBerries()
      .then((data) => setBerries(data))
      .catch((error) => console.log(error))
  }, [])

  useEffect(() => {
    if (!selectedBerry) return

    pokemonService
      .getBerryById(selectedBerry)
      .then((data) => setBerryDetails(data))
      .catch((error) => console.log(error))
  }, [selectedBerry])

  useEffect(() => {
    const itemUrl = berryDetails?.item?.url
    if (!itemUrl) {
      setBerrySprite(null)
      return
    }

    pokemonService
      .getItemByUrl(itemUrl)
      .then((item) => setBerrySprite(item.sprites.default))
      .catch((error) => console.log(error))
  }, [berryDetails])

  return (
    <div>
      <h1>Berries</h1>

      <Container>
        <ListBox>
          {berries.map((berry) => (
            <p key={berry.id}>
              {berry.name}{' '}
              <button onClick={() => setSelectedBerry(berry.id)}>View Details</button>
            </p>
          ))}
        </ListBox>

        {berryDetails && (
          <DetailsBox>
            <h2>Details for {berryDetails.name}</h2>
            {berrySprite && <img src={berrySprite} alt={berryDetails.item.name} />}
            <p>Growth Time: {berryDetails.growth_time}</p>
            <p>Max Harvest: {berryDetails.max_harvest}</p>
            <p>Size: {berryDetails.size}</p>
            <p>Smoothness: {berryDetails.smoothness}</p>
            <p>Soil Dryness: {berryDetails.soil_dryness}</p>
            <p>Firmness: {berryDetails.firmness.name}</p>
            <p>Natural Gift Type: {berryDetails.natural_gift_type.name}</p>
          </DetailsBox>
        )}
      </Container>
    </div>
  )
}

export default Berries