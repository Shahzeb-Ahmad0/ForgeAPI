import { Link } from "react-router-dom";
import {
  Avatar,
  AvatarImage,
} from "@/components/ui/avatar"
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CheckCircle2Icon, InfoIcon } from "lucide-react"
import { AlertCircleIcon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
}  from "@/components/ui/alert";

export default function SignUp() {
    let [formData,setFormData] = useState({
        username:"",
        email:"",
        password:"",
    });

    let [alertSucess,setAlertSucess] = useState(false);
    let [alertFail,setAlertFail] = useState(false);
    let [failMsg,setFailMsg] = useState(null);

    let navigate = useNavigate();

    function getData(e) {
        let name = e.target.name;
        let value = e.target.value;

        setFormData((currData)=> {
            return {...currData,[name]:value}
        })
    }

    async function formChange(e) {

        e.preventDefault();

        try {
          let getResp = await axios.post("/api/signup",formData);
          if(getResp.data.success) {
            setFailMsg(null);
            setAlertSucess(true);
            setAlertFail(false);
            setTimeout(()=> {
                navigate('/');
            },2000);
        } else {
            setFailMsg(null);
            setAlertFail(true);
            navigate('/signup'); 
        }
        }catch(e) {
          setAlertFail(true);
          setFailMsg(e.response?.data?.message);
          navigate('/signup'); 
        }

        setFormData({
            username:"",
            email:"",
            password:"",
        })
    }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-3 flex-col">

        {alertSucess && (
          <div className="grid w-full max-w-md items-start ml-111 mb-2">
          <Alert>
              <CheckCircle2Icon />
              <AlertTitle>Welcome to ForgeAPI</AlertTitle>
              <AlertDescription>
                  Now you can explore and excess the APIs
              </AlertDescription>
          </Alert>
          </div>
        )}

         {alertFail && (
                        <div className="grid w-full max-w-md items-start ml-111 mb-2">
                            <Alert variant="destructive">
                            <AlertCircleIcon />
                            <AlertTitle>SignUp Failed</AlertTitle>
                            <AlertDescription>
                                {failMsg?failMsg:"User with the given credential already exists"}
                            </AlertDescription>
                            </Alert>
                        </div>
          )}

      <div className="w-full max-w-4xl max-h-[95vh] overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="grid lg:grid-cols-[1fr_0.9fr]">

          <div className="hidden lg:flex flex-col justify-between bg-slate-50 p-8">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold text-white">
                 <Avatar>
                    <AvatarImage
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAPyoYrqGRW04lCroOiiwRebchMKPONxFOuM9SL9FtAA&s=10"
                    alt="@shadcn"
                    className="grayscale"
                    />
                </Avatar>
              </div>

              <h1 className="text-3xl font-bold text-slate-900">
                Forge<span className="text-[#0052CC]">API</span>
              </h1>

            </div>

            <div className="mt-8">

              <h2 className="text-4xl font-bold leading-tight text-slate-900">
                Join ForgeAPI
                <br />
                Developer Hub
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                Create your account and start exploring powerful public APIs,
                developer tools, and community resources.
              </p>

            </div>

            <div className="mt-8">

              <div className="relative h-52 rounded-3xl border bg-white shadow-lg">

                <div className="flex items-center gap-2 border-b p-3">

                  <div className="h-3 w-3 rounded-full bg-slate-300"></div>
                  <div className="h-3 w-3 rounded-full bg-slate-300"></div>
                  <div className="h-3 w-3 rounded-full bg-slate-300"></div>

                </div>

                <div className="space-y-3 p-6">

                  <div className="h-2 w-16 rounded bg-purple-400"></div>

                  <div className="h-2 w-44 rounded bg-slate-300"></div>

                  <div className="h-2 w-32 rounded bg-blue-400"></div>

                  <div className="h-2 w-56 rounded bg-slate-300"></div>

                  <div className="h-2 w-20 rounded bg-green-400"></div>

                  <div className="h-2 w-48 rounded bg-slate-300"></div>

                  <div className="h-2 w-28 rounded bg-violet-400"></div>

                </div>

              </div>

            </div>

            <div className="mt-8 space-y-3">

              <div className="flex items-center gap-3">
                <span>⚡</span>
                <span className="text-slate-700">
                  Fast & Reliable APIs
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span>🛡️</span>
                <span className="text-slate-700">
                  Secure & Trusted
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span>💻</span>
                <span className="text-slate-700">
                  Developer Friendly
                </span>
              </div>

            </div>

          </div>

          {/*  RIGHT PANEL */}

          <div className="flex items-center justify-center p-6 lg:p-8">

            <div className="w-full max-w-lg">

              <h1 className="text-center text-4xl font-bold text-slate-900">
                Create your account
              </h1>

              <p className="mt-3 text-center text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  Log in
                </Link>
              </p>

              {/* SignUp part */}

            <form onSubmit={formChange} className="mt-6 space-y-4">

                <div>
                  <label className="mb-2 block font-medium">
                    Username
                  </label>

                  <input
                    type="text"
                    name="username"
                    value = {formData.username}
                    placeholder="Choose a username"
                    className="w-full rounded-xl border border-slate-300 px-5 py-3 outline-none transition focus:border-blue-600"
                    required
                    onChange={getData}
                    minLength={3}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value = {formData.email}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-300 px-5 py-3 outline-none transition focus:border-blue-600"
                    required
                    onChange={getData}
                  />
                </div>
                <div>
                  <label className="mb-2 block font-medium">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    placeholder="Create a password"
                    className="w-full rounded-xl border border-slate-300 px-5 py-3 outline-none transition focus:border-blue-600"
                    required
                    onChange={getData}
                    minLength={6}
                  />

                </div>

                <div className="flex items-start gap-3">

                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4"
                    required
                  />

                  <p className="text-sm text-slate-600">
                    I agree to the{" "}
                    <a
                      href="#"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="#"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Privacy Policy
                    </a>
                  </p>

                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"

                >
                  Create Account
                </button>

              </form>

              <p className="mt-6 text-center text-sm text-slate-500">
                By creating an account, you agree to our{" "}
                <a href="#" className="font-medium text-blue-600 hover:underline">Terms</a>{" "}

                and{" "}

                <a href="#" className="font-medium text-blue-600 hover:underline">Privacy Policy</a>.
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}