import React, { memo, useState,useEffect } from 'react'
import Navbar from './Navbar'
import { useNavigate } from 'react-router-dom'

const Home = (props) => {
    const navigate = useNavigate()
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/check-auth`,
                    { credentials: 'include' }
                )

                // setauth(res.ok)
                if (res.ok) {
                    navigate('/chat')
                }
            } catch (error) {
                // setauth(false)
            }
        }

        checkAuth()

    }, [])
    return (
        <section className='h-[90vh] md:h-screen bg-gray-950 flex items-center flex-col justify-center'>
            {/* <Navbar/> */}
            <div className='mt-5 flex justify-center items-center flex-col gap-8'>
                <div>
                    <div className=''>
                        <span className='text-7xl md:text-8xl font-extrabold text-white'>KILO</span>
                        <span className='text-4xl md:text-5xl font-extrabold text-gray-600'>GRAM</span>
                    </div>
                    <p className='text-slate-300 font-extralight text-sm text-center'>A productive way to be unproductive.</p>
                </div>
                <div className='flex gap-5'>
                    <a className='text-sm md:text-md p-3 pl-5 pr-5 rounded-2xl bg-white cursor-pointer transition-all duration-300 hover:scale-102' href='/signup'>create account</a>
                    <a className='text-sm md:text-md p-3 pl-10 pr-10 border cursor-pointer transition-all duration-300 hover:scale-102 border-slate-800 rounded-2xl bg-black text-white font-semibold' href='/signin'>login</a>
                </div>
            </div>
        </section>
    )
}


export default Home