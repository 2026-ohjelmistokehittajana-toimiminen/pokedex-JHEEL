import { useEffect, useState } from 'react'
import styled from 'styled-components'

const Display = styled.p`
  margin: 0 0 8px;
  font-size: 1.4rem;
  color: #fff;
`

const DateLine = styled.p`
  margin: 0;
  font-size: 0.6rem;
`

const Clock = () => {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Display>{now.toLocaleTimeString()}</Display>
      <DateLine>
        {now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
      </DateLine>
    </>
  )
}

export default Clock