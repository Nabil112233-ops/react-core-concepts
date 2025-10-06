import React, { use } from 'react'
import { MoneyContext } from './FamilyTree'

function Winner() {

    const [money, setMoney] = use(MoneyContext)

  return (
    <div>
        <h3>Winner is:{money}</h3>
    </div>
  )
}

export default Winner
