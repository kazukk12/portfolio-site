import { Metadata } from 'next'

const baseUrl = 'https://your-domain.com'
const siteName = 'Portfolio - Maximize your options'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  tags?: string[]
}

export function generateSEO({
  title = siteName,
  description = '副業案件獲得を目指すWeb開発者のポートフォリオサイト',
  image = `${baseUrl}/og-image.jpg`,
  url = baseUrl,
  type = 'website',
  publishedTime,
  tags,
}: SEOProps = {}): Metadata {
  const fullTitle = title === siteName ? title : `${title} | ${siteName}`

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'ja_JP',
      type,
      ...(publishedTime && { publishedTime }),
      ...(tags && { tags }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
      creator: '@your_twitter_handle',
    },
    alternates: {
      canonical: url,
      types: {
        'application/rss+xml': `${baseUrl}/feed.xml`,
      },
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
  }
}