'use client';

export default function Error({error, reset}) {
    return (
        <div>
            <h4>에러</h4>
            <button onClick={()=>{reset()}}>새로고침</button>
        </div>
    )
}