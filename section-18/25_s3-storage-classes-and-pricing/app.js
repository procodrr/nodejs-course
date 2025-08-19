import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readFile } from "fs/promises";
const s3Client = new S3Client({ profile: "nodejs" });

const fileBuffer = await readFile("./pro.png");

const command = new PutObjectCommand({
  Bucket: "procodrr-nodejs-bucket",
  Key: "s3-storage-class/pro.png",
  Body: fileBuffer,
  ContentType: "image/png",
  StorageClass: 'INTELLIGENT_TIERING'
});

await s3Client.send(command);
console.log("File uploaded");
