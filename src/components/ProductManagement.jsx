import React, { useState } from 'react'
import ProductForm from './ProductForm'
import ProducTable from './ProducTable'

function ProductManagement() {

    const [products, setProducts] = useState([]);

    const handleAddProduct = newProduct => {
        const newProducts = [...products, newProduct]
        setProducts(newProducts)
    }


  return (
    <div>
        <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
        <ProducTable products={products}></ProducTable>
    </div>
  )
}

export default ProductManagement
