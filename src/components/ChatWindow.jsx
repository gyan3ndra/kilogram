import React, { memo, useEffect, useState, useRef } from 'react'
import { socket } from '../socket.jsx'
import sendicon from '../assets/send.png'
import backicon from '../assets/back.png'
import ProfileCard from './ProfileCard.jsx'
import MessageMenu from './MessageMenu.jsx'

const ChatWindow = ({ selecteduser, windownumber, setwindownumber }) => {
    const [receiver, setreceiver] = useState({})
    const [showuser, setshowuser] = useState(false)
    const [sender, setsender] = useState(null)
    const [messages, setmessages] = useState([])
    const [message, setmessage] = useState('')
    const [chatid, setchatid] = useState('')
    const [openMenuId, setopenMenuId] = useState(null)
    const bottomref = useRef()

    useEffect(() => {
        if (!chatid) return

        const joinRoom = () => {
            socket.emit('join-room', chatid)
            // console.log('Joined room:', chatid)
        }
        if (socket.connected) {
            joinRoom()
        }

        socket.on('connect', joinRoom)

        return () => {
            socket.off('connect', joinRoom)
            if (socket.connected) {
                socket.emit('leave-room', chatid)
            }
        }
    }, [chatid])
    useEffect(() => {

        socket.connect()
        // console.log('Component loaded')
        const handlemessage = (msg) => {
            // console.log(msg)
            setmessages(prev => [...prev, msg])
        }
        const handledelete = (data) => {
            // console.log(data)
            if (!data.status) return

            setmessages(prev =>
                prev.filter(e => e._id !== data.messageid)
            )
        }
        socket.on('receive-message', handlemessage)
        socket.on('receive-delete-message', handledelete)


        return () => {
            socket.off('receive-message', handlemessage)
            socket.off('receive-delete-message', handledelete)
            socket.disconnect()
            // console.log('Component removed')
        }

    }, [])
    useEffect(() => {
        bottomref.current?.scrollIntoView({
            behavior: 'smooth'
        })
    }, [messages])
    // console.log(messages)
    const fetchconversationid = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-conversation?receiverid=${selecteduser}`, {
                credentials: 'include'
            })
            const data = await res.json()
            setchatid(data.conversationid)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        if (selecteduser) {
            fetchconversationid()
        }
    }, [selecteduser])
    // console.log(chatid)
    const fetchreceiver = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/get-user?id=${selecteduser}`, {
                credentials: 'include'
            })
            const data = await res.json()
            setreceiver(data.user)
            setsender(data.sender)
            // console.log(data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        if (selecteduser) fetchreceiver()
    }, [selecteduser])

    const fetchmessage = async () => {
        if (!chatid) return
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-message?conversationid=${chatid}`, {
                credentials: 'include'
            })
            const data = await res.json()
            setmessages(data)
            // console.log(data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        fetchmessage()
    }, [chatid])
    // const sendmessage = async () => {
    //     if (!message.trim() || !selecteduser || !chatid) return
    //     const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/send-message?conversationid=${chatid}`, {
    //         method: 'POST',
    //         credentials: 'include',
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify({
    //             receiverid: selecteduser,
    //             message
    //         })
    //     })
    //     const data = await res.json()
    //     console.log(data)
    //     setmessage('')
    // }
    const sendmessage = () => {
        if (!message.trim() || !selecteduser || !chatid || !sender) return
        // console.log('SENDING:', {
        //     connected: socket.connected,
        //     chatid
        // })
        socket.emit('send-message', {
            conversationid: chatid,
            receiverid: selecteduser,
            senderid: sender,
            message: message.trim()
        })
        setmessage('')
    }

    const handlemessage = (e) => {
        setmessage(e.target.value)
    }

    // console.log(selecteduser)
    return (
        <section className='relative h-[90vh] md:h-screen w-full flex flex-col justify-between bg-slate-900 overflow-hidden'>
            <div onClick={() => { setshowuser(true) }} className='h-15 cursor-pointer bg-slate-900 flex p-2 items-center gap-3 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.5)]'>
                <div className='h-12 w-12 rounded-full bg-black text-white capitalize flex justify-center items-center'>{receiver?.name?.[0] ?? '$'}</div>
                <h1 className='font-bold text-lg text-white capitalize'>{receiver.name}</h1>
            </div>
            <div className='flex-1 min-h-0 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-950 pt-20'>
                <div className="min-h-full flex flex-col justify-end gap-2">
                    {
                        messages.map((e) => {
                            return (
                                <div onClick={() => { setopenMenuId(e._id) }} key={e._id} className={`cursor-pointer relative p-3 rounded-3xl max-w-2/3 shadow-md border border-slate-800 ${e.receiverid === selecteduser ? 'self-end bg-slate-100' : 'self-start bg-slate-950 text-white'}`}>
                                    <p className={`wrap-break-word `}>
                                        {e.message}
                                    </p>
                                    <div className='absolute p-1 pl-2 pr-2 text-white bg-slate-600 rounded-3xl ml-auto w-fit text-[8px] top-0 right-0 -translate-y-2'>{new Date(e.sendAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</div>
                                    <MessageMenu openMenuId={openMenuId} setopenMenuId={setopenMenuId} selecteduser={selecteduser} e={e} />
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
            <button onClick={() => { setwindownumber(-1) }} className={`absolute h-10 w-10 cursor-pointer bg-white right-0 top-2 rounded-l-3xl flex justify-center items-center p-2 z-10 translate-x-1 md:translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-slate-300`}><img className='w-full h-full' src={backicon} /></button>

            <ProfileCard user={receiver} showuser={showuser} setshowuser={setshowuser} />
            <button onClick={() => { setshowuser(false) }} className={`${showuser ? 'block' : 'hidden'} absolute h-10 w-10 cursor-pointer border border-white bg-slate-950 right-0 top-2 rounded-l-3xl flex justify-center items-center p-2 z-20  translate-x-1 md:translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-slate-800`}><img className='w-full h-full invert' src={backicon} /></button>
        </section>
    )
}

export default ChatWindow