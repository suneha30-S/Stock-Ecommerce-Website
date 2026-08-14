import ArtCategories from "../assets/ArtItems";
import { Link } from "react-router-dom";
const NavArtBottom = () => {
  return (
    <div className="bg-blue-100 flex flex-row justify-evenly py-3 border-b-blue-300">
      {ArtCategories.map((item, index) => {
        return (
          <div key={index}>
            <h1 className="font-bold">{item.title}</h1>
            {item.items.map((product, index) => {
              return (
                <div key={index}>
                <Link to="users/product/Art">
                  <h1 className="font-serif text-sm">{product.name}</h1>
                </Link>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export default NavArtBottom;
