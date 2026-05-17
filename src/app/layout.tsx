import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CAPTAIN COOL | STRATEGIST',
  description: 'Multi-Agent IPL Match Strategist powered by Google Gemini',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
