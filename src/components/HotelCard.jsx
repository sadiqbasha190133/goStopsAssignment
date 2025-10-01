import React, { useState, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';

// --- Data (Moved from page.js) ---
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
            "Free Breakfast (As per rate reserved)",
            "Vehicle on Hire (Extra Charges)",
            "Power Backup",
            "Free Breakfast (As per rate reserved)",
            "Pets Allowed (1 Pet Per Person in Private Rooms Only)",
            "Payment Modes for services availed (Wallets / Cards / Cash)",
            "Parking (Subject to Availabiity, at owner's risk)",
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
            "Free Breakfast (As per rate reserved)",
            "Vehicle on Hire (Extra Charges)",
            "Power Backup",
            "Free Breakfast (As per rate reserved)",
            "Pets Allowed (1 Pet Per Person in Private Rooms Only)",
            "Payment Modes for services availed (Wallets / Cards / Cash)",
            "Parking (Subject to Availabiity, at owner's risk)",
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
            "Free Breakfast (As per rate reserved)",
            "Vehicle on Hire (Extra Charges)",
            "Power Backup",
            "Free Breakfast (As per rate reserved)",
            "Pets Allowed (1 Pet Per Person in Private Rooms Only)",
            "Payment Modes for services availed (Wallets / Cards / Cash)",
            "Parking (Subject to Availabiity, at owner's risk)",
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
];

// --- Modal Component (Replaces Fullscreen Swiper Modal) ---
const ImageModal = ({ item, isOpen, setIsOpen, startIndex }) => {
    if (!isOpen) return null;

    const [currentImageIndex, setCurrentImageIndex] = useState(startIndex);
    const images = item.images;

    useEffect(() => {
        // Sync internal index when modal opens with a new startIndex
        setCurrentImageIndex(startIndex);
    }, [startIndex]);

    const navigate = useCallback((direction) => {
        setCurrentImageIndex(prevIndex => {
            const newIndex = prevIndex + direction;
            if (newIndex < 0) return images.length - 1;
            if (newIndex >= images.length) return 0;
            return newIndex;
        });
    }, [images.length]);

    const currentImage = images[currentImageIndex];

    return (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col p-4 sm:p-8">
            {/* Header and Close Button */}
            <div className="flex justify-between items-center pb-4 text-white border-b border-white/20">
                <button 
                    onClick={() => setIsOpen(false)} 
                    className="text-lg font-medium cursor-pointer p-2 rounded-full hover:bg-white/10 transition flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    Close
                </button>
                <h2 className="text-center flex-1 text-lg font-semibold truncate px-4">
                    {item.title}
                </h2>
                <span className="text-sm">
                    {currentImageIndex + 1} / {images.length}
                </span>
            </div>

            {/* Image and Navigation */}
            <div className="flex-1 flex justify-center items-center relative my-4">
                {/* Previous Button */}
                <button 
                    onClick={() => navigate(-1)} 
                    className="absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white rounded-r-full hover:bg-black/70 transition z-10"
                >
                    &lt;
                </button>
                
                {/* Main Image */}
                <div className="max-w-full max-h-full flex justify-center items-center">
                    {currentImage && (
                        <img
                            src={currentImage}
                            alt={`Room image ${currentImageIndex + 1}`}
                            className="object-contain max-w-full max-h-[80vh] sm:max-h-[90vh] rounded-xl shadow-2xl"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x600/CCCCCC/333333?text=Image+Unavailable"; }}
                        />
                    )}
                </div>

                {/* Next Button */}
                <button 
                    onClick={() => navigate(1)} 
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white rounded-l-full hover:bg-black/70 transition z-10"
                >
                    &gt;
                </button>
            </div>
        </div>
    );
};


// --- HotelCard Component (Modified without Swiper) ---
const HotelCard = ({ item, setStartIndex, setIsOpen, setIsModalItem }) => {
    const [showAllPerks, setShowAllPerks] = useState(false);
    const initialPerkCount = 3;

    const perksToDisplay = showAllPerks
        ? item.information
        : item.information.slice(0, initialPerkCount);

    const remainingPerksCount = item.information.length - initialPerkCount;

    // Use the first image in the array as the static preview image
    const previewImage = item.images[0];

    const handleImageClick = (index) => {
        setStartIndex(index);
        setIsModalItem(item);
        setIsOpen(true);
    };

    return (
        <div className="max-w-4xl mb-8 mx-auto">
            <div className="flex flex-col md:flex-row border rounded-2xl shadow-xl hover:shadow-2xl transition duration-300">
                {/* Left: Static Image Area (33.33% of width) */}
                <div 
                    className="md:w-2/6 relative min-h-[16rem] cursor-pointer"
                    onClick={() => handleImageClick(0)} // Open modal on image click
                >
                    <img
                        src={previewImage}
                        alt={`Room preview for ${item.title}`}
                        className="object-cover h-full w-full rounded-t-2xl md:rounded-l-2xl md:rounded-t-none"
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/CCCCCC/333333?text=Image+Unavailable"; }}
                    />
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {item.images.length} Photos
                    </span>
                </div>

                {/* Right Content (66.67% of width) */}
                <div className="md:w-4/6 p-4 md:p-6 flex flex-col justify-between text-sm">
                    <div className="overflow-hidden">
                        <h3 className="text-base text-gray-900 font-semibold md:text-lg">
                            {item.title}
                        </h3>
                        <p className="text-gray-500 mt-1">× {item.adultNum} Adult</p>
                    </div>

                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-xl font-bold text-red-600 md:text-2xl">₹{item.price}</span>
                        <span className="line-through text-gray-400">₹{item.strikePrice}/night</span>
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                            &apos;GO10&apos; Applied
                        </span>
                    </div>

                    {/* Perks Section */}
                    <div className="flex flex-wrap gap-2 mt-3">
                        {perksToDisplay.map((perk, i) => (
                            <span
                                key={i}
                                className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-700 whitespace-nowrap"
                            >
                                {perk.replace(/&apos;/g, "'")}
                            </span>
                        ))}

                        {remainingPerksCount > 0 && (
                            <span
                                className="px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600 cursor-pointer hover:bg-red-200 transition whitespace-nowrap"
                                onClick={() => setShowAllPerks(!showAllPerks)}
                            >
                                {showAllPerks ? 'Show Less ^' : `+${remainingPerksCount} more`}
                            </span>
                        )}
                    </div>

                    <div className="mt-4 space-y-3">
                        {/* Booking Options */}
                        <div className="flex items-center justify-end space-x-2">
                            <input
                                id={`breakfast-${item.key}`}
                                type="checkbox"
                                className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-400"
                            />
                            <label htmlFor={`breakfast-${item.key}`} className="text-gray-700">
                                Include Breakfast
                            </label>
                        </div>
                        
                        <hr className="h-0.5 bg-gray-300 border-none" />

                        {/* Availability and Button */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                            <div className="text-red-500 font-medium cursor-pointer text-center sm:text-left">
                                Availability calendar ⌄
                            </div>
                            <button className="w-full sm:w-auto px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium text-base shadow-md transition duration-150">
                                Add Bed
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// --- Main App Component ---
export default function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Which image index to start the modal at
    const [startIndex, setStartIndex] = useState(0); 
    // Which hotel item is currently selected for the modal
    const [modalItem, setModalItem] = useState(null);

    // Lock body scrolling when modal is open
    useEffect(() => {
        document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isModalOpen]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 font-inter bg-gray-50 min-h-screen">
            <h2 className="text-3xl text-gray-900 font-extrabold mb-8 border-b-4 border-red-500 pb-3">
                Room Types & Pricing
            </h2>
            
            {hotelsData.map(eachItem => (
                <HotelCard 
                    key={eachItem.key} 
                    item={eachItem} 
                    setStartIndex={setStartIndex} 
                    setIsOpen={setIsModalOpen}
                    setIsModalItem={setModalItem}
                />
            ))}

            {/* Render Modal if open and an item is selected */}
            {modalItem && (
                <ImageModal
                    item={modalItem}
                    isOpen={isModalOpen}
                    setIsOpen={setIsModalOpen}
                    startIndex={startIndex}
                />
            )}
        </div>
    );
}