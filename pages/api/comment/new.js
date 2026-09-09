import { connectDB } from '@/util/database';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
    let session = await getServerSession(req, res, authOptions);
    if(req.method == "POST") {
        // console.log(session)
        req.body = JSON.parse(req.body)
        // console.log(req.body)

        let newOne = {
            content : req.body.comment,
            parent : new ObjectId(req.body._id),
            author : session.user.id, // 조작 가능하니 서버에서 받는 걸로
            // author : session?.user?.email || "anonymous",
            like : req.body.like,
        }
        const db = (await connectDB()).db('forum');
        let  result = await db.collection('comment').insertOne(newOne)
        res.status(200).json('저장완료');
    }
}