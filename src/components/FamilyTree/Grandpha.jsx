import React from 'react'
import Dad from './Dad'
import Uncle from './Uncle'
import Aunt from './Aunt'
import './FamilyTree.css'

function Grandpha({asset}) {
  return (
    <div>
       <h3>My grandpha.</h3>
       <section className='flex'>
            <Dad asset={asset}></Dad>
            <Uncle></Uncle>
            <Aunt asset={asset}></Aunt>
       </section>
    </div>
  )
}

export default Grandpha
