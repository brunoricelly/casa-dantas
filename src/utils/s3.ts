import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import sharp from 'sharp';
import { getEnv } from './env';

function cleanBaseUrl(url: string) {
  return url.replace(/\/$/, '');
}

function getEnvValue(keys: string[]) {
  for (const key of keys) {
    const val = getEnv(key as any);
    if (val) return val;
  }
  return '';
}

function requireStorageEnv(primary: string, alias: string) {
  const value = getEnvValue([primary, alias]);
  if (!value) {
    throw new Error(`${primary} ou ${alias} não configurado.`);
  }
  return value;
}

function createClient() {
  const accessKeyId = requireStorageEnv('R2_ACCESS_KEY_ID', 'S3_ACCESS_KEY_ID');
  const secretAccessKey = requireStorageEnv('R2_SECRET_ACCESS_KEY', 'S3_SECRET_ACCESS_KEY');
  const endpoint = requireStorageEnv('R2_ENDPOINT', 'S3_ENDPOINT');
  const region = getEnvValue(['R2_REGION', 'S3_REGION']) || 'auto';

  return new S3Client({
    region,
    endpoint,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    forcePathStyle: true,
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED',
  });
}

const MAX_DIMENSION = 1200;
const WEBP_QUALITY = 82;

export async function processAndOptimizeImage(
  buffer: Buffer,
  originalName: string,
  mimetype: string
): Promise<{ data: Buffer; mimetype: string; extension: string }> {
  try {
    const optimized = await sharp(buffer, { failOn: 'none' })
      .rotate() // Auto-orienta com base no EXIF da câmera/celular
      .resize({
        width: MAX_DIMENSION,
        height: MAX_DIMENSION,
        fit: 'inside', // Preserva a proporção original exata, sem esticar nem cortar
        withoutEnlargement: true, // Não aumenta imagens menores que 1200px
      })
      .webp({
        quality: WEBP_QUALITY,
        effort: 4,
      })
      .toBuffer();

    return {
      data: optimized,
      mimetype: 'image/webp',
      extension: 'webp',
    };
  } catch (error) {
    console.warn('Falha ao converter/otimizar imagem com sharp. Usando buffer original:', error);
    const byName = originalName.split('.').pop()?.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const byMime = mimetype.split('/').pop()?.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const ext = byName || byMime || 'bin';

    return {
      data: buffer,
      mimetype: mimetype || 'application/octet-stream',
      extension: ext,
    };
  }
}

export async function uploadImage(buffer: Buffer, mimetype: string, originalName: string) {
  const bucket = requireStorageEnv('R2_BUCKET', 'S3_BUCKET');
  const publicBaseUrl = requireStorageEnv('R2_PUBLIC_URL', 'S3_PUBLIC_URL');

  const { data: finalBuffer, mimetype: finalMime, extension } = await processAndOptimizeImage(
    buffer,
    originalName,
    mimetype
  );

  const fileName = `catalogo/${uuidv4()}.${extension}`;

  await createClient().send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: fileName,
      Body: finalBuffer,
      ContentType: finalMime,
    })
  );

  return `${cleanBaseUrl(publicBaseUrl)}/${fileName}`;
}
