import React from 'react'

function Header() {
  return (
    <>
      <header className='flex justify-evenly'>
        <div className='flex justify-evenly items-center'>
          <img src="/logo.png" className='h-[48px] w-[48px]' />
          <h1 className='text-white font-[inter] font-black '>FloraVision.</h1>
        </div>
        <nav className='flex justify-evenly items-center font-[indieflower] text-white'>
          <ul className='flex justify-evenly items-center font-[indieflower] text-white font-normal text-[24px]'>
            <li className='px-4'>Home</li>
            <li className='px-4'>Plant Type</li>
            <li className='px-4'>More</li>
            <li className='px-4'>Contract</li>
          </ul>
        </nav>
        <div className='flex justify-evenly items-center gap-1'>
          <img src="/searchbar.png" className='h-[26px] w-[26px] mr-3' />
          <img src="/bag.png" className='h-[26px] w-[26px]' />
          <div className='flex flex-col ml-4 gap-2'>
            <div className='text-white w-[31px] h-0 border-[4px] rounded-2xl'></div>
            <div className='text-white  w-[23px] h-0 border-[4px] rounded-2xl'></div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header