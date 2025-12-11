// app/favorites/page.tsx
"use client"; 
import { useState } from "react";
import Image from "next/image";

export default function Favorites() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  const favoritesList = [
    { 
      id: "pets",
      title: "Favorite Pets", 
      desc: "Spending quality time with my adorable friends.",
      mainImage: "/pets.webp",
      items: [
        { name: "Jasline", image: "/pet1.webp" },
        { name: "Yaxha", image: "/pet2.webp" },
        { name: "Mikaela", image: "/pet3.webp" },
        { name: "Ken", image: "/pet4.webp" },
        { name: "Ranilyn", image: "/pet.webp" },
        { name: "Rayza", image: "/pet0.jpg" },
      ]
    },
    { 
      id: "music",
      title: "Music Artists",  
      desc: "Jamming to my favorite bands and discovering new daily mixes.",
      mainImage: "/music.webp",
      items: [
        { name: "Cueshe", image: "/music1.webp" },
        { name: "Bruno mars", image: "/music2.webp" },
        { name: "KissJane", image: "/music3.webp" },
        { name: "Kitchie Nadal", image: "/music.webp" }
      ]
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4"> {/* Increased max-width slightly for the 4-col layout */}
      <h1 className="text-3xl font-bold mb-8 border-b-2 border-green-200 pb-2 text-green-900">
        My Favorites
      </h1>
      
      <div className="space-y-8">
        {favoritesList.map((category) => {
          // Check if the current category is Music
          const isMusic = category.id === "music";

          return (
            <div 
              key={category.id} 
              className="bg-white rounded-2xl shadow-md border border-green-100 overflow-hidden"
            >
              {/* --- TOP CARD SECTION (Always Visible) --- */}
              <div className="flex flex-col md:flex-row">
                <div className="relative h-64 md:h-auto md:w-1/3 bg-gray-200">
                  <Image
                    src={category.mainImage}
                    alt={category.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>

                <div className="p-6 md:w-2/3 flex flex-col justify-center items-start">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {category.desc}
                  </p>
                  
                  <button 
                    onClick={() => toggleSection(category.id)}
                    className={`px-6 py-2 font-bold rounded-lg transition-colors shadow-sm flex items-center gap-2
                      ${openId === category.id 
                        ? "bg-gray-200 text-gray-800" 
                        : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                  >
                    {openId === category.id ? "Hide Content ▲" : "Show Content ▼"}
                  </button>
                </div>
              </div>

              {/* --- DROPDOWN CONTENT --- */}
              {openId === category.id && (
                <div className="bg-green-50 p-8 border-t border-green-100 animate-fadeIn">
                  
                  {/* DYNAMIC GRID LAYOUT 
                      - Default (Pets): 3 columns
                      - Music: 4 columns
                  */}
                  <div className={`grid grid-cols-1 sm:grid-cols-2 gap-8 
                    ${isMusic ? 'md:grid-cols-4' : 'md:grid-cols-3'}`
                  }>
                    {category.items.map((item, index) => (
                      <div 
                        key={index} 
                        className="group bg-white p-4 rounded-3xl shadow-md border border-green-100 
                                   hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                      >
                        {/* DYNAMIC IMAGE CONTAINER 
                            - Default (Pets): h-80 (Tall Portrait)
                            - Music: aspect-square (1:1 Box)
                        */}
                        <div className={`relative w-full rounded-2xl overflow-hidden mb-4 bg-gray-100
                          ${isMusic ? 'aspect-square' : 'h-80'}`}
                        >
                           <Image 
                             src={item.image} 
                             alt={item.name} 
                             fill 
                             className="object-cover group-hover:scale-110 transition-transform duration-500" 
                             unoptimized 
                           />
                        </div>
                        
                        <div className="text-center">
                          <h4 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                            {item.name}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}