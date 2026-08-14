import ProductTable from "./productTable";
import AddProductPage from "./AddProductPage";
import { useState, useEffect } from "react";

const ProductContent = () => {
  const [ShowForm, setShowForm] = useState(false);
  const [selectcategory, setselectcategory] = useState("All");
  const [selectstock , setselectstock]= useState("All");

  useEffect(() => {
    if (ShowForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [ShowForm]);

  function addProductInList() {
    setShowForm((prev) => !prev);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between">
        <div className="flex justify-center gap-6">
          <select
            className="flex justify-center border-2 border-gray-100 px-4 rounded-md py-1"
            value={selectcategory}
            onChange={(e) => setselectcategory(e.target.value)}
          >
            <option value="All">Filter By Category</option>
            <option value="Refrigerators" onClick={setselectcategory}>
              Refrigerators
            </option>
            <option value="Art" onClick={setselectcategory}>
              Art
            </option>
            <option value="Mirror" onClick={setselectcategory}>
              Mirror
            </option>
            <option value="Bed" onClick={setselectcategory}>
              Bed
            </option>
          </select>

          <select className="border-2 border-gray-100  rounded-md px-4 py-1"
          value={selectstock}
          onChange={(e)=>setselectstock(e.target.value)}
          >
            <option value="All"> Sort By Stock</option>
            <option value="high-low">High-low</option>
            <option value="low-high">Low-high</option>
          </select>
        </div>
        <div className={ShowForm ? "overlayPage" : ""}>
          <button
            className=" border-transparent w-[150px] h-[50px] bg-green-500 text-white font-medium  outline-none rounded-2xl"
            onClick={addProductInList}
          >
            Add Product +
          </button>
          {ShowForm && <AddProductPage setShowForm={setShowForm} />}
        </div>
      </div>
      <div>
        <ProductTable selectcategory={selectcategory} selectstock={selectstock} />
      </div>
    </div>
  );
};

export default ProductContent;
