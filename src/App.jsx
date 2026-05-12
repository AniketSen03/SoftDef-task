import React from 'react'
import Home from './component/Home'
import bgimg from "/bg.jpg"
import Header from './component/Header'
function App() {
  return (
    <div style={{ backgroundImage: `url(${bgimg})` }} className='bg-cover bg-top min-h-screen bg-scroll'>
      <Header/>
      <Home />
    </div>
  )
}

export default App