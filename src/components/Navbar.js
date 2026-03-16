import React from 'react'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
function Navbar() {

  const handleLogout=(e)=>{
    localStorage.removeItem('token');
    window.location.href='/login'
  }
  return (
    <div className='text-white'>
        <div className='w-full px-5 py-2 flex flex-row justify-between'>
            <h1 className="text-3xl md:text-2xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text animate-pulse tracking-widest">
            Socialix
          </h1>
            <div>
            <Menu as="div" className="relative inline-block">
      <MenuButton className="inline-flex w-full justify-center gap-x-1.5  bg-gray-800 px-3 py-2 text-sm font-semibold text-white inset-ring-1 inset-ring-white/5 hover:bg-white/20">
        User
        <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-gray-400" />
      </MenuButton>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right divide-y divide-white/10  bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        <div className="py-1">
          <MenuItem>
            <a
              href="/profile"
              className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden"
            >
              Profile
            </a>
          </MenuItem>
          <MenuItem>
            <a
            onClick={handleLogout}
              href="#"
              className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden"
            >
              Logout
            </a>
          </MenuItem>
        </div>
        
      </MenuItems>
    </Menu>
            </div>
        </div>
    </div>
  )
}

export default Navbar