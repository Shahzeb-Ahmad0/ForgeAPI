import { ArrowLeft, Search, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export default function Error() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6">

      <div className="absolute left-20 top-24 h-3 w-3 rounded-full bg-violet-300"></div>
      <div className="absolute right-28 top-32 h-2 w-2 rounded-full bg-blue-300"></div>
      <div className="absolute bottom-36 left-32 h-2 w-2 rounded-full bg-violet-400"></div>
      <div className="absolute bottom-24 right-20 h-3 w-3 rounded-full bg-blue-300"></div>

      <div className="max-w-4xl text-center">

    
        <h1 className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-[170px] font-extrabold leading-none text-transparent md:text-[220px]">
          404
        </h1>

        <div className="-mt-16 text-8xl">
          👨‍🚀
        </div>

        <h2 className="mt-6 text-5xl font-bold text-gray-900">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-xl leading-9 text-gray-500">
          Looks like this page drifted somewhere in the API universe.
          Let's get you back on track.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

          <Link
            to="/"
            className="flex items-center bg-violet-600 gap-2 rounded-xl border border-gray-300 px-8 py-4 text-lg font-semibold text-white transition hover:bg-gray-100 hover:text-black"
          >
            <ArrowLeft size={20} />
            Go Back Home
          </Link>

        </div>

      </div>
    </div>
  );
}