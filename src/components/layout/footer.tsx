export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="mb-4">
            <h3 className="text-2xl font-bold gradient-text mb-2">Portfolio</h3>
            <p className="text-gray-300">Maximize your options</p>
          </div>

          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400">&copy; 2024 Portfolio. All rights reserved.</p>
            <p className="mt-2 text-sm text-gray-500">
              Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}