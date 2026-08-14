const HomeFooter = () => {
  return (
    <div className="w-full">

      <div className="relative w-full">
        <img
          src="https://shft.cl/img/a/ak1.ostkcdn.com-63120452356960680.webp"
          alt="background"
          className="w-full"
        />

        <img
          src="https://ak1.ostkcdn.com/img/mxc/12122022-SB-BedroomFurniture-1400x550_Promo2.svg?imwidth=1920"
          alt="overlay"
          className="absolute top-0 left-0 w-full h-full object-contain pointer-events-none"
        />
      </div>

      <div className="my-12">
        <h1 className="text-4xl font-bold text-center">
          Overstock Featured Brands
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/HP_C_Mod_33581952.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h3 className="text-xl font-semibold mt-4 uppercase">
            Extra 20% Off
          </h3>
          <p className="text-gray-600 mt-2">
            Select rugs by Artistic Weavers*
          </p>
        </div>

        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/HP_C_Mod_16543020.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h3 className="text-xl font-semibold mt-4 uppercase">
            Extra 15% Off
          </h3>
          <p className="text-gray-600 mt-2">
            Select bean bags & more by Christopher Knight*
          </p>
        </div>

        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/HP_C_Mod_30923284.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h3 className="text-xl font-semibold mt-4 uppercase">
            Extra 15% Off
          </h3>
          <p className="text-gray-600 mt-2">
            Select furniture by Middlebrook Designs*
          </p>
        </div>

        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/HP_C_Mod_33639553.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h3 className="text-xl font-semibold mt-4 uppercase">
            Extra 15% Off
          </h3>
          <p className="text-gray-600 mt-2">
            Select decorative rugs by Overton
          </p>
        </div>
      </div>

      <div className="my-14">
        <h1 className="text-4xl font-bold text-center">
          We've Got Your Style
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/030822-SBS-MidCenMod.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h2 className="text-2xl font-semibold mt-4">
            Mid-Century Modern
          </h2>
          <p className="text-gray-600 mt-2">
            Retro meets modern chic in these clean lines and vibrant tones.
          </p>
        </div>

        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/030822-SBS-Farmhouse.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h2 className="text-2xl font-semibold mt-4">Farmhouse</h2>
          <p className="text-gray-600 mt-2">
            Country comforts abound in this fresh take on rustic home decor.
          </p>
        </div>

        <div className="text-center">
          <img
            src="https://ak1.ostkcdn.com/img/mxc/030822-SBS-Traditional.jpg?imwidth=1920"
            alt=""
            className="rounded-lg w-full"
          />
          <h2 className="text-2xl font-semibold mt-4">Traditional</h2>
          <p className="text-gray-600 mt-2">
            Cozy designs, clean and classic, give this style its signature
            appeal.
          </p>
        </div>
      </div>

      <div className="flex justify-center my-10">
        <button className="bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 transition">
          See All Styles
        </button>
      </div>

      <div className="my-12">
        <h1 className="text-4xl font-bold text-center">
          Trending Searches
        </h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 px-6 pb-10">
        {[
          "Mugs",
          "Blankets",
          "Cookie Cutters",
          "Air Fryers",
          "Kitchen Mixers",
          "Lamps",
          "Towels",
          "Tree Skirts",
          "Garland",
          "Fall Wreaths",
          "Christmas Trees",
          "Fireplaces",
        ].map((item) => (
          <div
            key={item}
            className="border rounded-md p-3 text-center font-medium hover:bg-gray-100 cursor-pointer transition"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeFooter;