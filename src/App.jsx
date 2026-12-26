import { useState } from 'react'
import { Outlet } from 'react-router-dom'
function App() {

  return (
    <section className='h-screen bg-slate-950'>
      <Outlet/>
    </section>
  )
}

export default App
