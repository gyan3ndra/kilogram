import React, { useEffect, useRef, useState } from 'react'
import { socket } from '../socket.jsx'
import sendicon from '../assets/send.png'
import backicon from '../assets/back.png'
import ProfileCard from './ProfileCard.jsx'
import MessageMenu from './MessageMenu.jsx'

const RoomWindow = ({ selectedroom, windownumber, setwindownumber }) => {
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
            <section className='relative h-[90vh] md:h-screen bg-black backdrop-blur-lg w-full flex justify-center items-center overflow-hidden'>
                <div className='flex flex-col gap-3'>
                    <h1 className='text-2xl text-white text-center font-bold'>Enter Room Code</h1>
                    <input onChange={handlecodechange} className='p-3 rounded-2xl border bg-white focus:outline-0' type='text' />
                    <button onClick={() => { checkroomcode() }} className='p-3 w-full bg-black text-white rounded-2xl cursor-pointer border border-slate-700'>Enter</button>
                </div>
                <button onClick={() => { setwindownumber(-1) }} className={`absolute h-10 w-10 cursor-pointer bg-white right-0 top-2 rounded-l-3xl flex justify-center items-center p-2 z-10 translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-slate-300`}><img className='w-full h-full' src={backicon} /></button>
            </section>
        )
    }
    const Window = () => {
        const [room, setroom] = useState({})
        const [sender, setsender] = useState(null)
        const [messages, setmessages] = useState([])
        const [message, setmessage] = useState('')
        const [conversationid, setconversationid] = useState('')
        const [openMenuId, setopenMenuId] = useState(null)
        const bottomref = useRef()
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
            const handledelete = (data) => {
                // console.log(data)
                if (!data.status) return

                setmessages(prev =>
                    prev.filter(e => e._id !== data.messageid)
                )
            }
            socket.on('receive-delete-message', handledelete)
            return () => {
                socket.off('receive-room-message', handlemessage)
                socket.off('receive-delete-message', handledelete)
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
        useEffect(() => {
            bottomref.current?.scrollIntoView({
                behavior: 'smooth'
            })
        }, [messages])
        const handlemessage = (e) => {
            setmessage(e.target.value)
        }
        const handlecopy = async (input) => {
            await navigator.clipboard.writeText(input)
        }
        // console.log(selectedroom)
        return (
            <section className='relative h-[90vh] md:h-screen w-full flex flex-col justify-between bg-slate-900 overflow-hidden'>
                <div className='h-15 bg-slate-900 flex p-2 items-center gap-3 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.5)]'>
                    <div className='h-12 w-12 rounded-full bg-black text-white flex justify-center items-center capitalize'>{room.roomname?.[0] ?? '$'}</div>
                    <div className='flex flex-1 items-center justify-between w-full'>
                        <div>
                            <h1 className='font-bold text-lg text-white capitalize'>{room.roomname}</h1>
                            <p className='text-[11px] font-semibold text-slate-500'>{room.members?.length ?? 0} members</p>
                        </div>
                        <div onClick={() => { handlecopy(room.roomcode) }} className='cursor-pointer pl-3 pr-3 p-1 border rounded-2xl border-black text-slate-200 bg-slate-950 mr-10'>
                            <h4 className='text-center font-light text-[10px] '>Roomcode</h4>
                            <h4 className='text-center text-sm font-semibold'>{room.roomcode}</h4>
                        </div>
                    </div>
                </div>
                <div className='flex-1 min-h-0 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-950 pt-20'>
                    <div className="min-h-full flex flex-col justify-end gap-2">
                        {
                            messages.map((e) => {
                                return (
                                    <div key={e._id} className={`max-w-2/3 flex gap-2 ${String(sender) === String(e.senderid?._id ?? e.senderid) ? 'self-end' : 'self-start'}`}>
                                        <button className={`w-10 h-10 mt-1 bg-slate-200 border-2 border-white font-bold rounded-full shrink-0 cursor-pointer capitalize ${sender?.toString() === e?.senderid?._id?.toString() ? 'hidden' : 'block'}`}>
                                            {e.senderid?.name?.slice(0, 2) ?? '$'}
                                        </button>
                                        <div onClick={() => { setopenMenuId(e._id) }} className={`relative cursor-pointer p-3 shadow-md border border-slate-800 rounded-3xl ${String(sender) === String(e.senderid?._id ?? e.senderid) ? 'bg-slate-100' : 'bg-slate-950'}`}>
                                            <h3 className={`text-xs text-slate-300 font-semibold capitalize ${String(sender) === String(e.senderid?._id ?? e.senderid) ? 'hidden' : 'block'}`}>{e.senderid.name}</h3>
                                            <p key={e._id} className={`w-fit wrap-break-word self-start ${String(sender) === String(e.senderid?._id ?? e.senderid) ? 'text-black' : 'text-white'}`}>{e.message}</p>
                                            <div className='absolute p-1 pl-2 pr-2 text-white bg-slate-600 rounded-3xl ml-auto w-fit text-[8px] top-0 right-0 -translate-y-2'>{new Date(e.sendAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</div>
                                            <MessageMenu openMenuId={openMenuId} setopenMenuId={setopenMenuId} selecteduser={selectedroom} sender={sender} e={e} />
                                        </div>
                                    </div>
                                )
                            })
                        }
                        <div ref={bottomref}></div>
                    </div>
                </div>
                <div className='w-3/4 md:w-2/3 h-15 flex mx-auto mt-3 mb-3 bg-black rounded-2xl border border-slate-800 shadow-md items-center justify-center'>
                    <input value={message} onChange={handlemessage} className='pl-3 flex-1 font-semibold text-slate-100 focus:outline-0 p-3 md:p-4' placeholder='Send Message' type="text" />
                    <button onClick={sendmessage} className='cursor-pointer h-10 w-10 p-2 flex justify-center items-center '><img src={sendicon} className='w-full h-full invert object-contain' /></button>
                </div>
                <button onClick={() => { setwindownumber(-1) }} className={`absolute h-10 w-10 cursor-pointer bg-white right-0 top-2 rounded-l-3xl flex justify-center items-center p-2 z-10 translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-slate-300`}><img className='w-full h-full' src={backicon} /></button>
            </section>
        )
    }
    return (
        // <Window/>
        auth ? <Window /> : <RoomAuthentication />
        // <RoomAuthentication />
    )

}

export default RoomWindow