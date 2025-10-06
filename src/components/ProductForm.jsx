import React, { useState } from 'react'

function ProductForm({handleAddProduct}) {

    const [error, setError] = useState ('')

    const handleSubmited = e => {
        e.preventDefault()
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        // console.log(name, price, quantity)

        //VALIDATION

        if(name.length === 0){
            setError('please provide a product name')
            return
        }
        else if (price.length === 0){
            setError('please provide your product price')
            return
        }
        else if (price < 0){
            setError('price can not be nagetive')
            return
        }
        else if (quantity.length === 0){
            setError('please provide your product quantity')
            return
        }
        else if(quantity < 0){
            setError('Always quantity is positive')
            return
        }
        else{
            setError('')
        }

        const newProduct = {
            name, 
            price, 
            quantity
        }
        // console.log(newProduct)

        handleAddProduct(newProduct)
    }


  return (
    <div>
        <form onSubmit={handleSubmited}>
            <input type="text" name='name' placeholder='Product Name' /> <br />
            <input type="text" name='price' placeholder='Product Price' /> <br />
            <input type="text" name='quantity' placeholder='Product quantity' /> <br />
            <input type="submit" value="submit" />
        </form>
        <p style={{color: 'red'}}><small>{error}</small></p>
    </div>
  )
}

export default ProductForm
