import CategoryTable from "./categoriesTable";

const CategoriesContent = () =>{
    return (
      <div className="flex flex-col gap-5">
      <div className="flex justify-between">
        <div className="flex justify-center gap-6">
          <select  className="flex justify-center border-2 border-gray-100 px-4 rounded-md py-1">
            <option value="">Sort By Stock</option>
            <option value="">High-low</option>
            <option value="">Low-high</option>
          </select>

          <select className="border-2 border-gray-100  rounded-md px-4 py-1">
            <option> Sort By Total-Stock</option>
            <option value="">High-low</option>
            <option value="">Low-high</option>
          </select>
        </div>
        <div>
          <button
            className="border-transparent w-[150px] h-[50px] bg-green-500 text-white font-medium  outline-none rounded-2xl">Add Product +</button>
        </div>
      </div>
      <div>
       <CategoryTable />
      </div>
      </div>
    )
    
}

export default CategoriesContent;