import "../styles/Bodypart.css";
import { Button } from "@/components/ui/button";


export default function Menuebar({category,apis}) {
    console.log(category);
    console.log(apis);

    let newApis = apis.filter((el)=> el.category === category);

    return (
        <>
        <div className="Card2">
            {newApis.map((el) => (
                
                <div key={el.id} className="Card insideCard" style={{width:"28rem"}}>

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

                    <Button variant="outline" className="Explore">Explore</Button>
                </div>

                </div>
            ))}
        </div>
        </>
    );
}