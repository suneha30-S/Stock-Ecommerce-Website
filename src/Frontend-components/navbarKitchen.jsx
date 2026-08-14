import kitchenCategories from "../assets/kitchenItems";
import { Link } from "react-router-dom";
function KitchenItems() {
  return (
    <div className="flex flex-row justify-evenly py-3 bg-blue-100">
      {kitchenCategories.map((items, index) => {
        return (
          <div className="flex flex-col" key={index}>
            <h1 className=" text-mauve-950 font-bold ">{items.title}</h1>
            {items.items.map((product, index) => {
              return (
                <div key={index}>
                  <Link to={"users/product/refrigerators"}>
                    <h1 className="text-sm font-serif" key={index}>
                      {product.name}
                    </h1>
                  </Link>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default KitchenItems;
