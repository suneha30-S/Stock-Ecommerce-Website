const sections = [
  {
    title: "Top Sellers",
    products: [
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/1fd5fe5f12b2a7775f1f8c6e05338f3382f2e6d4/Oversized-Refillable-Bean-Bag-Chair.jpg",
        price: "₹105.75 - ₹143.75",
        name: "Oversized Refillable Bean Bag Chair for Kids and...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/db25d3e1106d4d9b5b48ea81e4d5e2c9d6cf58ea/Adjustable-Children-Study-Desk-Kids-School-Desk-Table-and-Chair-Set.jpg",
        price: "₹11,524",
        name: "Adjustable Children Study Desk Kids School Desk...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/f5087bb13d4b4da2d91ff5d9f270c1806f229807/Nostalgia-NKPCRT25RD-Vintage-2.5-Ounce-Popcorn-Cart---45-Inches-Tall.jpg",
        price: "₹104.75",
        name: "Nostalgia Vintage 2.5-Ounce Popcorn Cart...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/548cc55bea25b160e268809a5151e5a7456046d0/Boahaus-Dressing-Table%2C-Light-Bulbs%2C-White%2C-Mirror%2C-07-Drawers.jpg",
        price: "₹183.75",
        name: "Boahaus Dressing Table, Light Bulbs, White...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/631e6632d73f5d62c0bb38997c408d2ec3f37ad0/FCH-Single-Drawer-Vanity-Table-3-layer-Frame-Steel-Frame-Dresser-White.jpg",
        price: "₹105.75 - ₹143.75",
        name: "FCH Single Drawer Vanity Table...",
      },
    ],
  },

  {
    title: "Based on Your Browsing History",
    products: [
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/329a399272e8e60324784db0868690fde7d40a50/Modern-Tropical-Framed-Gallery-Wall-Set.jpg",
        price: "₹1,050",
        name: "Modern Tropical Greenery 6 Piece Framed Print...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/06e14596ad69dd33017f0343e2cdaf0c366770cb/Rathburn-Metal-Venetian-Wall-Mounted-Mirror.jpg",
        price: "₹126.37 - ₹209.99",
        name: "Rathburn Metal Venetian Wall Mounted Mirror",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/10017390/CSI-Bathroom-Folding-Shower-Bath-Seat-7594f221-4e93-4606-b2ca-589d1aee42cb_1000.jpg",
        price: "₹14,107",
        name: "CSI Bathware Rectangle Phenolic Slatted Folding...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/19577367/Fitted-Sheet-Pillowcase-Set-Premium-1800-Ultra-Soft-Microfiber-Hypoallergenic-Wrinkle-Resistant-cc7b9764-d566-4b6e-be04-38a3eef3d59a_600.jpg",
        price: "₹167.75",
        name: "Bare Home Deep Pocket Fitted Sheet...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/70ef90ce8c6c455a3b521ce62fd4de9a94b0b332/Mirrored-Glass-LED-Flameless-Candle-Set-of-3.jpg",
        price: "₹4",
        name: "Mirrored Glass LED Flameless Candle Set...",
      },
    ],
  },

  {
    title: "Recently Viewed",
    products: [
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/953c9ec09f770f76614c7e9b1b996e8beb8b2140/White-Wood-Flower-Medallion-Wall-Decor.jpg",
        price: "₹151",
        name: 'Distressed White Wood Flower Mandala 31.5" Round...',
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/035d2b3bd6b16264a6348cffc80d49670332b5b1/Christmas-Means-More--Premium-Gallery-Wrapped-Canvas---Ready-to-Hang.jpg",
        price: "₹115.21",
        name: "Christmas Means More Premium Gallery Wrapped...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/c3a617a2cc12327feac4b05847f3ae07559c0ce5/%22Pearls%22-Canvas-Wall-Art.jpg",
        price: "₹32.75",
        name: "GreatBIGCanvas Modern Abstract Neutral Tan...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/548cc55bea25b160e268809a5151e5a7456046d0/Boahaus-Dressing-Table%2C-Light-Bulbs%2C-White%2C-Mirror%2C-07-Drawers.jpg",
        price: "₹183.75",
        name: "Boahaus Dressing Table, Light Bulbs...",
      },
      {
        image:
          "https://ak1.ostkcdn.com/images/products/is/images/direct/631e6632d73f5d62c0bb38997c408d2ec3f37ad0/FCH-Single-Drawer-Vanity-Table-3-layer-Frame-Steel-Frame-Dresser-White.jpg",
        price: "₹105.75 - ₹143.75",
        name: "FCH Single Drawer Vanity Table...",
      },
    ],
  },
];

function DashboardContent() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {sections.map((section, index) => (
          <section
            key={index}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4 mb-6">
              {section.title}
            </h2>

            <div className="space-y-4">
              {section.products.map((product, i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 p-4 rounded-xl border bg-white hover:shadow-xl hover:border-blue-500 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                  />

                  <div className="flex-1">
                    <p className="text-gray-700 text-sm md:text-base font-medium line-clamp-2">
                      {product.name}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-blue-600">
                      {product.price}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default DashboardContent;