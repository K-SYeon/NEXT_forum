'use client'

import { signIn, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';

export default function LogoutBtn() {
    const pathname = usePathname(); 
    
    return (
        <button className="signup" onClick={() => { 
            signOut({ callbackUrl: pathname });
         }}>로그아웃</button>
    )
}