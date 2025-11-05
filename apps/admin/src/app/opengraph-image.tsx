import { ImageResponse } from 'next/og';
import { env } from '@/lib/env';

export const runtime = 'edge';

export const alt = env.NEXT_PUBLIC_APP_NAME;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(to bottom right, #1976d2, #9c27b0)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
        }}
      >
        {env.NEXT_PUBLIC_APP_NAME}
      </div>
    ),
    {
      ...size,
    }
  );
}

