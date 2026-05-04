import React, { Fragment, useEffect, useState } from 'react'
import {
  deleteProduct,
  getOneProduct,
  getProducts,
  pathProduct,
  postProduct,
  putProduct,
} from './APIServiceLayer/APIRequests'
import ProductForm from './ProductForm'

const Products = () => {
    let [products, setProducts] = useState([])
    let [product, setProduct] = useState({ name: '', friend: '' })
    let [selectedProduct, setSelectedProduct] = useState(null)
    let [editId, setEditId] = useState(null)

    async function loadProducts() {
        let res = await getProducts()
        setProducts(res ?? [])
    }

    useEffect(()=>{
        loadProducts()
    },[])

    async function handleSubmit(e) {
        e.preventDefault()

        if (editId) {
            await putProduct(editId, product)
            setEditId(null)
        } else {
            await postProduct(product)
        }

        setProduct({ name: '', friend: '' })
        await loadProducts()
    }

    async function handlePatch(id) {
        await pathProduct(id, { city: 'Ramgudh' })
        await loadProducts()
    }

    async function handleDelete(id) {
        await deleteProduct(id)
        await loadProducts()
    }

    async function handleGetOne(id) {
        let res = await getOneProduct(id)
        setSelectedProduct(res)
        console.log(res)
    }

    async function handleEdit(id) {
        let res = await getOneProduct(id)
        setProduct({ name: res?.name || '', friend: res?.friend || '' })
        setEditId(id)
    }

  return (
    <div>
      {products.map(v=>{
        return <Fragment key={v.id}>
          <h2>{v.name}</h2>
          <button onClick={()=>handleEdit(v.id)}>Edit</button>
          <button onClick={()=>handlePatch(v.id)}>Patch</button>
          <button onClick={()=>handleGetOne(v.id)}>Get One Product</button>
          <button onClick={()=>handleDelete(v.id)}>Delete</button>
        </Fragment>
      })}
      {selectedProduct && <pre>{JSON.stringify(selectedProduct, null, 2)}</pre>}
      <section>
        <hr />
        <ProductForm
          product={product}
          setProduct={setProduct}
          onSubmit={handleSubmit}
          buttonLabel={editId ? 'Update the Form' : 'Submit the Form'}
        />
        <hr />
      </section>
    </div>
  )
}

export default Products