import { connectDB } from '@/util/database';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';

export default async function handler(req, res) {
  if (req.method === 'DELETE') {
    const session = await getServerSession(req, res, authOptions);

    // 로그인 여부 확인
    if (!session) {
      return res.status(401).json({ message: '로그인이 필요합니다.' });
    }

    const { _id } = req.query;

    // _id 쿼리 스트링 없을 경우
    if (!_id) {
      return res.status(400).json({ message: '삭제할 게시글 ID가 없습니다.' });
    }

    try {
      const db = (await connectDB()).db('forum');
      const objectId = new ObjectId(_id);

      // 게시물 존재 여부 확인
      const post = await db.collection('post').findOne({ _id: objectId });
      if (!post) {
        return res.status(404).json({ message: '게시글을 찾을 수 없습니다.' });
      }

      // 작성자 또는 관리자 확인
      if (post.author !== session.user.id && session.user.role !== 'admin') {
        return res.status(403).json({ message: '삭제 권한이 없습니다.' });
      }

      // 삭제 실행
      await db.collection('post').deleteOne({ _id: objectId });
      await db.collection('comment').deleteMany({ parent: objectId });

      return res.status(200).json({ message: '삭제 완료' });
    } catch (err) {
      return res.status(500).json({ message: '서버 내부 오류' });
    }
  } else {
    // DELETE 외 메서드는 허용 안 함
    return res.status(405).json({ message: '허용되지 않은 요청 방식입니다.' });
  }
}