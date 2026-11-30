import React from 'react'

const Product = ({ product }) => {
    const { id, name, price } = product
    return (
        <>
            <tr>
                <td>{id}</td>
                <td>{name}</td>
                <td>{parseInt(price).toLocaleString()}</td>
            </tr>
            <tr style={{backgroundColor:'gray', color:'white'}}>
                <td colspan={3}>상품설명</td>
            </tr>
        </>
    )
}
export default Product