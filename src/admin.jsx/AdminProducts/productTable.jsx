import { useEffect, useState } from "react";

const ProductTable = ({ selectcategory, selectstock }) => {
  const [Products, setProducts] = useState([]);
  // console.log("product table is rendering");

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 10;

  const admin_token = localStorage.getItem("admin_token");

  const filteredCategory =
    selectcategory === "All"
      ? Products
      : Products.filter(
          (product) =>
            product.category?.toLowerCase() === selectcategory?.toLowerCase(),
        );

  const selectedproducts =
    selectstock === "All"
      ? filteredCategory
      : [...filteredCategory].sort((a, b) => {
          if (selectstock === "high-low") {
            return Number(b.price) - Number(a.price);
          }
          if (selectstock === "low-high") {
            return Number(a.price) - Number(b.price);
          }
          return 0;
        });

 
  const totalPages = Math.ceil(
    selectedproducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = selectedproducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [selectcategory, selectstock]);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await fetch("http://localhost:3000/admin/products", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${admin_token}`,
          },
        });
        // console.log("response:", response);

        const data = await response.json();
        // console.log(data);

        if (data.status === "success") {
          setProducts(data.products);
        }
      } catch (error) {
        console.error(error);
      }
    };

    getProduct();
  }, []);

  return (
    <div className="w-full">

      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr className="border border-gray-200 bg-gray-100">
            <th className="w-[15%] p-3 text-left">Name</th>
            <th className="w-[10%] p-3 text-left">Price</th>
            <th className="w-[15%] p-3 text-left">Image</th>
            <th className="w-[10%] p-3 text-left">Stock</th>
            <th className="w-[10%] p-3 text-left">Rating</th>
            <th className="w-[25%] p-3 text-left">Other Images</th>
            <th className="w-[15%] p-3 text-left">Category</th>
          </tr>
        </thead>
      </table>

      <div className="max-h-[500px] overflow-y-auto">
        <table className="w-full table-fixed border-collapse">
          <tbody>
            {selectedproducts.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center p-5 text-gray-500">
                  No matching products found
                </td>
              </tr>
            ) : (
              currentProducts.map((product) => (
                <tr key={product._id} className="border border-gray-200">
                  <td className="w-[15%] p-3">{product.title}</td>

                  <td className="w-[10%] p-3">
                    ₹{product.price}
                  </td>

                  <td className="w-[15%] p-3">
                    <img
                      src={product.image}
                      // alt={product.title}
                      className="w-12 h-12 object-cover rounded border-none"
                    />
                  </td>

                  <td className="w-[10%] p-3">
                    {product.stock}
                  </td>

                  <td className="w-[10%] p-3">
                    {product.ratings}
                  </td>

                  <td className="w-[25%] p-3">
                    <div className="flex gap-2 flex-wrap">
                      {product.otherImages?.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          className="w-12 h-12 object-cover rounded"
                        />
                      ))}
                    </div>
                  </td>

                  <td className="w-[15%] p-3">
                    {product.category}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center m-3">

        <div>
          {selectedproducts.length} Products
        </div>

        <div className="flex items-center gap-2">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={
              currentPage === totalPages || totalPages === 0
            }
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductTable;