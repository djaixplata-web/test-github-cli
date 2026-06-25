import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ENV } from "./_core/env";

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
});

export async function uploadFileToS3(
  fileBuffer: Buffer,
  fileName: string,
  contentType: string
): Promise<{ key: string; url: string }> {
  const key = `products/${Date.now()}-${fileName}`;

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET || "digital-flow-bucket",
    Key: key,
    Body: fileBuffer,
    ContentType: contentType,
  });

  try {
    await s3Client.send(command);
    const url = `https://${process.env.AWS_S3_BUCKET}.s3.amazonaws.com/${key}`;
    return { key, url };
  } catch (error) {
    console.error("[S3] Upload failed:", error);
    throw new Error("Failed to upload file to S3");
  }
}

export async function generateSignedDownloadUrl(
  fileKey: string,
  expirationSeconds: number = 3600
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET || "digital-flow-bucket",
    Key: fileKey,
  });

  try {
    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: expirationSeconds,
    });
    return signedUrl;
  } catch (error) {
    console.error("[S3] Failed to generate signed URL:", error);
    throw new Error("Failed to generate download URL");
  }
}
