import Header from "./Header";
import Bodypart from "./Bodypart"
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { CheckCircle2Icon, InfoIcon } from "lucide-react"
import { useNavigate } from "react-router-dom";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

export default function Home() {
    let [alertSuccess,setAlertSuccess] = useState(false);

    let navigate = useNavigate();

    const location = useLocation();

    useEffect(()=> {
        if(location.state?.message) {
            setAlertSuccess(true);

            setTimeout(()=> {
                setAlertSuccess(false);
            },3000)

            navigate('/',{
                replace:true,
                state:null,
            })
        }
    },[location.state])

    return (
        <>
        {alertSuccess && (
            <div className="grid w-full max-w-md items-start gap-4 ml-120 mb-2 mt-2">
                <Alert>
                    <CheckCircle2Icon />
                    <AlertTitle>Logout Successfull</AlertTitle>
                </Alert>
            </div>
        )}
        <Header/>
        <Bodypart/>
        </>
    );
}