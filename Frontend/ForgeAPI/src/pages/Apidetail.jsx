import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import ApiHero from "./ApiHero";
import ApiTabs from "./ApiTabs";
import EndpointsSection from "./EndPointSection";
import { useNavigate } from "react-router-dom";

export default function Apidetail() {
    let [apiData, setApiData] = useState({});
    const {id} = useParams();
    let navigate = useNavigate();
    useEffect(() => {
         async function getApis() {
            try {
                let apidata = await axios.post(`/api/${id}`);
                console.log(apidata.data.message);

                if(apidata.data.message === "unauthrized") {
                    navigate('/login');
                }
                setApiData({...apidata.data});
            }
            catch(e) {
                navigate('/error');
                console.log(e);
            }
        }
        getApis();
    },[])
    
    return (
        <div className="min-h-screen bg-white">
            <div className="mx-auto w-[95%] max-w-7xl">
                <ApiHero apiData={apiData}/>
                <ApiTabs apiData2={apiData}/>
                <EndpointsSection apiId={id}/>
            </div>
        </div>
    );
}