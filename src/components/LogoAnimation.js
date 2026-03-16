import React from 'react'

function LogoAnimation() {
  return (
     <div className="flex flex-col items-center justify-center h-screen bg-black gap-6">
          
          <h1 className="text-7xl md:text-9xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text animate-pulse tracking-widest">
            Socialix
          </h1>

          <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>

        </div>
  )
}

export default LogoAnimation