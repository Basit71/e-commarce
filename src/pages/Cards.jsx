import React from "react";  
import items from "../pages/data.json"; 

function Cards() {
  return (
    <div id="products" className="scroll-mt-24 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 md:p-8 max-w-6xl">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          style={{ width: "220px", height: "320px" }}
        >
          <img
            src={item.image} 
            alt={item.name}
            className="w-full h-[150px] object-cover"
          />
          <div className="p-3 flex flex-col justify-between h-[170px]">
            <div>
              <h2 className="text-base font-semibold text-gray-800">{item.name}</h2>
              <p className="text-gray-500 text-xs mt-1 leading-snug">
                {item.description}
              </p>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm font-bold text-black">${item.price}</span>
              <button className="px-3 py-1 bg-black text-white text-xs rounded-md hover:bg-gray-800">
                Buy
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cards;
