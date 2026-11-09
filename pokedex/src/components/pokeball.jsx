import styled from 'styled-components'

const Ball = styled.span`
  position: relative;
  display: inline-block;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 3px solid #222;
  background: linear-gradient(to bottom, #e3350d 0 45%, #222 45% 55%, #fff 55%);

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 8px;
    height: 8px;
    transform: translate(-50%, -50%);
    background: #fff;
    border: 3px solid #222;
    border-radius: 50%;
  }
`

const Pokeball = () => <Ball aria-hidden="true" />

export default Pokeball