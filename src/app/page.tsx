"use client"

import React,{useState} from 'react'
import { Users } from '@/constants/constants';
import Link from 'next/link';

interface IUSER {
  id: number;
  username: string;
  address: string;
  email: string;
  facebook: string;
  image: string;
}


const page = () => {
  const [users] = useState<IUSER[]>(Users)
  return (
    <div className='p-20 flex flex-col gap-4'>
      <h1>User List</h1>

      {users.map((user) => (
        <Link
          key={user.id}
          href={`/profile/${user.id}`}
          className='border border-gray-300 p-10 mb-10'
          >
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Name:</strong> {user.username}</p>
          <p><strong>Address:</strong> {user.address}</p>
        </Link>
      ))}
    </div>
  );
}
export default page