import { Play } from "lucide-react";

export default function LiveTesting({ apiName }) {
  return (
    <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      <h2 className="text-xl font-bold text-gray-900">
         Live Testings
      </h2>

      <p className="mt-2 text-lg text-gray-500">
        Interactive testing playground for {apiName}
      </p>

  
      <div className="mt-5 flex h-55 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50">
        <Play
          size={70}
          strokeWidth={1.5}
          className="text-blue-500"
        />

        <p className="mt-6 text-xl text-gray-500">
          Live testing playground coming soon for{" "}
          <span className="font-medium text-gray-700">
            {apiName}
          </span>
        </p>
      </div>
    </section>
  );
}