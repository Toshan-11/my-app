import React from 'react'
import { Users } from '@/constants/constants'

interface pageProps{
    params:{
        id:number
    }
}

const page = ({params}:pageProps) => {
    const user = Users.find((u)=> u.id === params.id)

    if(!user){
        return <div className='p-4'>User not found!</div>
    }
  return (
    <div className='p-6 space-y-4'>
        <img src={user.image} alt={user.username} className='w-32 h-32 rounded-full' />
        <h1 className='text-xl font-bold'>{user.username}</h1>
        <p>Address:{user.address}</p>
        <p>Email:{user.email}</p>
        <a href={user.facebook} target='_blank' className='text-blue-300'>Facebook profile</a>
    </div>
  )
}

export default page