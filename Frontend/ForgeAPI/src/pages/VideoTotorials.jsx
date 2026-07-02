import { Play, Video } from "lucide-react";

export default function VideoTotorials() {
  return (
    <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      <h2 className="text-xl font-bold text-gray-900">
        Video Totorials
      </h2>

      <p className="mt-2 text-lg text-gray-500">
        Learn how to integrate and use this API with step-by-step video guides
      </p>

  
      <div className="mt-5 flex h-55 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50">
        <Video
          size={70}
          strokeWidth={1.5}
          className="text-blue-500"
        />

        <p className="mt-6 text-xl text-gray-500">
          Video tutorials will be available here...
        </p>
      </div>
    </section>
  );
}