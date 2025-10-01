
"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import React from 'react';

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function RoomCard() {
  const images = [
    "https://static.ipms247.com/uploads/44913_20250317071142_0217849001742195502_896_1.jpg",
    "https://static.ipms247.com/uploads/44913_20250317071155_0923084001742195515_798_2.jpg",
    "https://static.ipms247.com/uploads/44913_20250317071216_0436906001742195536_554_4.jpg",
    "https://static.ipms247.com/uploads/44913_20250317071225_0314127001742195545_20_5.jpg",
    "https://static.ipms247.com/uploads/44913_20250317071236_0591933001742195556_632_6.jpg",
    "https://static.ipms247.com/uploads/44913_20250317071243_0687322001742195563_972_10.jpg",
    "https://static.ipms247.com/uploads/44913_20250707110448_0537221001751886288_805_combo_1.jpeg",
  ];

  const hotelsData = [
    {
      "key": 1,
      "title": "Bed in 4 Bed Mixed AC Dormitory Room with Ensuite Bathroom",
      "price": "517.86",
      "strikePrice": "₹959",
      "adultNum": "2",
      "information": [
        "Laundry (Subject to Availability)",
        "Shared or Ensuite Bathroom (As per room category reserved)",
        "Air Conditioned",
        "Free Beakfast (As per rate reserved)",
        "Vehicle on Hire (Extra Charges)",
        "Power Backup",
        "Free Beakfast (As per rate reserved)",
        "Pets Allowed (1 Pet Per Person in Private Rooms Only)",
        "Payment Modes for services availed (Wallets / Cards / Cash)",
        "Parking (Subject to Availabiity, at owner&#39;s risk)",
        "24 Hours On Site - Cafe (Serving delicious food and beverages)",
        "Indoor games and entertainment at common area",
        "Individual Locker with Key (Safety Deposit required)",
        "Fresh Linen, Pillow and Blanket",
        "Free WIFI upto 2 GB Per Day (Extra usage chargeable)",
        "Fire Extinguishers",
        "Daily Housekeeping",
        "CCTV Monitored",
        "Airport and Railway Station Transfers",
        "24 Hours Reception"
      ],
      "images": [
        "https://static.ipms247.com/uploads/44913_20250317071142_0217849001742195502_896_1.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071155_0923084001742195515_798_2.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071216_0436906001742195536_554_4.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071225_0314127001742195545_20_5.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071236_0591933001742195556_632_6.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071243_0687322001742195563_972_10.jpg",
        "https://static.ipms247.com/uploads/44913_20250707110448_0537221001751886288_805_combo_1.jpeg"
      ]
    },
    {
      "key": 2,
      "title": "Deluxe Private AC Room with Ensuite Bathroom",
      "price": "800.86",
      "strikePrice": "₹259",
      "adultNum": "1",
      "information": [
        "Laundry (Subject to Availability)",
        "Shared or Ensuite Bathroom (As per room category reserved)",
        "Air Conditioned",
        "Free Beakfast (As per rate reserved)",
        "Vehicle on Hire (Extra Charges)",
        "Power Backup",
        "Free Beakfast (As per rate reserved)",
        "Pets Allowed (1 Pet Per Person in Private Rooms Only)",
        "Payment Modes for services availed (Wallets / Cards / Cash)",
        "Parking (Subject to Availabiity, at owner&#39;s risk)",
        "24 Hours On Site - Cafe (Serving delicious food and beverages)",
        "Indoor games and entertainment at common area",
        "Individual Locker with Key (Safety Deposit required)",
        "Fresh Linen, Pillow and Blanket",
        "Free WIFI upto 2 GB Per Day (Extra usage chargeable)",
        "Fire Extinguishers",
        "Daily Housekeeping",
        "CCTV Monitored",
        "Airport and Railway Station Transfers",
        "24 Hours Reception"
      ],
      "images": [
        "https://static.ipms247.com/uploads/44913_20250317070818_0774822001742195298_951_1.jpg",
        "https://static.ipms247.com/uploads/44913_20250317070825_0037254001742195305_60_2.jpg",
        "https://static.ipms247.com/uploads/44913_20250317070829_0404544001742195309_428_3.jpg",
        "https://static.ipms247.com/uploads/44913_20250317070834_0033576001742195314_142_4.jpg",
        "https://static.ipms247.com/uploads/44913_20250317070839_0956853001742195319_972_6.jpg",
        "https://static.ipms247.com/uploads/44913_20250317070844_0261574001742195324_687_5.jpg",
        "https://static.ipms247.com/uploads/44913_20250707110429_0582086001751886269_485_combo_1.jpeg"
      ]
    },
    {
      "key": 3,
      "title": "Deluxe Private AC Room",
      "price": "617.86",
      "strikePrice": "₹959",
      "adultNum": "4",
      "information": [
        "Shared or Ensuite Bathroom (As per room category reserved)",
        "Air Conditioned",
        "Free Beakfast (As per rate reserved)",
        "Vehicle on Hire (Extra Charges)",
        "Power Backup",
        "Free Beakfast (As per rate reserved)",
        "Pets Allowed (1 Pet Per Person in Private Rooms Only)",
        "Payment Modes for services availed (Wallets / Cards / Cash)",
        "Parking (Subject to Availabiity, at owner&#39;s risk)",
        "24 Hours On Site - Cafe (Serving delicious food and beverages)",
        "Indoor games and entertainment at common area",
        "Individual Locker with Key (Safety Deposit required)",
        "Fresh Linen, Pillow and Blanket",
        "Free WIFI upto 2 GB Per Day (Extra usage chargeable)",
        "Fire Extinguishers",
        "Daily Housekeeping",
        "CCTV Monitored",
        "Airport and Railway Station Transfers",
        "24 Hours Reception"
      ],
      "images": [
        "https://static.ipms247.com/uploads/44913_20250317071142_0217849001742195502_896_1.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071155_0923084001742195515_798_2.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071216_0436906001742195536_554_4.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071225_0314127001742195545_20_5.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071236_0591933001742195556_632_6.jpg",
        "https://static.ipms247.com/uploads/44913_20250317071243_0687322001742195563_972_10.jpg",
        "https://static.ipms247.com/uploads/44913_20250707110448_0537221001751886288_805_combo_1.jpeg"
      ]
    }
  ]

  const [isOpen, setIsOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  const hotelComponent = (item) => {

    const [showAllPerks, setShowAllPerks] = useState(false);
    const initialPerkCount = 3;

    const perksToDisplay = showAllPerks
      ? item.information
      : item.information.slice(0, initialPerkCount);

    const remainingPerksCount = item.information.length - initialPerkCount;



    return (
      <div className="max-w-4xl mb-8" key={item.key}>

        <div className="flex flex-col md:flex-row border rounded-2xl shadow-md ">
          <div className="md:w-2/6 relative min-h-[16rem]">
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={false}
              pagination={{ clickable: true }}
              className="h-full w-full"
            >
              {item.images.map((src, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={src}
                    alt={`Room ${i + 1}`}
                    className="object-cover h-full w-full cursor-pointer rounded-l-2xl"
                    onClick={() => {
                      setStartIndex(i);
                      setIsOpen(true);
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {/* Assuming 'images' is available here */}
              {item.images.length}/8
            </span>
          </div>

    
          <div className="p-4 md:p-6 flex flex-col justify-between text-sm">
            <div className="overflow-hidden"> 
              
              <h3 className="text-base text-black font-semibold md:text-lg">
                {item.title}
              </h3>
              <p className="text-gray-500 mt-1">× {item.adultNum} Adult</p>
            </div>

            
            <div className="mt-2 flex items-baseline gap-2">
              
              <span className="text-xl font-bold text-gray-900 md:text-2xl">₹{item.price}</span>
              <span className="line-through text-gray-400">₹{item.strikePrice}/night</span>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                'GO10' Applied
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {perksToDisplay.map((perk, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-700"
                >
                  {perk}
                </span>
              ))}

              {remainingPerksCount > 0 && !showAllPerks && (
                <span
                  className="px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600 cursor-pointer hover:bg-red-200 transition"
                  onClick={() => setShowAllPerks(true)} 
                >
                  +{remainingPerksCount} more 
                </span>
              )}

              {showAllPerks && remainingPerksCount > 0 && (
                <span
                  className="px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-700 cursor-pointer hover:bg-red-300 transition"
                  onClick={() => setShowAllPerks(false)} 
                >
                  Show Less ^
                </span>
              )}
            </div>


            {/* Bottom Actions */}

            <div className="mt-3 space-y-2">
              <div className="flex flex-row justify-end space-x-2">
                <input
                  id="breakfast"
                  type="checkbox"
                  className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-400"
                />
                <label htmlFor="breakfast" className="text-gray-700">
                  Include Breakfast
                </label>
              </div>
              <hr className="h-0.5 bg-gray-300 border-none"/>
            </div>

            <div className="mt-3 space-y-2 flex flex-row justify-between">
              <div className="text-red-500 font-medium cursor-pointer">
                Availability calendar ⌄
              </div>
              <button className="w-full md:w-auto px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium text-sm">
                Add Bed
              </button>
            </div>
           
          </div>
        </div>


        
        {isOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex flex-col">
            
            <div className="flex justify-between items-center px-6 py-4 text-white">
              <button onClick={() => setIsOpen(false)} className="text-lg font-medium cursor-pointer">
                ✕ Close
              </button>
              <h2 className="text-center flex-1 text-lg font-semibold">
                Bed in 4 Bed Mixed AC Dormitory Room with Ensuite Bathroom
              </h2>
            </div>
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={true}
              pagination={{ clickable: true }}
              className="h-full w-full"
            >
              {item.images.map((src, i) => (
                <SwiperSlide key={i}>
                  <div className="flex justify-center items-center h-full w-full">
                    <img
                      src={src}
                      alt={`Room ${i + 1}`}
                      className="object-contain max-h-[400px] w-auto cursor-pointer"
                      onClick={() => setStartIndex(i)}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-2xl text-black font-bold mb-4">Room types & Pricing</h2>
      {hotelsData.map(eachItem => hotelComponent(eachItem))}
    </div>
  )
}






