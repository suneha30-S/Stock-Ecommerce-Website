import { useState } from "react";
import {toast} from "react-hot-toast";

const AddProductPage = ({ setShowForm }) => {
  function removeProductPage() {
    setShowForm(false);
  }

  const [Product, setProduct] = useState({
    id: crypto.randomUUID(),
    name: "",
    Price: "",
    Imageurl: "",
    stock: "",
    rating: "",
    otherImages: "",
    category: "",
  });

  const ProductInfo = async () => {
    const admin_token = localStorage.getItem("admin_token");

    console.log("TOKEN:", admin_token);
    console.log(localStorage.getItem("admin_token"));

    const productData = {
      title: Product.name,
      image: Product.Imageurl,
      price: Product.Price,
      ratings: Product.rating,
      category: Product.category,
      otherImages: Product.otherImages.split(",").map((img) => img.trim()),
      stock: Product.stock,
      id: Product.id,
    };

    try {
      const response = await fetch("http://localhost:3000/admin/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${admin_token}`,
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();
      console.log(data);

      if (data.status === "success") {
        toast.success(data.msg)
        setProduct({
          name: "",
          Price: "",
          Imageurl: "",
          stock: "",
          rating: "",
          otherImages: "",
          category: "",
          id: crypto.randomUUID(),
        });
      }
    } catch (error) {
      console.log("ERROR:", error);
    }
  };
  return (
    <div className="WrapperProductPage">
      <div className="AddProductOuterDiv">
        <div className="topheadingProduct">Product Id:{Product.id}</div>
        <div className="addproductInnerdiv">
          <div className="inputDiv">
            <h1 className="heading">Name</h1>
            <input
              className="innerInputTag"
              placeholder="Name of the Product"
              value={Product.name}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  name: e.target.value,
                });
              }}
            />
          </div>
          <div className="inputDiv">
            <h1 className="heading">Price</h1>
            <input
              className="innerInputTag"
              placeholder="Rs. 0"
              value={Product.Price}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  Price: e.target.value,
                });
              }}
            />
          </div>
          <div className="inputDiv">
            <h1 className="heading">ImageUrl</h1>
            <input
              className="innerInputTag"
              placeholder="product ImageUrl"
              value={Product.Imageurl}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  Imageurl: e.target.value,
                });
              }}
            />
          </div>
          <div className="inputDiv">
            <h1 className="heading">Stock</h1>
            <input
              className="innerInputTag"
              placeholder="0"
              value={Product.stock}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  stock: e.target.value,
                });
              }}
            />
          </div>
          <div className="inputDiv">
            <h1 className="heading">OtherImages</h1>
            <input
              className="innerInputTag"
              placeholder="Enter multiple Image Url's(URL ,URL)"
              value={Product.otherImages}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  otherImages: e.target.value,
                });
              }}
            />
          </div>
          <div className="inputDiv">
            <h1 className="heading">Category</h1>
            <select
              className="selectItem"
              value={Product.category}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  category: e.target.value,
                });
              }}
            >
              <option>Select the Category</option>
              <option value={"Art"}>Art</option>
              <option value={"Mirror"}>Mirror</option>
              <option value={"Refrigerators"}>Refrigerators</option>
              <option value={"Bed"}>Bed</option>
            </select>
          </div>
          <div className="inputDiv">
            <h1 className="heading">Rating</h1>
            <input
              className="innerInputTag"
              placeholder="0"
              value={Product.rating}
              onChange={(e) => {
                setProduct({
                  ...Product,
                  rating: e.target.value,
                });
              }}
            />
          </div>
          <button className="inputDiv addProductFinalBtn" onClick={ProductInfo}>
            Add The Product
          </button>
        </div>
      </div>
      <div>
        <button className="closeButton" onClick={removeProductPage}>
          X
        </button>
      </div>
    </div>
  );
};

export default AddProductPage;
