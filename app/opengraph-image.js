// Link preview image (Facebook, Messenger, LinkedIn, WhatsApp, X…), generated at build time.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/lib/data';
import { findPhoto } from '@/lib/photo';

export const alt = `${profile.name}, Shopify Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BG = '#0c0d0f';
const TEXT = '#eceae4';
const MUTED = '#9a9a95';
const ACCENT = '#c6f36d';

// Same typeface as the site (Inter), bundled in /assets so the image matches the page
const interMedium = await readFile(join(process.cwd(), 'assets/Inter-500.ttf'));
const interBold = await readFile(join(process.cwd(), 'assets/Inter-700.ttf'));

export default async function OpengraphImage() {
  const photo = findPhoto();
  let photoSrc = null;
  if (photo) {
    const ext = photo.file.split('.').pop().toLowerCase();
    const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
    photoSrc = `data:${mime};base64,${await readFile(photo.file, 'base64')}`;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 90px',
          backgroundColor: BG,
          backgroundImage: 'radial-gradient(circle at 80% 45%, rgba(198,243,109,0.13) 0%, rgba(12,13,15,0) 45%)',
          fontFamily: 'Inter',
          color: TEXT,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 640 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, color: MUTED }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: ACCENT }} />
            Available for new projects
          </div>
          <div style={{ marginTop: 28, fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>
            Look good. Load fast.&nbsp;<span style={{ color: ACCENT }}>Sell more.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: MUTED }}>Shopify Developer · Philippines · Remote</div>
        </div>

        <div
          style={{
            display: 'flex',
            width: 340,
            height: 340,
            borderRadius: 170,
            padding: 8,
            background: BG,
            border: `3px solid ${ACCENT}`,
          }}
        >
          {photoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoSrc}
              alt=""
              width={318}
              height={318}
              style={{ width: 318, height: 318, borderRadius: 159, objectFit: 'cover', background: '#fff' }}
            />
          ) : (
            <div
              style={{
                display: 'flex',
                width: 318,
                height: 318,
                borderRadius: 159,
                alignItems: 'center',
                justifyContent: 'center',
                background: '#1d2024',
                color: ACCENT,
                fontSize: 120,
                fontStyle: 'italic',
              }}
            >
              PF
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Inter', data: interMedium, style: 'normal', weight: 500 },
        { name: 'Inter', data: interBold, style: 'normal', weight: 700 },
      ],
    }
  );
}
