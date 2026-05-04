import React, { useContext } from 'react'
import { contextAPI } from './ContextComponent'
import { deleteProduct, getProducts, getOneProduct, pathProduct, postProduct, putProduct } from '../APIServiceLayer/APIRequests'
const ContextChild = () => {
// let {Consumer}=contextAPI
let data = useContext(contextAPI)
  return (    <div>{data.name}
  <h2>{data.state.count}</h2>
  <button onClick={()=>{
    data.updateState({count:data.state.count+1})
  }}>Increment</button>
  <button onClick={()=>{
    data.updateState({count:data.state.count-1})
  }}>Decrement</button>
  <button
  onClick={()=>{
    postProduct()
  }}
  >Post the Data</button>

  <button
  onClick={async()=>{
    let products = await getProducts();
    let firstProduct = products?.[0];
    if(!firstProduct){
      console.warn('No products found to patch');
      return;
    }
    await pathProduct(firstProduct.id, {city:"Ramgudh"})
  }}
  >Patch the ID</button>

  <button onClick={async()=>{
    let products = await getProducts();
    console.log(products);
  }}>Get Products</button>

  <button onClick={async()=>{
    let products = await getProducts();
    let firstProduct = products?.[0];
    if(!firstProduct){
      console.warn('No products found');
      return;
    }
    let product = await getOneProduct(firstProduct.id);
    console.log(product);
  }}>Get One Product</button>

  <button
  onClick={async()=>{
    let products = await getProducts();
    let firstProduct = products?.[0];
    if(!firstProduct){
      console.warn('No products found to put');
      return;
    }

    await putProduct(firstProduct.id, {
      ...firstProduct,
      name: 'Updated Name',
      friend: 'Updated Friend'
    })
  }}
  >Put the Data</button>

  <button
  onClick={async()=>{
    let products = await getProducts();
    let firstProduct = products?.[0];
    if(!firstProduct){
      console.warn('No products found to delete');
      return;
    }

    await deleteProduct(firstProduct.id)
  }}
  >Delete the Data</button>
{/* <Consumer>{(value)=>{console.log(value)}}
</Consumer> */}</div>
  )
}
export default ContextChild