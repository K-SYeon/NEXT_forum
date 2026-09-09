'use client'

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ScreenMode({mode}) {
    let router = useRouter();

    useEffect(() => {
        if(mode === '') {
            document.cookie = 'mode=light; max-age=' + (3600 * 24 * 400)
        }
    }, []);

    return (
        <>
            {
                mode === 'light'
                ? 
                <button className="screenmode" onClick={() => {
                    document.cookie = `mode=dark; max-age=${3600 * 24 * 400}`
                    router.refresh();
                }}>🌙</button>
                :
                <button className="screenmode" onClick={() => {
                    document.cookie = `mode=light; max-age=${3600 * 24 * 400}`
                    router.refresh();
                }}>☀️</button>
            }
        </>
    )
}