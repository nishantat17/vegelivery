import type { PutObjectCommandInput } from "@aws-sdk/client-s3";
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

class Storage {
  s3Client: S3Client;
  bucketName: string;

  constructor(s3: S3Client, bucket: string) {
    this.s3Client = s3;
    this.bucketName = bucket;
  }

  upload({ Key: key, Body: body }: PutObjectCommandInput) {
    return this.s3Client.send(
      new PutObjectCommand({ Bucket: this.bucketName, Key: key, Body: body }),
    );
  }

  get({ key, expiresIn = 3600 }: { key: string; expiresIn: number }) {
    return getSignedUrl(
      this.s3Client,
      new GetObjectCommand({
        Bucket: this.bucketName,
        Key: key,
      }),
      {
        expiresIn,
      },
    );
  }
}

export const s3 = new S3Client({ forcePathStyle: true });

export const storage = new Storage(s3, "vegelivery-files");
