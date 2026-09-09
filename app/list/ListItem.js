'use client'

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function ListItem({ result, session }) {
    // const [currentTime, setCurrentTime] = useState('');

    // useEffect(() => {
    //     const now = new Date();
    //     setCurrentTime(now.toLocaleDateString());
    // }, []);

    return (
        <>
            <div>
                {
                    result.map((a, i) =>
                        <div className="list-item" key={i}>
                            <Link href={`/detail/${a._id}`}>
                                <h4>{a.title}</h4>
                            </Link>

                            {session?.user?.id === a.author && (
                                <>
                                    <button onClick={(e) => {
                                        fetch(`/api/post/delete?_id=${a._id}`, {
                                            method: 'DELETE',
                                        })
                                        .then((r) => {
                                            if (!r.ok) {
                                                throw new Error('삭제 실패');
                                            }
                                            
                                            e.target.parentElement.style.opacity = 0;
                                            setTimeout(() => {
                                                e.target.parentElement.style.display = "none";
                                            }, 1000);
                
                                            return r.json();
                                        })
                                        // .then(() => {
                                        //     e.target.parentElement.style.opacity = 0;
                                        //     setTimeout(() => {
                                        //         e.target.parentElement.style.display = "none";
                                        //     }, 1000);
                                        // })
                                        .catch((err) => {
                                            console.error('삭제 중 에러 발생:', err);
                                        });
                                    }} className='delete_item submenu'>🗑</button>
                                    <Link href={`/edit/${a._id}`} className='edit_item submenu'>✏</Link>
                                </>
                            )}


                            {/* <p>{currentTime}</p> */}
                            <p>{`${a.date.toLocaleDateString()}`}</p>
                        </div>
                    )
                }

            </div>
            <Link href={`/write`} className='newBtn'>새 글쓰기</Link>
        </>
    )
}