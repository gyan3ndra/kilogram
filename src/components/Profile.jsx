import React, { memo, useState } from 'react'
import backicon from '../assets/back.png'

const Profile = ({ userinfo, windownumber, setwindownumber }) => {
    const { name, username, userid } = userinfo
    const [user, setuser] = useState(null)
    const fetchuser = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/get-user`, {
                credentials: 'include'
            })
            const data = await res.json()
            setuser(data)
            // console.log(data)
        } catch (error) {
            console.log(error)
        }
    }
    useState(() => {
        fetchuser()
    }, [])
    // console.log(user)

    if (!user) {
        return (
            <section className='h-screen bg-black'>

            </section>
        );
    }

    return (
        <section className='relative h-screen w-full overflow-hidden bg-black'>
            <div className='flex items-center p-4 gap-2 justify-center'>
                <div className='h-35 w-35 rounded-full bg-gray-900 mt-5 overflow-hidden flex items-center text-5xl capitalize justify-center text-white font-bold'>{name.slice(0, 2)}</div>
                <div className='flex-1 overflow-hidden'>
                    <h2 className='text-2xl font-extrabold mt-1 capitalize text-white truncate max-w-50'>{name}</h2>
                    <p className='text-sm text-slate-400 font-semibold w-50 truncate capitalize'>joined on {new Date(user.created).toLocaleDateString('en-GB')}</p>
                </div>
            </div>
            <div className='w-full h-50 grid grid-cols-2 p-2 gap-2'>
                <div className=' *:h-1/2 flex flex-col gap-2 *:rounded-3xl *:border *:border-slate-600'>
                    <div className='bg-slate-900 p-2'>
                        <h1 className='text-sm capitalize text-slate-300 font-semibold p-1 bg-black rounded-2xl pl-3 pr-3 w-fit'>username</h1>
                        <p className='text-md md:text-lg text-white text-center truncate'>{user.username}</p>
                    </div>
                    <div className='bg-slate-900 p-2'>
                        <h1 className='text-sm capitalize text-slate-300 font-semibold p-1 bg-black rounded-2xl pl-3 pr-3 w-fit'>user ID</h1>
                        <p className='text-sm md:text-lg text-white text-center truncate'>{user.userid}</p>
                    </div>
                </div>
                <div className=" grid grid-cols-1 *:rounded-3xl">
                    <div className="bg-slate-100 p-2">
                        <h1 className="text-sm capitalize text-slate-300 font-semibold p-1 bg-black rounded-2xl pl-3 pr-3 w-fit">
                            bio
                        </h1>
                        <p className="text-sm mx-auto text-slate-900 text-center wrap-break-word mt-1 h-30 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                        </p>
                    </div>
                </div>
            </div>
            <button onClick={() => { setwindownumber(-1) }} className={`absolute h-10 w-10 cursor-pointer bg-white right-0 top-2 rounded-l-3xl flex justify-center items-center p-2 z-10 translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-slate-300`}><img className='w-full h-full' src={backicon} /></button>
        </section>
    )

}

export default Profile