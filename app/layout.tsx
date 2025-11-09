// The Way (一道) - 根布局

import type { Metadata } from 'next';
import { Inter, Noto_Sans_SC } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';

// 字体配置
const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter'
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-noto'
});

// 元数据配置
export const metadata: Metadata = {
  title: {
    default: 'The Way (一道) - 极简步骤引擎 + 流程知识市场',
    template: '%s | The Way (一道)'
  },
  description: '让复杂任务变得简单，让经验得以传承。一道是极简的步骤引擎和流程知识市场，帮助用户高效完成复杂任务。',
  keywords: ['流程管理', '步骤引擎', '知识市场', 'AI辅助', '效率工具'],
  authors: [{ name: 'The Way Team' }],
  creator: 'The Way Team',
  publisher: 'The Way',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://the-way.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'The Way (一道) - 极简步骤引擎 + 流程知识市场',
    description: '让复杂任务变得简单，让经验得以传承',
    url: 'https://the-way.app',
    siteName: 'The Way (一道)',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'The Way (一道)',
      }
    ],
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Way (一道) - 极简步骤引擎 + 流程知识市场',
    description: '让复杂任务变得简单，让经验得以传承',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="zh-CN" 
      className={`${inter.variable} ${notoSansSC.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* 主题颜色 */}
        <meta name="theme-color" content="#4A90E2" />
        <meta name="msapplication-TileColor" content="#4A90E2" />
        
        {/* 预加载关键字体 */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap"
          as="style"
        />
        
        {/* 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'The Way (一道)',
              description: '极简步骤引擎 + 流程知识市场',
              url: 'https://the-way.app',
              applicationCategory: 'ProductivityApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'CNY',
              },
              creator: {
                '@type': 'Organization',
                name: 'The Way Team',
              },
            }),
          }}
        />
      </head>
      
      <body className="font-sans antialiased bg-warm-white text-soft-black">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
        </div>
        
        {/* 全局样式和脚本 */}
        <div id="portal-root" />
        
        {/* 分析脚本 */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <script
              defer
              src="https://analytics.example.com/script.js"
              data-website-id="your-analytics-id"
            />
          </>
        )}
      </body>
    </html>
  );
}