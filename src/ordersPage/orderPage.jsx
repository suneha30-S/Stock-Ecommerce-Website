import { useEffect, useState } from "react";

const OrderPages = () => {
  const [products, setProducts] = useState([]);
  const [FilterOrder, setFilterOrder] = useState("All");
  const [sortByDate, setsortByDate] = useState("newest");
  const [Activetab, setActivetab] = useState("orders");
  const [inputData, setinputData] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 10;

  // console.log(products);

  const FilteredOrders =
    FilterOrder === "All"
      ? products
      : products.filter(
          (product) =>
            product.orderStatus?.toLowerCase() === FilterOrder?.toLowerCase(),
        );

  const filteredProducts =
    inputData === ""
      ? FilteredOrders
      : FilteredOrders.filter(
          (item) =>
            item.orderStatus?.toLowerCase() === inputData?.toLowerCase(),
        );

  const SortOrderStatus =
    sortByDate === "All"
      ? filteredProducts
      : [...filteredProducts].sort((a, b) => {
          if (sortByDate === "newest") {
            return new Date(b.createdAt) - new Date(a.createdAt);
          }

          if (sortByDate === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt);
          }

          return 0;
        });

  const totalPages = Math.ceil(SortOrderStatus.length / ordersPerPage);
  const startIndex = (currentPage - 1) * ordersPerPage;
  const currentOrders = SortOrderStatus.slice(
    startIndex,
    startIndex + ordersPerPage,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [FilterOrder, sortByDate, inputData]);

  const OrderFetchData = async () => {
    const admin_token = localStorage.getItem("admin_token");

    try {
      const orderData = await fetch("http://localhost:3000/admin/orders", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin_token}`,
        },
      });

      const Data = await orderData.json();

      const finalData = Data.orders;

      console.log(Data);

      setProducts(finalData);
    } catch (error) {
      console.log("there is some error while fetchig the data");
    }
  };

  useEffect(() => {
    OrderFetchData();
  }, []);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="container">
      <div className="container-heading">
        <h3
          onClick={(e) => setActivetab("orders")}
          className={`px-4 py-3 rounded-lg text-[30px] cursor-pointer ${
            Activetab === "orders"
              ? "bg-red-500 text-white"
              : "hover:bg-white-800 text-black"
          }`}
        >
          Orders
        </h3>

        <h3
          onClick={(e) => setActivetab("drafts")}
          className={`px-4 py-2 rounded-lg text-[30px] cursor-pointer ${
            Activetab === "drafts"
              ? "bg-red-500 text-white"
              : "hover:bg-white-800 text-black"
          }`}
        >
          Drafts
        </h3>
      </div>

      <div className="container-nav">
        <div className="filterBand">
          <select
            className="filter-by-status"
            value={FilterOrder}
            onChange={(e) => setFilterOrder(e.target.value)}
          >
            <option value="All">Filter by Status</option>
            <option value="Placed">Placed</option>
            <option value="Shipped">Shipped</option>
            <option value="Returned">Returned</option>
            <option value="Delivered">Delivered</option>
            <option value="Refund">Refund</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select
            className="sort-by-date"
            value={sortByDate}
            onChange={(e) => setsortByDate(e.target.value)}
          >
            <option value="All">Recent/Old</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <div className="container-searchBar">
          <i className="magnifying-glass"></i>

          <input
            value={inputData}
            onChange={(e) => setinputData(e.target.value)}
            className="inputSearch"
            type="text"
            placeholder="Search anything..."
          />
        </div>
      </div>

      <div className="w-full">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="border border-gray-200 bg-gray-100">
              <th className="w-[15%] p-3 text-left">Order_Id</th>

              <th className="w-[15%] p-3 text-left">Status</th>

              <th className="w-[15%] p-3 text-left">Bill_Amount</th>

              <th className="w-[15%] p-3 text-left">View_Detail</th>
            </tr>
          </thead>

          <tbody></tbody>
        </table>

        <div className="max-h-[500px] overflow-y-auto">
          <table className="w-full table-fixed border-collapse">
            <tbody>
              {SortOrderStatus.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center p-5">
                    No Matching Products Found
                  </td>
                </tr>
              ) : (
                currentOrders.map((items, index) => {
                  return (
                    <tr key={index} className="border border-gray-200">
                      <td className="w-[15%] p-3">{items._id}</td>

                      <td className="w-[15%] p-3">{items.orderStatus}</td>

                      <td className="w-[15%] p-3">{items.productId?.price}</td>

                      <td className="w-[15%] p-3">{items.productId?.title}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="container-pagination flex justify-between items-center m-3">
        <div>{SortOrderStatus.length} orders</div>

        <div className="flex items-center gap-4">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1 || totalPages === 0}
            className="px-4 py-2 border border-gray-300 rounded-lg
            bg-white hover:bg-gray-100
            disabled:opacity-40
            disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <span className="font-medium">
            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
          </span>

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-4 py-2 border border-gray-300 rounded-lg
            bg-white hover:bg-gray-100
            disabled:opacity-40
            disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPages;
