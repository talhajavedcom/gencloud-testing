import './globals.css';
import dynamic from 'next/dynamic';
// Import critical components normally for SEO
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StarBackground from '../components/StarBackground';

export const metadata = {
  title: 'Gen Clouds - Modern Cloud & AI Solutions',
  description: 'Next-generation cloud computing and AI solutions for your business',
  keywords: 'cloud computing, AWS, cloud migration, cloud modernization, data analytics, cloud solutions',
  authors: [{ name: 'Gen Clouds' }],
  creator: 'Gen Clouds',
  publisher: 'Gen Clouds',
  robots: 'index, follow',
  icons: [
    { rel: 'icon', url: '/favicon-black.svg', type: 'image/svg+xml' },
    { rel: 'shortcut icon', url: '/favicon.ico' },
    { rel: 'apple-touch-icon', url: '/icons/genclouds-logo2.png', sizes: '180x180' }
  ],
  openGraph: {
    title: 'Gen Clouds - Modern Cloud & AI Solutions',
    description: 'Next-generation cloud computing and AI solutions for your business',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gen Clouds - Modern Cloud & AI Solutions',
    description: 'Next-generation cloud computing and AI solutions for your business',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#6e11b0',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-white dark:bg-black" suppressHydrationWarning>
      <head>
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//api.whatsapp.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/logo-bg-white.png" as="image" type="image/png" />
        <link rel="preload" href="/logo-bg-dark.png" as="image" type="image/png" />
        
        {/* Critical CSS inline */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .animate-fade-in{animation:fade-in .8s ease-out forwards}
            @keyframes fade-in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
            .marqueeSliderLeft{animation:marqueeLeft 50s linear infinite;will-change:transform;transform:translateZ(0);backface-visibility:hidden}
            @keyframes marqueeLeft{from{transform:translateX(0)}to{transform:translateX(-50%)}}
          `
        }} />
        
        {/* Structured Data for Google Sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "GenClouds",
              "alternateName": "Gen Clouds",
              "url": "https://genclouds.com",
              "logo": "https://genclouds.com/logo-bg-white.png",
              "description": "Leading cloud computing and AI solutions provider specializing in AWS cloud services, digital transformation, and enterprise modernization",
              "sameAs": [
                "https://www.linkedin.com/company/genclouds"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-938-240-3969",
                "contactType": "customer service",
                "areaServed": "US",
                "availableLanguage": "English"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "701 E Franklin Street, Suite 105 1796",
                "addressLocality": "Richmond",
                "addressRegion": "VA",
                "postalCode": "23219",
                "addressCountry": "US"
              }
            })
          }}
        />
        
        {/* Website Schema for Sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "GenClouds",
              "url": "https://genclouds.com",
              "description": "Leading cloud computing and AI solutions provider specializing in AWS cloud services",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://genclouds.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              },
              "mainEntity": {
                "@type": "Organization",
                "name": "GenClouds",
                "url": "https://genclouds.com"
              },
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://genclouds.com"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Services",
                    "item": "https://genclouds.com/services"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Case Studies",
                    "item": "https://genclouds.com/case-studies"
                  },
                  {
                    "@type": "ListItem",
                    "position": 4,
                    "name": "Blog",
                    "item": "https://genclouds.com/blog"
                  },
                  {
                    "@type": "ListItem",
                    "position": 5,
                    "name": "About",
                    "item": "https://genclouds.com/about"
                  },
                  {
                    "@type": "ListItem",
                    "position": 6,
                    "name": "Contact",
                    "item": "https://genclouds.com/contact"
                  }
                ]
              }
            })
          }}
        />
        
        {/* Site Navigation Schema for Sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SiteNavigationElement",
              "name": "Main Navigation",
              "url": "https://genclouds.com",
              "hasPart": [
                {
                  "@type": "WebPage",
                  "name": "Services",
                  "url": "https://genclouds.com/services",
                  "description": "AWS cloud management, migration, modernization, and AI/ML services"
                },
                {
                  "@type": "WebPage", 
                  "name": "Case Studies",
                  "url": "https://genclouds.com/case-studies",
                  "description": "Real client success stories and project examples"
                },
                {
                  "@type": "WebPage",
                  "name": "Blog", 
                  "url": "https://genclouds.com/blog",
                  "description": "Insights, trends, and strategies for cloud computing"
                },
                {
                  "@type": "WebPage",
                  "name": "About",
                  "url": "https://genclouds.com/about", 
                  "description": "Learn about GenClouds and our mission"
                },
                {
                  "@type": "WebPage",
                  "name": "Contact",
                  "url": "https://genclouds.com/contact",
                  "description": "Get in touch with our cloud experts"
                }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-screen" >
        <StarBackground />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
