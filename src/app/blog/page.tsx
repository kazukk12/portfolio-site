'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Tag } from 'lucide-react'

export default function Blog() {
  // Placeholder data for posts
  const posts: Array<{ slug: string; title: string; excerpt: string; date: string; tags: string[] }> = []

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-xl text-gray-600">技術記事・学習記録</p>
        </motion.div>

        {posts.length > 0 ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar size={16} className="mr-1" />
                        {post.date}
                      </div>

                      {post.tags.length > 0 && (
                        <div className="flex items-center gap-2">
                          <Tag size={16} className="text-gray-400" />
                          <div className="flex gap-2">
                            {post.tags.slice(0, 2).map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                            {post.tags.length > 2 && (
                              <span className="text-gray-400 text-xs">
                                +{post.tags.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-6">📝</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">ブログ記事準備中</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              現在、技術記事やプロジェクトの解説記事を準備しています。
              以下のようなトピックについて投稿予定です：
            </p>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              {[
                {
                  title: 'Next.js開発Tips',
                  description: 'App Routerの活用方法やパフォーマンス最適化について',
                  icon: '⚡'
                },
                {
                  title: 'TypeScript実践',
                  description: '型安全なコードの書き方と設計パターン',
                  icon: '🔧'
                },
                {
                  title: 'Webアプリ開発',
                  description: 'モダンなWebアプリケーションの構築プロセス',
                  icon: '🚀'
                }
              ].map((topic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="bg-gray-50 p-6 rounded-lg"
                >
                  <div className="text-3xl mb-3">{topic.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{topic.title}</h3>
                  <p className="text-sm text-gray-600">{topic.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-gray-500 mb-6">最新情報は Xで発信しています</p>
              <a
                href="https://x.com/your_twitter_handle"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-block"
              >
                Xでフォロー
              </a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}