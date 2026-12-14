import React, { memo, useState } from 'react'

const ChatWindow = ({ chatid }) => {
    const [message, setmessage] = useState('')
    const sendmessage = async () => {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/send-message`,{
            credentials:'include'
        })
    }
    const handlemessage = (e) => {
        setmessage(e.target.value)
    }
    return (
        <section className='h-screen w-full flex flex-col justify-between bg-slate-700 overflow-hidden'>
            <div className='h-15 bg-slate-900 flex p-2 items-center gap-3'>
                <div className='h-full w-15 rounded-full bg-black'></div>
                <h1 className='font-bold text-lg text-white capitalize'>kronos</h1>
            </div>
            <div className='flex-1 min-h-0 bg-amber-500 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-950 flex flex-col-reverse gap-2'>
                
            </div>
            <div className='w-5/6 flex gap-5 mx-auto mt-3 mb-3'>
                <input value={message} onChange={handlemessage} className='h-15 flex-1 rounded-full font-semibold bg-slate-950 text-white focus:outline-0 p-4' placeholder='message' type="text" />
                <button onClick={sendmessage} className='h-15 w-20 rounded-full bg-white cursor-pointer'></button>
            </div>
        </section>
    )
}

export default ChatWindow