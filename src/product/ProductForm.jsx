import React, {  useState } from 'react';

const ProductForm = ({handleAdd}) => {
    const[error,setError] = useState('')
    const handleSubmit = e => {
        e.preventDefault()
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;

        if(name.length === 0) {
            setError('Please provide a product name')
            return
        }else if(price.length === 0) {
            setError('Please provide a product price')
            return
        }else if(price < 0) {
            setError('Price can not be negative')
            return
        }else{
            setError('')
        }

        const newProduct ={
            name,
            price,
            quantity
        }
       if(!error){
         handleAdd(newProduct)
       }
    }
    return (
        <div>
            <h3>Add a Product</h3>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder='product name' id="" />
                <br />
                 <input type="text" name="price" placeholder='product price' id="" />
                <br />
                 <input type="text" name="quantity" placeholder='product quantity' id="" />
              <br />
              <input type="submit" value="Submit"/>
            </form>
            <p style={{color:'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ProductForm;