'use client'

import { motion } from 'framer-motion'
import { ExternalLink, MessageCircle, Mail, Calendar } from 'lucide-react'
import { useEffect } from 'react'

export default function Contact() {
  useEffect(() => {
    // Auto-redirect to X after 5 seconds
    const timer = setTimeout(() => {
      window.open('https://x.com/your_twitter_handle', '_blank')
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const handleXRedirect = () => {
    window.open('https://x.com/your_twitter_handle', '_blank')
  }

  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'X (Twitter) DM',
      description: '最も迅速にご連絡いただけます',
      action: 'DMを送る',
      primary: true,
      onClick: handleXRedirect
    },
    {
      icon: Mail,
      title: 'メール',
      description: '詳細な案件についてはメールでご相談ください',
      action: 'メールを送る',
      onClick: () => window.location.href = 'mailto:your.email@example.com'
    },
    {
      icon: Calendar,
      title: 'オンライン会議',
      description: 'プロジェクトの詳細打ち合わせ',
      action: '会議を予約',
      onClick: () => window.open('https://calendly.com/your_handle', '_blank')
    }
  ]

  const responseTime = [
    { time: 'X DM', response: '2-4時間以内' },
    { time: 'メール', response: '24時間以内' },
    { time: 'オンライン会議', response: '2-3営業日以内' },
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact</h1>
          <p className="text-xl text-gray-600">お気軽にお問い合わせください</p>
        </motion.div>

        {/* Auto Redirect Notice */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <MessageCircle className="text-blue-600 mr-2" size={24} />
            <h2 className="text-lg font-semibold text-blue-900">5秒後にXページに移動します</h2>
          </div>
          <p className="text-blue-700 mb-4">
            DMでのお問い合わせが最も迅速です。すぐに移動しない場合は、下のボタンをクリックしてください。
          </p>
          <button
            onClick={handleXRedirect}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center"
          >
            <ExternalLink size={16} className="mr-2" />
            今すぐXに移動
          </button>
        </motion.div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              className={`bg-white p-8 rounded-lg shadow-sm border text-center hover:shadow-md transition-shadow ${
                method.primary ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className={`inline-flex p-4 rounded-full mb-4 ${
                method.primary ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                <method.icon size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{method.title}</h3>
              <p className="text-gray-600 mb-6">{method.description}</p>
              <button
                onClick={method.onClick}
                className={`w-full px-6 py-3 rounded-lg font-medium transition-colors ${
                  method.primary
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {method.action}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Response Time */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-50 p-8 rounded-lg mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">回答目安時間</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {responseTime.map((item, index) => (
              <div key={index} className="text-center">
                <div className="font-semibold text-gray-900">{item.time}</div>
                <div className="text-blue-600 font-medium">{item.response}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">よくある質問</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                question: 'どのような案件を受けていますか？',
                answer: 'Webアプリケーション開発、特にNext.js + TypeScriptを使用したプロジェクトを得意としています。'
              },
              {
                question: '予算はどのくらいですか？',
                answer: '時給3,000-5,000円が目安ですが、案件内容により調整可能です。お気軽にご相談ください。'
              },
              {
                question: '稼働時間はどのくらいですか？',
                answer: '平日夜間と土日祝日で週10-15時間程度の稼働が可能です。'
              },
              {
                question: 'リモート対応は可能ですか？',
                answer: '完全リモート対応可能です。オンライン会議でのコミュニケーションも問題ありません。'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border"
              >
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-blue-600 text-white p-12 rounded-lg"
        >
          <h2 className="text-3xl font-bold mb-4">プロジェクトを始めましょう</h2>
          <p className="text-xl text-blue-100 mb-8">
            あなたのアイデアを実現するお手伝いをさせてください
          </p>
          <button
            onClick={handleXRedirect}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            <MessageCircle size={20} className="mr-2" />
            今すぐ相談する
          </button>
        </motion.div>
      </div>
    </div>
  )
}