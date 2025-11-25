import React, { useState } from "react";
import RoomResult from "../common/RoomResult";
import RoomSearch from "../common/RoomSearch";

import hotelImg from "/assets/images/hotel.webp";
import acImg from "/assets/images/ac.png";
import minibarImg from "/assets/images/mini-bar.png";
import parkingImg from "/assets/images/parking.png";
import wifiImg from "/assets/images/wifi.png";

const HomePage = () => {
  const [roomSearchResults, setRoomSearchResults] = useState([]);

  const handleSearchResult = (results) => {
    setRoomSearchResults(results);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header / Banner */}
      <section>
        <header className="relative h-[500px] w-full">
          <img
            src={hotelImg}
            alt="Phegon Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              Welcome to{" "}
              <span className="text-yellow-400">Phegon Hotel</span>
            </h1>
            <h3 className="mt-4 text-xl md:text-2xl">
              Step into a haven of comfort and care
            </h3>
          </div>
        </header>
      </section>

      {/* Room Search + Results */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <RoomSearch handleSearchResult={handleSearchResult} />
        <RoomResult roomSearchResults={roomSearchResults} />
      </div>

      {/* View All Rooms */}
      <section className="text-center my-10">
        <h4>
          <a
            className="text-blue-600 hover:underline font-medium text-lg"
            href="/rooms"
          >
            View All Rooms
          </a>
        </h4>
      </section>

      {/* Services Section */}
      <h2 className="text-center text-2xl md:text-3xl font-semibold text-gray-800">
        Services at{" "}
        <span className="text-yellow-500 font-bold">Phegon Hotel</span>
      </h2>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4 py-12">
        {/* Service Card */}
        <div className="bg-white border rounded-lg p-6 text-center shadow hover:shadow-md transition">
          <img src={acImg} alt="Air Conditioning" className="mx-auto h-16 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Air Conditioning</h3>
          <p className="text-sm text-gray-600">
            Stay cool and comfortable with individually controlled in-room air conditioning.
          </p>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center shadow hover:shadow-md transition">
          <img src={minibarImg} alt="Mini Bar" className="mx-auto h-16 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Mini Bar</h3>
          <p className="text-sm text-gray-600">
            Enjoy a selection of complimentary beverages and snacks in your room.
          </p>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center shadow hover:shadow-md transition">
          <img src={parkingImg} alt="Parking" className="mx-auto h-16 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Parking</h3>
          <p className="text-sm text-gray-600">
            On-site parking available with valet options on request.
          </p>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center shadow hover:shadow-md transition">
          <img src={wifiImg} alt="WiFi" className="mx-auto h-16 mb-4" />
          <h3 className="text-lg font-semibold mb-2">WiFi</h3>
          <p className="text-sm text-gray-600">
            Complimentary high-speed Wi-Fi in all rooms and public areas.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
