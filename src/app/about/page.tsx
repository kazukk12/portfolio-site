'use client'

import { motion } from 'framer-motion'

export default function About() {
  const skills = {
    frontend: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'JavaScript',
      'HTML5',
      'CSS3',
    ],
    backend: [
      'Node.js',
      'Express',
      'Python',
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'API開発',
    ],
    tools: [
      'Git',
      'Docker',
      'AWS',
      'Vercel',
      'Figma',
      'VSCode',
      'Linux',
    ],
  }

  const workConditions = [
    { label: '稼働時間', value: '平日夜間・土日祝日（週10-15時間）' },
    { label: '対応可能時間', value: '平日 19:00-23:00、土日祝 9:00-18:00' },
    { label: '単価目安', value: '時給 3,000-5,000円（案件内容により応相談）' },
    { label: '契約形態', value: '業務委託契約' },
    { label: 'リモート', value: '完全リモート対応可能' },
    { label: '打ち合わせ', value: 'オンライン会議対応（Zoom、Google Meet等）' },
  ]

  const hobbies = [
    { name: 'プログラミング', description: '新しい技術の学習とOSS貢献' },
    { name: '読書', description: '技術書やビジネス書を中心に月5冊程度' },
    { name: '音楽鑑賞', description: 'ジャズやクラシックを聴きながらコーディング' },
    { name: '散歩', description: '思考整理とリフレッシュのための日課' },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl lg:text-6xl font-bold gradient-text mb-6">About Me</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            経歴・スキル・稼働条件について
          </p>
        </motion.div>

        {/* Profile Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold gradient-text mb-8">プロフィール</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Web開発に携わって3年の経験を持つフルスタック開発者です。
                  フロントエンドからバックエンドまで幅広い技術領域をカバーし、
                  ユーザーに価値のあるプロダクトの開発を得意としています。
                </p>
                <p>
                  現在は本業でシステム開発に従事しながら、
                  副業としてWeb開発プロジェクトに参画しています。
                  特にNext.js + TypeScriptを活用したモダンなWebアプリケーション開発を専門としています。
                </p>
                <p>
                  常に最新技術をキャッチアップし、保守性・可読性の高いコードを書くことを心がけています。
                  また、クライアントとのコミュニケーションを大切にし、
                  要件を正確に理解して期待を上回る成果物を提供することを目指しています。
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative glow-effect">
                <div className="w-80 h-80 glass rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-9xl filter drop-shadow-lg">👨‍💻</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-16 text-center">スキル</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 card-hover"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4 capitalize">
                  {category === 'frontend' && 'Frontend'}
                  {category === 'backend' && 'Backend'}
                  {category === 'tools' && 'Tools & Others'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Work Conditions Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-16 text-center">稼働条件</h2>
          <div className="glass rounded-2xl p-10">
            <div className="grid md:grid-cols-2 gap-6">
              {workConditions.map((condition, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex"
                >
                  <dt className="font-semibold text-gray-900 w-32 flex-shrink-0">
                    {condition.label}:
                  </dt>
                  <dd className="text-gray-600">{condition.value}</dd>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Hobbies Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-16 text-center">趣味・興味</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {hobbies.map((hobby, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 card-hover"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{hobby.name}</h3>
                <p className="text-gray-600">{hobby.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center relative overflow-hidden rounded-3xl p-16"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">お仕事のご相談お待ちしています</h2>
            <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed">
              プロジェクトについてお気軽にお問い合わせください
            </p>
            <a
              href="https://x.com/your_twitter_handle"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-gray-900 px-10 py-5 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
            >
              <span>XでDMを送る</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </motion.section>
      </div>
    </div>
  )
}