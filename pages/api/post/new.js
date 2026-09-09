import { connectDB } from '@/util/database';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';

export default async function handler(request, response) {
    let session = await getServerSession(request, response, authOptions);

    
    if(!session) {
        return response.status(500).json('로그인해주세요.')
    }
    
    if(request.method == "POST") {
        const { title, content, imageUrl} = request.body;
        
        if(!title || !content) {
            return response.status(500).json('글제목과 내용을 입력하세요.')
        }

        try {
            const db = (await connectDB()).db('forum');
            let result = await db.collection('post').insertOne({
                title,
                content,
                imageUrl,
                author: session.user.id,
                date: new Date(),
            });
    
            console.log("Presigned URL:", result);
            return response.status(200).json('DB 저장 성공');
        } catch (error) {
            // 에러시 실행될 코드
            return response.status(500).json('DB 저장 실패');
        }

    }
}