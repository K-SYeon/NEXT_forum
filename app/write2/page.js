import { connectDB } from "@/util/database"
import { revalidatePath } from "next/cache";

export default async function Write2() {

    const db = (await connectDB()).db('forum');
    let result = await db.collection('post_test').find().toArray();

    async function handleSubmit(formData) {
        'use server'

        const db = (await connectDB()).db('forum');
        await db.collection('post_test').insertOne({title : formData.get('title')}) // 수정, 삭제도 가능
        revalidatePath('/write2')
    }

    return (
        <div>
            <form action={handleSubmit}>
                <input name="title"></input>
                <button type="submit">전송</button>
            </form>
            {
                result ? result.map(a => <p>글제목 : {a.title}</p>)
                : null
            }
        </div>
    )
}