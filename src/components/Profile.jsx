import React, { memo } from 'react'

const Profile = ({ userinfo }) => {
    const { name, username, userid } = userinfo
    return (
        <section className='relative h-full w-full flex flex-col items-center'>
            <div className='h-50 w-50 rounded-full bg-gray-900 mt-5'></div>
            <h2 className='text-2xl text-center font-extrabold mt-1 capitalize'>{name}</h2>
            <div className='h-fit w-1/2 *:rounded-2xl mt-2 p-1 flex flex-col gap-2'>
                <div className='relative h-15 bg-gray-900 p-2 cursor-pointer'>
                    <h4 className='text-xs font-semibold text-gray-200 text-center'>username</h4>
                    <p className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-lg font-bold text-gray-100 mt-1'>{username}</p>
                </div>
                <div className='relative h-15 bg-gray-900 p-2 cursor-pointer'>
                    <h4 className='text-xs font-semibold text-gray-200 text-center'>user id</h4>
                    <p className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-lg font-bold text-gray-100 mt-1'>{userid}</p>
                </div>
            </div>
        </section>
    )
}

export default Profile