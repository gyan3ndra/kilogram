import React, { memo, useEffect, useState } from 'react'
import Profile from './Profile.jsx'
import ChatWindow from './ChatWindow.jsx'
import addgrpicon from '../assets/addgrp.png'
import joingrpicon from '../assets/joingrp.png'
import backicon from '../assets/back.png'
import usericon from '../assets/user.png'
import RoomWindow from './RoomWindow.jsx'
const Chat = (props) => {
  const [user, setuser] = useState({})
  const [show, setshow] = useState(0)
  const [createroom, setcreateroom] = useState(0)
  const [joinroom, setjoinroom] = useState(0)
  const [search, setsearch] = useState('')
  const [selecteduser, setselecteduser] = useState('')
  const [selectedroom, setselectedroom] = useState('')
  const [chat, setchat] = useState(-1)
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
  // console.log(selecteduser)
  useState(() => {
    fetchuser()
  }, [])
  const openchat = (ID) => {
    setchat(1)
    setselecteduser(ID)
  }
  const openroom = (ID) => {
    setchat(2)
    setselectedroom(ID)
  }

  const handlesearch = (e) => {
    setsearch(e.target.value)
  }
  // console.log(search)

  const filterusers = (users) => {
    return users?.filter(user =>
      user?.name.toLowerCase().includes(search.toLowerCase()) ||
      user?.username.toLowerCase().includes(search.toLowerCase())
    )
  }
  const Userscomponent = () => {
    const [users, setusers] = useState([])
    const fetchusers = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/get-users`, {
          credentials: 'include'
        })
        const data = await res.json()
        // console.log(data)
        setusers(data)
        // console.log('fetching users')
      } catch (error) {
        console.log(error)
      }
    }
    useEffect(() => {
      fetchusers()
    }, [])

    return (
      filterusers(users).map((e) => {
        return (
          <button onClick={() => { openchat(e._id) }} key={e.userid} className='border items-center border-slate-800 w-full shrink-0 cursor-pointer h-15 bg-black rounded-2xl p-1 flex gap-2 relative overflow-hidden'>
            <div className='w-11 h-11 rounded-full bg-gray-900 justify-center items-center flex text-white capitalize'>{e?.name[0]}</div>
            <div className='p-1 flex-1 text-left'>
              <h3 className='text-sm font-semibold text-slate-100 w-40 truncate capitalize'>{e.name}</h3>
              <p className='text-xs text-gray-300 font-light w-50 truncate capitalize'>joined on {new Date(e.created).toLocaleDateString('en-GB')}</p>
            </div>
            <div className='absolute w-5 h-5 rounded-full bg-gray-900 right-0 top-1/2 -translate-x-1/2 -translate-y-1/2 p-1 text-[10px] text-white font-bold flex justify-center items-center'></div>
          </button>
        )
      })
    )
  }
  const Convoscomponent = () => {
    const [conversations, setconversations] = useState([])
    const fetchconversations = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-all-convo`, {
          credentials: 'include'
        })
        const data = await res.json()
        setconversations(data)
        // console.log('fetching convos')
      } catch (error) {
        console.log(error)
      }
    }
    useEffect(() => {
      fetchconversations()
    }, [])
    // console.log(conversations)
    return (
      filterusers(conversations).map((e) => {
        return (
          <button onClick={() => { openchat(e._id) }} key={e._id} className='border items-center border-slate-800 w-full shrink-0 cursor-pointer h-15 bg-black rounded-2xl p-1 flex gap-2 relative overflow-hidden'>
            <div className='w-11 h-11 rounded-full bg-gray-900 justify-center items-center flex text-white capitalize'>{e?.name[0]}</div>
            <div className='p-1 flex-1 text-left'>
              <h3 className='text-sm font-semibold text-slate-100 w-40 truncate capitalize'>{e.name}</h3>
            </div>
            <div className='absolute w-5 h-5 rounded-full bg-gray-900 right-0 top-1/2 -translate-x-1/2 -translate-y-1/2 p-1 text-[10px] text-white font-bold flex justify-center items-center'></div>
          </button>
        )
      })
    )
  }
  const Roomcomponent = () => {
    const [rooms, setrooms] = useState([])
    const fetchrooms = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-rooms`, {
          credentials: 'include'
        })
        const data = await res.json()
        setrooms(data)
        // console.log(data)
      } catch (error) {
        console.log(error)
      }
    }
    useEffect(() => {
      fetchrooms()
    }, [])
    return (
      <section className=''>
        <div className='flex gap-3 items-center'>
          <button onClick={() => { setcreateroom(1) }} className='flex h-10 p-2 bg-slate-900 rounded-3xl text-white gap-2 border border-slate-800 cursor-pointer pl-4 pr-4 items-center'><img className='h-full object-contain invert' src={addgrpicon} />create a room</button>
          <button onClick={() => { setjoinroom(1) }} className='flex h-10 p-2 bg-black rounded-3xl text-white gap-2 cursor-pointer invert pl-4 pr-4 items-center'><img className='h-full object-contain invert' src={joingrpicon} />join room</button>
        </div>
        <div className='flex flex-col gap-1 max-h-4/5 overflow-y-scroll mt-3 scrollbar-thin'>
          {rooms?.map((e) => {
            return (
              <button onClick={() => { openroom(e._id) }} key={e._id} className='border items-center border-slate-800 w-full shrink-0 cursor-pointer h-15 bg-black rounded-2xl p-1 flex gap-2 relative overflow-hidden'>
                <div className='w-11 h-11 rounded-full bg-gray-900 justify-center items-center flex text-white capitalize'>{e?.roomname[0]}</div>
                <div className='p-1 flex-1 text-left'>
                  <p className='text-[10px] font-bold text-gray-500'>Room</p>
                  <h3 className='text-sm font-semibold text-slate-100 w-40 truncate capitalize'>{e.roomname}</h3>
                </div>
                <div className='absolute w-5 h-5 rounded-full bg-gray-900 right-0 top-1/2 -translate-x-1/2 -translate-y-1/2 p-1 text-[10px] text-white font-bold flex justify-center items-center'></div>
              </button>
            )
          })}
        </div>
      </section>
    )
  }
  const CreateRoomComponent = () => {
    const [roomdetails, setroomdetails] = useState({
      roomname: '',
      roomcode: ''
    })
    const handleRoomInput = (e) => {
      setroomdetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }
    const CreateARoom = async () => {
      try {
        if (!roomdetails.roomcode || !roomdetails.roomname) return
        const { roomcode, roomname } = roomdetails
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/create-room`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ roomcode, roomname })
        })
        const data = await res.json()
        // console.log(data)
        setroomdetails({
          roomcode: '',
          roomname: ''
        })
        if(res.ok) setcreateroom(0)
      } catch (error) {
        console.log(error)
      }
    }
    return (
      <div className={`absolute ${createroom ? 'translate-0' : '-translate-x-200'} transition-all duration-300 top-0 left-0 w-full h-full bg-slate-900/20 backdrop-blur-md z-10 p-2`}>
        <div><button onClick={() => { setcreateroom(0) }} className='w-8 h-8 cursor-pointer'><img className='w-full h-full object-contain invert' src={backicon} /></button></div>
        <div className='flex flex-col items-center h-full'>
          <h1 className='text-slate-100 font-bold text-2xl text-center capitalize mb-5'>creating a room</h1>
          <div className='w-full flex flex-col items-center justify-center gap-3 *:w-5/6 md:*:w-4/6'>
            <input onChange={handleRoomInput} name='roomname' className='p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white focus:outline-0 font-bold border border-slate-200' type="text" placeholder='Room Name' />
            <input onChange={handleRoomInput} name='roomcode' className='p-3 bg-black/50 backdrop-blur-md rounded-2xl text-white focus:outline-0 font-bold border border-slate-500' type="text" placeholder='Room Code' />
            <button onClick={() => { CreateARoom() }} className='p-3 bg-white rounded-2xl mt-3 cursor-pointer'>create room</button>
          </div>
        </div>
      </div>
    )
  }
  const JoinRoomComponent = () => {
    const [roomcode, setroomcode] = useState('')
    const handleRoomCode = (e) => {
      setroomcode(e.target.value)
    }
    const JoinARoom = async () => {
      try {
        if (!roomcode) return
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/join-room?roomcode=${roomcode}`, {
          credentials: 'include',
        })
        const data = await res.json()
        // console.log(data)
        setroomcode('')
        if(res.ok) setjoinroom(0)
      } catch (error) {
        console.log(error)
      }
    }
    return (
      <div className={`absolute ${joinroom ? 'translate-0' : '-translate-x-200'} transition-all duration-300 top-0 left-0 w-full h-full bg-slate-900/20 backdrop-blur-md z-10 p-2`}>
        <div><button onClick={() => { setjoinroom(0) }} className='w-8 h-8 cursor-pointer'><img className='w-full h-full object-contain invert' src={backicon} /></button></div>
        <div className='flex flex-col items-center h-full'>
          <h1 className='text-slate-100 font-bold text-2xl text-center capitalize mb-5'>Enter room code </h1>
          <div className='w-full flex flex-col items-center justify-center gap-3 *:w-5/6 md:*:w-4/6'>
            <input onChange={handleRoomCode} name='roomcode' className='p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white focus:outline-0 font-bold border border-slate-200' type="text" placeholder='Room Code' />
            <button onClick={() => { JoinARoom() }} className='p-3 bg-white rounded-2xl mt-3 cursor-pointer'>join room</button>
          </div>
        </div>
      </div>
    )
  }
  // console.log(chat)
  // console.log(users)
  return (
    <section className='h-[90vh] md:h-screen bg-slate-950 grid grid-cols-1 md:grid-cols-[40%_60%]'>
      <section className={`relative h-full p-3 overflow-hidden ${chat===-1 ? 'block' : 'hidden lg:block'}`}>
        <div className='flex items-center justify-between'>
          <div>
            <span className='text-white font-extrabold text-lg md:text-3xl'>Kilo</span>
            <span className='text-gray-600 font-extrabold text-sm md:text-2xl'>Gram</span>
          </div>
          <button onClick={() => { setchat(0) }} className='p-1 pl-2 pr-2 hover:bg-slate-200 transition-all duration-300 flex items-center justify-center gap-2 rounded-full cursor-pointer text-black text-sm bg-white'><img src={usericon} className='w-4 h-4 object-contain'/>Profile</button>
        </div>
        <div className='mt-2'>
          <input onChange={handlesearch} className='w-full h-12 bg-slate-900 border border-slate-800 text-white rounded-2xl p-3 focus:outline-0' type="search" />
        </div>
        <div className='h-10 mt-1 flex items-center gap-1'>
          <button onClick={() => setshow(0)} className={`border border-slate-800 w-fit p-1 ${show === 0 ? 'bg-slate-100' : 'bg-slate-900 text-slate-100'} font-semibold rounded-3xl pl-3 pr-3 text-sm cursor-pointer`}>chats</button>
          <button onClick={() => setshow(1)} className={`border border-slate-800 w-fit p-1 ${show === 1 ? 'bg-slate-100' : 'bg-slate-900 text-slate-100'} font-semibold rounded-3xl pl-3 pr-3 text-sm cursor-pointer`}>users</button>
          <button onClick={() => setshow(2)} className={`border border-slate-800 w-fit p-1 ${show === 2 ? 'bg-slate-100' : 'bg-slate-900 text-slate-100'} font-semibold rounded-3xl pl-3 pr-3 text-sm cursor-pointer`}>rooms</button>
        </div>
        <div className='mt-2 flex flex-col gap-2 overflow-y-scroll h-full scrollbar-thin scrollbar-thumb-slate-900'>
          {
            show === 0 ? <Convoscomponent /> : (show === 1 ? <Userscomponent /> : <Roomcomponent />)
          }
        </div>
        {CreateRoomComponent()}
        {JoinRoomComponent()}
      </section>
      <section className={`md:block ${chat!==-1 ? 'block' : 'hidden'}`}>
        <section className='bg-white flex justify-center items-center'>
          {chat === 0 ? (
            <Profile setwindownumber={setchat} windownumber={chat} userinfo={user} />
          ) : chat === 1 ? (
            <ChatWindow setwindownumber={setchat} windownumber={chat} selecteduser={selecteduser} />
          ) : chat === 2 ? (
            <RoomWindow setwindownumber={setchat} windownumber={chat} selectedroom={selectedroom} />
          ) : null}

        </section>
      </section>
    </section>
  )
}

export default Chat