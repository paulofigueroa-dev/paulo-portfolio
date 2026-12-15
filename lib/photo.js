import fs from 'node:fs';
import path from 'node:path';
import { profile } from './data';

// Drop a photo into /public with one of these names and it shows up automatically
// (hero, About section and the link preview image).
const PHOTO_CANDIDATES = ['paulo.jpg', 'paulo.jpeg', 'paulo.png', 'paulo.webp'];

/**
 * Finds the portrait at build time. Returns { src, file } or null, so a missing
 * or misnamed photo falls back to the "PF" monogram instead of a broken image.
 */
export function findPhoto() {
  const publicDir = path.join(process.cwd(), 'public');
  const names = profile.photo ? [profile.photo.replace(/^\//, ''), ...PHOTO_CANDIDATES] : PHOTO_CANDIDATES;
  const name = names.find((n) => fs.existsSync(path.join(publicDir, n)));
  return name ? { src: `/${name}`, file: path.join(publicDir, name) } : null;
}

/** Resume PDF in /public (public/resume.pdf). Returns its URL, or null so the button stays hidden. */
export function findResume() {
  return fs.existsSync(path.join(process.cwd(), 'public', 'resume.pdf')) ? '/resume.pdf' : null;
}
