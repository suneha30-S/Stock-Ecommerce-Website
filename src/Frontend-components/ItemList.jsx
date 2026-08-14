import FurnitureBox from "./navbarFurniture";
import NavArtBottom from "./navbarArtItems";
import DecorationItems from "./navbarDecor";
import KitchenItems from "./navbarKitchen";
import OutdoorItems from "./navbarOutdoor";

const ItemList = [
  { name: "Furniture", Component: FurnitureBox },
  { name: "Art", Component: NavArtBottom },
  { name: "Decor",Component: DecorationItems},
  {name:'Kitchen' , Component:KitchenItems},
  {name:'Outdoor' , Component:OutdoorItems},
  {name:'Kids' , Component:OutdoorItems},
  {name:'Home' , Component:OutdoorItems},
  {name:'More' , Component:OutdoorItems},
];

export default ItemList;
