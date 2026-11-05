import pokemonService from './service/pokemon'
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import styled, { createGlobalStyle } from 'styled-components'
import Home from './pages/Home'
import PokemonInfo from './pages/PokemonInfo'
import Berries from './pages/Berries'

const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light;
    --page-background: #f8f9fa;
    --surface-background: #fff;
    --text-color: #222;
    --muted-border: #dee2e6;
    --hover-background: #f1f3f5;
    --shadow-color: rgba(0, 0, 0, 0.12);
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    --page-background: #12151c;
    --surface-background: #1d232e;
    --text-color: #e6edf7;
    --muted-border: #394354;
    --hover-background: #293242;
    --shadow-color: rgba(0, 0, 0, 0.35);
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: var(--page-background);
    color: var(--text-color);
    font-family: 'Share Tech Mono', 'Courier New', monospace;
    transition: background-color 0.2s, color 0.2s;
  }

  button,
  input {
    font: inherit;
  }
`

const ThemeBar = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 16px 24px 0;
  display: flex;
  justify-content: flex-end;
`

const ThemeButton = styled.button`
  padding: 8px 12px;
  color: var(--text-color);
  background: var(--surface-background);
  border: 1px solid var(--muted-border);
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: var(--hover-background);
  }
`

const App = () => {
  const [pokemons, setPokemons] = useState([])
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem('pokedex-theme') === 'dark'
  )

  useEffect(() => {
    pokemonService
      .getPokemons(50)
      .then((data) => setPokemons(data))
      .catch((error) => console.log(error))
  }, [])

  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('pokedex-theme', theme)
  }, [isDarkMode])

  return (
    <>
      <GlobalStyle />
      <ThemeBar>
        <ThemeButton
          type="button"
          onClick={() => setIsDarkMode((darkMode) => !darkMode)}
          aria-pressed={isDarkMode}
        >
          {isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        </ThemeButton>
      </ThemeBar>
      <Routes>
        <Route path='/' element={<Home pokemons={pokemons} />} />
        <Route path='/pokemon/:name' element={<PokemonInfo />} />
        <Route path='/:id' element={<PokemonInfo />} />
        <Route path='/berries' element={<Berries />} />
      </Routes>
    </>
  )
}
export default App
