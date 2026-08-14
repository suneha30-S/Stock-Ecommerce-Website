import decorCategories from "../assets/decorItems";
import { Link } from "react-router-dom";

const DecorationItems =()=>{
    return(
        <div className="flex flex-row justify-evenly py-3 bg-blue-100 ">
        {
            decorCategories.map((item , index)=>{
             return(
                <div key={index}>
                    <h1 className=" text-mauve-950 font-bold">
                        {item.title} 
                    </h1>
                    {
                        item.items.map((product , index)=>{
return(
    <div key={index}>
        <Link to={"users/product/Mirror"}>
        <h1  className="text-sm font-serif"  key={index}>{product.name}</h1>
        </Link>
        </div>
)
                        }
                        )
                    }
                </div>
             )
            })
        }
        </div>
    )
}

export  default DecorationItems;