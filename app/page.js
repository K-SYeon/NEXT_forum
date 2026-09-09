import { connectDB } from '@/util/database'

export const revalidata = 60;

export default async function Home() {
    const db = (await connectDB()).db('forum');
    let result = await db.collection('post').find().toArray();

    // await fetch('/URL', {cache : 'force-cache'})

    return (
        <div className='info'>
            안녕하세요. <b>yeonyforum</b> 입니다.<br/>
            이 곳은 자유롭게 글을 나누는 <u>작은 소통공간</u>입니다.<br/>
            상단의 <b>List</b> 메뉴를 눌러주세요.
        </div>
    );
}