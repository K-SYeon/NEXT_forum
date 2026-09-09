import { MongoClient } from 'mongodb';

const url = '***REMOVED_MONGODB_URI***';
const options = { useNewUrlParser: true };

// 전역 클라이언트 캐시
let cachedClient = null;

export async function connectDB() {
  // 개발환경에서는 global 객체에 캐시 저장
  if (process.env.NODE_ENV === 'development') {
    if (!global._mongo) {
      const client = new MongoClient(url, options);
      global._mongo = await client.connect();
    }
    return global._mongo;
  }

  // 프로덕션은 파일 캐시 사용
  if (!cachedClient) {
    const client = new MongoClient(url, options);
    cachedClient = await client.connect();
  }
  return cachedClient;
}