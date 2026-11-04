import { useState, useEffect } from 'react'
import styled from 'styled-components'
import pokemonService from '../service/pokemon'

const Container = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 60px;
`

const ListBox = styled.div`
  p {
    margin: 6px 0;
  }
`

const DetailsBox = styled.div`
  min-width: 250px;

  h2 {
    margin-top: 0;
  }

  p {
    margin: 14px 0;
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