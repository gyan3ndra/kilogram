import React, { memo, useState } from 'react'
import Profile from './Profile.jsx'
import ChatWindow from './ChatWindow.jsx'

const Chat = (props) => {
  const [user,setuser] = useState({})
  const chats = [1]
  const [chat, setchat] = useState(-1)
  const fetchuser = async ()=>{
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/get-user`,{
        credentials:'include'
      })
      const data = await res.json()
      setuser(data)
      // console.log(data)
    } catch (error) {
      console.log(error)
    }
  }
  useState(()=>{
    fetchuser()
  },[])

  return (
    <section className='h-screen bg-slate-950 grid grid-cols-[40%_60%]'>
      <section className='h-full bg-white p-3 overflow-hidden'>
        <div className='flex items-center justify-between'>
          <div>
            <span className=' font-extrabold text-lg md:text-4xl'>Kilo</span>
            <span className='text-gray-600 font-extrabold text-sm md:text-3xl'>Gram</span>
          </div>
          <div onClick={() => { setchat(0) }} className='w-20 h-10 bg-slate-950 rounded-full cursor-pointer'></div>
        </div>
        <div className='mt-2'>
          <input className='w-full h-10 bg-slate-900 border border-slate-800 text-white rounded-2xl p-3 focus:outline-0' type="search" />
        </div>
        <div className='mt-2 flex flex-col gap-2 overflow-y-scroll h-full scrollbar-thin scrollbar-thumb-slate-900'>
          {
            chats.map((e) => {
              return (
                <button onClick={() => { setchat(e) }} key={e} className='w-full shrink-0 cursor-pointer h-15 bg-black rounded-2xl p-1 flex gap-2 relative overflow-hidden'>
                  <div className='w-15 h-full rounded-2xl bg-gray-900'></div>
                  <div className='p-1 flex-1 text-left'>
                    <h3 className='text-sm font-semibold text-slate-100 w-40 truncate'>hello</h3>
                    <p className='text-xs text-gray-300 font-light w-50 truncate'>hhhhhhhhhhhhhhhhhhhhhhh</p>
                  </div>
                  <div className='absolute w-5 h-5 rounded-full bg-gray-900 right-0 top-1/2 -translate-x-1/2 -translate-y-1/2 p-1 text-[10px] text-white font-bold flex justify-center items-center'>{e}</div>
                </button>
              )
            })
          }
        </div>
      </section>
      <section className='h-full bg-white flex justify-center items-center'>

        {chat === -1 ? (
          <h1 className='font-extrabold text-5xl text-center'>
            Welcome to KiloGram
          </h1>
        ) : chat === 0 ? (
          <Profile userinfo={user} />
        ) : (
          <ChatWindow chatid={chat}/>
        )}

      </section>
    </section>
  )
}

export default Chat