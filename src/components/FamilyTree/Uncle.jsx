import React from 'react'
import Cousine from './Cousine'

function Uncle() {
  return (
    <div>
        <h3>My uncle</h3>
        <section className='flex'>
                <Cousine name="Kiron polard"></Cousine>
                <Cousine name="Sunil narain"></Cousine>
        </section>
    </div>
  )
}

export default Uncle
