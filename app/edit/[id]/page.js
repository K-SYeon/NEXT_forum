import { connectDB } from '@/util/database';
import { ObjectId } from 'mongodb';
import { notFound } from 'next/navigation';

export default async function Edit({ params }) {
  if (!params?.id) return notFound();

  const dbClient = await connectDB();
  const db = dbClient.db('forum');
  const result = await db.collection('post').findOne({ _id: new ObjectId(params.id) });

  if (!result) return notFound();

  return (
    <div className="p-20">
      <h4>수정페이지</h4>
      <form action="/api/post/edit" method="POST">
        <input name="title" defaultValue={result.title} />
        <input name="content" defaultValue={result.content} />
        <input type="hidden" name="_id" value={result._id.toString()} />
        <button type="submit">전송</button>
      </form>
    </div>
  );
}
