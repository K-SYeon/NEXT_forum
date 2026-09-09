import { connectDB } from '@/util/database';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
    if(req.method === "POST") {
        const body = req.body;
        
        const db = (await connectDB()).db('forum');
        await db.collection('comment').updateOne(
            { _id: new ObjectId(body._id) },
            { $set: { like: body.like } }
        );
    
        return res.status(200).json({ message: 'Like updated' });
    } else {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

}