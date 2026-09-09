import { connectDB } from '@/util/database';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import Link from 'next/link';
import ListItem from './ListItem';


// export const dynamic = 'force-dynamic'
// export const dynamic = 'force-static'

export default async function List() {
    let session = await getServerSession(authOptions);

    const db = (await connectDB()).db('forum');
    let result = await db.collection('post').find().toArray();

    const cleanedResult = result.map(post => ({
        ...post,
        _id: post._id.toString(),
    }));

    return (
        <div className="list-bg">
            {/* {
                result.map((a, i) => 
                    <div className="list-item" key={i}>
                        <Link href={"/detail/" + a._id}>
                            <h4>{a.title}</h4>
                        </Link>
                        <Link href={"/edit/"+ a._id}>✏</Link>
                        <form action="/api/post/delete" method="post">
                            <input type="hidden" name="_id" defaultValue={a._id.toString()}/>
                            <button type="submit">🗑</button>
                        </form>
                        <p>1월 1일</p>
                    </div>
                    )
            } */}
            <ListItem result={cleanedResult} session={session}/>
        </div>
    )
}