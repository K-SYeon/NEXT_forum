'use client'

import { Gidole } from "next/font/google";
import { useState } from "react";

export function FileUploader({session}) {
    const [file, setFile] = useState(null);
    const [filename, setFilename] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [src, setSrc] = useState('');

    return (
        <>
            <input name="title" type="text" placeholder="글제목" onChange={(e) => {
                setTitle(e.target.value);
            }}/>
            <input name="content" type="text" placeholder="내용" onChange={(e) => {
                setContent(e.target.value);
            }}/>
            <input name="src" type="file" accept="image/*"
                onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    setFile(file);
                    setFilename(encodeURIComponent(file.name));

                    setSrc(window.URL.createObjectURL(file))
                }}
            />
            {src && <img src={src} alt="uploaded image" />}

            <button type="submit" onClick={async (e) => {
                let imageUrl;

                if(file) {
                    const encodedFilename = encodeURIComponent(file.name);
    
                    // S3 업로드용 presigned URL 요청
                    const res = await fetch(`/api/post/image?file=${encodedFilename}`);
                    const data = await res.json();

                    if (!data?.fields?.key) {
                    //     console.error("Presigned URL 생성 실패:", data);
                        return;
                    }

                    // S3에 업로드
                    const formData = new FormData();
                    for (let key in data.fields) {
                        formData.append(key, data.fields[key]);
                    }
                    formData.append('file', file);

                    console.log("S3 URL:", data.url);
                    console.log("S3 fields:", data.fields);

                    const upload = await fetch(data.url, {
                        method: "POST",
                        body: formData,
                    });
            
                    if (!upload.ok) {
                        console.error("Upload failed");
                        return;
                    }
    
                    // S3에 업로드된 파일의 접근 URL
                    imageUrl = `${data.url}/${data.fields.key}`;
                } else {
                    imageUrl = '';
                }

                // DB에 URL 저장 요청
                const DBurl = await fetch('/api/post/new', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        title,
                        content,
                        imageUrl,
                        author: session.user.id
                    })
                })

                if(DBurl.ok) {
                    console.log(await DBurl.json());
                    window.location.href = '/list';
                } else {
                    console.log(await DBurl.json());
                }
            }}>글 등록</button>
        </>
    );
}
