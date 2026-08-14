const DealsAndBrands = () => {
  const deals = [
    {
      img: "https://shft.cl/img/a/ak1.ostkcdn.com-63113464372295180.webp",
      title: "Select Rugs",
    },
    {
      img: "https://shft.cl/img/a/ak1.ostkcdn.com-63113632155879976.webp",
      title: "Select Living Room Furniture",
    },
    {
      img: "https://shft.cl/img/a/ak1.ostkcdn.com-63113690710569070.webp",
      title: "Select Dining Room Furniture",
    },
    {
      img: "https://shft.cl/img/a/ak1.ostkcdn.com-63113741873097120.webp",
      title: "Select Home Decor",
    },
    {
      img: "https://shft.cl/img/a/ak1.ostkcdn.com-63113797833013750.webp",
      title: "Select Bedding",
    },
    {
      img: "https://shft.cl/img/a/ak1.ostkcdn.com-63113858985152330.webp",
      title: "Select Bedroom Furniture",
    },
  ];

  const brands = [
    "https://ak1.ostkcdn.com/img/mxc/111522-NinjaLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-SharkLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-KitchenAidLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-DysonLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-KeurigLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-CuisinartLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-CalphalonLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-HamiltonBeachLogo.svg?imwidth=1920",
    "https://ak1.ostkcdn.com/img/mxc/111522-CasperLogo.svg?imwidth=1920",
  ];

  return (
    <section className="w-full py-12">
      <h1 className="text-4xl font-bold text-center mb-12">
        Limited-Time Deals
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 px-4 sm:px-6 lg:px-10">
        {deals.map((deal, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-center cursor-pointer"
          >
            <div className="flex justify-center flex-col items-center py-4">
              {/* <img
                src="https://ak1.ostkcdn.com/img/mxc/11142022_HB_INTL-CAN_1.svg?imwidth=1920"
                className="h-20 object-contain"
              /> */}
            <img
              src={deal.img}
              className="w-full h-52 object-cover"
              />
              </div>

            <div className="p-4">
              <p className="font-semibold text-gray-700">{deal.title}</p>
            </div>
          </div>
        ))}
      </div>

      <h1 className="text-4xl font-bold text-center mt-20 mb-12">
        Brands We Love
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 px-4 sm:px-6 lg:px-10 place-items-center">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="w-full h-28 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center cursor-pointer"
          >
            <img
              src={brand}
              className="h-12 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default DealsAndBrands;