import React, { memo, useState } from 'react'
import Profile from './Profile.jsx'
import ChatWindow from './ChatWindow.jsx'

const Chat = (props) => {
  const [user, setuser] = useState({})
  const [show,setshow] = useState(0)
  const [search,setsearch] = useState('')
  const [selecteduser, setselecteduser] = useState('')
  const [users, setusers] = useState([])
  const [chat, setchat] = useState(0)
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
  const fetchusers = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/get-users`, {
        credentials: 'include'
      })
      const data = await res.json()
      // console.log(data)
      setusers(data)
      // console.log(data)
    } catch (error) {
      console.log(error)
    }
  }
  // console.log(selecteduser)
  useState(() => {
    fetchuser()
    fetchusers()
  }, [])
  const openchat = (ID)=>{
    setchat(1)
    setselecteduser(ID)
  }

  const handlesearch = (e)=>{
    setsearch(e.target.value)
  }
  console.log(search)

  const filterusers = ()=>{
    return users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.username.toLowerCase().includes(search.toLowerCase())
    )
  }
  console.log(users)
  return (
    <section className='h-screen bg-slate-950 grid grid-cols-[40%_60%]'>
      <section className='h-full p-3 overflow-hidden'>
        <div className='flex items-center justify-between'>
          <div>
            <span className='text-white font-extrabold text-lg md:text-3xl'>Kilo</span>
            <span className='text-gray-600 font-extrabold text-sm md:text-2xl'>Gram</span>
          </div>
          <div onClick={() => { setchat(0) }} className='w-20 h-10 bg-slate-950 rounded-full cursor-pointer'></div>
        </div>
        <div className='mt-2'>
          <input onChange={handlesearch} className='w-full h-12 bg-slate-900 border border-slate-800 text-white rounded-2xl p-3 focus:outline-0' type="search" />
        </div>
        <div className='h-10 mt-1 flex items-center gap-1'>
          <button onClick={()=>setshow(0)} className='border border-slate-800 w-fit p-2 h-full bg-slate-900 text-white rounded-2xl pl-3 pr-3 text-sm cursor-pointer'>chats</button>
          <button onClick={()=>setshow(1)} className='border border-slate-800 w-fit p-2 h-full bg-slate-900 text-white rounded-2xl pl-3 pr-3 text-sm cursor-pointer'>users</button>
        </div>
        <div className='mt-2 flex flex-col gap-2 overflow-y-scroll h-full scrollbar-thin scrollbar-thumb-slate-900'>
          {
            show===1 ? filterusers().map((e) => {
              return (
                <button onClick={() => { openchat(e._id) }} key={e.userid} className='border items-center border-slate-800 w-full shrink-0 cursor-pointer h-15 bg-black rounded-2xl p-1 flex gap-2 relative overflow-hidden'>
                  <div className='w-11 h-11 rounded-full bg-gray-900'></div>
                  <div className='p-1 flex-1 text-left'>
                    <h3 className='text-sm font-semibold text-slate-100 w-40 truncate capitalize'>{e.name}</h3>
                    <p className='text-xs text-gray-300 font-light w-50 truncate'>joined on {new Date(e.created).toLocaleDateString('en-GB')}</p>
                  </div>
                  <div className='absolute w-5 h-5 rounded-full bg-gray-900 right-0 top-1/2 -translate-x-1/2 -translate-y-1/2 p-1 text-[10px] text-white font-bold flex justify-center items-center'></div>
                </button>
              )
            }) : <div className='self-center font-bold text-white '>CHATS</div>
          }
        </div>
      </section>
      <section className='h-full bg-white flex justify-center items-center'>

        {/* {chat === -1 ? (
          <h1 className='font-extrabold text-5xl text-center'>
            Welcome to KiloGram
          </h1>
        ) : chat === 0 ? (
          <Profile userinfo={user} />
        ) : (
          <ChatWindow chatid={-1} receiverid={selecteduser} />
        )} */}
        {chat === 0 ? (
          <Profile userinfo={user} />
        ) : (
          <ChatWindow selecteduser={selecteduser} />
        )}

      </section>
    </section>
  )
}

export default Chat