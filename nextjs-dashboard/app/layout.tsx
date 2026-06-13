//@ts-ignore: Allow importing global CSS without type declarations
import '@/app/ui/global.css';
import { Inter, Lusitana } from 'next/font/google';
import { inter } from './ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
       <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
