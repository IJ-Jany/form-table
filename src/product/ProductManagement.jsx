import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

const ProductManagement = () => {
    const [products, setProducts] = useState([])

    const handleAdd =newProduct=>{ 
        const newProducts = [...products,newProduct]
        setProducts(newProducts)
    }
    return (
        <div>
            <ProductForm handleAdd={handleAdd}></ProductForm>
            <ProductTable products={products}></ProductTable>
        </div>
    );
};

export default ProductManagement;