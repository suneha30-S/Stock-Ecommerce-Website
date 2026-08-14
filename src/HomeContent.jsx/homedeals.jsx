const TrendingDeals = () => {
  const deals = [
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame1.jpg?imwidth=1920",
      title: "Home Gifts",
      desc: "Gift-ready home goods for everyone on your list.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame2.jpg?imwidth=1920",
      title: "Kitchen Appliances",
      desc: "Small but mighty tools that make food prep a breeze.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame3.jpg?imwidth=1920",
      title: "Christmas Trees",
      desc: "The perfect place to put those perfect gifts.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame4.jpg?imwidth=1920",
      title: "Holiday Decor",
      desc: "Deck your halls with the season's festive finest.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame5.jpg?imwidth=1920",
      title: "Faux Fur Blankets",
      desc: "Snuggle-up with guilt-free throws that are ultra cozy.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame6.jpg?imwidth=1920",
      title: "Serveware",
      desc: "Serve up a festive feast with stylish & functional serving essentials.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame7.jpg?imwidth=1920",
      title: "Jute Rugs",
      desc: "Natural style meets unbeatable durability in this classic rug material.",
    },
    {
      img: "https://ak1.ostkcdn.com/img/mxc/10272022-MOPS-HP-Frame8.jpg?imwidth=1920",
      title: "Small Space Furniture",
      desc: "Give yourself breathing room with furniture both pint-sized & pretty.",
    },
  ];

  return (
    <section className="py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">
        Trending This Season
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {deals.map((deal, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
          >
            <img
              src={deal.img}
              alt={deal.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{deal.title}</h2>

              <p className="text-gray-600 text-sm">{deal.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingDeals;