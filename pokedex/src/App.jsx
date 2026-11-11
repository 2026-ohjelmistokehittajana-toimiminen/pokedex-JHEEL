import pokemonService from './service/pokemon'
import { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import styled, { createGlobalStyle } from 'styled-components'
import Home from './pages/Home'
import PokemonInfo from './pages/PokemonInfo'
import Berries from './pages/Berries'
import Pokeball from './components/pokeball'
import Currencies from './pages/Currencies'

const GlobalStyle = createGlobalStyle`

  :root {
    color-scheme: light;
    --page-background: #f8f9fa;
    --surface-background: #fff;
    --text-color: #222;
    --muted-border: #dee2e6;
    --hover-background: #f1f3f5;
    --shadow-color: rgba(0, 0, 0, 0.12);
    --dot-color: #dfe3e8;
    --accent: #e3350d;
    --accent-dark: #a82509;
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    --page-background: #12151c;
    --surface-background: #1d232e;
    --text-color: #e6edf7;
    --muted-border: #394354;
    --hover-background: #293242;
    --shadow-color: rgba(0, 0, 0, 0.35);
    --dot-color: #1f2632;
    --accent: #ff5a3c;
    --accent-dark: #c93b20;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-height: 100vh;
    background-color: var(--page-background);
    background-image: radial-gradient(var(--dot-color) 1.5px, transparent 1.5px);
    background-size: 22px 22px;
    color: var(--text-color);
    font-family: 'Share Tech Mono', 'Courier New', monospace;
    transition: background-color 0.2s, color 0.2s;
  }

  button,
  input {
    font: inherit;
  }
`

const Header = styled.header`
  background: linear-gradient(var(--accent), var(--accent-dark));
  border-bottom: 6px solid #222;
  box-shadow: 0 6px 0 rgba(0, 0, 0, 0.15);
`

const HeaderInner = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  text-decoration: none;
  font-family: 'Press Start 2P', monospace;
  font-size: 12px;
  text-shadow: 2px 2px 0 #222;
`

const Tabs = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`

const Tab = styled(NavLink)`
  padding: 8px 14px;
  color: #fff;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 14px;
  border: 2px solid #fff;
  border-radius: 999px;
  transition: background 0.2s, color 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  &.active {
    background: #fff;
    color: var(--accent-dark);
    font-weight: bold;
  }
`

const ThemeButton = styled.button`
  padding: 8px 12px;
  color: #fff;
  background: #222;
  border: 2px solid #fff;
  border-radius: 999px;
  cursor: pointer;

  &:hover {
    background: #000;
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
      <Header>
        <HeaderInner>
          <Brand to="/">
            <Pokeball /> POKÉDEX
          </Brand>
          <Tabs>
            <Tab to="/" end>Pokédex</Tab>
            <Tab to="/berries">Berries</Tab>
            <Tab to="/currencies">Currencies</Tab>
            <ThemeButton
              type="button"
              onClick={() => setIsDarkMode((darkMode) => !darkMode)}
              aria-pressed={isDarkMode}
            >
              {isDarkMode ? '☀ Light' : '🌙 Dark'}
            </ThemeButton>
          </Tabs>
        </HeaderInner>
      </Header>
      <Routes>
        <Route path='/' element={<Home pokemons={pokemons} />} />
        <Route path='/pokemon/:name' element={<PokemonInfo />} />
        <Route path='/:id' element={<PokemonInfo />} />
        <Route path='/berries' element={<Berries />} />
        <Route path="/currencies" element={<Currencies />} />
      </Routes>
    </>
  )
}

export default App