"use client";
import { useState, useMemo } from "react";

// Define the maximum number of items to show initially before the "See More" button appears
const ITEM_LIMIT = 6; 

export default function FilterMenu() {
  const [category, setCategory] = useState("all");
  // State to track if the user wants to see all items in the current category
  const [showAllItems, setShowAllItems] = useState(false);

  // Define all available categories, including 'Shake' and 'Ice Cream' based on the original data
  const categories = [
    { key: "all", label: "All" },
    { key: "coffee", label: "Coffee" },
    { key: "chai", label: "Chai" },
    { key: "breakfast", label: "Breakfast" },
    { key: "snacks", label: "Snacks" },
    { key: "shake", label: "Shakes" },
    { key: "icecream", label: "Ice Cream" },
  ];

  // Consolidated and cleaned up menu items with unique IDs and correct image paths
  const allItems = [
    
    // --- Chai (Tea) ---
    { id: 1, name: "Black Chai", cat: "chai", price: 40, img: "/images/blackchai.png" },
    { id: 2, name: "Masala Chai", cat: "chai", price: 50, img: "/images/masalachai.png" },
    { id: 3, name: "Elaichi Chai", cat: "chai", price: 55, img: "/images/elaichichai.png" },
    { id: 4, name: "Green Chai", cat: "chai", price: 60, img: "/images/greenchai.png" },
    { id: 5, name: "Milk Chai", cat: "chai", price: 45, img: "/images/milkchai.png" },
    { id: 6, name: "Mint Chai", cat: "chai", price: 50, img: "/images/mintchai.png" },
    { id: 7, name: "Tulsi Chai", cat: "chai", price: 65, img: "/images/tulsichai.png" },
    
    // --- Coffee --- (First 7 items appear first in 'All' view)
    { id: 8, name: "Cappuccino", cat: "coffee", price: 120, img: "/images/cappuccino.png" },
    { id: 9, name: "Black Coffee", cat: "coffee", price: 100, img: "/images/blackcoffee.png" },
    { id: 10, name: "Latte", cat: "coffee", price: 130, img: "/images/latte.png" },
    { id: 11, name: "Americano", cat: "coffee", price: 110, img: "/images/americano.png" },
    { id: 12, name: "Cold Brew", cat: "coffee", price: 150, img: "/images/coldbrew.png" },
    { id: 13, name: "Espresso", cat: "coffee", price: 90, img: "/images/espresso.png" }, // Item 6
    { id: 14, name: "Milk Coffee", cat: "coffee", price: 135, img: "/images/milkcoffee.png" },

    // --- Breakfast ---
    { id: 15, name: "Aloo Paratha", cat: "breakfast", price: 90, img: "/images/alooparatha.png" },
    { id: 16, name: "Paneer Paratha", cat: "breakfast", price: 110, img: "/images/paneerparatha.jpg" },
    { id: 17, name: "Chapati", cat: "breakfast", price: 20, img: "/images/chapati.jpg" },
    { id: 18, name: "Dosa", cat: "breakfast", price: 100, img: "/images/dosa.png" },
    { id: 19, name: "Naan", cat: "breakfast", price: 30, img: "/images/naan.png" },
    { id: 20, name: "Oats Porridge", cat: "breakfast", price: 120, img: "/images/oatsporridge.png" },
    { id: 21, name: "Poha", cat: "breakfast", price: 80, img: "/images/poha.png" },

    // --- Snacks ---
    { id: 22, name: "French Fries", cat: "snacks", price: 70, img: "/images/frenchfries.png" },
    { id: 23, name: "Noodle", cat: "snacks", price: 95, img: "/images/noodle.png" },
    { id: 24, name: "Veggie Burger", cat: "snacks", price: 120, img: "/images/veggieburger.png" },
    { id: 25, name: "Veg Sandwich", cat: "snacks", price: 80, img: "/images/vegsandwich.png" },
    { id: 26, name: "Veggie Pizza", cat: "snacks", price: 250, img: "/images/veggiepizza.jpg" },
    { id: 27, name: "Chole Bhature", cat: "snacks", price: 140, img: "/images/cholebhature.png" },
    
    // --- Shakes & Ice Cream (Assumed based on original data) ---
    { id: 28, name: "Fruit Shake", cat: "shake", price: 150, img: "/images/fruitshake.png" },
    { id: 29, name: "Oreo Shake", cat: "shake", price: 180, img: "/images/oreoshake.png" },
    { id: 30, name: "Badam Faluda", cat: "shake", price: 200, img: "/images/badamfaluda.png" },
    { id: 31, name: "Choco Vanilla", cat: "icecream", price: 80, img: "/images/chocovanilla.png" },
    { id: 32, name: "Butterscotch Ice Cream", cat: "icecream", price: 90, img: "/images/butterscotch.png" },
    { id: 33, name: "Cookie Crunch", cat: "icecream", price: 100, img: "/images/cookiecrunch.png" },
  ];

  // Filter items based on the selected category
  const filteredItems = useMemo(() => {
    // This logic ensures ALL items are returned when category is "all"
    return allItems.filter((item) => category === "all" || item.cat === category);
  }, [category, allItems]);
  
  // Determine which items to display (limited or all)
  const itemsToDisplay = useMemo(() => {
    if (showAllItems) {
      return filteredItems;
    }
    // Only show up to ITEM_LIMIT items
    return filteredItems.slice(0, ITEM_LIMIT);
  }, [filteredItems, showAllItems]);


  // Handler to change category and reset the 'showAllItems' state
  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setShowAllItems(false); // Always reset to limited view when category changes
  };

  return (
    <section id="menu" className="py-12 sm:py-20 bg-[#fffaf6] text-center min-h-screen">
      <h1 className="text-4xl font-extrabold text-[#b67b50] mb-10">Our Menu</h1>

      {/* Category Buttons */}
      <div className="flex justify-center flex-wrap gap-3 mb-12 px-4">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => handleCategoryChange(cat.key)}
            className={`
              px-6 py-2.5 rounded-full text-sm font-medium transition duration-300 ease-in-out shadow-lg
              ${
                category === cat.key
                  ? "bg-[#b67b50] text-white border-2 border-[#b67b50] transform scale-105"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:bg-[#f5e6dc] hover:border-[#b67b50]"
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 lg:px-12 max-w-7xl mx-auto">
        {itemsToDisplay.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-xl p-5 transform hover:scale-[1.03] transition duration-300 ease-in-out cursor-pointer text-left"
          >
            {/* Using a placeholder image for robustness */}
            <img
              src={item.img}
              alt={item.name}
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = `https://placehold.co/400x300/e9d5c1/b67b50?text=${item.name.replace(/\s/g, '+')}`;
              }}
              className="w-full h-40 object-cover rounded-lg mb-4 border border-gray-100"
            />
            <h2 className="text-xl font-bold text-[#b67b50] truncate">{item.name}</h2>
            <p className="text-gray-600 mt-1 text-lg font-semibold">₹{item.price}</p>
          </div>
        ))}
      </div>
      
      {/* See More / See Less Button */}
      {/* This condition checks if there are more items than the limit for the current category */}
      {filteredItems.length > ITEM_LIMIT && (
        <div className="mt-12">
          <button
            onClick={() => setShowAllItems(!showAllItems)}
            className="px-8 py-3 bg-[#b67b50] text-white font-bold rounded-full shadow-lg hover:bg-[#9a6a42] transition duration-300 ease-in-out transform hover:scale-105"
          >
            {showAllItems ? "Show Less" : "See More Items"}
          </button>
        </div>
      )}

      {/* Message if no items are found for a category */}
      {filteredItems.length === 0 && (
          <p className="mt-12 text-gray-500 text-lg">No items found for this category.</p>
      )}
    </section>
  );
}
