import React from 'react'

const ProductForm = ({ product, setProduct, onSubmit, buttonLabel = 'Submit the Form' }) => {
  function onChangeFunction(e) {
    const { name, value } = e.target
    setProduct(prev => ({ ...prev, [name]: value }))
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="name"
            value={product?.name || ''}
            onChange={onChangeFunction}
          />
        </div>
        <div>
          <input
            type="text"
            name="friend"
            placeholder="friend"
            value={product?.friend || ''}
            onChange={onChangeFunction}
          />
        </div>
        <button type="submit">{buttonLabel}</button>
      </form>
    </>
  )
}

export default ProductForm
