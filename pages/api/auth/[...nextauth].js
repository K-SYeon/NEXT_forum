import { connectDB } from "@/util/database";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
// import { adapter } from "next/dist/server/web/adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from 'bcrypt';

export const authOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID, 
      clientSecret: process.env.GITHUB_SECRET,
      issuer: 'https://github.com/login/oauth',
    }),
    CredentialsProvider({ // 아이디, 비밀번호 로그인 가능
      //1. 로그인페이지 폼 자동생성해주는 코드 
      name: "credentials",
        credentials: { // 로그인 페이지에 들어갈 input들
          id: { label: "아이디", type: "text" },
          password: { label: "password", type: "password" },
      },

      //2. 로그인요청시 실행되는코드
      //직접 DB에서 아이디,비번 비교하고 
      //아이디,비번 맞으면 return 결과, 틀리면 return null 해야함
      async authorize(credentials) {
        console.log('credentials:', credentials);
        
        let db = (await connectDB()).db('forum');
        let user = await db.collection('user').findOne({id : credentials.id}) // 아이디 비교
        if (!user) {
          console.log('해당 아이디 없음');
          return null
        }
        const pwcheck = await bcrypt.compare(credentials.password, user.pw); // (유저가 제출한 비밀번호, DB 비밀번호)
        if (!pwcheck) {
          console.log('비번틀림');
          return null
        }
        return user
      }
    })
  ],
  // jwt : {
  //   maxAge: 15,
  // },
  callbacks: {
  async jwt({ token, account, user }) {
    if (user) {
      token.user = {
        id: user.id,
        role: user.role,
      };
    }

    if (account) {
      token.accessToken = account.access_token;
    }

    return token;
  },

  async session({ session, token }) {
    session.user = token.user;
    session.accessToken = token.accessToken;
    return session;
  },
},
  // callbacks: {
  //   async jwt({ token, account, user }) {
  //     console.log('account', account);
  //     console.log('user', user);
  //     console.log('token', token);
  //     // 1. 첫 로그인시 JWT 만들어주기 (첫 로그인시에만 실행)
  //     if (account && user) {
  //       return {
  //         accessToken: account.access_token,
  //         refreshToken: account.refresh_token, 
  //         accessTokenExpires: account.expires_at,
  //         user,
  //       }
  //     }
  //     return token
  //   },

  //   //getServerSession 실행시 토큰에 있던 어떤 정보 뽑아서 컴포넌트로 보내줄지
  //   async session({ session, token }) {
  //     session.user = token.user
  //     session.accessToken = token.accessToken
  //     session.accessTokenExpires = token.accessTokenExpires
  //     session.error = token.error
  //     return session
  //   },
  // },
  //3. jwt 써놔야 잘됩니다 + jwt 만료일설정
  session: {
    strategy: 'jwt',
    maxAge: 60 * 24 * 60 * 60 //30일 (ex. 하루는 24 * 60 * 60)
  },
  // callbacks: {
  //   //4. jwt 만들 때 실행되는 코드 
  //   //user변수는 DB의 유저정보담겨있고 token.user에 뭐 저장하면 jwt에 들어갑니다.
  //   jwt: async ({ token, user }) => {
  //     if (user) {
  //       token.user = {};
  //       token.user.name = user.name
  //       token.user.email = user.email
  //       token.user.role = user.role
  //     }
  //     return token;
  //   },
  //   //5. 유저 세션이 조회될 때 마다 실행되는 코드
  //   session: async ({ session, token }) => {
  //     session.user = token.user;  // 컴포넌트 안에서 보여줄 유저 정보
  //     return session;
  //   },
  // },
  secret : process.env.NEXTAUTH_SECRET, // jwt생성시쓰는암호
  adapter : MongoDBAdapter(await connectDB()),
  trustHost: true
};
export default NextAuth(authOptions); 