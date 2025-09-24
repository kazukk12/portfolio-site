'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  // Placeholder data for recent posts
  const recentPosts: Array<{ slug: string; title: string; excerpt: string; date: string; tags: string[] }> = []

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 floating"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 floating-delayed"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-r from-indigo-400 to-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 floating"></div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="gradient-text">Maximize</span>
                <br />
                your{' '}
                <span className="gradient-text">options</span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 mb-12 leading-relaxed max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                副業案件獲得を目指すWeb開発者のポートフォリオです。
                最新技術を活用したWebアプリケーションの開発をお手伝いします。
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link
                  href="https://x.com/your_twitter_handle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-center"
                >
                  <span className="relative z-10">DMでお問い合わせ</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>

                <Link
                  href="/works"
                  className="group glass px-8 py-4 font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-center border-2 border-white/30 hover:border-white/50"
                >
                  <span className="gradient-text">作品を見る</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative glow-effect">
                <div className="w-96 h-96 glass rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-8xl filter drop-shadow-lg">👨‍💻</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent"></div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">強み</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              私が提供できる価値とソリューション
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                title: '最新技術への対応',
                description: 'Next.js、TypeScript、Tailwind CSSなど最新の技術スタックを活用した開発',
                icon: '🚀',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                title: '高品質なコード',
                description: 'ESLint、Prettier、TypeScriptを使用した保守性の高いコード品質',
                icon: '⚡',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                title: 'レスポンシブ対応',
                description: 'モバイルファーストなデザインで全デバイスに対応',
                icon: '📱',
                gradient: 'from-pink-500 to-rose-600'
              }
            ].map((strength, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group card-hover"
              >
                <div className="glass rounded-3xl p-8 h-full relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${strength.gradient}`}></div>

                  <div className="relative z-10">
                    <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                      {strength.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:gradient-text transition-all duration-300">
                      {strength.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {strength.description}
                    </p>
                  </div>

                  <div className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-r ${strength.gradient} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">最新ブログ記事</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              技術的な学びや知見を共有しています
            </p>
          </motion.div>

          {recentPosts.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {recentPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block group card-hover"
                  >
                    <div className="glass rounded-2xl p-8 h-full">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:gradient-text transition-all duration-300">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{post.excerpt}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{post.date}</span>
                        {post.tags.length > 0 && (
                          <>
                            <span className="mx-2">•</span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs">
                              {post.tags[0]}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <p className="text-gray-600 mb-8">ブログ記事は準備中です</p>
              <Link
                href="/blog"
                className="inline-block text-blue-600 hover:text-blue-700 font-medium"
              >
                ブログページへ →
              </Link>
            </div>
          )}

          {recentPosts.length > 0 && (
            <div className="text-center mt-12">
              <Link
                href="/blog"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                すべての記事を見る
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl floating"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-xl floating-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/5 rounded-full blur-lg floating"></div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              一緒に素晴らしい
              <br />
              プロダクトを作りませんか？
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              あなたのアイデアを実現するため、最新技術を駆使して
              <br />
              お気軽にお問い合わせください
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Link
                href="https://x.com/your_twitter_handle"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-white text-gray-900 px-10 py-5 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
              >
                <span>XでDMを送る</span>
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
