const basePath = process.env.NODE_ENV === 'production' ? '/zapevalova' : '';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Hero Section */}
        <section className="text-center mb-24">
          <div className="mb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/avatar.png`}
              alt="Lyudmila Zapevalova"
              width={160}
              height={160}
              className="rounded-full mx-auto"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            Lyudmila Zapevalova
          </h1>
          <p className="text-xl text-gray-600">Designer</p>
        </section>

        {/* About Section */}
        <section className="mb-24">
          <h2 className="text-2xl font-light text-gray-900 mb-6">About</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            I&apos;m an aspiring designer passionate about creating thoughtful and beautiful digital experiences.
            Currently learning and developing my skills in design.
          </p>
        </section>

        {/* Contact Section */}
        <section>
          <h2 className="text-2xl font-light text-gray-900 mb-6">Contact</h2>
          <div className="flex flex-col gap-4">
            <a
              href="https://www.linkedin.com/in/lyudmila-zapevalova/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://dribbble.com/l_zapevalova"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
            >
              Dribbble
            </a>
            <a
              href="mailto:l.zapevalova@gmail.com"
              className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
            >
              l.zapevalova@gmail.com
            </a>
            <a
              href="https://t.me/l_zapevalova"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
            >
              Telegram
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
