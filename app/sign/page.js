'use client'

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function Sign() {
    const router = useRouter();

    async function handleSubmit(e) {
        e.preventDefault();

        const id = e.target.id.value;
        const pw = e.target.pw.value;

        const res = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id, pw }),
        });

        const result = await res.json();

        if (result === '가입성공') {
            await signIn('credentials', {
                id,
                password: pw,
                callbackUrl: '/',
            });
        } else {
            alert(result);
        }
    }

    return (
        <div className="p-20">
            <h4>회원가입</h4>
            <form onSubmit={handleSubmit}>
                <input name="id" placeholder="아이디"/>
                <input name="pw" placeholder="비밀번호" type="password"/>
                <button type="submit">버튼</button>
            </form>
        </div>
    )
}