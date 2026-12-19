import React, { useEffect, useState } from 'react'
import { socket } from '../socket.jsx'
import sendicon from '../assets/send.png'

const RoomWindow = ({ selectedroom }) => {
    const [auth, setauth] = useState(false)
    const ismember = async () => {
        try {
            if (!selectedroom) return
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/check-room-member?roomid=${selectedroom}`, {
                credentials: 'include',
            })
            const data = await res.json()
            // console.log(data)
            setauth(res.ok)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        ismember()
    }, [selectedroom])
    const RoomAuthentication = () => {
        const [code, setcode] = useState('')
        const handlecodechange = (e) => {
            setcode(e.target.value)
        }
        const checkroomcode = async () => {
            try {
                if (!selectedroom || !code) return
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/check-roomcode`, {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ roomid: selectedroom, roomcode: code })
                })
                const data = await res.json()
                console.log(data)
                setauth(res.ok)
            } catch (error) {
                console.log(error)
            }
        }
        return (
            <section className='bg-red-600 h-full w-full flex justify-center items-center'>
                <div className='flex flex-col gap-3'>
                    <h1 className='text-2xl text-white text-center font-bold'>Enter Room Code</h1>
                    <input onChange={handlecodechange} className='p-3 rounded-2xl border bg-white focus:outline-0' type='text' />
                    <button onClick={() => { checkroomcode() }} className='p-3 w-full bg-black text-white rounded-2xl cursor-pointer'>Enter</button>
                </div>
            </section>
        )
    }
    const Window = () => {
        const [room, setroom] = useState({})
        const [sender, setsender] = useState(null)
        const [messages, setmessages] = useState([])
        const [message, setmessage] = useState('')
        const [conversationid, setconversationid] = useState('')
        useEffect(() => {
            if (!conversationid) return
            socket.emit('join-room', conversationid)
            return () => {
                socket.emit('leave-room', conversationid)
            }
        }, [conversationid])
        useEffect(() => {
            socket.connect()
            const handlemessage = (message) => {
                setmessages(prev => ([...prev, message]))
                // console.log(message)
            }
            socket.on('receive-room-message', handlemessage)
            return () => {
                socket.off('receive-room-message', handlemessage)
                socket.disconnect()
            }
        }, [])
        const sendmessage = () => {
            if (!conversationid || !message.trim() || !selectedroom) return
            socket.emit('send-room-message', {
                conversationid,
                senderid: sender,
                message: message.trim()
            })
            setmessage('')
        }
        const fetchroom = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-rooms?roomid=${selectedroom}`, {
                    credentials: 'include'
                })
                const data = await res.json()
                // console.log(data.rooms)
                if (res.ok) {
                    setroom(data.rooms)
                    setconversationid(data.rooms.conversationid)
                    setsender(data.user)
                }
            } catch (error) {
                console.log(error)
            }
        }
        const fetchroommessage = async () => {
            try {
                // console.log(room.conversationid)
                if (!selectedroom || !conversationid) return
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-message?conversationid=${conversationid}`, {
                    credentials: 'include'
                })
                const data = await res.json()
                // console.log(data)
                if (res.ok) {
                    setmessages(data)
                }
            } catch (error) {
                console.log(error)
            }
        }
        useEffect(() => {
            if (selectedroom) {
                fetchroom()
                fetchroommessage()
            }
        }, [selectedroom, conversationid])

        const handlemessage = (e) => {
            setmessage(e.target.value)
        }
        // console.log(selectedroom)
        return (
            <section className='h-screen w-full flex flex-col justify-between bg-slate-900 overflow-hidden'>
                <div className='h-15 bg-slate-900 flex p-2 items-center gap-3 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.5)]'>
                    <div className='h-12 w-12 rounded-full bg-black text-white flex justify-center items-center capitalize'>{room.roomname?.[0] ?? '$'}</div>
                    <div className='flex flex-1 items-center justify-between w-full'>
                        <div>
                            <h1 className='font-bold text-lg text-white capitalize'>{room.roomname}</h1>
                            <p className='text-[11px] font-semibold text-slate-500'>{room.members?.length ?? 0} members</p>
                        </div>
                        <div className='pl-3 pr-3 p-1 border rounded-2xl border-black text-slate-200 bg-slate-950'>
                            <h4 className='text-center font-light text-[10px] '>Roomcode</h4>
                            <h4 className='text-center text-sm font-semibold'>{room.roomcode}</h4>
                        </div>
                    </div>
                </div>
                <div className='flex-1 min-h-0 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-950 flex flex-col gap-2'>
                    {
                        messages.map((e) => {
                            return (
                                <div className={`max-w-2/3 flex gap-2`}>
                                    <button className='w-10 h-10 mt-1 bg-slate-200 border-2 border-white font-bold rounded-full shrink-0 cursor-pointer capitalize '>
                                        {e.senderid?.name?.slice(0, 2) ?? '$'}
                                    </button>
                                    <div className={`p-3 shadow-md border border-slate-800 rounded-3xl`}>
                                        <h3 className='text-xs text-slate-300 font-semibold capitalize'>{e.senderid.name}</h3>
                                        <p key={e._id} className={`w-fit wrap-break-word self-start text-white`}>{e.message}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
                <div className='w-2/3 h-15 flex mx-auto mt-3 mb-3 bg-black rounded-2xl border border-slate-800 shadow-md'>
                    <input value={message} onChange={handlemessage} className='pl-6 flex-1 font-semibold text-slate-100 focus:outline-0 p-4' placeholder='Send Message' type="text" />
                    <button onClick={sendmessage} className='cursor-pointer'><img src={sendicon} className='w-full h-full invert object-contain p-4' /></button>
                </div>
            </section>
        )
    }
    return (
        // <Window/>
        auth ? <Window /> : <RoomAuthentication />
    )

}

export default RoomWindow