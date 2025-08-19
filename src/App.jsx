import React from 'react'
import Background from './components/Background'
import Foreground from './components/Foreground'

function App() {
  return (
    <div className="m-0 p-0 relative h-screen w-full bg-zinc-800">
     <Background/>
     <Foreground/>
    </div>
  )
}

export default App