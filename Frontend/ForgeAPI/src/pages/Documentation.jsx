import { Code2, Play, Video, Copy } from "lucide-react";
export default function Documentation({name}) {
    const baseUrl = `https://api.${name}.org/data/2.5`;
    return (
         <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
            Base URL
            </h2>

            <div className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3">
            <code className="text-md text-slate-700">
                {baseUrl}
            </code>

            <button className="rounded-lg p-2 transition hover:bg-slate-200">
                <Copy size={18} />
            </button>
            </div>
        </div>
    );
}