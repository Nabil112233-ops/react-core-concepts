import React from 'react'
import Cousine from './Cousine'

function Aunt({asset}) {
  return (
    <div>
        <h3>My aunt.</h3>
        <section className='flex'>
            <Cousine asset={asset} name='tom tom'></Cousine>
            <Cousine name='japsha'></Cousine>
        </section>
    </div>
  )
}

export default Aunt
