import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Products from './components/Products'
import ProductDetail from './components/ProductDetail'

const App = () => {
  return (
    <>
    <div className="w-full h-screen bg-zinc-800">
      <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/products/:id' element={<ProductDetail/>}/>
      </Routes>
    </div>
    </>
  )
}

export default App
