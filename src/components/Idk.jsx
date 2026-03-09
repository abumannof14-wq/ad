import React from 'react'
import im from '../assets/image 7.png'
import im1 from '../assets/image 6.png'
import im2 from '../assets/image 8.png'

const idk = () => {
    return (
        <>
            <h1 className='text-center text-[40px] font-bold'>Business Value</h1>
            <div className=' max-w-302 m-auto flex justify-between'>
                <div className=' text-center border-[1px] border-b-gray-100 rounded-3xl pb-4'>
                    <img className='m-auto' src={im} alt="" />
                    <h3 className='font-bold text-[24px]'>Smart Distribution</h3>
                    <p className='w-[269px] text-[16px]'>Precise scene perception, unified global intent, and closed-loop management of services.</p>
                    <button className='bg-black text-white mt-4 rounded-sm pt-[11px] pl-[14px] w-[272px]'>Learn more</button>
                </div>
                <div className=' text-center border-[1px] border-b-gray-100 rounded-3xl pb-4'>
                    <img className='m-auto' src={im1} alt="" />
                    <h3 className='font-bold text-[24px]'>Boundless Touch Points</h3>
                    <p className='w-[269px] text-[16px]'>1 billion+ hardware touch points, 100+ system-level touch points, and a vast range of application entries.</p>
                    <button className='bg-black text-white mt-4 rounded-sm pt-[11px] pl-[14px] w-[272px]'>Learn more</button>
                </div>
                <div className=' text-center border-[1px] border-b-gray-100 rounded-3xl pb-4'>
                    <img className='m-auto' src={im2} alt="" />
                    <h3 className='font-bold text-[24px]'>Efficient Conversion</h3>
                    <p className='w-[269px] text-[16px]'>100x higher user conversion rate than traditional applications.</p>
                    <button className='bg-black text-white mt-4 rounded-sm pt-[11px] pl-[14px] w-[272px]'>Learn more</button>
                </div>
            </div>
        </>
    )
}

export default idk