
import aws from 'aws-sdk'

export default async function handler(req, res){
  aws.config.update({ 
    accessKeyId: process.env.ACCESS_KEY, 
    secretAccessKey: process.env.SECRET_KEY,
    region: 'ap-northeast-2',
    signatureVersion: 'v4',
  })

  const s3 = new aws.S3();

  try {
    const url = await new Promise((resolve, reject) => {
      s3.createPresignedPost({ 
        Bucket: process.env.BUCKET_NAME, 
        Fields: {  key: `${Date.now()}_${req.query.file}` }, 
        Expires: 60,
        Conditions: [
          ['content-length-range', 0, 1048576],
        ],
      }, (err, data) => {
        if (err) reject(err);
        else resolve(data);
      });
    });
    res.status(200).json({
      url: url.url,
      fields: url.fields,
    })
  } catch(err) {
    res.status(500).json({ err: 'S3 URL 생성 실패', details: err });
  }
}  