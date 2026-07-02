import { Compass, FlaskConical, BookOpen } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center">
          <h1 className="text-5xl font-bold text-violet-600">
            About ForgeAPI
          </h1>

          <p className="mt-4 text-3xl text-gray-500">
            Bridge To Better Tech
          </p>
        </div>

        <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900">
            Our Mission
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            ForgeAPI is your universal hub for discovering, testing,
            and learning how to use public APIs. We empower developers
            to build better applications by providing easy access to
            comprehensive API documentation, interactive testing
            environments, and educational resources.
          </p>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Whether you're a seasoned developer or just starting your
            coding journey, ForgeAPI makes API integration simple and
            accessible for everyone.
          </p>
        </div>

        <div className="grid gap-8 mt-16 md:grid-cols-3">

          <div className="rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition">
            <div className="w-14 h-14 rounded-full bg-violet-100 flex items-center justify-center">
              <Compass className="text-violet-600" size={28} />
            </div>

            <h3 className="mt-6 text-3xl font-semibold">
              Discover
            </h3>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Browse through our curated collection of public APIs
              across various categories including weather, AI,
              finance, and more.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition">
            <div className="w-14 h-14 rounded-full bg-violet-100 flex items-center justify-center">
              <FlaskConical className="text-violet-600" size={28} />
            </div>

            <h3 className="mt-6 text-3xl font-semibold">
              Test
            </h3>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Try out APIs directly in your browser with our built-in
              testing playground. See live responses and understand
              how APIs work.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition">
            <div className="w-14 h-14 rounded-full bg-violet-100 flex items-center justify-center">
              <BookOpen className="text-violet-600" size={28} />
            </div>

            <h3 className="mt-6 text-3xl font-semibold">
              Learn
            </h3>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Access video tutorials and comprehensive documentation
              to master API integration and best practices.
            </p>
          </div>

        </div>

        <div className="mt-16 rounded-2xl border border-gray-200 p-8 shadow-sm">

          <h2 className="text-3xl font-bold">
            Why Choose ForgeAPI?
          </h2>

          <ul className="mt-8 space-y-5 text-lg text-gray-700">

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-violet-600"></span>
              Comprehensive API catalog with detailed documentation
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-violet-600"></span>
              Interactive testing playground for hands-on experience
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-violet-600"></span>
              Video tutorials for visual learning
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-violet-600"></span>
              Save and organize your favorite APIs
            </li>

            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-violet-600"></span>
              Community reviews and ratings
            </li>

          </ul>
        </div>

        <div className="mt-16 rounded-2xl border border-gray-200 p-8 shadow-sm">

          <h2 className="text-3xl font-bold">
            Get in Touch
          </h2>

          <p className="mt-2 text-lg text-gray-500">
            Have questions or suggestions?
          </p>

          <p className="mt-8 text-xl">
            We'd love to hear from you! Reach out at{" "}
            <a
              href="mailto:forgeapi@gmail.com"
              className="text-violet-600 font-medium hover:underline"
            >
              shahzebahmad5678@gmail.com
            </a>
          </p>

        </div>

      </div>
    </div>
  );
}