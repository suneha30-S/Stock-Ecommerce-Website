import furnitureCategories from "../assets/furniture"
import { Link } from "react-router-dom"
const FurnitureBox =()=>{
    return (
        <div className="bg-blue-100 flex flex-row justify-evenly py-3 border-b-blue-300">
            {
                furnitureCategories.map((item , index)=>{
                    return(
                        <div className=""  key={index}>
                            <h1 className="text-mauve-950 font-bold">{item.title}</h1>
                            {item.items.map((product , index)=>{
                                return(
                                    <div className="" key={index}>
                                    <Link to="users/product/Bed">
                                    <h1 className="font-serif text-sm">{product.name}</h1>
                                    </Link>
                                    </div>
                                    )
                            })}
                            </div>
                    )
                })
            }
        </div>
)
}
export default FurnitureBox; 