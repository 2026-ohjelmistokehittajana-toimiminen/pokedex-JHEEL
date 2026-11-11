import { useState, useEffect } from 'react'
import styled from 'styled-components'
import pokemonService from '../service/pokemon'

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
    font-family: 'Press Start 2P', monospace;
    font-size: 0.9rem;
    line-height: 1.6;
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

const Hint = styled.p`
  display: block !important;
  opacity: 0.7;
  text-align: center;
`

const ErrorText = styled.p`
  color: var(--accent);
`

const Currencies = () => {
  const [currencies, setCurrencies] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [currencyDetails, setCurrencyDetails] = useState(null)
  const [loadingDetails, setLoadingDetails] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    pokemonService
      .getCurrencies()
      .then((data) => setCurrencies(data))
      .catch(() => setError('Failed to load currencies'))
  }, [])

  useEffect(() => {
    if (!selectedId) return
    let cancelled = false

    setLoadingDetails(true)
    setCurrencyDetails(null)
    setError(null)

    pokemonService
      .getCurrencyById(selectedId)
      .then((data) => {
        if (!cancelled) setCurrencyDetails(data)
      })
      .catch(() => {
        if (!cancelled) setError('Failed to load currency details')
      })
      .finally(() => {
        if (!cancelled) setLoadingDetails(false)
      })

    return () => {
      cancelled = true
    }
  }, [selectedId])

  const englishName = currencyDetails?.names?.find(
    ({ language }) => language.name === 'en'
  )?.name

  return (
    <div>
      <Title>Currency Dex</Title>

      <Container>
        <ListBox>
          {currencies.map((currency) => (
            <p key={currency.id} className={selectedId === currency.id ? 'active' : ''}>
              {currency.name}{' '}
              <button onClick={() => setSelectedId(currency.id)}>View Details</button>
            </p>
          ))}
        </ListBox>

        {!selectedId && <Hint>Pick a currency to inspect it.</Hint>}

        {error && <ErrorText>{error}</ErrorText>}

        {selectedId && loadingDetails && <p>Loading currency…</p>}

        {currencyDetails && (
          <DetailsBox>
            <h2>{englishName ?? currencyDetails.name}</h2>
            <p>
              <span>ID</span>
              <strong>{currencyDetails.id}</strong>
            </p>
            <p>
              <span>Name</span>
              <strong>{currencyDetails.name}</strong>
            </p>
            <p>
              <span>Languages</span>
              <strong>{currencyDetails.names?.length ?? 0}</strong>
            </p>
          </DetailsBox>
        )}
      </Container>
    </div>
  )
}

export default Currencies