import OutdoorCategories from "../assets/outdoor"

function OutdoorItems(){
    return (
         <div className="flex flex-row justify-evenly py-3 bg-blue-100">
        {
            OutdoorCategories.map((items,index )=>{
            return (
                <div className="flex flex-col"  key={index}>
                <h1 className=" text-mauve-950 font-bold ">{items.title}</h1>
                {
                    items.items.map((product , index)=>(
                        <h1 className="text-sm font-serif" key={index}>{product.name}</h1>
                    ))
                }
                </div>
            )
            })
        }
       </div> 
    )
}

export default OutdoorItems;