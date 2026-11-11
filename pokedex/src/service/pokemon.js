import axios from 'axios'

const mapResults = (({ results }) => results.map(({ url, name }) => ({
  url,
  name,
  id: parseInt(url.match(/\/(\d+)\//)[1])
})))

const getPokemons = async () => {
  try {
    const response = await axios.get('https://pokeapi.co/api/v2/pokemon/?limit=1351')
    return mapResults(response.data)
  }
  catch {
    throw 'Issues loading pokemons'
  }
}

const getPokemonById = async (id) => { 
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}/`)
  return response.data
}

const getPokemonByName = async (name) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}/`)
  return response.data
}

const getBerries = async () => {
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/berry/?limit=100`)
    return mapResults(response.data)

  }
  catch {
    'Issues loading berries'
  }

}

const getBerryById = async (id) => {
  try {
    
    const response = await axios.get(`https://pokeapi.co/api/v2/berry/${id}/`)
    return (response.data)
  
  }
  catch {
    'Issues loading berry id'
  }
}

const getItemByUrl = async (url) => {
  const response = await axios.get(url)
  return response.data
}

const getCurrencies = async () => {
  const response = await axios.get(
    'https://pokeapi.co/api/v2/currency/?limit=100'
  )
  return mapResults(response.data)
}

const getCurrencyById = async (id) => {
  const response = await axios.get(
    `https://pokeapi.co/api/v2/currency/${id}/`
  )
  return response.data
}

export default { getPokemons, getPokemonById, getPokemonByName, getBerries, getBerryById, getItemByUrl, getCurrencies, getCurrencyById }