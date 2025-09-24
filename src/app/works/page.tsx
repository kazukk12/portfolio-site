'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ExternalLink, Github } from 'lucide-react'

export default function Works() {
  const projects = [
    {
      title: 'Eコマースプラットフォーム',
      description: 'Next.js + Stripe APIを使用したモダンなEコマースサイト。レスポンシブデザイン、決済機能、管理画面を実装。',
      status: '公開準備中',
      tags: ['Next.js', 'TypeScript', 'Stripe', 'Prisma', 'PostgreSQL'],
      blogPost: '/blog/ecommerce-development',
      image: '🛒',
      features: [
        'ユーザー認証・会員登録',
        '商品カタログ・検索機能',
        'ショッピングカート',
        'Stripe決済統合',
        '管理者ダッシュボード',
        'レスポンシブデザイン'
      ]
    },
    {
      title: 'タスク管理アプリ',
      description: 'React + Node.jsで構築されたチーム向けタスク管理アプリケーション。リアルタイム同期、ドラッグ&ドロップ機能付き。',
      status: '公開準備中',
      tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
      blogPost: '/blog/task-management-app',
      image: '📋',
      features: [
        'リアルタイム同期',
        'ドラッグ&ドロップUI',
        'チームコラボレーション',
        'プロジェクト管理',
        '期限・優先度設定',
        'プログレス追跡'
      ]
    },
    {
      title: 'ポートフォリオサイト',
      description: 'Next.js + MDX + Tailwind CSSで構築された本サイト。ブログ機能、アニメーション、SEO最適化を実装。',
      status: '公開準備中',
      tags: ['Next.js', 'MDX', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
      blogPost: '/blog/portfolio-development',
      image: '💼',
      features: [
        'MDXベースのブログ',
        'Framer Motionアニメーション',
        'レスポンシブデザイン',
        'SEO最適化',
        'OGP自動生成',
        'Vercelデプロイ'
      ]
    }
  ]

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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Works</h1>
          <p className="text-xl text-gray-600">実績とプロジェクト</p>
        </motion.div>

        {/* Status Notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12"
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="text-2xl">ℹ️</div>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-blue-900">プロジェクト公開準備中</h3>
              <p className="text-blue-700 mt-1">
                現在、実際のプロジェクトの公開準備を進めています。
                各プロジェクトの詳細な技術解説はブログ記事でご覧いただけます。
              </p>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-1 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-sm border overflow-hidden"
            >
              <div className="grid lg:grid-cols-2 gap-8 p-8">
                {/* Project Image/Icon */}
                <div className="flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg h-64">
                  <div className="text-8xl">{project.image}</div>
                </div>

                {/* Project Details */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
                      <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-gray-600">{project.description}</p>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">技術スタック</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">主な機能</h3>
                    <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-4">
                    <Link
                      href={project.blogPost}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <ExternalLink size={16} />
                      技術解説を読む
                    </Link>
                    <button
                      disabled
                      className="flex items-center gap-2 bg-gray-100 text-gray-400 px-4 py-2 rounded-lg cursor-not-allowed"
                    >
                      <Github size={16} />
                      GitHub（準備中）
                    </button>
                    <button
                      disabled
                      className="flex items-center gap-2 bg-gray-100 text-gray-400 px-4 py-2 rounded-lg cursor-not-allowed"
                    >
                      <ExternalLink size={16} />
                      デモ（準備中）
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Blog CTA */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 bg-gray-50 p-12 rounded-lg"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">技術記事でより詳しく</h2>
          <p className="text-xl text-gray-600 mb-8">
            各プロジェクトの開発過程や技術的な工夫についてブログで詳しく解説しています
          </p>
          <Link
            href="/blog"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-block"
          >
            ブログ記事を読む
          </Link>
        </motion.section>

        {/* Contact CTA */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12 bg-blue-600 text-white p-12 rounded-lg"
        >
          <h2 className="text-3xl font-bold mb-4">プロジェクトのご相談</h2>
          <p className="text-xl text-blue-100 mb-8">
            似たようなプロジェクトをお考えですか？お気軽にご相談ください
          </p>
          <a
            href="https://x.com/your_twitter_handle"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors inline-block"
          >
            XでDMを送る
          </a>
        </motion.section>
      </div>
    </div>
  )
}