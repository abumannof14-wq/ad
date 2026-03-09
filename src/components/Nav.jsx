import React from 'react'
import lupa from '../assets/lupa.png';
import odam from '../assets/odam.png';
import uzb from '../assets/uzb.png';



const Nav = () => {
  return (
    <>
      <div className=' w-302 m-auto'>
        <nav className=' flex justify-between items-center mt-5'>
          <div className=' text-black flex gap-5 items-center'>
            <h1 className=' text-4xl font-bold'>HarmonyOS</h1>
            <p>Home</p>
            <p>About</p>
            <p>Developer</p>
            <p>Community</p>
          </div>
          <div className=' flex gap-5 items-center'>
            <img src={lupa} alt="img" />
            <img src={odam} alt="img" />
            <img src={uzb} alt="img" />
          </div>
        </nav>
      </div>
    </>
  )
}

export default Nav