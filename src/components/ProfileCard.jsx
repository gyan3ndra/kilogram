import React, { memo, useState } from 'react'
import usernameicon from '../assets/username.png'

const ProfileCard = ({showuser,setshowuser,user}) => {
    const [firstname, lastname] = user?.name?.split(' ') || '$'
    const handlecopy = async (input) => {
        await navigator.clipboard.writeText(input)
    }
    return (
        <section className={`absolute transition-all duration-300 ${showuser ? 'translate-0' : '-translate-y-250'} bg-slate-950/50 backdrop-blur-md w-full h-full flex justify-center items-center`}>
            <div className='overflow-hidden relative w-90 h-120 bg-black/60 rounded-2xl mt-5 flex flex-col p-2 '>
                <div className='flex items-center gap-2'>
                    <div className='border-2 shrink-0 border-black w-40 h-40 bg-slate-900 rounded-full flex justify-center items-center text-white text-6xl capitalize shadow-md'>{user?.name?.slice(0, 2) || "$"}</div>
                    <div className='min-w-0 flex-1'>
                        <h1 className='text-2xl font-extrabold text-white capitalize truncate'>{firstname}</h1>
                        <h1 className='text-2xl font-extrabold text-white capitalize truncate'>{lastname}</h1>
                        <p className='text-sm text-slate-400 font-semibold truncate capitalize'>joined on {new Date(user.created).toLocaleDateString('en-GB')}</p>
                    </div>
                </div>
                <div className='flex flex-col flex-1 mt-2 gap-2'>
                    <div className='w-full rounded-2xl bg-slate-800 h-20 flex overflow-hidden gap-4 pr-2'>
                        <div className='bg-slate-700 p-5'>
                            <img className='w-10 h-10 invert' src={usernameicon} />
                        </div>
                        <div onClick={() => { handlecopy(user.username) }} className='flex-1 min-w-0 overflow-x-auto flex items-center scrollbar-thin scrollbar-thumb-slate-900'>
                            <h1 className='text-2xl text-slate-200 font-extrabold whitespace-nowrap'>
                                {user?.username}
                            </h1>
                        </div>
                    </div>
                    <div className='w-full rounded-2xl bg-slate-800 flex-1 p-3 flex flex-col justify-center items-center overflow-hidden'>
                        <h1 className='p-1 pl-4 pr-4 rounded-2xl text-white bg-slate-900 shadow-md self-start mb-2 capitalize font-semibold'>bio</h1>
                        <p className='text-white text-center h-35 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-900'>{user?.bio || 'empty bio'}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProfileCard