import React from 'react'
import k from '../assets/Group 6.png'

const Distibuted = () => {
    return (
        <div><section className="bg-white py-20 px-6 md:px-20 lg:px-40 flex flex-col md:flex-row items-center justify-between min-h-[600px] font-sans">
            <div className="max-w-2xl text-left">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
                    <span className="relative inline-block">
                        Make
                        <span className="absolute left-0 bottom-2 w-full h-[6px] bg-blue-600 rounded-full -z-10 opacity-80"></span>
                    </span>{' '}
                    development enjoyable with{' '}
                    <span className="">distributed technologies</span>
                </h1>

                <p className="mt-8 text-gray-500 text-lg leading-relaxed max-w-lg">
                    HarmonyOS treats different smart devices into a single super device,
                    behind which all devices work collaboratively and share their resources
                    to offer a seamless experience for users.
                </p>

                <a
                    href="#"
                    className="mt-10 inline-flex items-center text-gray-900 font-semibold hover:gap-3 transition-all duration-300"
                >
                    Learn more
                    <span className="ml-2 text-xl">›</span>
                </a>
            </div>
            <div>
                <img src={k} alt="" />
            </div>

        </section></div>
    )
}

export default Distibuted