const CategoryTable=()=>{
      const nav = "font-semibold pl-[20px] pr-[20px]";
    return(
        <>
        <div>
           <table className=" flex  flex-column justify-between border-separate font-light border-spacing-x-12 border-spacing-y-2 border-2 border-gray-100 rounded-md">
              <thead className="">
                <tr>
                  <th className={nav}>SerialNo.</th>
                  <th className={nav}>CategoryName</th>
                  <th className={nav}>CategoryCode</th>
                  <th className={nav}>TotalProducts</th>
                  <th className={nav}>TotalStock</th>
                </tr>
              </thead>
              <tbody></tbody>
            </table>
        </div>
            <div className="flex justify-between m-3 ">
              <div>0 - 0 of 0 Products</div>
              <div> 
                <span>0 of 0</span>
              </div>
            </div>
            </>
    )
}

export default CategoryTable ; 