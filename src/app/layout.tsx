import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import '@/styles/tailwind.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteBackdrop from '@/app/components/SiteBackdrop';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Jundillah Salim Al-Ayubi | Backend Engineer',
    template: '%s | JundiFolio',
  },
  description: 'Backend Software Engineer specializing in Java, Spring Boot, and scalable system design. Building reliable APIs, optimizing databases, and architecting distributed systems.',
  keywords: ['Backend Engineer', 'Java', 'Spring Boot', 'API Development', 'Microservices', 'PostgreSQL', 'Docker', 'System Design'],
  authors: [{ name: 'Jundillah Salim Al-Ayubi' }],
  creator: 'Jundillah Salim Al-Ayubi',
  publisher: 'JundiFolio',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jundifolio.com',
    siteName: 'JundiFolio',
    title: 'Jundillah Salim Al-Ayubi | Backend Engineer',
    description: 'Backend Software Engineer specializing in Java, Spring Boot, and scalable system design.',
    images: [
      {
        url: '/assets/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'JundiFolio - Backend Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jundillah Salim Al-Ayubi | Backend Engineer',
    description: 'Backend Software Engineer specializing in Java, Spring Boot, and scalable system design.',
    images: ['/assets/images/og-image.png'],
    creator: '@jundillahsalim',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#030712',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://img.rocket.new" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://translate.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://translate.google.com" crossOrigin="anonymous" />
        {/* Google Translate CSS to hide top banner and widget branding */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Hide Google Translate top banner */
              .skiptranslate,
              .goog-te-banner-frame,
              .goog-te-balloon-frame,
              .goog-te-menu-frame,
              .goog-te-menu2-frame,
              #goog-gt-tt,
              .goog-te-gadget-simple,
              .goog-te-gadget-icon,
              .goog-logo-link,
              .goog-te-gadget span[style*="display: none"],
              iframe.goog-te-banner-frame,
              iframe.goog-te-menu-frame,
              iframe.goog-te-menu2-frame,
              iframe.skiptranslate {
                display: none !important;
                visibility: hidden !important;
                height: 0 !important;
                width: 0 !important;
                position: absolute !important;
                top: -9999px !important;
                left: -9999px !important;
              }
              /* Prevent body from being pushed down */
              body {
                top: 0 !important;
                position: relative !important;
              }
              html {
                top: 0 !important;
              }
              /* Hide the "Powered by Google" text in widget */
              .goog-te-gadget .goog-te-combo option[value=""] {
                display: none;
              }
              /* Ensure select is hidden when using custom UI */
              .goog-te-combo {
                display: none !important;
                position: absolute !important;
                left: -9999px !important;
                top: -9999px !important;
                opacity: 0 !important;
                pointer-events: none !important;
              }
            `,
          }}
        />
        {/* Google Translate Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window._translateLoaded = false;
              function googleTranslateElementInit() {
                if (window._translateLoaded) return;
                new google.translate.TranslateElement(
                  {
                    pageLanguage: 'en',
                    includedLanguages: 'en,id,ja,ko,ar,de,fr,es,pt,it,zh,vi,th,tr,pl,nl,sv,da,no,fi,el,cs,hu,ro,bg,hr,sk,sr,uk,ru,he,fa,hi',
                    layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
                    autoDisplay: false,
                    multilanguagePage: true,
                    gaTrack: true,
                    gaId: ''
                  },
                  'google_translate_element'
                );
                window._translateLoaded = true;
              }
            `,
          }}
        />
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </head>
      <body className="bg-background text-foreground antialiased" suppressHydrationWarning>
        <div id="google_translate_element" style={{ display: 'none' }} aria-hidden="true" />
        <SiteBackdrop />
        <div className="site-shell relative flex min-h-screen flex-col" suppressHydrationWarning>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <div className="noise-overlay" />
      </body>
    </html>
  );
}