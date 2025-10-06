import React, { createContext, useState } from 'react'
import Grandpha from './Grandpha'
import './FamilyTree.css'
import Winner from './Winner'
import Cousine from './Cousine'


export const AssetContext = createContext('')
// export const WinnerContext = createContext('')
export const MoneyContext = createContext(0)

function FamilyTree() {
  const [money, setMoney] = useState(0)

  const asset = 'diamond'
  const newAsset = 'gold'
  // const Prize = '1 Lakh taka'

  return (
    <div className='family-tree'>
      <h2>Family Tree</h2>
      <h4>Total family money: {money}</h4>
      <MoneyContext value={[money, setMoney]}>
            <AssetContext.Provider value={newAsset}>
                <Grandpha asset={asset}></Grandpha>
            </AssetContext.Provider>
      </MoneyContext>
      {/* <AssetContext.Provider value={prize}>
            <Cousine prize={prize}></Cousine>
      </AssetContext.Provider> */}

    </div>
  )
}

export default FamilyTree
