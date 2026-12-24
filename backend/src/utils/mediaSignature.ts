import { extname } from 'node:path';
import { ApiError } from './ApiError';

// Cheap consistency check before forwarding an upload. Additional scanning belongs in storage.
export function checkMedia(file: Pick<Express.Multer.File, 'originalname' | 'mimetype' | 'buffer'>) {
  const { buffer, mimetype, originalname } = file;
  const ext = extname(originalname).toLowerCase();
  const hex = buffer.subarray(0, 12).toString('hex');
  const prefix = buffer.subarray(0, 12).toString('ascii');
  const checks: Record<string, [string[], boolean]> = {
    'image/jpeg': [['.jpeg', '.jpg'], hex.startsWith('ffd8ff')],
    'image/png': [['.png'], hex.startsWith('89504e470d0a1a0a')],
    'image/webp': [['.webp'], prefix.startsWith('RIFF') && prefix.endsWith('WEBP')],
    'application/pdf': [['.pdf'], prefix.startsWith('%PDF-')],
    'application/msword': [['.doc'], hex.startsWith('d0cf11e0a1b11ae1')],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [
      ['.docx'], hex.startsWith('504b0304') && buffer.includes('word/document.xml'),
    ],
    'video/mp4': [['.mp4'], prefix.slice(4, 8) === 'ftyp'],
    'video/webm': [['.webm'], hex.startsWith('1a45dfa3')],
  };
  if (mimetype === 'image/svg+xml') {
    const text = buffer.toString('utf8');
    checks[mimetype] = [['.svg'], /<svg[\s>]/i.test(text) &&
      !/<(?:script|foreignObject)|\son\w+\s*=|javascript:|<!ENTITY/i.test(text)];
  }
  const rule = checks[mimetype === 'image/jpg' ? 'image/jpeg' : mimetype];
  if (!rule || !rule[0].includes(ext) || !rule[1]) throw ApiError.badRequest('The file content, type and extension must match.');
}
