import { connectDB } from '@/util/database';

export default async function handler(request, response) {
    const db = (await connectDB()).db('forum');
    let result = await db.collection('user').find().toArray();

    if(request.method == "POST") {
        if(request.body.title == '' || request.body.content == '') {
            return response.status(500).json('글제목과 내용을 입력하세요.')
        }

        if(result.findIndex(i => i.id === request.body.id) > -1) {
            return response.status(500).json('이미 존재하는 아이디입니다.')
        }

        try {
            let user_insert = await db.collection('user').insertOne(request.body);
    
            return response.status(200).redirect('/')
        } catch (error) {
            // 에러시 실행될 코드
        }

    }
}