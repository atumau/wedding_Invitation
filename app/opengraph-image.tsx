import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Ashutosh Gupta and Khushi Gupta wedding invitation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(145deg, #0b0710 0%, #1d1024 55%, #09060c 100%)',
          color: '#f6e19b',
          fontFamily: 'Georgia, serif',
          border: '16px solid #c89b3c',
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 12, color: '#e2be69' }}>
          SHUBH VIVAH INVITATION
        </div>
        <div style={{ fontSize: 72, marginTop: 26, fontWeight: 700, color: '#fff4cd' }}>
          Ashutosh &amp; Khushi
        </div>
        <div style={{ fontSize: 28, marginTop: 22, color: '#d7c7ae' }}>
          December 4 — 6, 2026 · Prayagraj
        </div>
        <div style={{ fontSize: 24, marginTop: 34, color: '#e2be69', letterSpacing: 14 }}>
          ✦ ❀ ✦
        </div>
      </div>
    ),
    size
  );
}
