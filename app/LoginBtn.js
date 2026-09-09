'use client'

import { signIn, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';

export default function LoginBtn() {
    const pathname = usePathname(); 

    return (
        <button className="signup" onClick={() => { 
            signIn(undefined, {
                callbackUrl: pathname
            }) 
        }}>로그인</button>
    )
}