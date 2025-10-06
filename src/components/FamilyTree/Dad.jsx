import React from 'react'
import Brother from './Brother'
import Myself from './Myself'
import Sister from './Sister'

function Dad({asset}) {
  return (
    <div>
       <h3>My Dad.</h3>
       <section className='flex'>
            <Myself asset={asset}></Myself>
            <Brother></Brother>
            <Sister></Sister>
       </section>
    </div>
  )
}

export default Dad
