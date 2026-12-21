import React, { memo, useState, useEffect } from 'react'
import backicon from '../assets/back.png'
import editicon from '../assets/edit.png'
import closeicon from '../assets/close.png'
import logouticon from '../assets/logout.png'
import { useNavigate } from 'react-router-dom'

const Profile = ({ userinfo, windownumber, setwindownumber }) => {
    const navigate = useNavigate()
    const [user, setuser] = useState(null)
    const [logout,setlogout] = useState(false)
    const [changed, setchanged] = useState(false)
    const [editeddetails, setediteddetails] = useState({
        name: '',
        username: '',
        bio: ''
    })
    useEffect(() => {
        if (user) {
            setediteddetails({
                name: user.name || '',
                username: user.username || '',
                bio: user.bio || ''
            })
        }
    }, [user])
    const [edit, setedit] = useState(false)
    // const [copy,setcopy] = useState('copy')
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
    useEffect(() => {
        fetchuser()
    }, [])
    useEffect(() => {
        if (!user) return

        const isChanged =
            editeddetails.name !== (user.name || '') ||
            editeddetails.username !== (user.username || '') ||
            editeddetails.bio !== (user.bio || '')

        setchanged(isChanged)

    }, [editeddetails, user])
    // console.log(user)

    const handlecopy = async (input) => {
        await navigator.clipboard.writeText(input)
        // setcopy('copied')
    }
    const handleeditchange = (e) => {
        setediteddetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }
    const changedetails = async () => {
        try {
            if (changed === false) return
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/profile/edit`, {
                method: 'PATCH',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(editeddetails)
            })
            const data = await res.json()
            if (res.ok) {
                setuser(data.user)
                setediteddetails({
                    name: data.user.name,
                    username: data.user.username,
                    bio: data.user.bio
                })
                setchanged(false)
                setedit(false)
            }
        } catch (error) {
            console.log(error)
        }
    }
    const handlelogout = async ()=>{
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/account/logout`,{
                method:'POST',
                credentials:'include'
            })
            const data = await res.json()
            if(res.ok){
                navigate('/signin')
                return
            }
            // console.log(data)
        } catch (error) {
            console.log(error)
        }
    }
    if (!user) {
        return (
            <section className='h-screen bg-black'>

            </section>
        )
    }
    // console.log(editeddetails)
    return (
        <section className='relative h-[90vh] md:h-screen w-full overflow-hidden bg-black'>
            <div className='flex items-center p-4 gap-2 justify-center'>
                <div className='h-35 w-35 rounded-full bg-gray-900 mt-5 overflow-hidden flex items-center text-5xl capitalize justify-center text-white font-bold'>{user.name.slice(0, 2)}</div>
                <div className='flex-1 overflow-hidden'>
                    <h2 className='text-2xl font-extrabold mt-1 capitalize text-white truncate max-w-50'>{user.name}</h2>
                    <p className='text-sm text-slate-400 font-semibold w-50 truncate capitalize'>joined on {new Date(user.created).toLocaleDateString('en-GB')}</p>
                </div>
            </div>
            <div className='w-full h-50 grid grid-cols-2 p-2 gap-2'>
                <div className=' *:h-1/2 flex flex-col gap-2 *:rounded-3xl *:border *:border-slate-600'>
                    <div onClick={() => { handlecopy(user.username) }} className='bg-slate-900 p-2 cursor-pointer'>
                        <h1 className='text-sm capitalize text-slate-300 font-semibold p-1 bg-black rounded-2xl pl-3 pr-3 w-fit'>username</h1>
                        <p className='text-md md:text-lg text-white text-center truncate'>{user.username}</p>
                    </div>
                    <div onClick={() => { handlecopy(user.userid) }} className='bg-slate-900 p-2 cursor-pointer'>
                        <h1 className='text-sm capitalize text-slate-300 font-semibold p-1 bg-black rounded-2xl pl-3 pr-3 w-fit'>user ID</h1>
                        <p className='text-sm md:text-lg text-white text-center truncate'>{user.userid}</p>
                    </div>
                </div>
                <div className=" grid grid-cols-1 *:rounded-3xl">
                    <div className="bg-slate-100 p-2">
                        <h1 className="text-sm capitalize text-slate-300 font-semibold p-1 bg-black rounded-2xl pl-3 pr-3 w-fit">
                            bio
                        </h1>
                        <p className="text-sm mx-auto text-slate-900 text-center wrap-break-word mt-1 h-30 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                            {user?.bio || 'empty bio'}
                        </p>
                    </div>
                </div>
            </div>
            <section className={`absolute w-full h-full bg-slate-900/50 backdrop-blur-md top-0 left-0 ${edit ? 'translate-0' : 'translate-x-250'} transition-all duration-300 p-2`}>
                <h1 className='text-4xl font-extrabold text-white p-2'>EDIT PROFILE</h1>
                <button onClick={() => { changedetails() }} className={`p-2 pl-4 pr-4 bg-green-400 text-white mb-2 cursor-pointer rounded-2xl font-bold transition-all duration-300 ${changed ? 'block translate-0' : 'hidden translate-x-50'}`}>save</button>
                <div className='w-full rounded-2xl bg-slate-800 h-fit p-2 pb-5 mb-2'>
                    <h1 className='text-xs text-slate-200 font-semibold mb-2 bg-slate-900 w-fit p-1 rounded-2xl pl-2 pr-2'>your name</h1>
                    <input value={editeddetails.name} onChange={handleeditchange} className='text-white w-full p-2 border-b-2 border-b-black capitalize font-semibold focus:outline-0' type="text" name="name" />
                </div>
                <div className='w-full rounded-2xl bg-slate-800 h-fit p-2 pb-5 mb-2'>
                    <h1 className='text-xs text-slate-200 font-semibold mb-2 bg-slate-900 w-fit p-1 rounded-2xl pl-2 pr-2'>@ username</h1>
                    <input value={editeddetails.username} onChange={handleeditchange} className='text-white w-full p-2 border-b-2 border-b-black capitalize font-semibold focus:outline-0' type="text" name="username" />
                </div>
                <div className='w-full rounded-2xl bg-slate-100 h-fit p-2 pb-5'>
                    <h1 className='text-xs text-slate-200 font-semibold mb-2 bg-slate-900 w-fit p-1 rounded-2xl pl-2 pr-2'>bio</h1>
                    <input value={editeddetails.bio} onChange={handleeditchange} className='text-black w-full p-2 border-b-2 border-b-black capitalize font-semibold focus:outline-0' type="text" name="bio" />
                </div>
            </section>
            <button onClick={() => { setedit(!edit) }} className='flex items-center gap-2 capitalize absolute bottom-5 p-3 rounded-full cursor-pointer right-5 text-black bg-white'><img className={`w-5 h-5 object-contain ${edit ? 'p-1' : ''} transition-all duration-300`} src={edit ? closeicon : editicon} /></button>
            <button onClick={() => { setwindownumber(-1); }} className={`absolute h-10 w-10 cursor-pointer bg-white right-0 top-2 rounded-l-3xl flex justify-center items-center p-2 z-10 translate-x-1 md:translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-slate-300`}><img className='w-full h-full' src={backicon} /></button>
            <button onClick={() => { setlogout(true) }} className={`${logout ? 'hidden' : 'block'} absolute h-10 w-10 cursor-pointer bg-red-400 right-0 top-15 rounded-l-3xl flex justify-center items-center p-2 z-10 translate-x-1 md:translate-x-2 hover:translate-0 transition-all duration-300 hover:bg-red-500`}><img className='w-full h-full' src={logouticon} /></button>
            <section className={`z-20 absolute w-full h-full top-0 left-0 bg-slate-900/50 backdrop-blur-md transition-all duration-300 ${logout ? 'translate-0' : 'translate-x-250'} flex justify-center items-center`}>
            <div>
                <h1 className='text-4xl font-extrabold text-white'>ARE YOU SURE?</h1>
                <div className='*:w-1/2 flex items-center gap-2 mt-4 *:transition-all *:duration-300'>
                    <button onClick={()=>{setlogout(false)}} className='p-3 pl-5 pr-4 rounded-2xl bg-white hover:bg-slate-200 cursor-pointer'>cancel</button>
                    <button onClick={()=>{handlelogout()}} className='p-3 pl-5 pr-4 rounded-2xl bg-red-400 hover:bg-red-500 cursor-pointer'>logout</button>
                </div>
            </div>
            </section>
        </section>
    )

}

export default Profile