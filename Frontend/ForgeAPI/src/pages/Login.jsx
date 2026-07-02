import { Link } from "react-router-dom";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CheckCircle2Icon, InfoIcon } from "lucide-react"
import { AlertCircleIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"


export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  let [alertSucess,setAlertSucess] = useState(false);
  let [alertFail,setAlertFail] = useState(false);

  let navigate = useNavigate();

  const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        let getResp = await axios.post("/api/login",formData);
        if(getResp.data.success) {
            setAlertSucess(true);
            setAlertFail(false);

            setTimeout(()=> {
                navigate('/');
            },2000);
        } else {
            setAlertFail(true);
            navigate('/login'); 
        }

        }catch(e) {
            setAlertFail(true);
            navigate('/login');
            console.log(e);
    }

    setFormData({
        username: "",
        password: "",
    })
  };

  return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-3 flex-col">

                    {alertSucess && (
                        <div className="grid w-full max-w-md items-start ml-111 mb-2">
                        <Alert>
                            <CheckCircle2Icon />
                            <AlertTitle>Login Successfull</AlertTitle>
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
                            <AlertTitle>Login Failed</AlertTitle>
                            <AlertDescription>
                                Please enter the correct credentials for access
                            </AlertDescription>
                            </Alert>
                        </div>
                    )}

        <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">


            <div className="grid lg:grid-cols-2">


            <div className="hidden lg:flex flex-col justify-center bg-slate-50 p-10">

                <div className="mb-10 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl font-bold text-white">
                    <Avatar>
                        <AvatarImage
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAPyoYrqGRW04lCroOiiwRebchMKPONxFOuM9SL9FtAA&s=10"
                        alt="@shadcn"
                        className="grayscale"
                        />
                    </Avatar>
                </div>

                <h1 className="text-3xl font-bold">
                    Forge<span className="text-blue-600">API</span>
                </h1>
                </div>

                <h2 className="text-4xl font-bold leading-tight text-slate-900">
                Welcome Back
                </h2>

                <p className="mt-5 text-slate-600 leading-7">
                Continue building with ForgeAPI. Access thousands of APIs,
                dashboards and developer tools.
                </p>

                <div className="mt-12 rounded-2xl border bg-white p-6 shadow">
                <div className="space-y-3">
                    <div className="h-2 w-16 rounded bg-blue-500"></div>
                    <div className="h-2 w-48 rounded bg-slate-300"></div>
                    <div className="h-2 w-28 rounded bg-purple-400"></div>
                    <div className="h-2 w-56 rounded bg-slate-300"></div>
                    <div className="h-2 w-20 rounded bg-green-400"></div>
                </div>
                </div>

                <div className="mt-10 space-y-3 text-slate-700">
                <p>⚡ Fast API Access</p>
                <p>🛡 Secure Authentication</p>
                <p>💻 Built for Developers</p>
                </div>

            </div>



            <div className="flex items-center justify-center p-8">
                

                <div className="w-full max-w-md">

                    <h1 className="text-center text-4xl font-bold">
                        Log In
                    </h1>

                    <p className="mt-3 text-center text-slate-500">
                        Welcome back to ForgeAPI
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-5"
                    >

                    <div>
                        <label className="mb-2 block font-medium">
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter email or username"
                            required
                            className="w-full rounded-xl border border-slate-300 px-5 py-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>

                        <label className="mb-2 block font-medium">
                            Password
                        </label>

                        <div className="relative">

                            <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            required
                            className="w-full rounded-xl border border-slate-300 px-5 py-3 pr-12 outline-none focus:border-blue-600"
                            />

                            <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                            >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>

                        </div>

                    </div>

                        <div className="flex items-center justify-between text-sm">

                            <label className="flex items-center gap-2">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <a
                                href="#"
                                className="text-blue-600 hover:underline"
                            >
                                Forgot Password?
                            </a>

                        </div>

                        <button
                        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                        Login
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link
                        to="/signup"
                        className="font-semibold text-blue-600 hover:underline"
                        >
                        Create one
                        </Link>
                    </p>

                </div>

            </div>

            </div>

        </div>

        </div>
  );
}