import {
  Star,
  ExternalLink,
  CloudSun,
  KeyRound,
} from "lucide-react";

export default function ApiHero({apiData}) {
  return (
    <section className="w-full py-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
            <h1 className="text-4xl md:text-4xl font-extrabold text-gray-900">
                {apiData.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1 rounded-full border border-slate-200 px-2 py-1 text-sm font-semibold text-gray-700">
                <CloudSun size={16} />
                {apiData.category}
                </span>

                
                <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-sm font-semibold text-gray-700">
                <KeyRound size={16} />
                {apiData.auth}
                </span>

                <div className="flex items-center gap-2">
                <Star
                    size={18}
                    className="fill-cyan-400 text-cyan-400"
                />

                <span className="text-md font-bold text-gray-900">
                    {apiData.rating}
                </span>

                <span className="text-gray-500">(
                    {apiData.reviews}
                )</span>
                </div>
            </div>
            </div>

            <button className="flex items-center gap-2 rounded-xl bg-violet-600 px-3 py-3 text-md font-semibold text-white transition hover:bg-violet-700">
            <ExternalLink size={18} />
            Official Docs
            </button>
        </div>


        <p className="mt-6 max-w-4xl text-xl leading-9 text-gray-700">
            {apiData.description}
        </p>
    </section>
  );
}