import { connectDB } from '@/util/database';
import { ObjectId } from 'mongodb';
import Comment from './Comment';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function Detail({ params }) {
    const { id } = await params;
    const db = (await connectDB()).db('forum');
    const post = await db.collection('post').findOne({ _id: new ObjectId(id) });

    if (!post) return notFound();

    console.log(post)

    return (
        <div className="p-20 detail_box">
            <h4>상세페이지(작성자: {post.author})</h4>
            <h4>{post.title}</h4>
            <p>{post.content}</p>

            {
                post.imageUrl && (
                    <div className="post_image">
                        <img 
                            src={post.imageUrl} 
                            alt={post.title} 
                            style={{ maxWidth: '100%', marginTop: '20px' }} 
                        />
                    </div>
                )
            }
            <Comment _id={post._id.toString()} />
        </div>
    );
}