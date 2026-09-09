import { connectDB } from "@/util/database";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import { adapter } from "next/dist/server/web/adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from 'bcrypt';

export const authOptions = {
  providers: [
    GithubProvider({
      clientId: 'Ov23ctoNGHjmQfzoe4q6', // github에서 발급받은 iD
      clientSecret: '24709f8b6e5a16524f705538f0c00a74d37533e8', // gitHub에서 받는 secret
      authorization: {
        params: {
          scope: 'read:user user:email'
        }
      }
    }),
    CredentialsProvider({ // 아이디, 비밀번호 로그인 가능
      //1. 로그인페이지 폼 자동생성해주는 코드 
      name: "credentials",
        credentials: { // 로그인 페이지에 들어갈 input들
          email: { label: "email", type: "text" },
          password: { label: "password", type: "password" },
      },

      //2. 로그인요청시 실행되는코드
      //직접 DB에서 아이디,비번 비교하고 
      //아이디,비번 맞으면 return 결과, 틀리면 return null 해야함
      async authorize(credentials) {
        let db = (await connectDB()).db('forum');
        let user = await db.collection('user').findOne({email : credentials.email}) // 이메일 비교
        if (!user) {
          console.log('해당 이메일은 없음');
          return null
        }
        const pwcheck = await bcrypt.compare(credentials.password, user.password); // (유저가 제출한 비밀번호, DB 비밀번호)
        if (!pwcheck) {
          console.log('비번틀림');
          return null
        }
        return user
      }
    })
  ],
  jwt : {
    maxAge: 15,
  },
  //3. jwt 써놔야 잘됩니다 + jwt 만료일설정
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60 //30일 (ex. 하루는 24 * 60 * 60)
  },
  callbacks: {
  async jwt({ token, account, user }) {
    if (account && user) {
      let email = user.email;

      // GitHub 이메일 수동 요청
      if (!email && account.provider === "github" && account.access_token) {
        try {
          const res = await fetch("https://api.github.com/user/emails", {
            headers: {
              Authorization: `token ${account.access_token}`,
            },
          });

          const emails = await res.json();
          console.log("🔍 GitHub 이메일 응답:", emails);

          if (Array.isArray(emails)) {
            email = emails.find((e) => e.primary && e.verified)?.email || emails[0]?.email;
          }
        } catch (e) {
          console.error("❌ GitHub 이메일 가져오기 실패:", e);
        }
      }

      token.user = {
        name: user.name || null,
        email: email || null,
        image: user.image || null,
        role: user.role || "user",
      };

      token.accessToken = account.access_token;
      token.refreshToken = account.refresh_token;
      token.accessTokenExpires = account.expires_at;
    }

    return token;
  },

  async session({ session, token }) {
    session.user = token.user;
    session.accessToken = token.accessToken;
    session.accessTokenExpires = token.accessTokenExpires;
    return session;
  },
},
  secret : process.env.NEXTAUTH_SECRET, // jwt생성시쓰는암호
  adapter : MongoDBAdapter(connectDB())
};
export default NextAuth(authOptions); 