import React from 'react'
import kap from '../assets/coputer.png'



const Header = () => {
    return (
        <>
            <div className='bg-slate-100 mt-6'>
                <div className='w-302 m-auto flex justify-between  '>

                    <div className='mt-28'>
                        <h1 className=' text-6xl  text-black font-bold'>HarmonyOS</h1>
                        <p className=' w-98 text-[#87898F] mt-5'>Seamless technology is over here, open source and free operation system. Builth for people, not for profit.</p>
                        <button className='px-6 py-3 bg-black mt-7 text-white font-bold rounded-2xl'>Download latest build</button>
                        <div className=' flex gap-5 mt-6'>
                            <p className='underline underline-balck-1 text-black'>Release notes</p>
                            <p className='underline underline-balck-1 text-black'>Version history</p>
                        </div>
                    </div>

                    <div className='mt-28'>
                        <img src={kap} alt="img" />
                    </div>


                </div>

                <div className='mt-28 text-slate-100'>a</div>
            </div>
        </>
    )
}

export default Header