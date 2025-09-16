import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { LayoutProvider } from '@/app/layout-provider';
import './globals.css';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'HakkanOS',
  description: "Hakkan Parbej Shah's Futuristic Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Audiowide&family=Inter:wght@400;500;700&family=Source+Code+Pro:wght@400;600&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased overflow-x-hidden',
          process.env.NODE_ENV === 'development' ? 'debug-screens' : ''
        )}
      >
        <LayoutProvider>{children}</LayoutProvider>
        <Toaster />
      </body>
    </html>
  );
}
