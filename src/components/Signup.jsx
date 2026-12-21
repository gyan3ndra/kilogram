import React, { memo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Signup = () => {
    const navigate = useNavigate()
    const [details, setdetails] = useState({
        firstname: '',
        lastname: '',
        username: '',
        password: '',
        confirmpassword: '',
    })
    const [page, setpage] = useState(1)

    const Page1 = () => {
        return (
            <div className='mt-8 *:mt-4'>
                <input value={details.firstname} onChange={updatedetails} name='firstname' className='bg-gray-400 border rounded-2xl border-slate-700 text-black focus:outline-0 p-4 pl-5 pr-5 w-full' type="text" placeholder='first name' />
                <input value={details.lastname} onChange={updatedetails} name='lastname' className='border rounded-2xl border-slate-700 text-white focus:outline-0 p-4 pl-5 pr-5 w-full' type="text" placeholder='last name' />
                <div className='flex justify-between px-1 mt-3'>
                    <p className='text-xs text-slate-300'>already have a account?</p>
                    <a className='text-xs text-slate-300' href="/signin">signIn</a>
                </div>
                <button onClick={() => { setpage(page + 1) }} className='w-full bg-white p-3 font-semibold rounded-2xl cursor-pointer hover:scale-102 transition-all duration-300'>{"Next"}</button>
            </div>
        )
    }
    const Page2 = () => {
        return (
            <div className='mt-8 w-full'>
                <p className='text-sm text-slate-300 text-left mt-4 pl-1 mb-2'>create a username.</p>
                <input value={details.username} onChange={updatedetails} name='username' className='border rounded-2xl border-slate-700 text-white focus:outline-0 p-4 pl-5 pr-5 w-full' type="text" placeholder='username' />

                <div className='grid grid-cols-2 w-full *:w-full gap-3'>
                    <button onClick={() => { setpage(page - 1) }} className=' bg-black border border-slate-700 text-white p-3 font-semibold rounded-2xl cursor-pointer hover:scale-102 transition-all duration-300 mt-4'>{"back"}</button>
                    <button onClick={() => { setpage(page + 1) }} className='w-full bg-white p-3 font-semibold rounded-2xl cursor-pointer hover:scale-102 transition-all duration-300 mt-4'>{"Next"}</button>
                </div>
            </div>
        )
    }
    const Page3 = () => {
        return (
            <div className='mt-8 *:mt-4'>
                <input value={details.password} onChange={updatedetails} name='password' className='border rounded-2xl border-slate-700 text-black bg-gray-400 focus:outline-0 p-4 pl-5 pr-5 w-full' type="password" placeholder='password' />
                <input value={details.confirmpassword} onChange={updatedetails} name='confirmpassword' className='border rounded-2xl border-slate-700 text-white focus:outline-0 p-4 pl-5 pr-5 w-full' type="password" placeholder='confirm password' />
                <div className='grid grid-cols-2 w-full *:w-full gap-3'>
                    <button onClick={() => { setpage(page - 1) }} className=' bg-black border border-slate-700 text-white p-3 font-semibold rounded-2xl cursor-pointer hover:scale-102 transition-all duration-300 mt-4'>{"back"}</button>
                    <button onClick={() => { signup() }} className=' bg-white p-3 font-semibold rounded-2xl cursor-pointer hover:scale-102 transition-all duration-300 mt-4'>{"Sign Up"}</button>
                </div>
            </div>
        )
    }

    const signup = async () => {
        try {
            const {confirmpassword,...userdetails} = details
            if(details.password!==details.confirmpassword){
                console.log('password didnt matched')
                return
            }
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/account/signup`,{
                method:'POST',
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(userdetails)
            })
            const data = await res.json()
            // console.log(data)
            if(res.ok){
                navigate('/signin')
            }
        } catch (error) {
            console.log(error)
        }
    }

    const updatedetails = (e) => {
        setdetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <section className='h-[90vh] md:h-screen bg-gray-950 flex justify-center p-3'>
            <div className='mt-15 text-center max-w-100 h-fit p-2'>
                <div>
                    <span className='text-4xl text-white font-extrabold pr-2'>Create</span>
                    <span className='text-4xl text-gray-500 font-extrabold'>Account</span>
                </div>
                {page === 1 && Page1()}
                {page === 2 && Page2()}
                {page === 3 && Page3()}
            </div>
        </section>
    )
}

export default Signup