import { Outlet } from "react-router-dom";
import Stars from "./stars";
const ProductLayout = () => {
  return (
    <div>
      <div className="top">
        <div className="top-first">
          <span>Decor /</span>
          <span>Utilities /</span>
          <span>1 to 12 of 1640 results</span>
        </div>
        <div className="top-second">
          <p>← Shop All Deals</p>
        </div>
      </div>

      <div className="between">
        <div className="betleft">
          <div className="dropdown">Price</div>
          <hr />

          <div className="dropdown">Ratings</div>
          <hr />

          <div className="dropdown">Types</div>
          <hr />

          <div className="dropdown">Colors</div>
          <hr />

          <div className="dropdown">Styles</div>
          <hr />

          <div className="dropdown">Sizes</div>
          <hr />

          <div className="dropdown">Finishes</div>
          <hr />

          <div className="dropdown">Mount Types</div>
          <hr />

          <div className="dropdown">Brands</div>
          <hr />

          <div className="dropdown">Features</div>
          <hr />

          <div className="dropdown">Relevance</div>
          <hr />

          <div className="dropdown">Popularity</div>
          <hr />

          <div className="dropdown">Availability</div>
          <hr />
        </div>

        <div className="betright">
          <div className="betright1">
            <Outlet />
          </div>

          <div className="betright2">
            <div className="productImg">
              <img
                className="w-[80%] object-cover"
                src="https://ak1.ostkcdn.com/img/mxc/coop_pb_39766562_S.jpg"
                alt=""
              />

              <div>
                <img
                  className="w-[80%] object-cover"
                  src="https://ak1.ostkcdn.com/img/mxc/JONATHANY_v2-LOGO-D-MOD.png"
                  alt=""
                />
                
                <h2 className="text-[20px]">Extra 15% off</h2>
                <p className="text-[20px]">Select Lightening*</p>
                
              </div>
            </div>

            <div className="productImg">
              <img
                className="w-[80%] object-cover"
                src="https://ak1.ostkcdn.com/img/mxc/coop_pb_37018117_S.jpg"
                alt=""
              />

              <div>
                <img
                  className="w-[80%] object-cover"
                  src="https://ak1.ostkcdn.com/img/mxc/CHRISTOPHERKNIGHT-LOGO-D-MOD.png"
                  alt=""
                />

                <h2 className="text-[20px]">Extra 15% off</h2>
                <p className="text-[20px]">Select Furniture*</p>
              </div>
            </div>
          </div>

          <div id="betright3">
            <h3 className="relatedsearches">Related Searches</h3>

            <div className="flexbottom">
              <button className="noborder">Furniture Items</button>
              <button className="noborder">Kitchen Items</button>
              <button className="noborder">Art Items</button>
              <button className="noborder">Decor Items</button>
              <button className="noborder">Bedding Items</button>
            </div>

            <h2 className="relatedsearches">Related Reviews</h2>

            <div className="betright4">
              <div className="productImg">
                <img
                  className="w-[80%] h-[70%]  object-cover"
                  src="https://ak1.ostkcdn.com//images/products/is/images/direct/83615849a936940f45097aa25e8a549f7d61a3ba/Helu-Mother-of-Pearl-Inlaid-Wall-Mirror-%2824-x-24%29.jpg"
                  alt=""
                />

                <div className="imgContent">
                  <Stars rating={4} />
                  <p className="overflow-hidden">
                    the gold frame is way more orange gold than I had hoped but
                    I bout it on sales so I'm keeping.
                  </p>
                </div>
              </div>

              <div className="productImg">
                <img
                  className="w-[80%] h-[70%] object-cover"
                  src="https://ak1.ostkcdn.com//images/products/is/images/direct/46fffcbb422d358f8e9b04be7bb133bebd8b5a29/Modern-Sleek-Style-Metal-Bedroom-Dressing-Floor-Mirror-with-Standing.jpg"
                  alt=""
                />

                <div className="imgContent">
                  <Stars rating={4} />
                  <p className="overflow-hidden">
                    I had my eye on this mirror for a while. Saw it finally went
                    on sale and decided to purchase it. Pictures don’t do
                    justice it’s beautiful.
                  </p>
                </div>
              </div>

              <div className="productImg">
                <img
                  className="w-[80%] h-[70%]  object-cover"
                  src="https://ak1.ostkcdn.com//images/products/is/images/direct/46fffcbb422d358f8e9b04be7bb133bebd8b5a29/Modern-Sleek-Style-Metal-Bedroom-Dressing-Floor-Mirror-with-Standing.jpg"
                  alt=""
                />

                <div className="imgContent">
                  <Stars rating={3} />
                  <p className="overflow-hidden">
                    I had my eye on this mirror for a while. Saw it finally went
                    on sale and decided to purchase it. Pictures don’t do
                    justice it’s beautiful.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="exp flex justify-center flex-col gap-[8px] p-[10%] items-center">
            <p className="experience">
              How would you rate your search experience
            </p>
            <div className="centre">
              <i className="emoji">☹️</i>
              <i className="emoji">😕</i>
              <i className="emoji">😐</i>
              <i className="emoji">🙂</i>
              <i className="emoji">😀</i>
            </div>
          </div>
        </div>
      </div>

      <div id="footer"></div>
    </div>
  );
};

export default ProductLayout;
