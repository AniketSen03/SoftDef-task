import React from 'react'

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous"></link>
function Home() {
  return (
    <>
      <div>
        <div>
          <h1 className='font-semibold font-[inter] text-[118px] text-white opacity-75'>Earth’s Exhale</h1>
          <p className='font-medium font-[inter] text-[23px] text-white opacity-75'>"Earth Exhale" symbolizes the purity and vitality of the Earth's natural environment and its essential role in sustaining life.</p>
          <button className='font-semibold font-[inter] text-[118px] text-white opacity-75 border-[2px] rounded-[12px]'>Buy Now</button>
          <button className='font-semibold font-[inter] text-[118px] text-white opacity-75 border-[2px] '><i class="bi bi-play-circle"></i></button>
        </div>
        <div className='bg-transparent border-[1px] blur-[15] border-white h-[644px] w-[521px] rounded-3xl'>
          <img src="/flowerpot.png" alt="" />
          <h1 className='font-normal font-[inter] text-[23px] text-white opacity-75'>Indoor Plant </h1>
          <h1 className='font-semibold font-[inter] text-[118px] text-white opacity-75'>Aglaonema  plant</h1>
          <button className='font-semibold font-[inter] text-[118px] text-white opacity-75 border-[2px] rounded-[12px]'>Buy Now</button>
        </div>
      </div>
    </>
  )
}

export default Home