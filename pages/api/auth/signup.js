import { connectDB } from "@/util/database";
import bcrypt from "bcrypt";

export default async function handler(req, res) {
    if(req.method == 'POST') {
        let hash = await bcrypt.hash(req.body.pw, 10);
        const db = (await connectDB()).db('forum');
        
        if(req.body.id === '' || req.body.pw === '') {
            return res.status(200).json("아이디 또는 비밀번호를 입력하세요.")
        }

        // 이후 가입한 사람은 normal로
        // if(req.body.id === 'admin' && req.body.pw === 'admin') {
            // req.body.role = 'admin';
        // } else {
            req.body.role = 'normal';
        // }
        
        req.body.pw = hash;
            
        await db.collection('user').insertOne(req.body);

        res.status(200).json("가입성공");
    }
}