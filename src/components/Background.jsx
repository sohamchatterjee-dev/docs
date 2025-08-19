import React from 'react'

function Background() {
  return (
       <>
            <div className='fixed z-[2] w-full h-screen'>
                <div className='absolute top-[5%] w-full py-2 flex justify-center text-zinc-600 text-xl font-semibold'>Documents.</div>
                <h1 className=" m-0  p-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9vw] leading-none tracking-tighter font-semibold text-zinc-900">Docs.</h1>
            </div>
            
       </>
  )
}

export default Background