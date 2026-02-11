import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const Products = () => {
    const ProductData=useContext(ProductDataContext)
  return (
   <>
   <div className="w-full text-white min-h-screen  gap-3 flex items-center justify-center bg-zinc-800 flex flex-wrap">
      {ProductData.length===0?'Loading...':<>
        {ProductData.map((elem,indx)=>
        {
            return <Link to={`/products/${elem.id}`}>
            <div className="w-[30vh] overflow-hidden flex flex-col items-center gap-4 justify-center bg-zinc-900 h-[35vh] p-2 ">
                <img className='w-[60%] object-cover' src={elem.image} alt="" />
                <h1 className='text-sm w-[80%] truncate'>{elem.title}</h1>
            </div>
            </Link>
        })}</>}
        
    </div>
   </>
  )
}

export default Products
