import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate()
  return (
    <>
    <div className="w-full flex-col gap-4 text-white h-screen flex items-center justify-center bg-zinc-800">
        <h1 className='font-thin text-5xl'>This is home page</h1>
        <button onClick={()=>navigate('/products')} className='bg-teal-600 px-5 py-2 text-xl active:scale-97 cursor-pointer rounded-xl'>Explore Products</button>
    </div>
    </>
  )
}

export default Home
