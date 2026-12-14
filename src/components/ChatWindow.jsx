import React, { memo, useEffect, useState } from 'react'

const ChatWindow = ({ selecteduser }) => {
    const [receiver, setreceiver] = useState({})
    const [messages, setmessages] = useState([])
    const [message, setmessage] = useState('')
    const [chatid, setchatid] = useState('')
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
        fetchconversationid()
    }, [])
    // console.log(chatid)
    const fetchreceiver = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/get-user?id=${selecteduser}`, {
                credentials: 'include'
            })
            const data = await res.json()
            setreceiver(data)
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
    const sendmessage = async () => {
        if (!message.trim() || !selecteduser || !chatid) return
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/send-message?conversationid=${chatid}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                receiverid: selecteduser,
                message
            })
        })
        const data = await res.json()
        console.log(data)
    }

    const handlemessage = (e) => {
        setmessage(e.target.value)
    }
    // console.log(selecteduser)
    return (
        <section className='h-screen w-full flex flex-col justify-between bg-slate-700 overflow-hidden'>
            <div className='h-15 bg-slate-900 flex p-2 items-center gap-3'>
                <div className='h-full w-15 rounded-full bg-black'></div>
                <h1 className='font-bold text-lg text-white capitalize'>{receiver.name}</h1>
            </div>
            <div className='flex-1 min-h-0 bg-amber-500 p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-950 flex flex-col-reverse gap-2'>
                {
                    messages.map((e)=>{
                        return(
                            <p key={e.sendAt} className={`p-3 rounded-full bg-black text-white font-semibold w-fit ${e.receiverid === selecteduser ? 'self-start' : 'self-end'}`}>{e.message}</p>
                        )
                    })
                }
            </div>
            <div className='w-5/6 flex gap-5 mx-auto mt-3 mb-3'>
                <input value={message} onChange={handlemessage} className='h-15 flex-1 rounded-full font-semibold bg-slate-950 text-white focus:outline-0 p-4' placeholder='message' type="text" />
                <button onClick={sendmessage} className='h-15 w-20 rounded-full bg-white cursor-pointer'></button>
            </div>
        </section>
    )
}

export default ChatWindow