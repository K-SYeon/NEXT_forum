import { getServerSession } from 'next-auth';
import { authOptions } from '@/pages/api/auth/[...nextauth]';
import { redirect } from 'next/navigation';
import { FileUploader } from './FileUploader';

export default async function Write() {
    let session = await getServerSession(authOptions);

    if(!session) {
        return redirect('/api/auth/signin');
    }

    return (
        <div className="p-20">
            <h4>글작성</h4>
            {/* <form action="/api/post/new" method="POST"> */}
                <FileUploader session={session}/>
            {/* </form> */}
        </div>
    )
}