import { useState, useRef, useEffect } from "react"
import { socket } from "../socket.jsx"
import copyicon from '../assets/copy.png'
import deleteicon from '../assets/delete.png'

const MessageMenu = ({ e, selecteduser, sender, openMenuId,setopenMenuId }) => {
    // const [showmessagemenu, setshowmessagemenu] = useState(false)
    const showmessagemenu = openMenuId === e._id
    const toggleMenu = () => {
        setopenMenuId(prev => prev === e._id ? null : e._id)
    }
    const menu = useRef()
    const copymessage = async (input) => {
        await navigator.clipboard.writeText(input)
        setopenMenuId(null)
    }
    useEffect(() => {
        if (showmessagemenu && menu.current) {
            menu.current.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            })
        }
    }, [showmessagemenu])
    const messageSender = e.senderid?._id ?? e.senderid

    const issender = sender
        ? String(sender) === String(messageSender)
        : String(e.receiverid) === String(selecteduser)
    const deletemessage = async () => {
        socket.emit('delete-message', e)
        setopenMenuId(null)
    }
    return (
        <>
            <button
                onClick={(event) => {
                    event.stopPropagation()
                    // setshowmessagemenu(prev => !prev)
                    // console.log('clicked')
                    toggleMenu()
                }}
                className="absolute inset-0 w-full h-full z-10 cursor-pointer"
            />
            {
                showmessagemenu && (<ul ref={menu} className={` *:p-2 *:rounded-2xl absolute rounded-2xl w-30 z-20 -translate-y-10 backdrop-blur-md ${issender ? '  bg-slate-300/50 text-white *:hover:bg-slate-100 *:hover:text-black top-2 right-2' : ' bg-slate-300/50 text-white *:hover:bg-slate-100 *:hover:text-black top-2 left-2 border border-slate-800'} p-1 shadow-md `}>
                    <li onClick={() => { copymessage(e.message) }} className={`flex gap-3 items-center hover:*:invert-0`}><img className={`w-4 h-4 invert`} src={copyicon} /> copy</li>
                    <li onClick={() => { deletemessage() }} className={`flex gap-3 items-center ${issender ? 'block' : 'hidden'} hover:*:invert-0`}> <img className={`w-4 h-4 invert`} src={deleteicon} /> delete</li>
                </ul>)
            }

        </>
    )
}

export default MessageMenu