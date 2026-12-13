import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'] });
const siteTitle = 'Troeun Ratana | Full-Stack Web & Mobile Developer';
const siteDescription =
  'Portfolio of Troeun Ratana, a full-stack web and mobile developer focused on high-performance applications and thoughtful user experiences.';
const socialImageUrl =
  'https://res.cloudinary.com/deiswm9jn/image/upload/c_fill,g_auto,w_1200,h_630/v1792133473/myPic.jpg';

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: '%s | Troeun Ratana',
  },
  description: siteDescription,
  applicationName: 'Troeun Ratana Portfolio',
  openGraph: {
    type: 'website',
    siteName: 'Troeun Ratana',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: 'Troeun Ratana, full-stack web and mobile developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [socialImageUrl],
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
