import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import "../styles/Bodypart.css";
import { Button } from "@/components/ui/button";
import Menuebar from "./Menuebar";
import {
  BrainCircuit,
  DollarSign,
  Cloud,
  Map,
  MessageSquare,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Bodypart() {
    let [apis,setApis] = useState([]);
    let [btn,setBtn] = useState("");

    const navigate = useNavigate();

    useEffect(()=> {
        async function getApis() {
            try {
                let apidata = await axios.get('/api/home');
                console.log(apidata.data);
                setApis([...apidata.data]);
            }
            catch(e) {
                console.log(e);
            }
        }
        getApis();
    },[])




    function onClickBtn(e) {
        console.log(e.target.innerText);
        setBtn(e.target.innerText);
    }

    function apiDetail(id) {
        navigate(`/api/${id}`);
    }

   return (
    <>
        <div className="Menuebar">
            <Button className="Menuebtn btnall" onClick={onClickBtn}>All</Button>
            <Button className="Menuebtn" onClick={onClickBtn}><BrainCircuit size={20} />AI & ML</Button>
            <Button className="Menuebtn" onClick={onClickBtn}><DollarSign size={20} />Finance</Button>
            <Button className="Menuebtn" onClick={onClickBtn}><Cloud size={20} />Weather</Button>
            <Button className="Menuebtn" onClick={onClickBtn}><Map size={20} />Maps</Button>
            <Button className="Menuebtn" onClick={onClickBtn}><MessageSquare size={20} />Social</Button>
            <Button className="Menuebtn" onClick={onClickBtn}> <Zap size={20} />Utilities</Button>
        </div>
        {btn === "" || btn === "All" ?
        <div className="CardsContainer">
            {apis.map((el) => (
                <div key={el._id} className="Card">

                <div className="CardHeader">
                    <h2 className="CardTitle">{el.name}</h2>

                    <div className="CardTags">
                    <span className="Tag">{el.category}</span>
                    <span className="Tag Tag-auth">{el.auth}</span>
                    </div>
                </div>

                <div className="CardBody">
                    <p>{el.description}</p>
                </div>

                <div className="CardFooter">

                    <div className="Rating">
                    <span className="Star">&#9733;</span>
                    <span className="RatingValue">{el.rating}</span>
                    <span className="Reviews">({el.reviews})</span>
                    </div>

                    <Button variant="outline" className="Explore" onClick={()=>apiDetail(el._id)}>Explore</Button>
                </div>

                </div>
            ))}
        </div>:<Menuebar category={btn} apis={apis} />
        }
    </>
);}

export default Bodypart;