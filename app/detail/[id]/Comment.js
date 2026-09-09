'use client'

import { useEffect, useState } from "react";

export default function Comment(props) {
    let [comment, setComment] = useState('');
    let [data, setData] = useState([]);

    // 좋아요 클릭 핸들러
    const handleLike = async (index, commentId, currentLike) => {
        const newData = [...data];
        newData[index].like = currentLike + 1;
        setData(newData);

        await fetch(`/api/comment/like`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                _id: commentId,
                like: newData[index].like
            })
        })
        // .then(() => {
        //     // 댓글 전송 후 다시 불러오기
        //     fetch(`/api/comment/list?id=${props._id}`)
        //     .then(r => r.json())
        //     .then(r => 
        //         setData(r)
        //     );
        // })
    };

    useEffect(() => {
        fetch(`/api/comment/list?id=${props._id}`)
        .then((r) => r.json())
        .then((r) => { 
           setData(r);
        })
    }, [])

    return (
        <div>
            <hr></hr>
            {
                data.length > 0 ?
                data.map((a, i) =>
                    <div key={i}>
                        <p className="comment">{a.content}<span className="like" onClick={() => {
                            handleLike(i, a._id, a.like)
                       }}>👍{a.like}</span></p>
                    </div>
                )
                : <p>댓글없음</p>
            }
            <input onChange={(e)=>{ setComment(e.target.value) }}/>
            <button onClick={() => {
                if(!comment) return;

                fetch(`/api/comment/new`, {
                    method: 'POST',
                    body: JSON.stringify({
                        comment: comment,
                        _id: props._id,
                        like : 0,
                    })
                })
                .then(res => res.json())
                .then(() => {
                    // 댓글 전송 후 다시 불러오기
                    fetch(`/api/comment/list?id=${props._id}`)
                    .then(r => r.json())
                    .then(r => 
                        setData(r)
                    );
                    
                    // 입력 필드 초기화
                    setComment('');
                })
            }}>댓글전송</button>
        </div>
    )
}