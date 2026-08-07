import React, { useState } from "react";

const villages = [
  {
    id: 1,
    name: "🍃 Konohagakure",
    country: "Land of Fire",
    image: "/Villages/land of fire.jpg",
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
    name: "🌪️ Sunagakure",
    country: "Land of Wind",
    image: "/Villages/hidden sand.jpg",
    leader: "Gaara (Kazekage)",
    description: "The Hidden Sand Village is located in the Land of Wind.",
    famousShinobi: ["Gaara", "Temari", "Kankuro"],
    clans: ["Kazekage Family"],
    tailedBeast: "One-Tail (Shukaku)",
  },
  {
    id: 3,
    name: "🌫️ Kirigakure",
    country: "Land of Water",
    image: "/Villages/mist.jpg",
    leader: "Chojuro (Mizukage)",
    description: "Known as the Village of the Bloody Mist.",
    famousShinobi: ["Zabuza", "Kisame", "Chojuro"],
    clans: ["Hozuki Clan"],
    tailedBeast: "Three-Tails (Isobu)",
  },
  {
    id: 4,
    name: "⚡ Kumogakure",
    country: "Land of Lightning",
    image: "/Villages/cloud.jpg",
    leader: "Darui (Raikage)",
    description: "The Hidden Cloud Village is famous for powerful shinobi.",
    famousShinobi: ["Killer Bee", "Darui", "Fourth Raikage"],
    clans: [],
    tailedBeast: "Eight-Tails (Gyuki)",
  },
  {
    id: 5,
    name: "🪨 Iwagakure",
    country: "Land of Earth",
    image: "/Villages/stone.jpg",
    leader: "Kurotsuchi (Tsuchikage)",
    description: "Hidden Stone Village with powerful Earth Style users.",
    famousShinobi: ["Onoki", "Deidara", "Kurotsuchi"],
    clans: [],
    tailedBeast: "Four-Tails (Son Goku)",
  },
  {
    id: 6,
    name: "🌧️ Amegakure",
    country: "Hidden Rain Village",
    image: "/Villages/rain.jpg",
    leader: "Pain (Former)",
    description: "A village constantly covered by rain.",
    famousShinobi: ["Pain", "Konan", "Hanzo"],
    clans: [],
    tailedBeast: "None",
  },
  {
    id: 7,
    name: "🔊 Otogakure",
    country: "Hidden Sound Village",
    image: "/Villages/sound.jpg",
    leader: "Orochimaru",
    description: "Village created by Orochimaru.",
    famousShinobi: ["Orochimaru", "Kabuto", "Sound Four"],
    clans: [],
    tailedBeast: "None",
  },
  {
    id: 8,
    name: "🌿 Kusagakure",
    country: "Hidden Grass Village",
    image: "/Villages/grass.jpg",
    leader: "Unknown",
    description: "A peaceful hidden village in the Land of Grass.",
    famousShinobi: ["Karin"],
    clans: [],
    tailedBeast: "None",
  },
];

export default function Villages() {
  const [selectedVillage, setSelectedVillage] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white px-8 py-16">
      <h1 className="text-5xl font-bold text-center text-orange-400 mb-12">
        Naruto Villages
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {villages.map((village) => (
          <div
            key={village.id}
            className="bg-zinc-900 rounded-xl overflow-hidden hover:scale-105 duration-300 shadow-lg"
          >
            <img
              src={village.image}
              alt={village.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold">{village.name}</h2>

              <p className="text-gray-400 mt-2">
                {village.country}
              </p>

              <button
                onClick={() => setSelectedVillage(village)}
                className="mt-5 bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedVillage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
          <div  className="
    bg-zinc-900
    rounded-xl
    max-w-2xl
    w-full
    max-h-[90vh]
    overflow-y-auto
    relative
    shadow-2xl">

            <button
              onClick={() => setSelectedVillage(null)}
              className="absolute top-4 right-4 text-2xl"
            >
              ✕
            </button>

            <img
              src={selectedVillage.image}
              alt={selectedVillage.name}
              className="w-full h-64 object-cover rounded-lg"
            />

            <h2 className="text-4xl font-bold text-orange-400 mt-5">
              {selectedVillage.name}
            </h2>

            <p className="mt-2">
              <strong>Country:</strong> {selectedVillage.country}
            </p>

            <p className="mt-2">
              <strong>Leader:</strong> {selectedVillage.leader}
            </p>

            <p className="mt-4 text-gray-300">
              {selectedVillage.description}
            </p>

            <h3 className="text-2xl mt-6 text-orange-300">
              Famous Shinobi
            </h3>

            <ul className="list-disc ml-6 mt-2">
              {selectedVillage.famousShinobi.map((name, index) => (
                <li key={index}>{name}</li>
              ))}
            </ul>

            <h3 className="text-2xl mt-6 text-orange-300">
              Clans
            </h3>

            <ul className="list-disc ml-6 mt-2">
              {selectedVillage.clans.length > 0 ? (
                selectedVillage.clans.map((clan, index) => (
                  <li key={index}>{clan}</li>
                ))
              ) : (
                <li>None</li>
              )}
            </ul>

            <p className="mt-6">
              <strong>Tailed Beast:</strong>{" "}
              {selectedVillage.tailedBeast}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}