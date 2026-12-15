import React, { memo, useEffect, useState } from 'react'
import { socket } from '../socket.jsx'
import sendicon from '../assets/send.png'

const ChatWindow = ({ selecteduser }) => {
    const [receiver, setreceiver] = useState({})
    const [sender, setsender] = useState(null)
    const [messages, setmessages] = useState([])
    const [message, setmessage] = useState('')
    const [chatid, setchatid] = useState('')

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
        console.log('Component loaded')
        const handlemessage = (msg) => {
            // console.log(msg)
            setmessages(prev => [...prev, msg])
        }
        socket.on('receive-message', handlemessage)
        return () => {
            socket.off('receive-message', handlemessage)
            socket.disconnect()
            console.log('Component removed')
        }

    }, [])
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
        <section className='h-screen w-full flex flex-col justify-between bg-slate-900 overflow-hidden'>
            <div className='h-15 bg-slate-900 flex p-2 items-center gap-3 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.5)]'>
                <div className='h-12 w-12 rounded-full bg-black'></div>
                <h1 className='font-bold text-lg text-white capitalize'>{receiver.name}</h1>
            </div>
            <div className='flex-1 min-h-0 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-950 flex flex-col justify-end gap-2'>
                {
                    messages.map((e) => {
                        return (
                            <p key={e._id} className={`p-3 rounded-3xl max-w-2/3 wrap-break-word shadow-md border border-slate-800 ${e.receiverid === selecteduser ? 'self-end bg-slate-100' : 'self-start bg-slate-950 text-white'}`}>{e.message}</p>
                        )
                    })
                }
            </div>
            <div className='w-2/3 h-15 flex mx-auto mt-3 mb-3 bg-black rounded-2xl border border-slate-800 shadow-md'>
                <input value={message} onChange={handlemessage} className='pl-6 flex-1 font-semibold text-slate-100 focus:outline-0 p-4' placeholder='Send Message' type="text" />
                <button onClick={sendmessage} className='cursor-pointer'><img src={sendicon} className='w-full h-full invert object-contain p-4'/></button>
            </div>
        </section>
    )
}

export default ChatWindow