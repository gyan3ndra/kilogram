import React, { memo, useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import erroricon from '../assets/error.png'
const Signin = () => {
    const navigate = useNavigate()
    const [validationmessage, setvalidationmessage] = useState('')
    useEffect(() => {
        if (!validationmessage) return
        const time = setTimeout(() => {
            setvalidationmessage('')
        }, 3000)
        return () => {
            clearTimeout(time)
        }
    }, [validationmessage])
    const [details, setdetails] = useState({
        username: '',
        password: ''
    })
    const signin = async () => {
        try {
            // if (!details.password || !details.username) {
            //     return
            // }
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/account/signin`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(details)
            })
            const data = await res.json()
            setvalidationmessage(data.message)
            if (res.ok) {
                navigate('/chat')
            }
        } catch (error) {
            console.log(error)
        }
    }
    const updatedetails = (e) => {
        setdetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }
    return (
        <section className='h-[90vh] relative md:h-screen bg-gray-950 overflow-hidden flex justify-center p-3'>
            <div className='mt-15 text-center max-w-100 h-fit p-2'>

                <div>
                    <span className='text-4xl text-white font-extrabold pr-2'>Sign</span>
                    <span className='text-4xl text-gray-500 font-extrabold'>In</span>
                </div>

                <div className='mt-8 *:mt-4'>
                    <input value={details.username} onChange={updatedetails} name='username' className='border rounded-2xl border-slate-700 text-black bg-gray-400 focus:outline-0 p-4 pl-5 pr-5 w-full' type="text" placeholder='username' />
                    <input value={details.password} onChange={updatedetails} name='password' className='border rounded-2xl border-slate-700 text-white focus:outline-0 p-4 pl-5 pr-5 w-full' type="password" placeholder='password' />
                </div>
                <div className='flex justify-between px-1 mt-3'>
                    <p className='text-xs text-slate-300'>don't have a account?</p>
                    <a className='text-xs text-slate-300' href="/signup">signUp</a>
                </div>
                <button onClick={() => { signin() }} className='w-full bg-white p-3 font-semibold rounded-2xl cursor-pointer hover:scale-101 transition-all duration-300 mt-4'>{"Sign In"}</button>
            </div>
            <div className={`absolute bottom-3 text-sm left-1/2 transition-all duration-300 bg-slate-900 -translate-x-1/2 text-white p-2 rounded-2xl capitalize ${validationmessage ? 'translate-0' : 'translate-y-100'} flex pl-3 pr-3 items-center gap-2 justify-center`}><img src={erroricon} className='w-3 h-3 invert'/>{validationmessage}</div>
        </section>
    )
}

export default Signin