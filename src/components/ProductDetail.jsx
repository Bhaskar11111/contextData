import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { useNavigate, useParams } from 'react-router-dom';

const ProductDetail = () => {
    const nav=useNavigate()
    const productData=useContext(ProductDataContext)
    // console.log(productData);
    const param=useParams()
    console.log(param.id);
    
 const seletedData = productData.find(
  (elem) => elem.id === Number(param.id)
)

    
  return (
    <>
    <div className="w-full text-white min-h-screen flex items-center justify-center bg-zinc-800 flex-col">
         <img className='w-[50vh] object-cover' src={seletedData.image} alt="" />
                <h1 className='text-sm text-center mt-4 mb-15 w-[80%] truncate'>{seletedData.title}</h1>
        <button onClick={()=>nav(-1)}>Go back</button>
        
    </div>
    </>
  )
}

export default ProductDetail
