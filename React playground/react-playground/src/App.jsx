import { useState } from 'react'
import './App.css'

function App() {


  return (
    <>
    <div className='bg-[#172842] mt-20 min-h-full min-w-80 flex flex-col content-center text-center items-center'>
      <div className='font-semibold text-white text-2xl'>Manage Your To-Dos</div>
      <div>
        <input className ="font-bold ml-3 mb-8 mt-5 h-10 min-w-96   border-gray-300 px-4 py-2 rounded-md w-64 focus:outline-none focus:border-blue-500" type="text" placeholder='type here'/>
        <div className='flex content-center justify-between'>
        <button className='bg-green-600 rounded-lg h-10 w-28 font-semibold text-sky-50 text-lg'>Add</button>
        <button className='bg-green-600 rounded-lg h-10 w-28 font-semibold text-sky-50 text-lg'> Remove All</button>
        <button className='bg-green-600 rounded-lg h-10 w-28 font-semibold text-sky-50 text-lg'>Reset</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
