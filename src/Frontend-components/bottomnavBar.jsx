import { useState } from "react";
import ItemList from "./ItemList";

function BottonNavBar() {
  const [activeItem, setActiveItem] = useState(null);

  const selectedItem = ItemList.find(
    (item) => item.name === activeItem
  );

  return (
    <div
      className="bottomNavContainer"
      onMouseLeave={() => setActiveItem(null)}
    >
      <nav className="bottomNavBar">
        <ul className="bottomNavList">
          {ItemList.map((item) => (
            <li
              key={item.name}
              className="bottomNavItem"
              onMouseEnter={() => setActiveItem(item.name)}
            >
              <button
                className={`bottomNavButton ${
                  activeItem === item.name
                    ? "bottomNavButtonActive"
                    : ""
                }`}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {selectedItem && (
        <div
          className="bottomNavDropdown"
          onMouseEnter={() => setActiveItem(selectedItem.name)}
        >
          <selectedItem.Component />
        </div>
      )}
    </div>
  );
}

export default BottonNavBar;