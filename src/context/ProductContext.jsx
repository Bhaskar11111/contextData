import React, { createContext, useEffect, useState } from 'react'
export const ProductDataContext=createContext()
import axios from 'axios'
import { getData } from '../api/api'

const ProductContext = ({children}) => {
    const[productData,setProductData]=useState([])
    const apiData=(async  ()=>
    {
      setProductData(await getData())
    })
    useEffect(()=>
    {
        apiData()
    },[])
  return (
    <>
    <ProductDataContext.Provider value={productData}>
        {children}
    </ProductDataContext.Provider>
    </>
  )
}

export default ProductContext
