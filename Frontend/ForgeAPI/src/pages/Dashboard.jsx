import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("saved");
  const [userEmail,setUserEmail] = useState("");
  const navigate = useNavigate();

  useEffect(()=> {
     async function getData() {
      try {
        const resdata = await axios.get("/api/dashboard");
        if(!resdata.data.success) {
          navigate('/login');
        }
        else {
          setUserEmail(resdata.data.email);
        }
        
      } catch (err) {
        console.log(err);
        navigate('/error');
      }
    }
    getData();
  },[])

  return (
    <div className="min-h-screen bg-white px-8 py-10 ml-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-[#172B4D]">Dashboard</h1>

        <p className="mt-2 text-xl text-gray-500">
          <span className="font-medium text-[#0052CC]">
            {userEmail}
          </span>
        </p>

        <div className="mt-10 inline-flex rounded-xl bg-[#E9F2FF] p-2">
          <button
            onClick={() => setActiveTab("saved")}
            className={`rounded-lg px-4 py-2 text-md font-medium transition ${
              activeTab === "saved"
                ? "bg-white shadow text-[#172B4D]"
                : "text-gray-500 hover:text-[#172B4D]"
            }`}
          >
            Saved APIs
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`rounded-lg px-4 py-2 text-md font-medium transition ${
              activeTab === "history"
                ? "bg-white shadow text-[#172B4D]"
                : "text-gray-500 hover:text-[#172B4D]"
            }`}
          >
            Testing History
          </button>

          <button
            onClick={() => setActiveTab("favorites")}
            className={`rounded-lg px-4 py-2 text-md font-medium transition ${
              activeTab === "favorites"
                ? "bg-white shadow text-[#172B4D]"
                : "text-gray-500 hover:text-[#172B4D]"
            }`}
          >
            Favorites
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          {activeTab === "saved" && (
            <>
              <h2 className="text-2xl font-bold text-[#172B4D]">
                Your Saved APIs
              </h2>

              <p className="mt-2 text-md text-gray-500">
                APIs you've bookmarked for quick access
              </p>

              <div className="mt-12 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
                <p className="text-xl text-gray-500">
                  No saved APIs yet. Start exploring to save your
                  favorites!
                </p>
              </div>
            </>
          )}

          {activeTab === "history" && (
            <>
              <h2 className="text-2xl font-bold text-[#172B4D]">
                Testing History
              </h2>

              <p className="mt-2 text-md text-gray-500">
                Your recently tested APIs will appear here.
              </p>

              <div className="mt-12 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
                <p className="text-xl text-gray-500">
                  No testing history available.
                </p>
              </div>
            </>
          )}

          {activeTab === "favorites" && (
            <>
              <h2 className="text-2xl font-bold text-[#172B4D]">
                Favorites
              </h2>

              <p className="mt-2 text-md text-gray-500">
                Your favorite APIs will appear here.
              </p>

              <div className="mt-12 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
                <p className="text-xl text-gray-500">
                  You haven't added any favorites yet.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}