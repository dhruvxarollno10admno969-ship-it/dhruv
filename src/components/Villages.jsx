import React from "react";
import { useState } from "react";

const [selectedVillage, setSelectedVillage] = useState(null);
const villages = [
 {
  id: 1,
  name: "🍃 Konohagakure",
  country: "Land of Fire",
  image: "/Villages/land of fire .jpg",

  leader: "Naruto Uzumaki (7th Hokage)",

  description:
    "Konohagakure is the strongest hidden village in the Land of Fire. It has produced many legendary shinobi and is protected by the Hokage.",

  famousShinobi: [
    "Naruto Uzumaki",
    "Sasuke Uchiha",
    "Kakashi Hatake",
    "Might Guy",
    "Sakura Haruno",
    "Minato Namikaze",
    "Hashirama Senju",
    "Tobirama Senju",
    "Itachi Uchiha",
  ],

  clans: [
    "Uchiha Clan",
    "Hyuga Clan",
    "Senju Clan",
    "Nara Clan",
    "Akimichi Clan",
    "Yamanaka Clan",
  ],

  tailedBeast: "Nine-Tails (Kurama)",
},
  {
    id: 2,
    name: "🌪️Sunagakure",
    country: "Land of Wind",
    image: "/Villages/hidden sand.jpg",
  },
  {
    id: 3,
    name: "🌫️Kirigakure",
    country: "Land of Water",
    image: "/Villages/mist.jpg",
  },
  {
    id: 4,
    name: "⚡Kumogakure",
    country: "Land of Lightning",
    image: "/Villages/cloud.jpg",
  },
  {
    id: 5,
    name: "🪨Iwagakure",
    country: "Land of Earth",
    image: "/Villages/stone.jpg",
  },
   {
    id: 6,
    name: " 🌧️Amegakure",
    country: "Hidden Rain Village",
    image: "/Villages/rain.jpg",
  },
  {
    id:7 ,
    name: " 🔊 Otogakure",
    country: "Hidden Sound Village",
    image: "/Villages/sound.jpg",
  },
    {
    id:8 ,
    name: "🌿 Kusagakure ",
    country: "Hidden Grass Village",
    image: "/Villages/grass.jpg",
  },
    ];

export default function Villages() {
  return (
    <div className="min-h-screen bg-black text-white px-10 py-20">
      <h1 className="text-5xl font-bold text-center text-orange-400 mb-12">
        Naruto Villages
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {villages.map((village) => (
          <div
            key={village.id}
            className="bg-zinc-900 rounded-xl overflow-hidden hover:scale-105 duration-300"
          >
            <img
              src={village.image}
              alt={village.name}
              className="h-56 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold">{village.name}</h2>
              <p className="text-gray-400">{village.country}</p>

              <button
  onClick={() => setSelectedVillage(village)}
  className="mt-4 bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600"
>
  View Details
</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}