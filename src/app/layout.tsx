import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ModalProvider } from '@/context/ModalContext';

export const metadata: Metadata = {
  title: 'KSCHOOLMATE Affiliate Programme — Earn with KSCHOOLMATE',
  description:
    'Join the KSCHOOLMATE Affiliate & Referral Programme as an individual or school affiliate. Share your referral code and earn commissions on qualifying student and school referrals.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#f8faf7] text-[#112f2b]">
        <ModalProvider>
          <AuthProvider>{children}</AuthProvider>
        </ModalProvider>
      </body>
    </html>
  );
}
