import React from 'react'
import Special from './Special'
import Winner from './Winner'



function Cousine({name, asset}) {
  return (
    <div>
        <h3>{name}</h3>
        {
          name === 'tom tom' && <Special asset={asset}></Special>
        }
        {
          name === 'Kiron polard' && <Winner></Winner>
        }
    </div>
  )
}

export default Cousine
