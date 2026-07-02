import { Code2, Play, Video, Copy } from "lucide-react";
import Documentation from "./Documentation";
import LiveTesting from "./LiveTesting"
import VideoTotorials from "./VideoTotorials";
import { useState } from "react";

export default function ApiTabs({apiData2}) {
    let [playground,setPlayground] = useState("");

    let name = apiData2.name? apiData2.name.toLowerCase().replace(" api", "").trim(): "";
    
    function onClickBtn(e) {
        setPlayground(e.target.innerText);
    }

    return (
        <div className="mt-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
            <button  onClick={onClickBtn} className={`flex items-center gap-2 rounded-lg ${playground=="Documentation" || playground==""?"bg-white":null} px-5 py-2 text-sm font-semibold text-slate-900  transition hover:bg-slate-50`}>
            <Code2 size={18}/>
            Documentation
            </button>

            <button  onClick={onClickBtn} className={`flex items-center gap-2 rounded-lg ${playground=="Live Test"?"bg-white":null} px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 hover:text-slate-900`}>
            <Play size={18}/>
            Live Test
            </button>

            <button  onClick={onClickBtn} className={`flex items-center gap-2 rounded-lg ${playground=="Video Tutorials"?"bg-white":null} px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 hover:text-slate-900`}>
            <Video size={18} />
            Video Tutorials
            </button>
        </div>

        {(playground === "" || playground === "Documentation") && <Documentation name={name}/>}
        {playground === "Live Test" && <LiveTesting apiName={apiData2.name} />}
        {playground === "Video Tutorials" && <VideoTotorials />}

        </div>

    );
}