import { connectDB } from '@/util/database';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';

export default async function handler(req, res) {
  // method 확인
  if (req.method !== 'POST') {
    return res.status(405).end();
  }

  const session = await getServerSession(req, res, authOptions);
  const db = (await connectDB()).db('forum');

  // 1. 글을 먼저 조회해서 author 확인
  const targetPost = await db.collection('post').findOne({
    _id: new ObjectId(req.body._id),
  });

  if (!targetPost) {
    return res.status(404).json('해당 글이 존재하지 않습니다.');
  }

  // 2. 작성자 또는 관리자만 수정 가능
  const isAuthor = session.user.id === targetPost.author;
  const isAdmin = session.user.role === 'admin';

  if (!isAuthor && !isAdmin) {
    return res.status(403).json('수정 권한이 없습니다.');
  }

  // 3. 값 유효성 검사
  if (!req.body.title || !req.body.content) {
    return res.status(400).json('글제목과 내용을 입력하세요.');
  }

  // 4. 수정 실행
  await db.collection('post').updateOne(
    { _id: new ObjectId(req.body._id) },
    { $set: { title: req.body.title, content: req.body.content } }
  );

  // 5. 성공 시 redirect
  return res.redirect(302, '/list');
}
