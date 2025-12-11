// app/hobbies/pets/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function PetsPage() {
  const myPets = [
    { 
      id: 1,
      name: "Bruno", 
      image: "/pet1.webp", // Ensure this is in your public folder
    },
    { 
      id: 2,
      name: "Luna", 
      image: "/pet2.webp", // Ensure this is in your public folder
    },{ 
      id: 3,
      name: "Luna", 
      image: "/pet3.webp", // Ensure this is in your public folder
    },
    { 
      id: 4,
      name: "Luna", 
      image: "/pet4.webp", // Ensure this is in your public folder
    },
    { 
      id: 5,
      name: "Luna", 
      image: "/pet.webp", // Ensure this is in your public folder
    },
    { 
      id: 6,
      name: "Luna", 
      image: "/pet0.jpg", // Ensure this is in your public folder
    },
    // Add more pets here easily
  ];

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      {/* Back Button */}
      <Link 
        href="/favorites" 
        className="inline-flex items-center text-green-700 font-bold mb-8 hover:text-green-900 transition-colors"
      >
        <span className="mr-2 text-xl">←</span> Back to Favorites
      </Link>

      <h1 className="text-4xl font-bold mb-2 text-green-900 text-center">
        My Furry Friends 🐾
      </h1>
      <p className="text-gray-500 mb-12 text-center">
        A gallery of my beloved companions.
      </p>

      {/* Gallery Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {myPets.map((pet) => (
          <div 
            key={pet.id} 
            className="group bg-white p-4 rounded-3xl shadow-md border border-green-100 
                       hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            {/* Image Container */}
            <div className="relative h-80 w-full rounded-2xl overflow-hidden mb-4 bg-gray-100">
              <Image 
                src={pet.image} 
                alt={pet.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                unoptimized
              />
            </div>
            
            {/* Name - Centered */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                {pet.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}