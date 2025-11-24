// ===== CITY COORDINATES FOR MAP =====
const cityCoordinates = {
    "Singapore": [1.3521, 103.8198],
    "Bangkok": [13.7563, 100.5018],
    "Pattaya": [12.9236, 100.8825],
    "Krabi": [8.0863, 98.9063],
    "Koh Samui": [9.5054, 100.0000],
    "Ayutthaya": [14.3532, 100.5631],
    "Tokyo": [35.6762, 139.6503],
    "Kyoto": [35.0116, 135.7681],
    "Osaka": [34.6937, 135.5023],
    "Hokkaido": [43.0642, 141.3469],
    "Hiroshima": [34.3853, 132.4553],
    "Nara": [34.6851, 135.8048],
    "Fukuoka": [33.5904, 130.4017],
    "Yokohama": [35.4437, 139.6380],
    "Sapporo": [43.0642, 141.3469],
    "Kobe": [34.6901, 135.1955],
    "Nagoya": [35.1815, 136.9066],
    "Kamakura": [35.3193, 139.5464],
    "Nikko": [36.7199, 139.6982],
    "Hakone": [35.2322, 139.1071],
    "Paris": [48.8566, 2.3522],
    "London": [51.5074, -0.1278],
    "Bali": [-8.3405, 115.0920],
    "Jakarta": [-6.2088, 106.8456],
    "Yogyakarta": [-7.7956, 110.3695],
    "Lombok": [-8.6500, 116.3242],
    "Komodo Island": [-8.5456, 119.4907],
    "Bandung": [-6.9175, 107.6191],
    "New York": [40.7128, -74.0060],
    "Phuket": [7.8804, 98.3923],
    "Chiang Mai": [18.7883, 98.9853],
    "Rome": [41.9028, 12.4964],
    "Barcelona": [41.3851, 2.1734],
    "Dubai": [25.2048, 55.2708],
    "Hanoi": [21.0285, 105.8542],
    "Ho Chi Minh City": [10.8231, 106.6297],
    "Hoi An": [15.8801, 108.3380],
    "Da Nang": [16.0544, 108.2022],
    "Halong Bay": [20.9101, 107.1839],
    "Hue": [16.4637, 107.5909],
    "Kuala Lumpur": [3.1390, 101.6869],
    "Penang": [5.4164, 100.3327],
    "Langkawi": [6.3500, 99.8000],
    "Malacca": [2.1896, 102.2501],
    "Kota Kinabalu": [5.9804, 116.0735],
    "Johor Bahru": [1.4927, 103.7414],
    "Ipoh": [4.5975, 101.0901],
    "Kuching": [1.5535, 110.3593],
    "Sandakan": [5.8389, 118.1177],
    "Sydney": [-33.8688, 151.2093],
    "Los Angeles": [34.0522, -118.2437],
    "Seoul": [37.5665, 126.9780],
    "Busan": [35.1796, 129.0756],
    "Jeju Island": [33.4996, 126.5312],
    "Beijing": [39.9042, 116.4074],
    "Shanghai": [31.2304, 121.4737],
    "Hong Kong": [22.3193, 114.1694],
    "Xian": [34.3416, 108.9398],
    "Chengdu": [30.5728, 104.0668],
    "Guilin": [25.2736, 110.2905],
    "Hangzhou": [30.2741, 120.1551],
    "Shenzhen": [22.5431, 114.0579],
    "Guangzhou": [23.1291, 113.2644],
    "Suzhou": [31.2989, 120.5853],
    "Nanjing": [32.0603, 118.7969],
    "Chongqing": [29.4316, 106.9123],
    "Kunming": [25.0406, 102.7129],
    "Lijiang": [26.8753, 100.2250],
    "Paris": [48.8566, 2.3522],
    "London": [51.5074, -0.1278],
    "Manchester": [53.4808, -2.2426],
    "Edinburgh": [55.9533, -3.1883],
    "Liverpool": [53.4084, -2.9916],
    "Oxford": [51.7520, -1.2577],
    "Cambridge": [52.2053, 0.1218],
    "Bath": [51.3811, -2.3590],
    "Amsterdam": [52.3676, 4.9041],
    "Venice": [45.4408, 12.3155],
    "Florence": [43.7696, 11.2558],
    "Milan": [45.4642, 9.1900],
    "Madrid": [40.4168, -3.7038],
    "Seville": [37.3891, -5.9845],
    "Berlin": [52.5200, 13.4050],
    "Munich": [48.1351, 11.5820],
    "Prague": [50.0755, 14.4378],
    "Vienna": [48.2082, 16.3738],
    "Budapest": [47.4979, 19.0402],
    "Lisbon": [38.7223, -9.1393],
    "Porto": [41.1579, -8.6291],
    "Athens": [37.9838, 23.7275],
    "Santorini": [36.3932, 25.4615],
    "Istanbul": [41.0082, 28.9784]
};

// ===== BOOKING PLATFORMS & AFFILIATE LINKS =====
// 💰 EARN MONEY: Replace YOUR_AFFILIATE_ID with your actual affiliate IDs
// See MONETIZATION_GUIDE.md for sign-up links and earning potential
const bookingPlatforms = {
    hotels: [
        {
            name: "Booking.com",
            icon: "🏨",
            color: "#003580",
            urlTemplate: "https://www.booking.com/searchresults.html?ss={city}&aid=YOUR_BOOKING_AFFILIATE_ID",
            description: "Free cancellation on most properties",
            commission: "25-40% of commission (~4% booking)",
            signUp: "https://www.booking.com/affiliate-program/",
            earnings: "$40 per $1000 booking"
        },
        {
            name: "Agoda",
            icon: "🏠",
            color: "#D7181D",
            urlTemplate: "https://www.agoda.com/search?city={city}&cid=YOUR_AGODA_AFFILIATE_ID",
            description: "Best Price Guarantee + Rewards",
            commission: "Up to 7% of booking value",
            signUp: "https://www.agoda.com/affiliates",
            earnings: "$35 per $500 booking"
        },
        {
            name: "Expedia",
            icon: "✈️",
            color: "#FFCB05",
            urlTemplate: "https://www.expedia.com/Hotel-Search?destination={city}&AFFID=YOUR_EXPEDIA_AFFILIATE_ID",
            description: "Bundle & save on flights + hotel",
            commission: "4-6% of booking value",
            signUp: "https://welcome.expediagroup.com/affiliates",
            earnings: "$30 per $600 booking"
        },
        {
            name: "Hotels.com",
            icon: "🌟",
            color: "#D32F2F",
            urlTemplate: "https://www.hotels.com/search.do?destination={city}&affiliateId=YOUR_HOTELSCOM_AFFILIATE_ID",
            description: "Stay 10 nights, get 1 free",
            commission: "4-6% of booking value",
            signUp: "https://welcome.expediagroup.com/affiliates",
            earnings: "$40 per $800 booking"
        }
    ],
    activities: [
        {
            name: "Klook",
            icon: "🎫",
            color: "#FF5722",
            urlTemplate: "https://www.klook.com/search/?query={activity}&affiliate_id=YOUR_KLOOK_AFFILIATE_ID",
            description: "Instant confirmation & mobile tickets",
            commission: "5-8% of booking value",
            signUp: "https://affiliate.klook.com/",
            earnings: "$7 per $100 ticket"
        },
        {
            name: "Viator",
            icon: "🎭",
            color: "#00AA6C",
            urlTemplate: "https://www.viator.com/searchResults/all?text={activity}&pid=YOUR_VIATOR_AFFILIATE_ID",
            description: "Book tours with free cancellation",
            commission: "8-12% of booking value",
            signUp: "https://www.viator.com/affiliate-program",
            earnings: "$20 per $200 tour"
        },
        {
            name: "GetYourGuide",
            icon: "🗺️",
            color: "#FF6F61",
            urlTemplate: "https://www.getyourguide.com/s/?q={activity}&partner_id=YOUR_GYG_AFFILIATE_ID",
            description: "Skip-the-line tickets available",
            commission: "8-10% of booking value",
            signUp: "https://partner.getyourguide.com/",
            earnings: "$15 per $150 activity"
        }
    ],
    flights: [
        {
            name: "Skyscanner",
            icon: "✈️",
            color: "#0770E3",
            urlTemplate: "https://www.skyscanner.com/transport/flights/to/{city}?associateid=YOUR_SKYSCANNER_AFFILIATE_ID",
            description: "Compare 1000+ airlines",
            commission: "$0.10-0.50 per click (CPC)",
            signUp: "https://www.skyscanner.net/affiliates",
            earnings: "$200-500 per 1000 clicks"
        },
        {
            name: "Kayak",
            icon: "🛫",
            color: "#FF6D00",
            urlTemplate: "https://www.kayak.com/flights/to-{city}?a=YOUR_KAYAK_AFFILIATE_ID",
            description: "Price forecast & alerts",
            commission: "CPC + Performance bonuses",
            signUp: "https://www.kayak.com/affiliate",
            earnings: "Similar to Skyscanner"
        },
        {
            name: "Kiwi.com",
            icon: "🛩️",
            color: "#00A991",
            urlTemplate: "https://www.kiwi.com/deep?affilid=YOUR_KIWI_AFFILIATE_ID&to={city}",
            description: "Virtual interlining & cheap flights",
            commission: "1-3% of booking value",
            signUp: "https://www.kiwi.com/affiliate",
            earnings: "$10 per $500 flight"
        }
    ]
};

// Countries and Cities Data
const countriesAndCities = {
    "Indonesia": ["Bali", "Jakarta", "Yogyakarta", "Lombok", "Komodo Island", "Bandung"],
    "France": ["Paris", "Nice", "Lyon", "Marseille", "Bordeaux", "Strasbourg", "Cannes"],
    "Japan": ["Tokyo", "Kyoto", "Osaka", "Hokkaido", "Hiroshima", "Nara", "Fukuoka", "Yokohama", "Sapporo", "Kobe", "Nagoya", "Kamakura", "Nikko", "Hakone"],
    "Greece": ["Santorini", "Athens", "Mykonos", "Crete", "Rhodes", "Corfu", "Zakynthos"],
    "United States": ["New York", "Los Angeles", "Miami", "Las Vegas", "San Francisco", "Chicago", "New Orleans", "Seattle", "Boston", "Hawaii"],
    "United Arab Emirates": ["Dubai", "Abu Dhabi", "Sharjah", "Ras Al Khaimah", "Fujairah"],
    "Italy": ["Rome", "Venice", "Florence", "Milan", "Amalfi Coast", "Sicily", "Cinque Terre", "Naples", "Verona"],
    "Spain": ["Barcelona", "Madrid", "Seville", "Valencia", "Granada", "Bilbao", "Malaga", "Ibiza"],
    "Thailand": ["Bangkok", "Phuket", "Chiang Mai", "Pattaya", "Krabi", "Koh Samui", "Ayutthaya"],
    "United Kingdom": ["London", "Edinburgh", "Manchester", "Liverpool", "Oxford", "Cambridge", "Bath", "York"],
    "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth", "Gold Coast", "Cairns", "Adelaide"],
    "Mexico": ["Cancun", "Mexico City", "Playa del Carmen", "Tulum", "Guadalajara", "Oaxaca", "Puerto Vallarta"],
    "Turkey": ["Istanbul", "Cappadocia", "Antalya", "Bodrum", "Pamukkale", "Ephesus", "Ankara"],
    "Egypt": ["Cairo", "Luxor", "Aswan", "Alexandria", "Hurghada", "Sharm El Sheikh"],
    "Morocco": ["Marrakech", "Casablanca", "Fes", "Chefchaouen", "Essaouira", "Tangier"],
    "Brazil": ["Rio de Janeiro", "Sao Paulo", "Salvador", "Brasilia", "Florianopolis", "Iguazu Falls"],
    "Argentina": ["Buenos Aires", "Mendoza", "Bariloche", "Ushuaia", "Cordoba", "Salta"],
    "Peru": ["Lima", "Cusco", "Machu Picchu", "Arequipa", "Lake Titicaca", "Paracas"],
    "Portugal": ["Lisbon", "Porto", "Algarve", "Sintra", "Coimbra", "Madeira"],
    "Netherlands": ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"],
    "Germany": ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Dresden"],
    "Switzerland": ["Zurich", "Geneva", "Lucerne", "Interlaken", "Zermatt", "Lausanne"],
    "Austria": ["Vienna", "Salzburg", "Innsbruck", "Hallstatt", "Graz"],
    "Czech Republic": ["Prague", "Cesky Krumlov", "Brno", "Karlovy Vary"],
    "Poland": ["Warsaw", "Krakow", "Gdansk", "Wroclaw", "Poznan"],
    "Hungary": ["Budapest", "Lake Balaton", "Eger", "Pecs"],
    "Croatia": ["Dubrovnik", "Split", "Zagreb", "Hvar", "Plitvice Lakes"],
    "Iceland": ["Reykjavik", "Golden Circle", "Blue Lagoon", "Vik", "Akureyri"],
    "Norway": ["Oslo", "Bergen", "Tromso", "Stavanger", "Trondheim"],
    "Sweden": ["Stockholm", "Gothenburg", "Malmo", "Uppsala", "Kiruna"],
    "Denmark": ["Copenhagen", "Aarhus", "Odense", "Aalborg"],
    "Finland": ["Helsinki", "Rovaniemi", "Tampere", "Turku"],
    "Vietnam": ["Hanoi", "Ho Chi Minh City", "Hoi An", "Da Nang", "Halong Bay", "Hue"],
    "Singapore": ["Singapore"],
    "Malaysia": ["Kuala Lumpur", "Penang", "Langkawi", "Malacca", "Kota Kinabalu", "Johor Bahru", "Ipoh", "Kuching", "Sandakan"],
    "Philippines": ["Manila", "Boracay", "Palawan", "Cebu", "Siargao", "Bohol"],
    "South Korea": ["Seoul", "Busan", "Jeju Island", "Gyeongju", "Incheon"],
    "China": ["Beijing", "Shanghai", "Hong Kong", "Xian", "Chengdu", "Guilin", "Hangzhou", "Shenzhen", "Guangzhou", "Suzhou", "Nanjing", "Chongqing", "Kunming", "Lijiang"],
    "India": ["Delhi", "Mumbai", "Jaipur", "Agra", "Goa", "Kerala", "Varanasi", "Udaipur"],
    "Maldives": ["Male", "Maafushi", "Hulhumale", "Addu City"],
    "Sri Lanka": ["Colombo", "Kandy", "Galle", "Ella", "Sigiriya", "Nuwara Eliya"],
    "New Zealand": ["Auckland", "Queenstown", "Wellington", "Rotorua", "Christchurch"],
    "South Africa": ["Cape Town", "Johannesburg", "Durban", "Kruger National Park", "Garden Route"],
    "Kenya": ["Nairobi", "Mombasa", "Masai Mara", "Amboseli", "Diani Beach"],
    "Canada": ["Toronto", "Vancouver", "Montreal", "Quebec City", "Banff", "Niagara Falls"],
    "Chile": ["Santiago", "Valparaiso", "Atacama Desert", "Patagonia", "Easter Island"],
    "Colombia": ["Bogota", "Cartagena", "Medellin", "Cali", "Santa Marta"],
    "Costa Rica": ["San Jose", "Manuel Antonio", "Arenal", "Tamarindo", "Monteverde"]
};

// City-specific activities database
const cityActivities = {
    "Bangkok": {
        morning: [
            { activity: "Visit Grand Palace", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:30 AM - 3:30 PM" },
            { activity: "Explore Wat Pho temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:30 PM" },
            { activity: "Morning boat tour on Chao Phraya River", time: "9:00 AM - 11:00 AM", hours: "Tours run 7:00 AM - 7:00 PM" },
            { activity: "Visit Chatuchak Weekend Market", time: "9:00 AM - 12:00 PM", hours: "Sat-Sun 9:00 AM - 6:00 PM" },
            { activity: "Tour Jim Thompson House", time: "9:30 AM - 11:30 AM", hours: "Open daily 9:00 AM - 5:00 PM" },
            { activity: "Explore Wat Arun at sunrise", time: "6:30 AM - 9:00 AM", hours: "Open daily 8:00 AM - 6:00 PM" },
            { activity: "Visit floating market", time: "7:00 AM - 10:00 AM", hours: "Best visited 7:00 AM - 11:00 AM" }
        ],
        afternoon: [
            { activity: "Lunch at Chinatown", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 11:00 AM - 10:00 PM" },
            { activity: "Shopping at Siam Paragon", time: "2:00 PM - 5:00 PM", hours: "Open daily 10:00 AM - 10:00 PM" },
            { activity: "Visit Wat Benchamabophit", time: "1:00 PM - 3:00 PM", hours: "Open daily 8:00 AM - 5:30 PM" },
            { activity: "Explore Asiatique market", time: "3:00 PM - 6:00 PM", hours: "Open daily 4:00 PM - 12:00 AM" },
            { activity: "Thai cooking class", time: "1:00 PM - 4:00 PM", hours: "Classes available 9:00 AM - 5:00 PM" },
            { activity: "Visit National Museum", time: "2:00 PM - 5:00 PM", hours: "Wed-Sun 9:00 AM - 4:00 PM" },
            { activity: "Bike tour around city", time: "2:00 PM - 5:00 PM", hours: "Tours available 8:00 AM - 6:00 PM" }
        ],
        evening: [
            { activity: "Rooftop bar at Lebua", time: "6:00 PM - 9:00 PM", hours: "Open daily 5:00 PM - 1:00 AM" },
            { activity: "Dinner cruise on river", time: "7:00 PM - 9:30 PM", hours: "Cruises depart 7:00 PM & 8:00 PM" },
            { activity: "Khao San Road nightlife", time: "8:00 PM - 11:00 PM", hours: "Area active 6:00 PM - 2:00 AM" },
            { activity: "Thai boxing at Rajadamnern", time: "6:00 PM - 9:00 PM", hours: "Matches Mon, Wed, Thu 6:30 PM" },
            { activity: "Night market at Rot Fai", time: "7:00 PM - 10:00 PM", hours: "Open Thu-Sun 5:00 PM - 1:00 AM" },
            { activity: "Sky Bar experience", time: "6:30 PM - 9:30 PM", hours: "Open daily 5:00 PM - 1:00 AM" },
            { activity: "Traditional Thai dance show", time: "7:30 PM - 9:00 PM", hours: "Shows daily 7:30 PM & 9:00 PM" }
        ]
    },
    "Phuket": {
        morning: [
            { activity: "Beach yoga at Kata Beach", time: "6:30 AM - 8:00 AM", hours: "Classes daily 6:30 AM & 7:30 AM" },
            { activity: "Snorkeling at Phi Phi Islands", time: "8:00 AM - 11:00 AM", hours: "Tours depart 8:00 AM - 9:00 AM" },
            { activity: "Visit Big Buddha statue", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 7:00 PM" },
            { activity: "Explore Old Phuket Town", time: "9:00 AM - 12:00 PM", hours: "Best visited 9:00 AM - 5:00 PM" },
            { activity: "Sunrise at Promthep Cape", time: "6:00 AM - 8:00 AM", hours: "Open 24 hours, sunset 6:00 PM" },
            { activity: "Boat tour to James Bond Island", time: "8:00 AM - 11:00 AM", hours: "Tours run 8:00 AM - 3:00 PM" },
            { activity: "Kayaking in Phang Nga Bay", time: "9:00 AM - 12:00 PM", hours: "Tours available 8:00 AM - 4:00 PM" }
        ],
        afternoon: [
            { activity: "Lunch at beach restaurant", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 11:00 AM - 11:00 PM" },
            { activity: "Island hopping tour", time: "1:00 PM - 5:00 PM", hours: "Tours depart 1:00 PM daily" },
            { activity: "Visit Wat Chalong temple", time: "1:00 PM - 3:00 PM", hours: "Open daily 7:00 AM - 5:00 PM" },
            { activity: "Shopping at Jungceylon", time: "2:00 PM - 5:00 PM", hours: "Open daily 11:00 AM - 10:00 PM" },
            { activity: "Elephant sanctuary visit", time: "1:00 PM - 4:00 PM", hours: "Visits 9:00 AM - 4:00 PM daily" },
            { activity: "ATV adventure tour", time: "2:00 PM - 5:00 PM", hours: "Tours run 9:00 AM - 5:00 PM" },
            { activity: "Zip-lining in jungle", time: "1:00 PM - 4:00 PM", hours: "Open daily 8:00 AM - 5:00 PM" }
        ],
        evening: [
            { activity: "Sunset dinner cruise", time: "5:30 PM - 8:30 PM", hours: "Cruises depart 5:30 PM & 6:00 PM" },
            { activity: "Bangla Road nightlife", time: "8:00 PM - 11:00 PM", hours: "Active 6:00 PM - 3:00 AM" },
            { activity: "Beach club at Patong", time: "7:00 PM - 10:00 PM", hours: "Open daily 10:00 AM - 2:00 AM" },
            { activity: "Thai massage and spa", time: "6:00 PM - 9:00 PM", hours: "Most spas 10:00 AM - 11:00 PM" },
            { activity: "Seafood dinner at Rawai", time: "6:30 PM - 9:00 PM", hours: "Restaurants 11:00 AM - 10:00 PM" },
            { activity: "Fire show at beach", time: "8:00 PM - 9:30 PM", hours: "Shows nightly 8:00 PM & 9:30 PM" },
            { activity: "Night market at Phuket Town", time: "6:00 PM - 10:00 PM", hours: "Daily 6:00 PM - 11:00 PM" }
        ]
    },
    "Pattaya": {
        morning: [
            { activity: "Visit Sanctuary of Truth", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "206/2 Moo 5, Soi Naklua 12, Naklua, Pattaya 20150", transport: "Songthaew from Beach Road (30 min) | Taxi: ฿200-300 | Motorbike taxi available", zone: "Naklua" },
            { activity: "Explore Nong Nooch Tropical Garden", time: "8:00 AM - 12:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "34/1 Moo 7, Na Jomtien, Sattahip, Chonburi 20250", transport: "Songthaew to Sukhumvit Road, then taxi (40 min) | Tour buses available | Taxi: ฿400-500", zone: "Na Jomtien" },
            { activity: "Morning at Coral Island (Koh Larn)", time: "7:00 AM - 11:30 AM", hours: "Ferries 7:00 AM - 6:00 PM", address: "Bali Hai Pier, Walking Street, South Pattaya", transport: "Ferry from Bali Hai Pier (45 min, ฿30) | Speedboat (15 min, ฿250-400) | Tours available", zone: "Koh Larn" },
            { activity: "Visit Khao Phra Tamnak Viewpoint", time: "7:00 AM - 10:00 AM", hours: "Open 24 hours daily", address: "Phra Tamnak Hill, South Pattaya, Chonburi 20150", transport: "Songthaew to Phra Tamnak area | Motorbike rental | Taxi: ฿100-150", zone: "Phra Tamnak" },
            { activity: "Explore Pattaya Floating Market", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 8:00 PM", address: "451/304 Moo 12, Sukhumvit Road, Nongprue, Banglamung, Pattaya 20150", transport: "Songthaew on Sukhumvit Road (20 min) | Taxi: ฿150-200 | Free shuttle from major hotels", zone: "Nongprue" },
            { activity: "Visit Mini Siam", time: "9:00 AM - 11:30 AM", hours: "Open daily 7:00 AM - 10:00 PM", address: "387 Moo 6, North Pattaya Road, Pattaya 20150", transport: "Songthaew on Sukhumvit Road | Taxi: ฿100-150 | Walking distance from North Pattaya", zone: "North Pattaya" },
            { activity: "Dive at Samae Beach", time: "8:00 AM - 11:00 AM", hours: "Beach open daily, dive shops 8:00 AM - 5:00 PM", address: "Samae Beach, Koh Larn Island, Pattaya", transport: "Ferry to Koh Larn + motorbike taxi (10 min, ฿50) | Tour packages available", zone: "Koh Larn" }
        ],
        afternoon: [
            { activity: "Lunch at Terminal 21 Pattaya", time: "12:00 PM - 2:00 PM", hours: "Mall open 11:00 AM - 10:00 PM", address: "456 Moo 10, North Pattaya Road, Naklua, Pattaya 20150", transport: "Songthaew on Beach Road (15 min) | Walking distance from North Pattaya Beach | Taxi: ฿80-120", zone: "North Pattaya" },
            { activity: "Water sports at Jomtien Beach", time: "1:00 PM - 4:00 PM", hours: "Activities available 9:00 AM - 6:00 PM", address: "Jomtien Beach Road, Nongprue, Pattaya 20150", transport: "Songthaew from Pattaya Beach (20 min, ฿10-20) | Taxi: ฿100-150 | Motorbike rental", zone: "Jomtien" },
            { activity: "Visit Art in Paradise 3D Museum", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 9:00 PM", address: "78/34 Moo 9, Pattaya 2nd Road, Nongprue, Pattaya 20150", transport: "Songthaew on 2nd Road | Walking distance from Central Pattaya | Taxi: ฿60-100", zone: "Central Pattaya" },
            { activity: "Explore Pattaya Beach Road", time: "2:00 PM - 5:00 PM", hours: "Beach promenade open 24 hours", address: "Beach Road, Pattaya City, Chonburi 20150", transport: "Songthaew route ฿10 | Walking along beach | Motorbike rental ฿200/day", zone: "Beach Road" },
            { activity: "Shopping at Central Festival Pattaya", time: "2:00 PM - 6:00 PM", hours: "Open daily 11:00 AM - 10:00 PM", address: "333/99 Moo 9, Pattaya Beach Road, Pattaya 20150", transport: "Songthaew to Beach Road | Walking distance from beach | Free parking available", zone: "Central Pattaya" },
            { activity: "Visit Ripley's Believe It or Not!", time: "1:00 PM - 4:00 PM", hours: "Open daily 11:00 AM - 11:00 PM", address: "Royal Garden Plaza, 218 Beach Road, Pattaya 20150", transport: "Songthaew on Beach Road | Walking distance from Central Pattaya Beach | Taxi: ฿60-80", zone: "Central Pattaya" },
            { activity: "Relax at Cartoon Network Amazone", time: "12:00 PM - 5:00 PM", hours: "Open daily 10:00 AM - 6:00 PM", address: "888 Moo 8, Na Jomtien, Sattahip, Chonburi 20250", transport: "Free shuttle from Pattaya hotels | Taxi: ฿300-400 | Songthaew + taxi combination", zone: "Na Jomtien" }
        ],
        evening: [
            { activity: "Dinner cruise on the bay", time: "6:00 PM - 9:00 PM", hours: "Cruises depart 6:00 PM & 8:00 PM", address: "Bali Hai Pier, Walking Street, South Pattaya", transport: "Songthaew to Walking Street | Taxi: ฿100-150 | Walking from South Pattaya hotels", zone: "South Pattaya" },
            { activity: "Alcazar Cabaret Show", time: "7:00 PM - 9:00 PM", hours: "Shows at 6:00 PM, 7:30 PM, 9:00 PM daily", address: "78/14 Moo 9, Pattaya 2nd Road, Pattaya 20260", transport: "Songthaew on 2nd Road | Taxi: ฿80-120 | Walking from Central Pattaya", zone: "Central Pattaya" },
            { activity: "Walking Street nightlife", time: "8:00 PM - 11:00 PM", hours: "Street closes to traffic 6:00 PM - 2:00 AM", address: "Walking Street, South Pattaya, Chonburi 20150", transport: "Songthaew to South Pattaya | Taxi: ฿100-150 | Walking from beach area", zone: "South Pattaya" },
            { activity: "Tiffany's Cabaret Show", time: "6:30 PM - 8:30 PM", hours: "Shows at 6:00 PM, 7:30 PM, 9:00 PM daily", address: "464 Moo 9, North Pattaya Road, Pattaya 20260", transport: "Songthaew on North Pattaya Road | Taxi: ฿100-150 | Free shuttle from hotels", zone: "North Pattaya" },
            { activity: "Rooftop bar at Hilton", time: "6:00 PM - 10:00 PM", hours: "Open daily 5:00 PM - 1:00 AM", address: "333/101 Moo 9, Pattaya Beach Road, Central Pattaya 20150", transport: "Songthaew to Beach Road | Taxi: ฿80-120 | Walking from Central Beach", zone: "Central Pattaya" },
            { activity: "Night market at Thepprasit", time: "6:00 PM - 10:00 PM", hours: "Open Fri-Sun 5:00 PM - 11:00 PM", address: "Thepprasit Road, Nongprue, Pattaya 20150", transport: "Songthaew on Thepprasit Road | Taxi: ฿150-200 | Motorbike taxi", zone: "Thepprasit" },
            { activity: "Beach Road evening promenade", time: "6:30 PM - 9:00 PM", hours: "Promenade open 24 hours, vendors 5:00 PM - 11:00 PM", address: "Beach Road, Pattaya City, Chonburi 20150", transport: "Songthaew ฿10 | Walking | Motorbike rental", zone: "Beach Road" }
        ]
    },
    "Krabi": {
        morning: [
            { activity: "Visit Railay Beach", time: "8:00 AM - 11:30 AM", hours: "Beach open 24 hours", address: "Railay Beach, Ao Nang, Krabi 81000", transport: "Longtail boat from Ao Nang Beach (10 min, ฿100) | No road access | Speedboat ฿150", zone: "Railay" },
            { activity: "Explore Four Islands Tour", time: "8:00 AM - 12:00 PM", hours: "Tours depart 8:00-9:00 AM", address: "Tour pickup from Ao Nang Beach, Krabi", transport: "Longtail boat tour (฿1,200 full day) | Speedboat tour ฿1,800 | Hotel pickup included", zone: "Island Tour" },
            { activity: "Rock climbing at Tonsai", time: "7:00 AM - 11:00 AM", hours: "Climbing available sunrise to sunset", address: "Tonsai Beach, Ao Nang, Krabi 81000", transport: "Longtail boat from Ao Nang (15 min, ฿100) | Rock climbing schools on-site", zone: "Tonsai" },
            { activity: "Visit Emerald Pool (Sa Morakot)", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:30 AM - 5:00 PM", address: "Thung Teao Forest Natural Park, Khlong Thom, Krabi 81120", transport: "Minivan from Krabi Town (1 hour, ฿150) | Motorbike rental | Tour packages available", zone: "Khlong Thom" },
            { activity: "Kayaking at Ao Thalane", time: "7:00 AM - 11:00 AM", hours: "Tours depart 7:00 AM & 1:00 PM", address: "Ao Thalane, Khlong Prasong, Krabi 81000", transport: "Taxi from Krabi Town (30 min, ฿400) | Tour pickup available | Songthaew to Ban Ao Thalane", zone: "Ao Thalane" },
            { activity: "Explore Tiger Cave Temple", time: "7:00 AM - 10:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Krabi Noi, Mueang Krabi, Krabi 81000", transport: "Songthaew from Krabi Town (15 min, ฿50) | Motorbike rental ฿200/day | Taxi: ฿200-300", zone: "Krabi Town" },
            { activity: "Visit Phra Nang Cave Beach", time: "8:00 AM - 11:00 AM", hours: "Beach open 24 hours, cave accessible at low tide", address: "Phra Nang Beach, Railay, Krabi 81000", transport: "Longtail boat from Ao Nang (10 min, ฿100) | Walk from Railay West (15 min)", zone: "Railay" }
        ],
        afternoon: [
            { activity: "Lunch at Ao Nang Beach", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 11:00 AM - 10:00 PM", address: "Ao Nang Beach Road, Ao Nang, Krabi 81180", transport: "Songthaew from Krabi Town (20 min, ฿60) | Walking along beach | Taxi: ฿300", zone: "Ao Nang" },
            { activity: "Snorkeling at Hong Islands", time: "1:00 PM - 4:00 PM", hours: "Tours run 8:00 AM - 4:00 PM", address: "Hong Island, Than Bok Khorani National Park, Krabi", transport: "Speedboat tour from Ao Nang (฿1,500) | Longtail boat tour (฿1,200) | Hotel pickup included", zone: "Hong Islands" },
            { activity: "Visit Krabi Town Walking Street", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 8:00 PM, market Fri-Sun", address: "Maharaj Road, Pak Nam, Krabi Town 81000", transport: "Songthaew in town (฿20) | Walking distance | Taxi: ฿100-150", zone: "Krabi Town" },
            { activity: "Explore Ao Nang shops", time: "2:00 PM - 6:00 PM", hours: "Most shops 10:00 AM - 10:00 PM", address: "Ao Nang Beach Road, Ao Nang, Krabi 81180", transport: "Walking along main road | Songthaew ฿60 | Motorbike rental", zone: "Ao Nang" },
            { activity: "Visit Wat Kaew Korawaram", time: "1:00 PM - 4:00 PM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Pak Nam, Mueang Krabi, Krabi 81000", transport: "Walking from Krabi Town center | Songthaew ฿20 | Tuk-tuk ฿50", zone: "Krabi Town" },
            { activity: "Relax at Nopparat Thara Beach", time: "2:00 PM - 5:00 PM", hours: "Beach open 24 hours", address: "Nopparat Thara Beach, Ao Nang, Krabi 81180", transport: "Songthaew from Ao Nang (10 min, ฿30) | Walking from Ao Nang (30 min) | Motorbike", zone: "Nopparat Thara" },
            { activity: "Shopping at Vogue Department Store", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 9:00 PM", address: "177/1-2 Maharaj Road, Pak Nam, Krabi 81000", transport: "Walking in Krabi Town | Songthaew ฿20 | Taxi: ฿100", zone: "Krabi Town" }
        ],
        evening: [
            { activity: "Sunset at Railay Viewpoint", time: "5:00 PM - 7:00 PM", hours: "Trail accessible sunrise to sunset", address: "Railay East Beach, Railay, Krabi 81000", transport: "Longtail boat to Railay (฿100) + 30-min hike from beach | Guided tours available", zone: "Railay" },
            { activity: "Dinner at Carnivore Steak House", time: "6:00 PM - 9:00 PM", hours: "Open daily 5:00 PM - 11:00 PM", address: "244 Ao Nang Beach Road, Ao Nang, Krabi 81180", transport: "Walking on Ao Nang main road | Songthaew ฿60 | Taxi: ฿200-300", zone: "Ao Nang" },
            { activity: "Fire show at Ao Nang Beach", time: "7:00 PM - 9:00 PM", hours: "Shows around 8:00 PM nightly", address: "Ao Nang Beach, Ao Nang, Krabi 81180", transport: "Walking along beach | Songthaew ฿60 | Most hotels walking distance", zone: "Ao Nang" },
            { activity: "Night market at Krabi Town", time: "6:00 PM - 10:00 PM", hours: "Open Fri-Sun 5:00 PM - 11:00 PM", address: "Maharaj Road, Pak Nam, Krabi Town 81000", transport: "Songthaew from Ao Nang (20 min, ฿60) | Walking in town | Taxi: ฿300", zone: "Krabi Town" },
            { activity: "Rooftop bar at Centera Hotel", time: "6:00 PM - 10:00 PM", hours: "Open daily 5:00 PM - 12:00 AM", address: "8/5-6 Ao Nang Beach Road, Ao Nang, Krabi 81180", transport: "Walking on Ao Nang Road | Songthaew ฿60 | Taxi: ฿200", zone: "Ao Nang" },
            { activity: "Evening massage at Ao Nang", time: "7:00 PM - 9:00 PM", hours: "Spas open 10:00 AM - 11:00 PM", address: "Various locations along Ao Nang Beach Road", transport: "Walking on main road | Songthaew ฿60 | Most hotels nearby", zone: "Ao Nang" },
            { activity: "Beach bonfire at Railay", time: "7:00 PM - 10:00 PM", hours: "Bars open 5:00 PM - 1:00 AM", address: "Railay West Beach, Railay, Krabi 81000", transport: "Longtail boat from Ao Nang (last boats 6:00 PM, ฿150) | Stay at Railay resort", zone: "Railay" }
        ]
    },
    "Koh Samui": {
        morning: [
            { activity: "Visit Big Buddha Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "99/9 Moo 4, Bo Phut, Koh Samui, Surat Thani 84320", transport: "Songthaew from Chaweng (20 min, ฿50) | Motorbike rental ฿200/day | Taxi: ฿300-400", zone: "Bo Phut" },
            { activity: "Explore Na Muang Waterfall", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "4169 Route 4169, Na Muang, Koh Samui 84140", transport: "Taxi from Chaweng (30 min, ฿500) | Motorbike rental | Tour packages available", zone: "Na Muang" },
            { activity: "Morning at Chaweng Beach", time: "7:00 AM - 11:00 AM", hours: "Beach open 24 hours", address: "Chaweng Beach Road, Bo Phut, Koh Samui 84320", transport: "Walking if staying in Chaweng | Songthaew ฿50 | Motorbike rental", zone: "Chaweng" },
            { activity: "Visit Grandmother & Grandfather Rocks", time: "8:00 AM - 10:30 AM", hours: "Open daily 24 hours", address: "Lamai Beach, Maret, Koh Samui 84310", transport: "Songthaew from Chaweng (30 min, ฿60) | Taxi: ฿400 | Motorbike rental", zone: "Lamai" },
            { activity: "Explore Fisherman's Village", time: "9:00 AM - 12:00 PM", hours: "Shops open 9:00 AM - 6:00 PM", address: "Bo Phut Beach, Bo Phut, Koh Samui 84320", transport: "Songthaew from Chaweng (15 min, ฿50) | Walking if nearby | Taxi: ฿200-300", zone: "Bo Phut" },
            { activity: "Visit Wat Plai Laem", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Tambon Bo Phut, Amphoe Ko Samui, Surat Thani 84320", transport: "Songthaew from Chaweng (25 min, ฿60) | Taxi: ฿350 | Motorbike rental", zone: "Bo Phut" },
            { activity: "Kayaking at Angthong Marine Park", time: "7:00 AM - 11:30 AM", hours: "Tours depart 7:30-8:30 AM", address: "Angthong National Marine Park (42km from Samui)", transport: "Speedboat tour from Na Thon Pier (฿2,500) | Hotel pickup included | Full-day tour", zone: "Marine Park" }
        ],
        afternoon: [
            { activity: "Lunch at Lamai Beach", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 11:00 AM - 10:00 PM", address: "Lamai Beach Road, Maret, Koh Samui 84310", transport: "Songthaew from Chaweng (20 min, ฿50) | Walking if staying Lamai | Taxi: ฿300", zone: "Lamai" },
            { activity: "Visit Secret Buddha Garden", time: "1:00 PM - 4:00 PM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Tarnim Magic Garden, Na Muang, Koh Samui 84140", transport: "4WD taxi recommended (฿800-1,000) | Motorbike for experienced riders | Tour available", zone: "Na Muang" },
            { activity: "Shopping at Central Festival", time: "2:00 PM - 6:00 PM", hours: "Open daily 11:00 AM - 10:00 PM", address: "209/2-3 Moo 2, Chaweng Beach Road, Bo Phut 84320", transport: "Walking from Chaweng Beach | Songthaew ฿30 | Free parking available", zone: "Chaweng" },
            { activity: "Snorkeling at Coral Cove", time: "1:00 PM - 4:00 PM", hours: "Best snorkeling 10:00 AM - 4:00 PM", address: "Coral Cove Beach, between Chaweng and Lamai, Koh Samui", transport: "Motorbike from Chaweng (15 min) | Taxi: ฿250 | Songthaew ฿50", zone: "Coral Cove" },
            { activity: "Visit Samui Aquarium", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 5:00 PM", address: "Laem Set Beach, Na Khai, Koh Samui 84140", transport: "Taxi from Chaweng (40 min, ฿600) | Motorbike rental | Tour packages", zone: "Laem Set" },
            { activity: "Relax at Silver Beach", time: "2:00 PM - 5:00 PM", hours: "Beach open 24 hours", address: "Silver Beach, Lamai, Maret, Koh Samui 84310", transport: "Walking from Lamai Beach (10 min) | Motorbike | Taxi: ฿150-200", zone: "Lamai" },
            { activity: "Thai cooking class", time: "1:00 PM - 4:00 PM", hours: "Classes daily at 10:00 AM & 2:00 PM", address: "Various schools in Chaweng and Lamai areas", transport: "Hotel pickup usually included | Songthaew ฿50 | Taxi: ฿200-300", zone: "Chaweng/Lamai" }
        ],
        evening: [
            { activity: "Sunset at Lipa Noi Beach", time: "5:30 PM - 7:30 PM", hours: "Beach open 24 hours", address: "Lipa Noi Beach, Taling Ngam, Koh Samui 84140", transport: "Taxi from Chaweng (45 min, ฿700) | Motorbike rental | Sunset tour available", zone: "Lipa Noi" },
            { activity: "Walking Street Friday night market", time: "6:00 PM - 10:00 PM", hours: "Open Friday only 5:00 PM - 11:00 PM", address: "Fisherman's Village, Bo Phut Beach, Koh Samui 84320", transport: "Songthaew from Chaweng (15 min, ฿50) | Walking if nearby | Taxi: ฿250", zone: "Bo Phut" },
            { activity: "Dinner at Zazen Restaurant", time: "6:30 PM - 9:00 PM", hours: "Open daily 6:00 PM - 11:00 PM", address: "177 Moo 1, Bo Phut Beach, Koh Samui 84320", transport: "Walking on Bo Phut Beach | Songthaew ฿50 | Taxi: ฿250-300", zone: "Bo Phut" },
            { activity: "Fire show at Chaweng Beach", time: "7:00 PM - 9:00 PM", hours: "Shows nightly around 8:00-9:00 PM", address: "Chaweng Beach Road, Bo Phut, Koh Samui 84320", transport: "Walking if staying Chaweng | Songthaew ฿50 | Most hotels nearby", zone: "Chaweng" },
            { activity: "Rooftop bar at The Library", time: "6:00 PM - 10:00 PM", hours: "Open daily 11:00 AM - 12:00 AM", address: "14/1 Moo 2, Chaweng Beach, Bo Phut 84320", transport: "Walking on Chaweng Beach | Songthaew ฿50 | Taxi: ฿200", zone: "Chaweng" },
            { activity: "Ark Bar Beach Club", time: "8:00 PM - 11:00 PM", hours: "Open daily 10:00 AM - 2:00 AM", address: "159/89 Moo 2, Chaweng Beach, Bo Phut 84320", transport: "Walking on Chaweng Beach | Songthaew ฿50 | Free entry before 8:00 PM", zone: "Chaweng" },
            { activity: "Thai boxing at Chaweng Stadium", time: "7:00 PM - 10:00 PM", hours: "Fights on Mon, Thu, Sat at 9:00 PM", address: "Chaweng Beach Road, Bo Phut, Koh Samui 84320", transport: "Walking from Chaweng | Songthaew ฿50 | Taxi: ฿150-200", zone: "Chaweng" }
        ]
    },
    "Ayutthaya": {
        morning: [
            { activity: "Visit Wat Mahathat", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Naresuan Road, Tha Wa Su Kri, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle rental ฿50/day | Tuk-tuk tour ฿200/hour | Walking in historic park", zone: "Historic Park" },
            { activity: "Explore Wat Phra Si Sanphet", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Pratuchai, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle from city center (10 min) | Tuk-tuk ฿50 | Walking 15 min from Wat Mahathat", zone: "Historic Park" },
            { activity: "Visit Wat Chaiwatthanaram", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Ban Pom, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle (20 min) | Tuk-tuk ฿150 return | Boat tour from city pier", zone: "West Bank" },
            { activity: "Explore Ayutthaya Historical Park", time: "8:00 AM - 12:00 PM", hours: "Park open daily 8:00 AM - 6:00 PM", address: "Ayutthaya Historical Park, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle tour ฿50/day | Tuk-tuk half-day ฿800 | Walking map available", zone: "Historic Park" },
            { activity: "Visit Wat Lokayasutharam", time: "8:00 AM - 10:30 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Pratuchai, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle (10 min from center) | Tuk-tuk ฿80 | Walking 20 min", zone: "Historic Park" },
            { activity: "Explore Bang Pa-In Palace", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 4:00 PM", address: "Bang Pa-in, Phra Nakhon Si Ayutthaya 13160", transport: "Minivan from Ayutthaya (30 min, ฿60) | Tuk-tuk ฿400 return | Bicycle tour", zone: "Bang Pa-In" },
            { activity: "Visit Wat Yai Chai Mongkhon", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Khlong Suan Phlu, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle (15 min from center) | Tuk-tuk ฿100 | Motorbike rental", zone: "Southeast" }
        ],
        afternoon: [
            { activity: "Lunch at Ayutthaya Boat Noodles", time: "12:00 PM - 2:00 PM", hours: "Open daily 10:00 AM - 6:00 PM", address: "Uthong Road, Phra Nakhon Si Ayutthaya 13000", transport: "Walking in city center | Bicycle 5 min | Tuk-tuk ฿50", zone: "City Center" },
            { activity: "Visit Chao Sam Phraya Museum", time: "1:00 PM - 4:00 PM", hours: "Open Wed-Sun 9:00 AM - 4:00 PM", address: "Rojana Road, Pratu Chai, Phra Nakhon Si Ayutthaya 13000", transport: "Walking from historic park | Bicycle 5 min | Tuk-tuk ฿60", zone: "Historic Park" },
            { activity: "Explore Ayutthaya Night Market area", time: "2:00 PM - 5:00 PM", hours: "Shops open 11:00 AM - 6:00 PM", address: "Along Chao Phrom Market, U Thong Road, Ayutthaya 13000", transport: "Walking in town | Bicycle | Tuk-tuk ฿50", zone: "City Center" },
            { activity: "Boat tour of ruins", time: "1:00 PM - 4:00 PM", hours: "Tours depart 10:00 AM - 4:00 PM", address: "Pier at Chao Phrom Market, Ayutthaya", transport: "Walking to pier | Bicycle 5 min | Boat tour ฿200/person", zone: "Riverside" },
            { activity: "Visit Wat Phanan Choeng", time: "2:00 PM - 4:30 PM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Khlong Suan Phlu, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle (15 min) | Tuk-tuk ฿120 | Boat from city pier", zone: "Southeast" },
            { activity: "Explore Million Toy Museum", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 5:00 PM", address: "218 Moo 1, Pa Mok, Phra Nakhon Si Ayutthaya 13000", transport: "Taxi from center (20 min, ฿200) | Tuk-tuk ฿300 return | Motorbike", zone: "Pa Mok" },
            { activity: "Visit St. Joseph Church", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Tambon Kamang, Amphoe Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle (10 min from center) | Walking 20 min | Tuk-tuk ฿80", zone: "Historic Park" }
        ],
        evening: [
            { activity: "Sunset at Wat Chaiwatthanaram", time: "5:00 PM - 7:00 PM", hours: "Open until 6:00 PM, views from outside after", address: "Ban Pom, Phra Nakhon Si Ayutthaya 13000", transport: "Bicycle (20 min) | Tuk-tuk ฿150 | Boat tour sunset special", zone: "West Bank" },
            { activity: "Ayutthaya Night Market", time: "6:00 PM - 10:00 PM", hours: "Open daily 5:00 PM - 11:00 PM", address: "Chao Phrom Market, U Thong Road, Ayutthaya 13000", transport: "Walking in town | Bicycle 5 min | Tuk-tuk ฿50", zone: "City Center" },
            { activity: "Dinner cruise on Chao Phraya", time: "6:30 PM - 9:00 PM", hours: "Cruises depart 6:00 PM & 7:00 PM", address: "Pier at Chao Phrom Market, Ayutthaya", transport: "Walking to pier | Bicycle | Cruise ฿800-1,200/person", zone: "Riverside" },
            { activity: "Light show at Wat Mahathat", time: "7:00 PM - 9:00 PM", hours: "Show times vary, usually Fri-Sun evenings", address: "Naresuan Road, Tha Wa Su Kri, Ayutthaya 13000", transport: "Bicycle from center | Walking 10 min | Tuk-tuk ฿50", zone: "Historic Park" },
            { activity: "Riverside dining at Baan Kao Nhom", time: "6:00 PM - 9:00 PM", hours: "Open daily 11:00 AM - 10:00 PM", address: "Chikun, Phra Nakhon Si Ayutthaya 13000", transport: "Taxi from center (10 min, ฿100) | Tuk-tuk ฿120 | Motorbike", zone: "Riverside" },
            { activity: "Evening temple illuminations tour", time: "6:30 PM - 9:00 PM", hours: "Self-guided anytime after 6:00 PM", address: "Various temples in Historic Park, Ayutthaya", transport: "Bicycle tour | Tuk-tuk evening tour ฿400 | Walking tour", zone: "Historic Park" },
            { activity: "Street food at U Thong Road", time: "6:00 PM - 9:00 PM", hours: "Food vendors 5:00 PM - 10:00 PM", address: "U Thong Road, City Center, Ayutthaya 13000", transport: "Walking | Bicycle | Tuk-tuk ฿50", zone: "City Center" }
        ]
    },
    "Chiang Mai": {
        morning: [
            { activity: "Visit Doi Suthep temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM" },
            { activity: "Explore Old City temples", time: "8:00 AM - 12:00 PM", hours: "Most temples 6:00 AM - 6:00 PM" },
            { activity: "Morning at elephant sanctuary", time: "8:00 AM - 11:30 AM", hours: "Sessions 8:00 AM & 1:00 PM" },
            { activity: "Trek to waterfall", time: "7:00 AM - 11:00 AM", hours: "Best visited 7:00 AM - 5:00 PM" },
            { activity: "Visit local hill tribes", time: "8:00 AM - 12:00 PM", hours: "Tours depart 8:00 AM daily" },
            { activity: "Sunrise at Doi Inthanon", time: "5:30 AM - 9:00 AM", hours: "Park open 5:00 AM - 6:00 PM" },
            { activity: "Explore Sunday Walking Street", time: "10:00 AM - 12:00 PM", hours: "Sunday only 4:00 PM - 11:00 PM" }
        ],
        afternoon: [
            { activity: "Thai cooking class", time: "1:00 PM - 4:00 PM", hours: "Classes 9:00 AM - 5:00 PM" },
            { activity: "Lunch at organic farm", time: "12:00 PM - 2:30 PM", hours: "Open daily 11:00 AM - 8:00 PM" },
            { activity: "Visit art galleries", time: "2:00 PM - 5:00 PM", hours: "Most open Tue-Sun 10:00 AM - 6:00 PM" },
            { activity: "Bamboo rafting", time: "1:00 PM - 4:00 PM", hours: "Tours run 9:00 AM - 4:00 PM" },
            { activity: "Shopping at Warorot Market", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:00 AM - 6:00 PM" },
            { activity: "Visit Tiger Kingdom", time: "1:00 PM - 4:00 PM", hours: "Open daily 8:00 AM - 6:00 PM" },
            { activity: "Explore Nimman neighborhood", time: "2:00 PM - 6:00 PM", hours: "Cafes/shops 10:00 AM - 10:00 PM" }
        ],
        evening: [
            { activity: "Night Safari experience", time: "6:00 PM - 9:00 PM", hours: "Open daily 6:00 PM - 11:00 PM" },
            { activity: "Dinner at Riverside", time: "6:30 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM" },
            { activity: "Traditional Khantoke dinner", time: "7:00 PM - 9:30 PM", hours: "Shows daily 7:00 PM" },
            { activity: "Night Bazaar shopping", time: "7:00 PM - 10:00 PM", hours: "Open daily 6:00 PM - 12:00 AM" },
            { activity: "Rooftop bar experience", time: "6:00 PM - 10:00 PM", hours: "Most bars 5:00 PM - 1:00 AM" },
            { activity: "Thai cultural show", time: "7:30 PM - 9:00 PM", hours: "Shows daily 7:30 PM" },
            { activity: "Street food tour", time: "6:00 PM - 9:00 PM", hours: "Food stalls 5:00 PM - 11:00 PM" }
        ]
    },
    "Paris": {
        morning: [
            { activity: "Visit Eiffel Tower", time: "9:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 12:45 AM" },
            { activity: "Explore Louvre Museum", time: "9:00 AM - 12:00 PM", hours: "Open 9:00 AM - 6:00 PM, closed Tue" },
            { activity: "Walk along Seine River", time: "8:00 AM - 11:00 AM", hours: "Open 24 hours" },
            { activity: "Visit Sacré-Cœur Basilica", time: "8:30 AM - 11:00 AM", hours: "Open daily 6:00 AM - 10:30 PM" },
            { activity: "Explore Montmartre", time: "9:00 AM - 12:00 PM", hours: "Best visited 9:00 AM - 7:00 PM" },
            { activity: "Visit Notre-Dame", time: "8:00 AM - 11:00 AM", hours: "Currently under restoration" },
            { activity: "Stroll Champs-Élysées", time: "9:00 AM - 12:00 PM", hours: "Shops open 10:00 AM - 8:00 PM" }
        ],
        afternoon: [
            { activity: "Lunch in Le Marais", time: "12:00 PM - 2:30 PM", hours: "Most restaurants 12:00 PM - 11:00 PM" },
            { activity: "Shopping at Galeries Lafayette", time: "2:00 PM - 5:00 PM", hours: "Mon-Sat 10:00 AM - 8:00 PM" },
            { activity: "Visit Musée d'Orsay", time: "2:00 PM - 5:00 PM", hours: "Open 9:30 AM - 6:00 PM, closed Mon" },
            { activity: "Explore Latin Quarter", time: "2:00 PM - 5:00 PM", hours: "Cafes/shops 10:00 AM - 11:00 PM" },
            { activity: "Picnic at Luxembourg Gardens", time: "1:00 PM - 4:00 PM", hours: "Open daily 7:30 AM - dusk" },
            { activity: "Visit Arc de Triomphe", time: "2:00 PM - 4:00 PM", hours: "Open daily 10:00 AM - 11:00 PM" },
            { activity: "Explore Saint-Germain", time: "2:00 PM - 6:00 PM", hours: "Shops 10:00 AM - 7:00 PM" }
        ],
        evening: [
            { activity: "Dinner cruise on Seine", time: "7:00 PM - 9:30 PM", hours: "Cruises depart 6:30 PM & 8:30 PM" },
            { activity: "Cabaret show at Moulin Rouge", time: "9:00 PM - 11:00 PM", hours: "Shows 9:00 PM & 11:00 PM daily" },
            { activity: "Wine tasting in Marais", time: "6:00 PM - 8:00 PM", hours: "Wine bars 5:00 PM - 1:00 AM" },
            { activity: "Evening at Eiffel Tower", time: "8:00 PM - 10:00 PM", hours: "Lights show hourly after dark" },
            { activity: "Jazz club in Latin Quarter", time: "9:00 PM - 11:30 PM", hours: "Shows start 9:00 PM & 11:00 PM" },
            { activity: "Rooftop bar with city views", time: "7:00 PM - 10:00 PM", hours: "Most bars 6:00 PM - 2:00 AM" },
            { activity: "Night walk at Trocadéro", time: "8:00 PM - 10:00 PM", hours: "Open 24 hours" }
        ]
    },
    "Tokyo": {
        morning: [
            { activity: "Visit Tsukiji Fish Market", time: "6:00 AM - 10:00 AM", hours: "Market 5:00 AM - 2:00 PM, closed Sun" },
            { activity: "Explore Senso-ji Temple", time: "8:00 AM - 11:00 AM", hours: "Temple 6:00 AM - 5:00 PM daily" },
            { activity: "Walk through Meiji Shrine", time: "8:00 AM - 11:00 AM", hours: "Open daily sunrise to sunset" },
            { activity: "Visit teamLab Borderless", time: "9:00 AM - 12:00 PM", hours: "Open 9:00 AM - 7:00 PM, closed Tue" },
            { activity: "Tour Imperial Palace", time: "9:00 AM - 11:30 AM", hours: "Tours 10:00 AM & 1:30 PM, closed Mon/Fri" },
            { activity: "Explore Harajuku", time: "10:00 AM - 12:00 PM", hours: "Shops open 11:00 AM - 8:00 PM" },
            { activity: "Visit Ueno Park", time: "8:00 AM - 11:00 AM", hours: "Park 24hrs, museums 9:00 AM - 5:00 PM" }
        ],
        afternoon: [
            { activity: "Lunch in Shibuya", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 11:00 AM - 11:00 PM" },
            { activity: "Shopping in Ginza", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 8:00 PM" },
            { activity: "Visit Tokyo Skytree", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 10:00 PM" },
            { activity: "Explore Akihabara", time: "2:00 PM - 6:00 PM", hours: "Most shops 10:00 AM - 8:00 PM" },
            { activity: "Tea ceremony experience", time: "2:00 PM - 3:30 PM", hours: "Sessions multiple times daily" },
            { activity: "Visit Odaiba", time: "2:00 PM - 6:00 PM", hours: "Attractions 10:00 AM - 9:00 PM" },
            { activity: "Tour Asakusa district", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 6:00 PM" }
        ],
        evening: [
            { activity: "Dinner in Shinjuku", time: "6:00 PM - 8:30 PM", hours: "Restaurants 5:00 PM - 12:00 AM" },
            { activity: "Robot Restaurant show", time: "7:00 PM - 9:00 PM", hours: "Shows 5:55 PM, 7:55 PM, 9:55 PM" },
            { activity: "Karaoke night", time: "8:00 PM - 11:00 PM", hours: "Most venues 24 hours" },
            { activity: "Izakaya hopping in Ebisu", time: "7:00 PM - 10:00 PM", hours: "Izakayas 5:00 PM - 2:00 AM" },
            { activity: "Night view from Tokyo Tower", time: "7:00 PM - 9:00 PM", hours: "Open 9:00 AM - 11:00 PM daily" },
            { activity: "Bar hopping in Roppongi", time: "9:00 PM - 12:00 AM", hours: "Bars 8:00 PM - 5:00 AM" },
            { activity: "Sumo wrestling match", time: "4:00 PM - 6:00 PM", hours: "Tournaments 6 times/year, 8:00 AM - 6:00 PM" }
        ]
    },
    "Kyoto": {
        morning: [
            { activity: "Visit Fushimi Inari Shrine", time: "7:00 AM - 10:00 AM", hours: "Open 24 hours daily", address: "68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto 612-0882", transport: "JR Nara Line to Inari Station (5 min walk) | Keihan Line to Fushimi-Inari Station (5 min walk) | Bus: 5 from Kyoto Station", zone: "Fushimi" },
            { activity: "Explore Kinkaku-ji (Golden Pavilion)", time: "8:30 AM - 11:00 AM", hours: "Open daily 9:00 AM - 5:00 PM", address: "1 Kinkakujicho, Kita Ward, Kyoto 603-8361", transport: "Bus: 101, 102, 204, 205 from Kyoto Station to Kinkakuji-michi (40 min) | Taxi: ¥2,500 from station", zone: "Kita Ward" },
            { activity: "Walk through Arashiyama Bamboo Grove", time: "8:00 AM - 11:00 AM", hours: "Open 24 hours daily", address: "Sagatenryuji Susukinobabacho, Ukyo Ward, Kyoto 616-8385", transport: "JR Sagano Line to Saga-Arashiyama Station (15 min walk) | Hankyu Line to Arashiyama Station | Bus: 28 from Kyoto Station", zone: "Arashiyama" },
            { activity: "Tour Kiyomizu-dera Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM (until 6:30 PM Jul-Aug)", address: "1-294 Kiyomizu, Higashiyama Ward, Kyoto 605-0862", transport: "Bus: 100, 206 from Kyoto Station to Gojo-zaka or Kiyomizu-michi (15 min walk uphill) | Taxi: ¥1,500", zone: "Higashiyama" },
            { activity: "Visit Nijo Castle", time: "9:00 AM - 11:30 AM", hours: "Open 8:45 AM - 5:00 PM, closed Tuesdays in Jan/Jul/Aug/Dec", address: "541 Nijojocho, Nakagyo Ward, Kyoto 604-8301", transport: "Subway Tozai Line to Nijojo-mae Station (Exit 1) | Bus: 9, 12, 50, 101 to Nijojo-mae | Taxi: ¥1,000 from station", zone: "Nakagyo Ward" },
            { activity: "Explore Ginkaku-ji (Silver Pavilion)", time: "8:30 AM - 11:00 AM", hours: "Open daily 8:30 AM - 5:00 PM (9:00 AM - 4:30 PM Dec-Feb)", address: "2 Ginkakujicho, Sakyo Ward, Kyoto 606-8402", transport: "Bus: 5, 17, 100 from Kyoto Station to Ginkakuji-michi (10 min walk) | Taxi: ¥1,800 from station", zone: "Sakyo Ward" },
            { activity: "Morning at Philosopher's Path", time: "8:00 AM - 11:00 AM", hours: "Open 24 hours daily (best for cherry blossoms in April)", address: "Path from Ginkakuji to Nanzenji Temple, Sakyo Ward, Kyoto", transport: "Start at Ginkakuji: Bus 5, 17, 100 | End at Nanzenji: Bus 5 | Taxi: ¥2,000 from Kyoto Station", zone: "Sakyo Ward" }
        ],
        afternoon: [
            { activity: "Explore Gion District and Geisha spotting", time: "2:00 PM - 5:00 PM", hours: "District open 24 hours, best 5:00 PM - 7:00 PM for geishas", address: "Gion, Higashiyama Ward, Kyoto 605-0001", transport: "Bus: 100, 206 to Gion | Keihan Line to Gion-Shijo Station | Hankyu Line to Kawaramachi Station | Taxi: ¥1,200", zone: "Gion" },
            { activity: "Visit Sanjusangendo Temple (1001 Statues)", time: "1:00 PM - 3:30 PM", hours: "Open daily 8:00 AM - 5:00 PM (9:00 AM - 4:00 PM Nov-Mar)", address: "657 Sanjusangendomawari, Higashiyama Ward, Kyoto 605-0941", transport: "Bus: 100, 206, 208 to Hakubutsukan Sanjusangendo-mae | Keihan Line to Shichijo Station (7 min walk)", zone: "Higashiyama" },
            { activity: "Shop at Nishiki Market (Kyoto's Kitchen)", time: "2:00 PM - 5:00 PM", hours: "Most shops 10:00 AM - 6:00 PM, closed Wed (varies by shop)", address: "Nishikikoji Street, Nakagyo Ward, Kyoto 604-8054", transport: "Subway Karasuma Line to Shijo Station (Exit 10, 3 min walk) | Hankyu Line to Karasuma Station | Bus: 5 to Shijo-Karasuma", zone: "Nakagyo Ward" },
            { activity: "Tour Ryoan-ji Temple (Rock Garden)", time: "1:00 PM - 3:30 PM", hours: "Open daily 8:00 AM - 5:00 PM (8:30 AM - 4:30 PM Dec-Feb)", address: "13 Ryoanji Goryonoshitacho, Ukyo Ward, Kyoto 616-8001", transport: "Bus: 50, 59 from Kyoto Station to Ryoanji-mae | JR Sagano Line to Hanazono Station (20 min walk) | Taxi: ¥2,200", zone: "Ukyo Ward" },
            { activity: "Visit Nanzen-ji Temple", time: "2:00 PM - 4:30 PM", hours: "Grounds 24hrs, buildings 8:40 AM - 5:00 PM (to 4:30 PM Dec-Feb)", address: "Nanzenji Fukuchicho, Sakyo Ward, Kyoto 606-8435", transport: "Subway Tozai Line to Keage Station (10 min walk) | Bus: 5 to Nanzenji-Eikando-michi | Taxi: ¥1,500", zone: "Sakyo Ward" },
            { activity: "Explore Pontocho Alley", time: "3:00 PM - 6:00 PM", hours: "Restaurants open 5:00 PM - 11:00 PM, alley accessible 24hrs", address: "Pontocho, Nakagyo Ward, Kyoto 604-8015", transport: "Keihan Line to Gion-Shijo or Sanjo Station (5 min walk) | Hankyu Line to Kawaramachi Station | Taxi: ¥1,000", zone: "Nakagyo Ward" },
            { activity: "Tea ceremony at traditional tea house", time: "2:00 PM - 4:00 PM", hours: "Sessions typically 10:00 AM - 4:00 PM, reservation required", address: "Various locations in Higashiyama (e.g., En Tea House, 459 Kiyoicho, Higashiyama)", transport: "Bus: 100, 206 to Higashiyama area | Taxi: ¥1,500 from Kyoto Station", zone: "Higashiyama" }
        ],
        evening: [
            { activity: "Dinner in Pontocho or Gion", time: "6:00 PM - 8:30 PM", hours: "Most restaurants 5:00 PM - 11:00 PM, kaiseki from 6:00 PM", address: "Pontocho Alley, Nakagyo Ward or Gion, Higashiyama Ward", transport: "Keihan Line to Gion-Shijo Station | Hankyu to Kawaramachi | Bus: 4, 17, 205 | Taxi: ¥1,200", zone: "Gion/Pontocho" },
            { activity: "Night walk at Yasaka Shrine", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours daily, illuminated at night", address: "625 Gionmachi Kitagawa, Higashiyama Ward, Kyoto 605-0073", transport: "Bus: 100, 206 to Gion | Keihan Line to Gion-Shijo Station (10 min walk) | Taxi: ¥1,200 from station", zone: "Gion" },
            { activity: "Kyoto Tower observation deck", time: "7:00 PM - 9:00 PM", hours: "Open daily 10:00 AM - 9:00 PM (last entry 8:40 PM)", address: "721-1 Higashishiokojicho, Shimogyo Ward, Kyoto 600-8216", transport: "Directly above JR Kyoto Station (Central Exit) | Bus terminals at station | No taxi needed", zone: "Kyoto Station" },
            { activity: "Bar hopping in Kiyamachi Street", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM, varies by establishment", address: "Kiyamachi Street, Nakagyo Ward, Kyoto 604-8014", transport: "Keihan Line to Gion-Shijo or Sanjo Station | Hankyu to Kawaramachi | Taxi: ¥1,000 from station", zone: "Nakagyo Ward" },
            { activity: "Traditional kaiseki dinner experience", time: "6:00 PM - 9:00 PM", hours: "Seatings 6:00 PM & 8:00 PM, reservation required", address: "Various ryotei in Gion (e.g., Kikunoi, 459 Shimokawara-cho, Higashiyama)", transport: "Bus: 100, 206 to Gion | Keihan Line to Gion-Shijo | Taxi: ¥1,200 from Kyoto Station", zone: "Gion" },
            { activity: "Maiko performance at Gion Corner", time: "6:00 PM - 7:00 PM or 7:30 PM - 8:30 PM", hours: "Shows 6:00 PM & 7:30 PM daily (Mar-Nov), closed Aug 16", address: "Yasaka Hall, 570-2 Gionmachi Minamigawa, Higashiyama Ward, Kyoto 605-0074", transport: "Bus: 100, 206 to Gion | Keihan to Gion-Shijo (8 min walk) | Taxi: ¥1,200 from station", zone: "Gion" },
            { activity: "Night illumination at Kodai-ji Temple", time: "6:30 PM - 9:00 PM", hours: "Special evening openings Mar-May, Oct-Dec, 5:00 PM - 9:30 PM", address: "526 Kodaijicho, Higashiyama Ward, Kyoto 605-0825", transport: "Bus: 100, 206 to Higashiyama Yasui (10 min walk) | Taxi: ¥1,500 from Kyoto Station", zone: "Higashiyama" }
        ]
    },
    "Osaka": {
        morning: [
            { activity: "Explore Osaka Castle and Park", time: "8:00 AM - 11:00 AM", hours: "Castle 9:00 AM - 5:00 PM, park grounds open 24hrs, closed Dec 28-Jan 1", address: "1-1 Osakajo, Chuo Ward, Osaka 540-0002", transport: "JR Osaka Loop Line to Osakajokoen Station (Exit 3) | Subway Tanimachi/Chuo Line to Tanimachi Yonchome | Taxi: ¥1,500", zone: "Chuo Ward" },
            { activity: "Visit Sumiyoshi Taisha Shrine", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:30 AM - 5:00 PM (Apr-Sep until 5:00 PM, Oct-Mar until 4:30 PM)", address: "2-9-89 Sumiyoshi, Sumiyoshi Ward, Osaka 558-0045", transport: "Nankai Main Line to Sumiyoshitaisha Station (Exit 1, 3 min walk) | Hankai Tramway to Sumiyoshitori | Taxi: ¥3,500", zone: "Sumiyoshi" },
            { activity: "Morning at Kuromon Ichiba Market", time: "9:00 AM - 12:00 PM", hours: "Most shops 9:00 AM - 6:00 PM, closed Wed (varies)", address: "2-4-1 Nihonbashi, Chuo Ward, Osaka 542-0073", transport: "Subway Sennichimae/Sakaisuji Line to Nippombashi Station (Exit 10) | Kintetsu/Subway to Namba (10 min walk)", zone: "Namba" },
            { activity: "Tour Shitenno-ji Temple", time: "8:30 AM - 11:00 AM", hours: "Temple grounds 24hrs, buildings 8:30 AM - 4:30 PM (Apr-Sep until 4:00 PM)", address: "1-11-18 Shitennoji, Tennoji Ward, Osaka 543-0051", transport: "Subway Tanimachi Line to Shitennoji-mae Yuhigaoka Station (Exit 4, 5 min walk) | Taxi: ¥2,000 from Namba", zone: "Tennoji" },
            { activity: "Visit Osaka Aquarium Kaiyukan", time: "9:30 AM - 12:00 PM", hours: "Open daily 10:00 AM - 8:00 PM (varies by season)", address: "1-1-10 Kaigandori, Minato Ward, Osaka 552-0022", transport: "Subway Chuo Line to Osakako Station (Exit 1, 5 min walk) | Bus: 88 from Namba | Taxi: ¥2,500 from Umeda", zone: "Bay Area" },
            { activity: "Explore Dotonbori morning shopping", time: "9:00 AM - 12:00 PM", hours: "Shops 10:00 AM - 9:00 PM, area accessible 24hrs", address: "Dotonbori, Chuo Ward, Osaka 542-0071", transport: "Subway Midosuji Line to Namba Station (Exit 14) | Kintetsu/Hanshin to Namba | Taxi: ¥1,200 from Osaka Station", zone: "Namba" },
            { activity: "Visit Umeda Sky Building", time: "10:00 AM - 12:00 PM", hours: "Open daily 9:30 AM - 10:30 PM (last entry 10:00 PM)", address: "1-1-88 Oyodonaka, Kita Ward, Osaka 531-6039", transport: "JR to Osaka Station (Central North Exit, 10 min walk) | Subway Midosuji Line to Umeda | Taxi: ¥800 from Osaka Station", zone: "Umeda" }
        ],
        afternoon: [
            { activity: "Shop at Shinsaibashi-suji Shopping Arcade", time: "1:00 PM - 4:00 PM", hours: "Most shops 11:00 AM - 9:00 PM daily", address: "Shinsaibashi-suji, Chuo Ward, Osaka 542-0085", transport: "Subway Midosuji Line to Shinsaibashi Station (Exit 5/6) | Kintetsu to Osaka-Namba (5 min walk) | Taxi: ¥1,000", zone: "Shinsaibashi" },
            { activity: "Visit Osaka Museum of Housing and Living", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 5:00 PM (last entry 4:30 PM), closed Tue & Dec 29-Jan 2", address: "6-4-20 Tenjinbashi, Kita Ward, Osaka 530-0041 (8th floor)", transport: "Subway Tanimachi/Sakaisuji Line to Tenjimbashisuji Rokuchome (Exit 3, direct) | Taxi: ¥1,500 from Umeda", zone: "Tenjinbashi" },
            { activity: "Explore Shinsekai and Tsutenkaku Tower", time: "2:00 PM - 5:00 PM", hours: "Tower 10:00 AM - 8:00 PM, area accessible 24hrs", address: "1-18-6 Ebisuhigashi, Naniwa Ward, Osaka 556-0002", transport: "Subway Midosuji Line to Dobutsuen-mae Station (Exit 1) | Sakaisuji Line to Ebisucho | Taxi: ¥1,500 from Namba", zone: "Shinsekai" },
            { activity: "Tour Namba Parks shopping complex", time: "2:00 PM - 5:00 PM", hours: "Shops 11:00 AM - 9:00 PM, restaurants 11:00 AM - 11:00 PM", address: "2-10-70 Nanbanaka, Naniwa Ward, Osaka 556-0011", transport: "Subway Midosuji/Yotsubashi/Sennichimae Line to Namba Station (direct) | Nankai/Kintetsu Namba | Taxi: ¥1,000", zone: "Namba" },
            { activity: "Visit National Museum of Art Osaka", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 5:00 PM (Fri until 8:00 PM), closed Mon", address: "4-2-55 Nakanoshima, Kita Ward, Osaka 530-0005", transport: "Subway Yotsubashi Line to Higobashi Station (Exit 3, 10 min walk) | Keihan Nakanoshima Line to Watanabebashi", zone: "Nakanoshima" },
            { activity: "Explore Amerikamura (American Village)", time: "2:00 PM - 5:00 PM", hours: "Most shops 11:00 AM - 8:00 PM, cafes until 10:00 PM", address: "Around Sankaku Koen, Chuo Ward, Osaka 542-0086", transport: "Subway Midosuji Line to Shinsaibashi Station (Exit 7, 5 min walk) | Yotsubashi Line to Yotsubashi | Taxi: ¥900", zone: "Amerikamura" },
            { activity: "Afternoon at Tempozan Harbor Village", time: "2:00 PM - 5:30 PM", hours: "Ferris wheel 10:00 AM - 10:00 PM, shops vary", address: "1-1-10 Kaigandori, Minato Ward, Osaka 552-0022", transport: "Subway Chuo Line to Osakako Station (Exit 1) | Same location as Aquarium | Taxi: ¥2,500 from Namba", zone: "Bay Area" }
        ],
        evening: [
            { activity: "Dinner and nightlife in Dotonbori", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM, some open 24hrs", address: "Dotonbori, Chuo Ward, Osaka 542-0071", transport: "Subway Midosuji Line to Namba Station (Exit 14) | Kintetsu/Hanshin to Namba | Taxi: ¥1,200 from Umeda", zone: "Namba" },
            { activity: "Hozenji Yokocho alley dining", time: "6:30 PM - 9:00 PM", hours: "Most restaurants 5:00 PM - 11:00 PM, closed Sun/Mon (varies)", address: "Hozenji Yokocho, Chuo Ward, Osaka 542-0076", transport: "Subway to Namba Station (Exit 14, 5 min walk) | Behind Dotonbori | Taxi: ¥1,200 from Osaka Station", zone: "Namba" },
            { activity: "Night view from Abeno Harukas observation deck", time: "7:00 PM - 9:00 PM", hours: "Open daily 9:00 AM - 10:00 PM (last entry 9:30 PM)", address: "1-1-43 Abenosuji, Abeno Ward, Osaka 545-6016 (58-60F)", transport: "JR/Subway Midosuji Line to Tennoji Station (direct connection) | Kintetsu Osaka-Abenobashi | Taxi: ¥2,000", zone: "Tennoji" },
            { activity: "Bar hopping in Umeda", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM (some until 5:00 AM)", address: "Around Umeda Station, Kita Ward, Osaka", transport: "JR to Osaka Station | Subway Midosuji Line to Umeda | Hankyu/Hanshin to Umeda | Taxi: ¥1,500 from Namba", zone: "Umeda" },
            { activity: "Takoyaki and street food tour", time: "7:00 PM - 9:30 PM", hours: "Most stalls 5:00 PM - 11:00 PM", address: "Dotonbori and Namba area, Chuo Ward", transport: "Subway to Namba Station | Walking tour area | Taxi: ¥1,000-1,500 depending on start", zone: "Namba" },
            { activity: "Live jazz at Namba clubs", time: "8:00 PM - 11:00 PM", hours: "Shows 8:00 PM & 10:00 PM, clubs open 6:00 PM - 1:00 AM", address: "Various venues in Namba (e.g., Minton House, 3-4-17 Nanba, Chuo Ward)", transport: "Subway to Namba Station (Exit 25) | Kintetsu/Nankai Namba | Taxi: ¥1,200 from Umeda", zone: "Namba" },
            { activity: "Izakaya crawl in Kitashinchi", time: "7:00 PM - 10:00 PM", hours: "Izakayas 5:00 PM - 12:00 AM (midnight)", address: "Kitashinchi, Kita Ward, Osaka 530-0002", transport: "JR to Kitashinchi Station (Exit 11-21) | Subway Yotsubashi Line to Nishi-Umeda | Taxi: ¥800 from Osaka Station", zone: "Kitashinchi" }
        ]
    },
    "Hokkaido": {
        morning: [
            { activity: "Visit Sapporo Clock Tower", time: "8:45 AM - 10:30 AM", hours: "Open 8:45 AM - 5:10 PM (last entry 5:00 PM), closed Mon & Dec 29-Jan 3", address: "Kita 1-jo Nishi 2-chome, Chuo Ward, Sapporo 060-0001", transport: "Subway Namboku/Toho Line to Sapporo Station (South Exit, 10 min walk) | JR Sapporo Station | Taxi: ¥700", zone: "Central Sapporo" },
            { activity: "Explore Odori Park", time: "8:00 AM - 11:00 AM", hours: "Park open 24 hours daily, TV Tower 9:00 AM - 10:00 PM", address: "Odori Nishi 1-12, Chuo Ward, Sapporo 060-0042", transport: "Subway Namboku/Toho/Tozai Line to Odori Station (multiple exits) | 15 min walk from JR Sapporo | Taxi: ¥800", zone: "Odori" },
            { activity: "Morning at Shiroi Koibito Park (cookie factory)", time: "9:00 AM - 11:30 AM", hours: "Open 9:00 AM - 6:00 PM (last entry 5:00 PM), closed year-end", address: "2-11-36 Miyanosawa Nijo, Nishi Ward, Sapporo 063-0052", transport: "Subway Tozai Line to Miyanosawa Station (Exit 5, 7 min walk) | Bus: JR55 from Sapporo | Taxi: ¥3,000 from center", zone: "Nishi Ward" },
            { activity: "Visit Hokkaido Shrine", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 5:00 PM (Nov-Mar until 4:00 PM)", address: "474 Miyagaoka, Chuo Ward, Sapporo 064-0959", transport: "Subway Tozai Line to Maruyama-koen Station (Exit 2, 15 min walk) | Bus: 210, 212 to Jingu-mae | Taxi: ¥1,800", zone: "Maruyama" },
            { activity: "Tour Sapporo Beer Museum", time: "9:00 AM - 11:30 AM", hours: "Museum 11:00 AM - 6:00 PM (last entry 5:30 PM), closed Mon (or Tue if Mon holiday)", address: "Kita 7-jo Higashi 9-1-1, Higashi Ward, Sapporo 065-8633", transport: "Loop bus (Sapporo Factory Line) from Sapporo Station | Subway Toho Line to Higashi-kuyakusho-mae | Taxi: ¥1,200", zone: "Higashi Ward" },
            { activity: "Explore Moerenuma Park", time: "8:00 AM - 11:00 AM", hours: "Park 7:00 AM - 10:00 PM (facilities 9:00 AM - 5:00 PM), some closed Mon", address: "1-1 Moerenuma Koen, Higashi Ward, Sapporo 007-0011", transport: "Subway Toho Line to Kanjodori-Higashi Station, then bus 69/79 to Moerenuma-koen-higashiguchi | Taxi: ¥2,500", zone: "Higashi Ward" },
            { activity: "Morning at Nijo Fish Market", time: "7:00 AM - 10:00 AM", hours: "Most shops 7:00 AM - 6:00 PM (restaurants until 9:00 PM), varies by shop", address: "Minami 3-jo Higashi 1-2, Chuo Ward, Sapporo 060-0053", transport: "Subway Tozai Line to Bus Center-mae Station (Exit 6, 2 min walk) | 10 min walk from Odori | Taxi: ¥900", zone: "Central Sapporo" }
        ],
        afternoon: [
            { activity: "Shop at Tanukikoji Shopping Arcade", time: "1:00 PM - 4:00 PM", hours: "Most shops 10:00 AM - 8:00 PM daily", address: "Tanukikoji, Chuo Ward, Sapporo 060-0063", transport: "Subway Namboku Line to Susukino Station (Exit 1-4) | Tozai Line to Odori (5 min walk) | Taxi: ¥800 from station", zone: "Tanukikoji" },
            { activity: "Visit Maruyama Zoo", time: "1:00 PM - 4:30 PM", hours: "Open 9:30 AM - 4:30 PM (Mar-Oct), 9:30 AM - 4:00 PM (Nov-Feb), closed 2nd/4th Wed", address: "3-1 Miyagaoka, Chuo Ward, Sapporo 064-0959", transport: "Subway Tozai Line to Maruyama-koen Station (Exit 6, 15 min walk) | Bus: 210, 212 to Dobutsuen-mae | Taxi: ¥1,800", zone: "Maruyama" },
            { activity: "Explore Susukino entertainment district", time: "2:00 PM - 5:00 PM", hours: "Shops/cafes 11:00 AM - 10:00 PM, nightlife starts 6:00 PM", address: "Susukino, Chuo Ward, Sapporo 064-0805", transport: "Subway Namboku Line to Susukino Station (multiple exits) | 5 min walk from Odori | Taxi: ¥600 from Sapporo Station", zone: "Susukino" },
            { activity: "Visit Historical Village of Hokkaido", time: "1:00 PM - 4:00 PM", hours: "Open 9:00 AM - 5:00 PM (May-Sep), 9:00 AM - 4:30 PM (Oct-Apr), closed Mon (Nov-Apr)", address: "50-1 Konopporo, Atsubetsu Ward, Sapporo 004-0006", transport: "JR Shin-Sapporo Station, then JR bus Newtown Line to Kaitaku-no-mura | Taxi: ¥4,000 from center", zone: "Atsubetsu" },
            { activity: "Afternoon at Mount Moiwa Ropeway", time: "2:00 PM - 5:00 PM", hours: "Ropeway 10:30 AM - 10:00 PM (Apr-Nov), 11:00 AM - 10:00 PM (Dec-Mar)", address: "Fushimi 5-chome, Chuo Ward, Sapporo 064-0942", transport: "Streetcar to Ropeway-Iriguchi, then free shuttle bus | Bus: 南4 from Susukino | Taxi: ¥2,000 from Odori", zone: "Mount Moiwa" },
            { activity: "Tour Hokkaido Museum of Modern Art", time: "1:30 PM - 4:00 PM", hours: "Open 9:30 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "Kita 1-jo Nishi 17-chome, Chuo Ward, Sapporo 060-0001", transport: "Subway Tozai Line to Nishi-Juhatchome Station (Exit 4, 5 min walk) | Bus: 11 from Sapporo | Taxi: ¥1,200", zone: "Central Sapporo" },
            { activity: "Shop at Sapporo Factory mall", time: "2:00 PM - 5:00 PM", hours: "Shopping 10:00 AM - 8:00 PM, restaurants 11:00 AM - 10:00 PM", address: "Kita 2-jo Higashi 4-chome, Chuo Ward, Sapporo 060-0032", transport: "Subway Tozai Line to Bus Center-mae Station (Exit 1, 8 min walk) | Loop bus from Sapporo | Taxi: ¥900", zone: "Central Sapporo" }
        ],
        evening: [
            { activity: "Dinner at Susukino (ramen, seafood, yakitori)", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM, some 24 hours", address: "Susukino district, Minami 4-5 jo, Chuo Ward, Sapporo", transport: "Subway Namboku Line to Susukino Station | 5 min walk from Odori | Taxi: ¥600 from Sapporo Station", zone: "Susukino" },
            { activity: "Night view from JR Tower Observatory T38", time: "7:00 PM - 9:00 PM", hours: "Open 10:00 AM - 11:00 PM (last entry 10:30 PM)", address: "JR Tower East 38F, Kita 5-jo Nishi 2-chome, Chuo Ward, Sapporo 060-0005", transport: "Directly above JR Sapporo Station (South Exit, elevator to 6F then 38F) | Taxi: No taxi needed", zone: "Sapporo Station" },
            { activity: "Sapporo ramen alley crawl (Ganso Ramen Yokocho)", time: "7:00 PM - 9:30 PM", hours: "Most shops 11:00 AM - 3:00 AM", address: "Minami 5-jo Nishi 3-chome, Chuo Ward, Sapporo 064-0805", transport: "Subway Namboku Line to Susukino Station (Exit 3, 3 min walk) | Taxi: ¥700 from Sapporo Station", zone: "Susukino" },
            { activity: "Bar hopping in Susukino", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 3:00 AM (some until 5:00 AM)", address: "Susukino entertainment district, Chuo Ward", transport: "Subway to Susukino Station | Walking area | Taxi: ¥600-800 depending on start point", zone: "Susukino" },
            { activity: "Mount Moiwa night view (one of Japan's best)", time: "7:00 PM - 9:00 PM", hours: "Ropeway last up 9:30 PM (Apr-Nov), 9:00 PM (Dec-Mar)", address: "Mount Moiwa Ropeway, Fushimi 5-chome, Chuo Ward", transport: "Streetcar to Ropeway-Iriguchi + shuttle | Bus 南4 from Susukino | Taxi: ¥2,000 from Susukino", zone: "Mount Moiwa" },
            { activity: "Hokkaido cuisine dinner (crab, jingisukan)", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM, reservation recommended", address: "Various locations in Susukino/Odori area", transport: "Subway to Susukino or Odori Station | Walking between restaurants | Taxi: ¥600-1,000", zone: "Susukino/Odori" },
            { activity: "Visit Sapporo White Illumination (Nov-Dec)", time: "6:00 PM - 9:00 PM", hours: "Illuminations 4:30 PM - 10:00 PM (late Nov to Feb)", address: "Odori Park and Sapporo Station area", transport: "Subway to Odori or Sapporo Station | Walking tour area | Taxi: ¥600-800 between areas", zone: "Odori/Station" }
        ]
    },
    "Hiroshima": {
        morning: [
            { activity: "Visit Hiroshima Peace Memorial Park and Museum", time: "8:00 AM - 11:30 AM", hours: "Park 24hrs, Museum 8:30 AM - 6:00 PM (Mar-Jul/Sep-Nov to 7:00 PM, Aug to 7:00 PM, Dec-Feb to 5:00 PM), closed Dec 30-31", address: "1-2 Nakajima-cho, Naka Ward, Hiroshima 730-0811", transport: "Tram: Line 2 or 6 to Genbaku Dome-mae (Atomic Bomb Dome) | Bus: 24 from Hiroshima Station | Taxi: ¥1,500", zone: "Peace Memorial" },
            { activity: "Atomic Bomb Dome viewing", time: "8:00 AM - 9:30 AM", hours: "Exterior viewing 24 hours (interior closed to public)", address: "1-10 Otemachi, Naka Ward, Hiroshima 730-0051", transport: "Tram: Line 2 or 6 to Genbaku Dome-mae | 15 min walk from Hiroshima Station | Taxi: ¥1,200", zone: "Peace Memorial" },
            { activity: "Explore Hiroshima Castle", time: "9:00 AM - 11:30 AM", hours: "Castle 9:00 AM - 6:00 PM (Dec-Feb to 5:00 PM), closed Dec 29-31", address: "21-1 Motomachi, Naka Ward, Hiroshima 730-0011", transport: "Tram: Line 1, 2, 6 to Kamiyacho-nishi or Kamiyacho-higashi (15 min walk) | Bus: Meipuru-pu Loop | Taxi: ¥1,500", zone: "Central Hiroshima" },
            { activity: "Morning at Shukkeien Garden", time: "8:00 AM - 11:00 AM", hours: "Open 9:00 AM - 6:00 PM (Oct-Mar to 5:00 PM)", address: "2-11 Kaminoboricho, Naka Ward, Hiroshima 730-0014", transport: "JR to Hiroshima Station (9 min walk) | Tram Line 9 to Shukkeien-mae | Bus: 6 from station | Taxi: ¥800", zone: "Hiroshima Station" },
            { activity: "Visit Mitaki-dera Temple", time: "8:00 AM - 11:00 AM", hours: "Temple grounds open 24 hours, buildings 9:00 AM - 4:30 PM", address: "411 Mitakiyama, Nishi Ward, Hiroshima 733-0805", transport: "JR Kabe Line to Mitaki Station (15 min uphill walk) | Bus: 3 from Hiroshima Station to Mitakidera | Taxi: ¥2,500", zone: "Mitaki" },
            { activity: "Morning ferry to Miyajima Island", time: "9:00 AM - 11:30 AM", hours: "Ferries 6:25 AM - 10:42 PM every 15 min, ¥180 one way", address: "Depart from Miyajimaguchi Port (JR station adjacent)", transport: "JR Sanyo Line from Hiroshima to Miyajimaguchi (27 min) | Then ferry 10 min | Taxi to port: ¥6,000", zone: "Miyajimaguchi" },
            { activity: "Explore Itsukushima Shrine on Miyajima", time: "9:30 AM - 12:00 PM", hours: "Shrine 6:30 AM - 6:00 PM (winter to 5:30 PM)", address: "1-1 Miyajimacho, Hatsukaichi, Hiroshima 739-0588", transport: "JR to Miyajimaguchi, then ferry (see above) | From ferry, 10 min walk | Island is car-free", zone: "Miyajima Island" }
        ],
        afternoon: [
            { activity: "Lunch and explore Miyajima Island", time: "12:00 PM - 3:00 PM", hours: "Shops 9:00 AM - 6:00 PM, restaurants 11:00 AM - 5:00 PM", address: "Miyajima Island, Hatsukaichi, Hiroshima 739-0588", transport: "Ferry from Miyajimaguchi (see morning) | Walk around island | Ropeway to Mt. Misen 9:00 AM - 5:00 PM", zone: "Miyajima Island" },
            { activity: "Visit Mazda Museum (advance reservation required)", time: "1:30 PM - 3:00 PM", hours: "Tours 10:00 AM (English) weekdays only, must book online 1 month ahead", address: "3-1 Shinchi, Fuchu-cho, Aki-gun, Hiroshima 735-0028", transport: "Free shuttle from Hiroshima Station (Shinkansen Exit, 12:20 PM departure for 1:30 PM tour) | Taxi: ¥5,000", zone: "Fuchu" },
            { activity: "Shop at Hondori Shopping Arcade", time: "2:00 PM - 5:00 PM", hours: "Most shops 10:00 AM - 8:00 PM daily", address: "Hondori, Naka Ward, Hiroshima 730-0035", transport: "Tram: Line 1, 2, 3, 6, 7 to Hatchobori or Kamiya-cho | 20 min walk from station | Taxi: ¥1,000", zone: "Hondori" },
            { activity: "Visit Hiroshima Museum of Art", time: "1:00 PM - 4:00 PM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM), closed Mon (or next day if Mon holiday)", address: "3-2 Motomachi, Naka Ward, Hiroshima 730-0011", transport: "Tram: Line 1, 2, 6 to Kamiyacho-nishi (3 min walk) | Near Hiroshima Castle | Taxi: ¥1,500 from station", zone: "Central Hiroshima" },
            { activity: "Explore Miyajima Mount Misen (ropeway + hiking)", time: "1:00 PM - 5:00 PM", hours: "Ropeway 9:00 AM - 5:00 PM (Dec-Feb to 4:30 PM), 30 min hike from top station to summit", address: "Mount Misen, Miyajima Island, Hatsukaichi 739-0588", transport: "On Miyajima: 20 min walk from ferry to ropeway station | Or take sightseeing bus | Hiking trail options", zone: "Miyajima Island" },
            { activity: "Afternoon at Hiroshima City Manga Library", time: "2:00 PM - 5:00 PM", hours: "Open 10:00 AM - 5:00 PM, closed Mon & last Fri", address: "1-4 Hijiyama Koen, Minami Ward, Hiroshima 732-0815", transport: "Tram: Line 5 to Hijiyama-shita (15 min walk uphill) | Bus: 21, 23 to Hijiyama Koen | Taxi: ¥1,800", zone: "Hijiyama" },
            { activity: "Visit Fudoin Temple", time: "2:00 PM - 4:00 PM", hours: "Temple 9:00 AM - 4:30 PM, grounds open longer", address: "3-4-9 Ushita Shin-machi, Higashi Ward, Hiroshima 732-0068", transport: "Astram Line to Ushita Station (15 min walk) | Bus: 6 from Hiroshima Station to Fudoin-mae | Taxi: ¥1,800", zone: "Ushita" }
        ],
        evening: [
            { activity: "Dinner at Okonomimura (okonomiyaki village)", time: "6:00 PM - 8:30 PM", hours: "Most restaurants 11:00 AM - 10:00 PM, some close Mon or Tue", address: "5-13 Shintenchi, Naka Ward, Hiroshima 730-0034", transport: "Tram: Line 1, 2, 3, 6, 7 to Hatchobori (5 min walk) | 20 min walk from station | Taxi: ¥1,200", zone: "Shintenchi" },
            { activity: "Evening stroll along Peace Boulevard", time: "7:00 PM - 9:00 PM", hours: "Boulevard open 24 hours, illuminated at night", address: "Peace Boulevard (Heiwa Odori), from Peace Park to Hatchobori, Naka Ward", transport: "Tram: multiple lines along boulevard | Walking tour | Taxi: ¥800-1,500 depending on point", zone: "Central Hiroshima" },
            { activity: "Night view from ORIZURU Tower", time: "7:00 PM - 9:00 PM", hours: "Open 10:00 AM - 7:00 PM (last entry 6:30 PM), Jul-Sep to 8:00 PM", address: "1-2-1 Otemachi, Naka Ward, Hiroshima 730-0051", transport: "Tram: Line 2 or 6 to Genbaku Dome-mae (2 min walk) | Next to Atomic Bomb Dome | Taxi: ¥1,200", zone: "Peace Memorial" },
            { activity: "Bar hopping in Nagarekawa district", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM", address: "Nagarekawa-cho, Naka Ward, Hiroshima 730-0028", transport: "Tram: Line 1, 2, 6 to Hatchobori or Ebisu-cho (5 min walk) | Taxi: ¥1,000 from station", zone: "Nagarekawa" },
            { activity: "Miyajima evening illumination (shrine at high tide)", time: "6:00 PM - 8:00 PM", hours: "Shrine stays open until 6:00 PM (5:30 PM winter), torii visible 24hrs", address: "Itsukushima Shrine, Miyajima Island", transport: "Last ferry from island 10:42 PM | Must stay on island for evening | Several ryokan available", zone: "Miyajima Island" },
            { activity: "Hiroshima-style okonomiyaki dinner", time: "6:30 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 10:00 PM", address: "Various locations in Hondori, Hatchobori, Shintenchi areas", transport: "Tram: multiple lines to city center | Walking between areas | Taxi: ¥800-1,500", zone: "Central Hiroshima" },
            { activity: "Live music at Hiroshima Club Quattro", time: "7:00 PM - 10:00 PM", hours: "Shows vary, typically 7:00 PM & 9:00 PM, check schedule", address: "10F Parco Hon-kan, 10-1 Hondori, Naka Ward, Hiroshima 730-0035", transport: "Tram: Line 1, 2, 3, 6, 7 to Hatchobori (3 min walk) | In Parco building | Taxi: ¥1,000", zone: "Hondori" }
        ]
    },
    "Nara": {
        morning: [
            { activity: "Feed deer at Nara Park", time: "7:00 AM - 10:00 AM", hours: "Park open 24 hours, deer crackers sold 8:00 AM - 5:00 PM", address: "Nara Park, Zoshicho, Nara 630-8211", transport: "Kintetsu Nara Station (Exit 2, 5 min walk) | JR Nara Station (20 min walk or bus 2, 6) | Taxi: ¥800 from JR", zone: "Nara Park" },
            { activity: "Visit Todai-ji Temple (Great Buddha)", time: "8:00 AM - 11:00 AM", hours: "Apr-Oct 7:30 AM - 5:30 PM, Nov-Mar 8:00 AM - 5:00 PM", address: "406-1 Zoshicho, Nara 630-8211", transport: "Kintetsu Nara Station (Exit 2, 20 min walk through park) | Bus: 2, 6 to Todaiji-Daibutsuden | Taxi: ¥1,000", zone: "Nara Park" },
            { activity: "Explore Kasuga Taisha Shrine", time: "8:00 AM - 11:00 AM", hours: "Apr-Sep 6:30 AM - 5:30 PM, Oct-Mar 7:00 AM - 5:00 PM", address: "160 Kasuganocho, Nara 630-8212", transport: "Kintetsu Nara Station, then 25 min walk or bus 2, 6 to Kasuga Taisha Honden | Taxi: ¥1,200 from station", zone: "Kasuga" },
            { activity: "Morning at Isuien Garden", time: "8:30 AM - 11:00 AM", hours: "Open 9:30 AM - 4:30 PM (last entry 4:00 PM), closed Tue", address: "74 Suimoncho, Nara 630-8208", transport: "Kintetsu Nara Station (15 min walk) | Bus: 2, 6 to Kencho-mae (5 min walk) | Taxi: ¥900", zone: "Central Nara" },
            { activity: "Visit Kofuku-ji Temple (Five-Story Pagoda)", time: "8:00 AM - 11:00 AM", hours: "Temple grounds 24hrs, buildings 9:00 AM - 5:00 PM", address: "48 Noborioji-cho, Nara 630-8213", transport: "Kintetsu Nara Station (Exit 2, 5 min walk) | JR Nara Station (15 min walk) | Taxi: ¥700 from JR", zone: "Noborioji" },
            { activity: "Explore Nara National Museum", time: "9:30 AM - 11:30 AM", hours: "Open 9:30 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "50 Noborioji-cho, Nara 630-8213", transport: "Kintetsu Nara Station (15 min walk) | Bus: 2, 6 to Himuro Jinja/Kokuritsuhakubutsukan | Taxi: ¥900", zone: "Noborioji" },
            { activity: "Walk through Wakakusayama Hill (Mount Wakakusa)", time: "8:00 AM - 11:00 AM", hours: "Open 9:00 AM - 5:00 PM (Mar-mid Dec), closed mid Dec-mid Mar, ¥150 entry", address: "Mount Wakakusa, Nara Park, Zoshicho, Nara", transport: "Kintetsu Nara Station (30 min walk to base) | Bus: 2 to Todaiji-Daibutsuden, then 10 min walk | Taxi: ¥1,200", zone: "Nara Park" }
        ],
        afternoon: [
            { activity: "Lunch on Higashimuki Shopping Street", time: "12:00 PM - 2:00 PM", hours: "Most shops & restaurants 10:00 AM - 7:00 PM", address: "Higashimuki Shopping Street, Higashimuki Nakamachi, Nara 630-8215", transport: "Kintetsu Nara Station (Exit 6, immediate) | Covered arcade | Taxi: ¥700 from JR Nara", zone: "Central Nara" },
            { activity: "Visit Yakushi-ji Temple (West Nara)", time: "1:30 PM - 3:30 PM", hours: "Open 8:30 AM - 5:00 PM", address: "457 Nishinokyocho, Nara 630-8563", transport: "Kintetsu Kashihara Line to Nishinokyo Station (Exit 1, 1 min walk) | Bus: 52, 97 from JR Nara | Taxi: ¥2,500 from Nara Park", zone: "Nishinokyo" },
            { activity: "Explore Toshodai-ji Temple", time: "2:00 PM - 4:00 PM", hours: "Open 8:30 AM - 5:00 PM (last entry 4:30 PM)", address: "13-46 Gojo-cho, Nara 630-8032", transport: "Kintetsu Kashihara Line to Nishinokyo Station (10 min walk) | Bus: 52, 97 to Toshodaiji | Taxi: ¥2,800 from Nara Park", zone: "Nishinokyo" },
            { activity: "Visit Heijo Palace Site (UNESCO)", time: "1:00 PM - 4:00 PM", hours: "Grounds 24hrs, Daigokuden Hall 9:00 AM - 4:30 PM (to 4:00 PM Nov-Feb), closed Mon", address: "Heijo Palace Site Historical Park, Nara 630-8012", transport: "Kintetsu Kyoto Line to Yamato-Saidaiji Station (20 min walk) | Bus: Gurutto Bus | Taxi: ¥1,800 from Nara Park", zone: "Heijo" },
            { activity: "Afternoon at Naramachi (old merchant district)", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 5:00 PM, cafes until 6:00 PM, many closed Wed", address: "Naramachi area, south of Sarusawa Pond, Nara 630-8334", transport: "Kintetsu Nara Station (15 min walk) | JR Nara Station (10 min walk) | Bus: various to Naramachi | Taxi: ¥900", zone: "Naramachi" },
            { activity: "Shop at Mochiidono Center Gai", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 8:00 PM, varies by store", address: "Mochiidono Center Gai shopping arcade, Nara 630-8222", transport: "JR Nara Station (5 min walk) | Kintetsu Nara Station (15 min walk) | Taxi: ¥700", zone: "Central Nara" },
            { activity: "Visit Gangoji Temple (Naramachi)", time: "2:00 PM - 4:30 PM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM)", address: "11 Chuincho, Nara 630-8334", transport: "Kintetsu Nara Station (15 min walk through Naramachi) | JR Nara Station (10 min walk) | Taxi: ¥1,000", zone: "Naramachi" }
        ],
        evening: [
            { activity: "Dinner in Naramachi traditional restaurants", time: "6:00 PM - 8:30 PM", hours: "Most restaurants 11:00 AM - 9:00 PM (last order 8:00 PM), some closed Wed", address: "Naramachi area, Nara 630-8334", transport: "Kintetsu/JR Nara Station (10-15 min walk) | Taxi: ¥900 from stations", zone: "Naramachi" },
            { activity: "Evening illumination at Todai-ji (special events)", time: "6:00 PM - 9:00 PM", hours: "Special illuminations during Golden Week, Obon (Aug), New Year", address: "Todai-ji Temple, 406-1 Zoshicho, Nara", transport: "Kintetsu Nara Station (20 min walk) | Bus: 2, 6 to Todaiji-Daibutsuden | Taxi: ¥1,000", zone: "Nara Park" },
            { activity: "Lantern lighting at Kasuga Taisha", time: "6:30 PM - 8:30 PM", hours: "Special Mantoro festival Feb 3 & Aug 14-15, shrine closes 5:00-5:30 PM", address: "160 Kasuganocho, Nara 630-8212", transport: "Kintetsu Nara Station (25 min walk) | Bus: 2, 6 to Kasuga Taisha Honden | Taxi: ¥1,200", zone: "Kasuga" },
            { activity: "Craft beer at Nara Brewing", time: "6:00 PM - 9:00 PM", hours: "Open 5:00 PM - 11:00 PM (Fri-Sat to midnight), closed Mon", address: "1-1 Imamikadocho, Nara 630-8374", transport: "JR Nara Station (8 min walk) | Kintetsu Nara Station (18 min walk) | Taxi: ¥700 from JR", zone: "Central Nara" },
            { activity: "Sake tasting at local breweries", time: "6:00 PM - 8:30 PM", hours: "Most open 5:00 PM - 10:00 PM, advance reservation recommended", address: "Various locations (Harushika Sake Brewery: 24-1 Fukuchiincho, Nara)", transport: "Kintetsu Nara Station (10 min walk to Harushika) | Taxi: ¥800 from station", zone: "Central Nara" },
            { activity: "Stroll around Sarusawa Pond at night", time: "7:00 PM - 8:30 PM", hours: "Pond area accessible 24 hours, illuminated evenings", address: "Sarusawa Pond, Noborioji-cho, Nara 630-8213", transport: "Kintetsu Nara Station (10 min walk) | JR Nara Station (15 min walk) | Taxi: ¥800", zone: "Noborioji" },
            { activity: "Traditional kaiseki dinner", time: "6:00 PM - 9:00 PM", hours: "Seatings 6:00 PM & 8:00 PM, reservation required", address: "Various ryotei in Naramachi and near Nara Park", transport: "Kintetsu/JR Nara Station (10-20 min walk or taxi ¥800-1,200)", zone: "Naramachi/Nara Park" }
        ]
    },
    "Fukuoka": {
        morning: [
            { activity: "Visit Dazaifu Tenmangu Shrine", time: "8:00 AM - 11:00 AM", hours: "Shrine grounds open 6:30 AM - 7:00 PM (until 6:30 PM in winter)", address: "4-7-1 Saifu, Dazaifu, Fukuoka 818-0117", transport: "Nishitetsu Tenjin Line to Nishitetsu-Fukuoka (Tenjin), transfer to Dazaifu Line to Dazaifu Station (5 min walk) | Taxi: ¥5,000", zone: "Dazaifu" },
            { activity: "Morning at Fukuoka Tower", time: "9:30 AM - 11:30 AM", hours: "Open 9:30 AM - 10:00 PM (last entry 9:30 PM)", address: "2-3-26 Momochihama, Sawara Ward, Fukuoka 814-0001", transport: "Subway Kuko Line to Nishijin, transfer to Nanakuma Line to Fujisaki, then bus 306 | Bus: 302 from Hakata | Taxi: ¥2,500", zone: "Momochi" },
            { activity: "Explore Ohori Park and Japanese Garden", time: "7:00 AM - 10:00 AM", hours: "Park 24hrs, Japanese Garden 9:00 AM - 5:00 PM (Jun-Aug to 6:00 PM), closed Mon (or Tue if Mon holiday)", address: "1-2 Ohorikoen, Chuo Ward, Fukuoka 810-0051", transport: "Subway Kuko Line to Ohori-koen Station (Exit 3, 7 min walk) | Bus: 13, 140 to Ohori Koen | Taxi: ¥1,500", zone: "Ohori" },
            { activity: "Visit Fukuoka Castle Ruins and Maizuru Park", time: "8:00 AM - 11:00 AM", hours: "Castle ruins accessible 24hrs, park 9:00 AM - 5:00 PM", address: "1-4 Jonai, Chuo Ward, Fukuoka 810-0043", transport: "Subway Kuko Line to Ohori-koen or Akasaka Station (10 min walk) | Bus: 13, 140 | Taxi: ¥1,500 from Hakata", zone: "Maizuru" },
            { activity: "Morning at Kushida Shrine", time: "8:00 AM - 10:00 AM", hours: "Shrine grounds open 4:00 AM - 10:00 PM", address: "1-41 Kamikawabatamachi, Hakata Ward, Fukuoka 812-0026", transport: "Subway Kuko Line to Gion Station (Exit 2, 5 min walk) | Kushida Jinja-mae bus stop | Taxi: ¥800 from Hakata Station", zone: "Hakata" },
            { activity: "Tour Tochoji Temple (largest wooden Buddha)", time: "8:00 AM - 11:00 AM", hours: "Open 9:00 AM - 5:00 PM", address: "2-4 Gokusho-machi, Hakata Ward, Fukuoka 812-0037", transport: "Subway Kuko Line to Gion Station (Exit 1, 1 min walk) | Next to Hakata Station (10 min walk) | Taxi: ¥800", zone: "Hakata" },
            { activity: "Morning shopping at Yanagibashi Rengo Market", time: "8:00 AM - 11:00 AM", hours: "Most shops 8:00 AM - 6:00 PM, closed Sun (some shops)", address: "3-1 Haruyoshi, Chuo Ward, Fukuoka 810-0003", transport: "Subway Nanakuma Line to Watanabe-dori Station (Exit 3, 5 min walk) | Bus: 100 to Rengo-shijomae | Taxi: ¥1,000", zone: "Haruyoshi" }
        ],
        afternoon: [
            { activity: "Shop at Canal City Hakata", time: "1:00 PM - 4:00 PM", hours: "Shops 10:00 AM - 9:00 PM, restaurants 11:00 AM - 11:00 PM, varies", address: "1-2-25 Sumiyoshi, Hakata Ward, Fukuoka 812-0018", transport: "Subway Kuko Line to Gion or Nakasu-Kawabata (10 min walk) | Bus: 20, 80 to Canal City | Taxi: ¥900 from Hakata", zone: "Sumiyoshi" },
            { activity: "Visit Fukuoka Asian Art Museum", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 8:00 PM (last entry 7:30 PM), closed Wed", address: "Riverain Center Bldg 7-8F, 3-1 Shimokawabatamachi, Hakata Ward, Fukuoka 812-0027", transport: "Subway Kuko Line to Nakasu-Kawabata Station (Exit 6, 1 min) | Taxi: ¥900 from Hakata Station", zone: "Nakasu" },
            { activity: "Explore Hakata Machiya Folk Museum", time: "2:00 PM - 4:30 PM", hours: "Open 10:00 AM - 6:00 PM (last entry 5:30 PM), closed 4th Mon (or Tue if Mon holiday)", address: "6-10 Reisenmachi, Hakata Ward, Fukuoka 812-0039", transport: "Subway Kuko Line to Gion Station (Exit 5, 5 min walk) | Bus: 29, 90 to Gion-machi | Taxi: ¥900", zone: "Hakata" },
            { activity: "Afternoon at Marine World Uminonakamichi", time: "1:00 PM - 5:00 PM", hours: "Open 9:30 AM - 5:30 PM (Mar-Nov), 10:00 AM - 5:00 PM (Dec-Feb), closed Feb 1st week", address: "18-28 Saitozaki, Higashi Ward, Fukuoka 811-0321", transport: "JR Kashii Line to Uminonakamichi Station (5 min walk) | Ferry from Hakata Port | Bus: W1 from Tenjin | Taxi: ¥5,000", zone: "Uminonakamichi" },
            { activity: "Shop at Tenjin Underground Shopping Mall", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 8:00 PM (some until 9:00 PM)", address: "Tenjin Underground Mall, Chuo Ward, Fukuoka 810-0001", transport: "Subway Kuko Line to Tenjin Station (direct access) | Nishitetsu Tenjin Station | Bus: multiple to Tenjin | Taxi: ¥1,200", zone: "Tenjin" },
            { activity: "Visit Kyushu National Museum (Dazaifu)", time: "1:30 PM - 4:30 PM", hours: "Open 9:30 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "4-7-2 Ishizaka, Dazaifu, Fukuoka 818-0118", transport: "Nishitetsu to Dazaifu Station, then bus or 10 min walk uphill | Taxi: ¥5,500 from Hakata", zone: "Dazaifu" },
            { activity: "Explore Marinoa City outlet mall", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 9:00 PM, restaurants 11:00 AM - 11:00 PM", address: "2-12-30 Odo, Nishi Ward, Fukuoka 819-0001", transport: "Bus: 303, 312 from Hakata or Tenjin to Marinoa City | Taxi: ¥3,500 from Hakata", zone: "Odo" }
        ],
        evening: [
            { activity: "Dinner at Nakasu yatai (street food stalls)", time: "6:00 PM - 9:00 PM", hours: "Yatai open 6:00 PM - 2:00 AM (some from 5:00 PM)", address: "Along Nakasu island and river, Hakata Ward, Fukuoka 810-0801", transport: "Subway Kuko Line to Nakasu-Kawabata Station (Exit 5, 3 min walk) | Taxi: ¥800 from Hakata Station", zone: "Nakasu" },
            { activity: "Hakata ramen crawl", time: "7:00 PM - 9:30 PM", hours: "Most ramen shops 11:00 AM - 2:00 AM, some 24hrs", address: "Various locations in Hakata and Tenjin (Ramen Stadium at Canal City)", transport: "Subway to Gion, Nakasu-Kawabata, or Tenjin | Walking between shops | Taxi: ¥800-1,500", zone: "Hakata/Tenjin" },
            { activity: "Night view from Fukuoka Tower observation deck", time: "7:00 PM - 9:00 PM", hours: "Open until 10:00 PM (last entry 9:30 PM)", address: "2-3-26 Momochihama, Sawara Ward, Fukuoka 814-0001", transport: "Bus: 302, 306 from Hakata/Tenjin | Subway to Nishijin + bus | Taxi: ¥2,500 from Hakata", zone: "Momochi" },
            { activity: "Bar hopping in Oyafuko-dori Street", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM (some until 5:00 AM)", address: "Oyafuko-dori, Chuo Ward, Fukuoka 810-0041", transport: "Subway Kuko Line to Tenjin Station (Exit 1, 5 min walk) | Nishitetsu Fukuoka (Tenjin) | Taxi: ¥1,200 from Hakata", zone: "Tenjin" },
            { activity: "Evening at Kawabata Shopping Arcade", time: "6:00 PM - 9:00 PM", hours: "Shops 10:00 AM - 7:00 PM, restaurants until 10:00 PM", address: "Kamikawabatamachi, Hakata Ward, Fukuoka 812-0026", transport: "Subway Kuko Line to Nakasu-Kawabata Station (Exit 3) | Taxi: ¥900 from Hakata Station", zone: "Hakata" },
            { activity: "Live music at Tenjin jazz bars", time: "8:00 PM - 11:00 PM", hours: "Venues open 7:00 PM - 2:00 AM, shows 8:30 PM & 10:30 PM", address: "Various venues around Tenjin (e.g., Jazz Live Kukan)", transport: "Subway to Tenjin Station | Nishitetsu Fukuoka (Tenjin) | Walking area | Taxi: ¥1,200 from Hakata", zone: "Tenjin" },
            { activity: "Motsunabe (offal hot pot) dinner", time: "6:30 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM, reservation recommended", address: "Various locations in Hakata and Nakasu", transport: "Subway to Gion or Nakasu-Kawabata | Taxi: ¥800-1,000 from Hakata Station", zone: "Hakata/Nakasu" }
        ]
    },
    "Yokohama": {
        morning: [
            { activity: "Morning at Sankeien Garden", time: "8:00 AM - 11:00 AM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM)", address: "58-1 Honmoku Sannotani, Naka Ward, Yokohama 231-0824", transport: "JR Negishi Line to Negishi Station, then bus 58, 99, 101 to Honmoku (10 min) | Taxi: ¥3,000 from Yokohama Station", zone: "Honmoku" },
            { activity: "Visit Yokohama Chinatown morning markets", time: "9:00 AM - 12:00 PM", hours: "Most shops 10:00 AM - 9:00 PM, restaurants from 11:00 AM", address: "Yamashitacho, Naka Ward, Yokohama 231-0023", transport: "Minato Mirai Line to Motomachi-Chukagai Station (Exit 1, 1 min) | JR to Ishikawacho (5 min walk) | Taxi: ¥2,000", zone: "Chinatown" },
            { activity: "Explore Yamashita Park and harbor view", time: "8:00 AM - 11:00 AM", hours: "Park open 24 hours", address: "279 Yamashitacho, Naka Ward, Yokohama 231-0023", transport: "Minato Mirai Line to Motomachi-Chukagai Station (Exit 4, 3 min) | JR to Kannai (15 min walk) | Taxi: ¥1,800", zone: "Yamashita" },
            { activity: "Visit Cup Noodles Museum", time: "10:00 AM - 12:00 PM", hours: "Open 10:00 AM - 6:00 PM (last entry 5:00 PM), closed Tue & year-end", address: "2-3-4 Shinko, Naka Ward, Yokohama 231-0001", transport: "Minato Mirai Line to Minatomirai Station (Exit 8 min walk) | JR to Sakuragicho (12 min walk) | Taxi: ¥1,500", zone: "Minato Mirai" },
            { activity: "Morning at Yokohama Red Brick Warehouse", time: "9:00 AM - 12:00 PM", hours: "Shops 11:00 AM - 8:00 PM, building exterior 24hrs", address: "1-1 Shinko, Naka Ward, Yokohama 231-0001", transport: "Minato Mirai Line to Bashamichi or Nihon-odori Station (6 min walk) | JR to Sakuragicho (15 min walk) | Taxi: ¥1,500", zone: "Minato Mirai" },
            { activity: "Visit Hikawa Maru ship museum", time: "9:00 AM - 11:00 AM", hours: "Open 10:00 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "Yamashita Park, Naka Ward, Yokohama 231-0023", transport: "Minato Mirai Line to Motomachi-Chukagai (Exit 4, 5 min to ship) | JR to Ishikawacho | Taxi: ¥1,800", zone: "Yamashita" },
            { activity: "Explore Motomachi Shopping Street", time: "10:00 AM - 12:00 PM", hours: "Most shops 11:00 AM - 7:00 PM, closed Mon (varies)", address: "Motomachi, Naka Ward, Yokohama 231-0861", transport: "Minato Mirai Line to Motomachi-Chukagai Station (Exit 5, immediate) | JR to Ishikawacho (5 min walk) | Taxi: ¥2,000", zone: "Motomachi" }
        ],
        afternoon: [
            { activity: "Lunch and shopping at Minato Mirai 21", time: "12:00 PM - 3:00 PM", hours: "Malls 11:00 AM - 8:00 PM, restaurants to 10:00 PM", address: "Minato Mirai 21, Nishi Ward, Yokohama 220-0012", transport: "Minato Mirai Line to Minatomirai Station (direct) | JR to Sakuragicho (8 min walk) | Taxi: ¥1,200 from Yokohama Station", zone: "Minato Mirai" },
            { activity: "Visit Yokohama Landmark Tower observation deck", time: "2:00 PM - 4:00 PM", hours: "Open 10:00 AM - 9:00 PM (Sat to 10:00 PM, last entry 30 min before)", address: "2-2-1 Minatomirai, Nishi Ward, Yokohama 220-0012 (69F)", transport: "Minato Mirai Line to Minatomirai Station (direct connection) | JR to Sakuragicho (5 min walk) | Taxi: ¥1,200", zone: "Minato Mirai" },
            { activity: "Explore Yokohama Cosmo World amusement park", time: "1:00 PM - 5:00 PM", hours: "Open 11:00 AM - 10:00 PM (Sat/Sun from 11:00 AM), closed Thu", address: "2-8-1 Shinko, Naka Ward, Yokohama 231-0001", transport: "Minato Mirai Line to Minatomirai Station (Exit 2, 2 min) | JR to Sakuragicho (10 min walk) | Taxi: ¥1,500", zone: "Minato Mirai" },
            { activity: "Visit Yokohama Museum of Art", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 6:00 PM (last entry 5:30 PM), closed Thu", address: "3-4-1 Minatomirai, Nishi Ward, Yokohama 220-0012", transport: "Minato Mirai Line to Minatomirai Station (Exit 3, 3 min) | JR to Sakuragicho (10 min walk) | Taxi: ¥1,300", zone: "Minato Mirai" },
            { activity: "Afternoon at Kirin Yokohama Beer Village", time: "2:00 PM - 4:00 PM", hours: "Tours 10:00 AM - 5:00 PM, reservation recommended, closed Mon", address: "1-17-1 Namamugi, Tsurumi Ward, Yokohama 230-8628", transport: "Keikyu Main Line to Namamugi Station (10 min walk) | Free shuttle from Yokohama Station (Thur-Sun) | Taxi: ¥4,000", zone: "Tsurumi" },
            { activity: "Shop at Queen's Square Yokohama", time: "2:00 PM - 5:00 PM", hours: "Shops 11:00 AM - 8:00 PM, restaurants 11:00 AM - 11:00 PM", address: "2-3 Minatomirai, Nishi Ward, Yokohama 220-0012", transport: "Minato Mirai Line to Minatomirai Station (direct connection) | JR to Sakuragicho (7 min walk) | Taxi: ¥1,200", zone: "Minato Mirai" },
            { activity: "Visit Yokohama Marine Tower", time: "2:00 PM - 5:00 PM", hours: "Open 10:00 AM - 10:00 PM (last entry 9:30 PM)", address: "15 Yamashitacho, Naka Ward, Yokohama 231-0023", transport: "Minato Mirai Line to Motomachi-Chukagai Station (Exit 4, 1 min) | JR to Ishikawacho (10 min walk) | Taxi: ¥1,800", zone: "Yamashita" }
        ],
        evening: [
            { activity: "Dinner at Yokohama Chinatown", time: "6:00 PM - 9:00 PM", hours: "Restaurants 11:00 AM - 10:00 PM (some until 11:00 PM)", address: "Yamashitacho, Naka Ward, Yokohama 231-0023", transport: "Minato Mirai Line to Motomachi-Chukagai Station (Exit 1) | JR to Ishikawacho (5 min walk) | Taxi: ¥2,000", zone: "Chinatown" },
            { activity: "Night view from Yokohama Landmark Tower", time: "7:00 PM - 9:00 PM", hours: "Open until 9:00 PM (Sat to 10:00 PM)", address: "2-2-1 Minatomirai, Nishi Ward, Yokohama 220-0012 (69F)", transport: "Minato Mirai Line to Minatomirai Station (direct) | JR to Sakuragicho (5 min walk) | Taxi: ¥1,200", zone: "Minato Mirai" },
            { activity: "Evening harbor cruise", time: "6:30 PM - 8:30 PM", hours: "Cruises depart 5:00 PM, 6:00 PM, 7:00 PM, varies by season", address: "Departs from Yamashita Park Pier, Naka Ward", transport: "Minato Mirai Line to Motomachi-Chukagai (Exit 4, 3 min to pier) | JR to Kannai (15 min walk) | Taxi: ¥1,800", zone: "Yamashita" },
            { activity: "Bar hopping in Noge district", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM, traditional yokocho atmosphere", address: "Noge-cho, Naka Ward, Yokohama 231-0064", transport: "JR Negishi Line to Hinodecho Station (Exit 1, 3 min) | Keikyu to Hinodecho | Blue Line to Kannai (10 min walk) | Taxi: ¥1,500", zone: "Noge" },
            { activity: "Minato Mirai night illumination walk", time: "7:00 PM - 9:00 PM", hours: "Illumination all evening, buildings until 10:00 PM", address: "Minato Mirai 21 waterfront area", transport: "Minato Mirai Line to Minatomirai Station | JR to Sakuragicho | Walking area | Taxi: ¥1,200-1,500", zone: "Minato Mirai" },
            { activity: "Ramen Museum visit and dinner", time: "6:00 PM - 9:00 PM", hours: "Open 11:00 AM - 10:00 PM (last entry 9:30 PM), some Mon closed", address: "2-14-21 Shin-Yokohama, Kohoku Ward, Yokohama 222-0033", transport: "JR Yokohama Line or Shinkansen to Shin-Yokohama Station (10 min walk) | Blue Line to Shin-Yokohama (8 min walk) | Taxi: ¥5,000", zone: "Shin-Yokohama" },
            { activity: "Jazz live at Yokohama clubs", time: "8:00 PM - 11:00 PM", hours: "Shows 8:00 PM & 10:00 PM, venues open 7:00 PM - midnight", address: "Various in Motomachi/Kannai (e.g., Motion Blue Yokohama)", transport: "Minato Mirai Line or JR to various stations | Taxi: ¥1,500-2,500 depending on location", zone: "Motomachi/Kannai" }
        ]
    },
    "Sapporo": {
        morning: [
            { activity: "Visit Sapporo Clock Tower", time: "8:45 AM - 10:30 AM", hours: "Open 8:45 AM - 5:10 PM (last entry 5:00 PM), closed Mon & Dec 29-Jan 3", address: "Kita 1-jo Nishi 2-chome, Chuo Ward, Sapporo 060-0001", transport: "Subway Namboku/Toho Line to Sapporo Station (South Exit, 10 min walk) | JR Sapporo Station | Taxi: ¥700", zone: "Central Sapporo" },
            { activity: "Morning walk through Odori Park", time: "7:00 AM - 10:00 AM", hours: "Park open 24 hours, TV Tower 9:00 AM - 10:00 PM", address: "Odori Nishi 1-12, Chuo Ward, Sapporo 060-0042", transport: "Subway Namboku/Toho/Tozai Line to Odori Station (exits along park) | 15 min walk from JR Sapporo | Taxi: ¥800", zone: "Odori" },
            { activity: "Visit Hokkaido Shrine", time: "7:00 AM - 10:00 AM", hours: "Open daily 6:00 AM - 5:00 PM (Nov-Mar until 4:00 PM)", address: "474 Miyagaoka, Chuo Ward, Sapporo 064-0959", transport: "Subway Tozai Line to Maruyama-koen Station (Exit 2, 15 min walk through park) | Bus: 210, 212 | Taxi: ¥1,800", zone: "Maruyama" },
            { activity: "Morning at Sapporo Central Wholesale Market", time: "6:00 AM - 9:00 AM", hours: "Market 6:00 AM - 5:00 PM, restaurants 6:00 AM - 3:00 PM, closed Sun & Wed", address: "Nijo Nishi 1-chome, Chuo Ward, Sapporo 060-0012", transport: "Subway Tozai Line to Nijuyon-ken Station (Exit 1, 15 min walk) | JR Bus Curb Line from Sapporo | Taxi: ¥1,500", zone: "Nijo Market Area" },
            { activity: "Explore Maruyama Park and Zoo", time: "8:30 AM - 11:30 AM", hours: "Zoo 9:30 AM - 4:30 PM (Nov-Feb to 4:00 PM), closed 2nd/4th Wed", address: "3-1 Miyagaoka, Chuo Ward, Sapporo 064-0959", transport: "Subway Tozai Line to Maruyama-koen Station (Exit 6, 15 min walk) | Bus: 210, 212 to Dobutsuen-mae | Taxi: ¥1,800", zone: "Maruyama" },
            { activity: "Tour Shiroi Koibito Park (chocolate factory)", time: "9:00 AM - 11:30 AM", hours: "Open 9:00 AM - 6:00 PM (last entry 5:00 PM), closed year-end", address: "2-11-36 Miyanosawa Nijo, Nishi Ward, Sapporo 063-0052", transport: "Subway Tozai Line to Miyanosawa Station (Exit 5, 7 min walk) | Bus: JR55 from Sapporo | Taxi: ¥3,000 from center", zone: "Nishi Ward" },
            { activity: "Visit Sapporo Beer Museum and garden", time: "9:00 AM - 11:30 AM", hours: "Museum 11:00 AM - 6:00 PM (closed Mon), Beer Garden 11:30 AM - 10:00 PM", address: "Kita 7-jo Higashi 9-1-1, Higashi Ward, Sapporo 065-8633", transport: "Loop bus (Sapporo Factory Line) from Sapporo | Subway Toho Line to Higashi-kuyakusho-mae (10 min walk) | Taxi: ¥1,200", zone: "Higashi Ward" }
        ],
        afternoon: [
            { activity: "Shop at Tanukikoji Shopping Arcade", time: "1:00 PM - 4:00 PM", hours: "Most shops 10:00 AM - 8:00 PM daily", address: "Tanukikoji 1-7, Chuo Ward, Sapporo 060-0063", transport: "Subway Namboku Line to Susukino Station (Exit 1-4, immediate) | Tozai Line to Odori (3 min walk) | Taxi: ¥800", zone: "Tanukikoji" },
            { activity: "Afternoon at Moerenuma Park (Isamu Noguchi design)", time: "1:00 PM - 4:00 PM", hours: "Park 7:00 AM - 10:00 PM, facilities 9:00 AM - 5:00 PM, some closed Mon", address: "1-1 Moerenuma Koen, Higashi Ward, Sapporo 007-0011", transport: "Subway Toho Line to Kanjodori-Higashi, then bus 69/79 to Moerenuma-koen-higashiguchi | Taxi: ¥2,500", zone: "Higashi Ward" },
            { activity: "Visit Historical Village of Hokkaido", time: "1:00 PM - 4:00 PM", hours: "Open 9:00 AM - 5:00 PM (May-Sep), 9:00 AM - 4:30 PM (Oct-Apr), closed Mon (Nov-Apr)", address: "50-1 Konopporo, Atsubetsu Ward, Sapporo 004-0006", transport: "JR Shin-Sapporo Station, then JR bus Newtown Line (Kaitaku-no-mura) | Taxi: ¥4,000 from city center", zone: "Atsubetsu" },
            { activity: "Shopping at Sapporo Factory mall", time: "2:00 PM - 5:00 PM", hours: "Shopping 10:00 AM - 8:00 PM, restaurants 11:00 AM - 10:00 PM", address: "Kita 2-jo Higashi 4-chome, Chuo Ward, Sapporo 060-0032", transport: "Subway Tozai Line to Bus Center-mae Station (Exit 1, 8 min walk) | Loop bus from Sapporo | Taxi: ¥900", zone: "Central Sapporo" },
            { activity: "Visit Hokkaido Museum of Modern Art", time: "1:30 PM - 4:00 PM", hours: "Open 9:30 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "Kita 1-jo Nishi 17-chome, Chuo Ward, Sapporo 060-0001", transport: "Subway Tozai Line to Nishi-Juhatchome Station (Exit 4, 5 min walk) | Bus: 11 from Sapporo | Taxi: ¥1,200", zone: "Central Sapporo" },
            { activity: "Afternoon at Sapporo TV Tower observation deck", time: "2:00 PM - 4:00 PM", hours: "Open 9:00 AM - 10:00 PM (last entry 9:50 PM)", address: "Odori Nishi 1, Chuo Ward, Sapporo 060-0042", transport: "Subway Namboku/Toho Line to Odori Station (Exit 27, 1 min) | 15 min walk from JR Sapporo | Taxi: ¥800", zone: "Odori" },
            { activity: "Explore Susukino entertainment district", time: "2:00 PM - 5:00 PM", hours: "Shops/cafes 11:00 AM - 10:00 PM, nightlife starts 6:00 PM", address: "Susukino, Minami 4-5 jo, Chuo Ward, Sapporo 064-0805", transport: "Subway Namboku Line to Susukino Station (multiple exits) | 5 min walk from Odori | Taxi: ¥600", zone: "Susukino" }
        ],
        evening: [
            { activity: "Dinner at Susukino (seafood, ramen, jingisukan)", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM, some 24 hours", address: "Susukino district, Minami 4-5 jo, Chuo Ward, Sapporo", transport: "Subway Namboku Line to Susukino Station (all exits) | 5 min walk from Odori | Taxi: ¥600 from Sapporo Station", zone: "Susukino" },
            { activity: "Sapporo ramen alley crawl (Ganso Ramen Yokocho)", time: "7:00 PM - 9:30 PM", hours: "Most shops 11:00 AM - 3:00 AM", address: "Minami 5-jo Nishi 3-chome, Chuo Ward, Sapporo 064-0805", transport: "Subway Namboku Line to Susukino Station (Exit 3, 3 min walk) | Taxi: ¥700 from Sapporo Station", zone: "Susukino" },
            { activity: "Mount Moiwa night view (Japan's best three night views)", time: "7:00 PM - 9:00 PM", hours: "Ropeway last up 9:30 PM (Apr-Nov), 9:00 PM (Dec-Mar)", address: "Mount Moiwa Ropeway, Fushimi 5-chome, Chuo Ward, Sapporo 064-0942", transport: "Streetcar to Ropeway-Iriguchi, then free shuttle | Bus: 南4 from Susukino | Taxi: ¥2,000 from Susukino", zone: "Mount Moiwa" },
            { activity: "Night view from JR Tower Observatory T38", time: "7:00 PM - 9:00 PM", hours: "Open 10:00 AM - 11:00 PM (last entry 10:30 PM)", address: "JR Tower East 38F, Kita 5-jo Nishi 2-chome, Chuo Ward, Sapporo 060-0005", transport: "Directly above JR Sapporo Station (South Exit, elevator to 6F then 38F) | No taxi needed", zone: "Sapporo Station" },
            { activity: "Bar hopping in Susukino", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 3:00 AM (some until 5:00 AM)", address: "Susukino entertainment district, Chuo Ward", transport: "Subway Namboku Line to Susukino Station | Walking area | Taxi: ¥600-800 from Sapporo Station", zone: "Susukino" },
            { activity: "Hokkaido cuisine dinner (crab, uni, jingisukan)", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM, reservation recommended", address: "Various locations in Susukino/Odori area", transport: "Subway to Susukino or Odori Station | Walking between restaurants | Taxi: ¥600-1,000", zone: "Susukino/Odori" },
            { activity: "Sapporo Snow Festival visit (Feb)", time: "6:00 PM - 9:00 PM", hours: "Festival early Feb, illuminations until 10:00 PM", address: "Odori Park and Susukino sites", transport: "Subway to Odori or Susukino Station | Walking festival route | Taxi: ¥600-800 between sites", zone: "Odori/Susukino" }
        ]
    },
    "Kobe": {
        morning: [
            { activity: "Visit Ikuta Shrine", time: "8:00 AM - 10:00 AM", hours: "Shrine grounds 7:00 AM - 5:00 PM daily", address: "1-2-1 Shimoyamate-dori, Chuo Ward, Kobe 650-0011", transport: "JR/Hankyu/Hanshin to Sannomiya Station (North Exit, 10 min walk) | City Loop Bus to Ikuta Jinja-mae | Taxi: ¥800", zone: "Sannomiya" },
            { activity: "Morning at Nunobiki Herb Garden (ropeway)", time: "9:00 AM - 11:30 AM", hours: "Ropeway & Garden 10:00 AM - 5:00 PM (Mar-Nov to 8:30 PM), closed in bad weather", address: "1-4-3 Kitano-cho, Chuo Ward, Kobe 650-0002", transport: "JR/Subway to Shin-Kobe Station (Ropeway adjacent) | City Loop Bus to Shin-Kobe | Taxi: ¥1,000 from Sannomiya", zone: "Kitano/Shin-Kobe" },
            { activity: "Explore Kitano-cho (Western-style houses)", time: "8:30 AM - 11:30 AM", hours: "Most houses 9:00 AM - 6:00 PM (winter to 5:00 PM), some closed Tue/Wed", address: "Kitano-cho, Chuo Ward, Kobe 650-0002", transport: "JR/Hankyu/Hanshin to Sannomiya, then City Loop Bus to Kitanozaka/Ijinkan-mae | 15 min walk uphill | Taxi: ¥900", zone: "Kitano" },
            { activity: "Visit Kobe Port Tower", time: "9:00 AM - 11:00 AM", hours: "Open 9:00 AM - 9:00 PM (last entry 8:30 PM), extended hours in summer", address: "5-5 Hatobacho, Chuo Ward, Kobe 650-0042", transport: "JR/Subway to Motomachi Station (South Exit, 15 min walk) | City Loop Bus to Port Tower-mae | Taxi: ¥1,200", zone: "Harborland" },
            { activity: "Morning walk at Meriken Park", time: "7:00 AM - 10:00 AM", hours: "Park open 24 hours, museums from 10:00 AM", address: "Hatobacho, Chuo Ward, Kobe 650-0042", transport: "JR to Motomachi Station (15 min walk south) | City Loop Bus to Meriken Park | Taxi: ¥1,200 from Sannomiya", zone: "Harborland" },
            { activity: "Visit Kobe City Museum", time: "9:30 AM - 11:30 AM", hours: "Open 10:00 AM - 6:00 PM (last entry 5:30 PM), closed Mon", address: "24 Kyomachi, Chuo Ward, Kobe 650-0034", transport: "JR/Hankyu/Hanshin to Motomachi Station (South Exit, 10 min walk) | City Loop Bus to City Hall-mae | Taxi: ¥1,000", zone: "Kyomachi" },
            { activity: "Explore Nankinmachi (Kobe Chinatown)", time: "9:00 AM - 11:30 AM", hours: "Shops & restaurants 10:00 AM - 8:00 PM, varies by establishment", address: "Sakaemachi-dori, Chuo Ward, Kobe 650-0023", transport: "JR/Hankyu to Motomachi Station (South Exit, 5 min walk) | Subway Kaigan Line to Kyukyoryuchi-Daimarumaemae | Taxi: ¥900", zone: "Motomachi" }
        ],
        afternoon: [
            { activity: "Lunch at Kobe Harborland mosaic mall", time: "12:00 PM - 2:00 PM", hours: "Shopping 10:00 AM - 8:00 PM, restaurants 11:00 AM - 10:00 PM", address: "1-6-1 Higashikawasaki-cho, Chuo Ward, Kobe 650-0044", transport: "JR Kobe Station (South Exit, 8 min walk) | Subway Kaigan Line to Harborland | City Loop Bus | Taxi: ¥1,000", zone: "Harborland" },
            { activity: "Visit Rokko Mountain (cable car + view)", time: "1:00 PM - 5:00 PM", hours: "Rokko Cable Car 7:10 AM - 9:10 PM, Summit 10:00 AM - 9:00 PM", address: "Mount Rokko, Nada Ward, Kobe (access via Rokko Cable Shita Station)", transport: "Hankyu Kobe Line to Rokko, then bus 16 to cable car | JR to Rokkomichi + bus | Taxi: ¥5,000 from Sannomiya", zone: "Rokko Mountain" },
            { activity: "Shopping at Sannomiya Center Gai", time: "2:00 PM - 5:00 PM", hours: "Most shops 10:00 AM - 9:00 PM daily", address: "Sannomiya-cho, Chuo Ward, Kobe 650-0021", transport: "JR/Hankyu/Hanshin to Sannomiya Station (all exits) | Subway to Sannomiya | Taxi: ¥600-800 from other areas", zone: "Sannomiya" },
            { activity: "Visit Kobe Animal Kingdom", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 5:00 PM (Sat/Sun/holidays to 5:30 PM), closed Thu", address: "7-1-9 Minatojima Minamimachi, Chuo Ward, Kobe 650-0047", transport: "Port Liner from Sannomiya to Keisokukeien (14 min) | Direct from airport | Taxi: ¥3,000 from Sannomiya", zone: "Port Island" },
            { activity: "Tour Kobe Sake Brewery District (Nada)", time: "1:00 PM - 4:00 PM", hours: "Most breweries 10:00 AM - 5:00 PM, closed Mon (varies), tastings available", address: "Nada Ward sake breweries (Hakutsuru, Kiku-Masamune museums)", transport: "Hanshin Line to Uozaki or Mikage Station | JR to Nada or Sumiyoshi | Taxi: ¥2,500 from Sannomiya", zone: "Nada" },
            { activity: "Explore Suma Beach and temple", time: "2:00 PM - 5:00 PM", hours: "Beach open 24hrs, temple 8:00 AM - 5:00 PM", address: "Suma Beach, Suma Ward, Kobe (Suma-dera Temple: 1-2-1 Sumadera-cho)", transport: "JR Suma Station (South Exit, 10 min walk to beach) | Sanyo to Suma-dera | Taxi: ¥5,000 from Sannomiya", zone: "Suma" },
            { activity: "Visit Arima Onsen (hot spring town)", time: "1:00 PM - 5:00 PM", hours: "Public baths 8:00 AM - 10:00 PM, town accessible 24hrs", address: "Arima-cho, Kita Ward, Kobe 651-1401", transport: "Kobe Electric Railway to Arima-Onsen Station | Express bus from Sannomiya (45 min) | Taxi: ¥8,000", zone: "Arima" }
        ],
        evening: [
            { activity: "Kobe beef dinner experience", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 10:00 PM, reservation highly recommended", address: "Various in Sannomiya/Kitano (e.g., Mouriya, Steakland)", transport: "JR/Hankyu/Hanshin to Sannomiya Station | Walking distance in city center | Taxi: ¥800-1,200", zone: "Sannomiya/Kitano" },
            { activity: "Night view from Rokko Garden Terrace", time: "6:30 PM - 9:00 PM", hours: "Open until 9:00 PM (summer to 9:30 PM), last cable car 9:10 PM", address: "Mount Rokko Garden Terrace, Nada Ward, Kobe", transport: "Hankyu to Rokko + bus 16 to cable car, then Rokko cable + bus | Taxi: ¥6,000 from Sannomiya (to summit)", zone: "Rokko Mountain" },
            { activity: "Evening stroll at Kobe Harborland", time: "7:00 PM - 9:00 PM", hours: "Harborland open until 10:00 PM, illuminations all evening", address: "Harborland area, Chuo Ward, Kobe", transport: "JR Kobe Station (South Exit, 8 min walk) | Subway Kaigan Line to Harborland | City Loop Bus | Taxi: ¥1,000", zone: "Harborland" },
            { activity: "Bar hopping in Sannomiya Ikuta Road", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM (some until 5:00 AM)", address: "Ikuta Road, around Sannomiya Station, Chuo Ward", transport: "JR/Hankyu/Hanshin to Sannomiya Station | Walking area | Taxi: ¥700-1,000 depending on start", zone: "Sannomiya" },
            { activity: "Mosaic ferris wheel ride at night", time: "7:00 PM - 9:00 PM", hours: "Open until 10:00 PM (Fri/Sat to 11:00 PM)", address: "Umie Mosaic, 1-6-1 Higashikawasaki-cho, Chuo Ward, Kobe", transport: "JR Kobe Station (South Exit, 10 min walk) | Subway to Harborland | City Loop Bus | Taxi: ¥1,000", zone: "Harborland" },
            { activity: "Jazz live at Sone Club (historic venue)", time: "8:00 PM - 11:00 PM", hours: "Shows typically 7:30 PM & 9:30 PM, open 6:00 PM - midnight", address: "3-3-2 Kitanagasa-dori, Chuo Ward, Kobe 650-0012", transport: "JR/Hankyu/Hanshin to Sannomiya (North Exit, 5 min walk) | City Loop Bus to Sannomiya | Taxi: ¥700", zone: "Sannomiya" },
            { activity: "Night illumination at Kobe Luminarie (Dec)", time: "6:00 PM - 9:00 PM", hours: "Event early-mid Dec, 6:00 PM - 10:00 PM (last entry 9:30 PM)", address: "From Motomachi to Higashi Yuenchi Park", transport: "JR/Hankyu to Motomachi Station | Follow crowds | Taxi not recommended (crowded)", zone: "Motomachi" }
        ]
    },
    "Nagoya": {
        morning: [
            { activity: "Visit Nagoya Castle", time: "8:30 AM - 11:00 AM", hours: "Open 9:00 AM - 4:30 PM (last entry), closed Dec 29-Jan 1", address: "1-1 Honmaru, Naka Ward, Nagoya 460-0031", transport: "Subway Meijo Line to Shiyakusho Station (Exit 7, 5 min walk) | Bus: Nagoya Sightseeing Route Bus (Me-guru) | Taxi: ¥1,500", zone: "Naka Ward" },
            { activity: "Explore Atsuta Shrine", time: "8:00 AM - 11:00 AM", hours: "Shrine grounds 24hrs, Treasure Hall 9:00 AM - 4:30 PM (closed last Wed/Thu)", address: "1-1-1 Jingu, Atsuta Ward, Nagoya 456-8585", transport: "Meitetsu Nagoya Hon Line to Jingu-mae Station (Exit 2, 3 min walk) | Subway Meijo Line to Jingu-Nishi (7 min walk) | Taxi: ¥2,500", zone: "Atsuta" },
            { activity: "Morning at Osu Shopping District and Kannon Temple", time: "9:00 AM - 12:00 PM", hours: "Temple 24hrs, shops 10:00 AM - 7:00 PM (varies)", address: "Osu, Naka Ward, Nagoya 460-0011", transport: "Subway Tsurumai Line to Osu Kannon Station (Exit 2, immediate) | Meijo Line to Kamimaezu (5 min walk) | Taxi: ¥1,200", zone: "Osu" },
            { activity: "Visit Toyota Commemorative Museum of Industry", time: "9:30 AM - 11:30 AM", hours: "Open 9:30 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "4-1-35 Noritakeshinmachi, Nishi Ward, Nagoya 451-0051", transport: "Meitetsu Seto Line to Sakomizu Station (3 min walk) | Me-guru Bus to Toyota-Sangyo-Gijutsukan | Taxi: ¥2,000", zone: "Nishi Ward" },
            { activity: "Morning at Nagoya City Science Museum (planetarium)", time: "9:30 AM - 11:30 AM", hours: "Open 9:30 AM - 5:00 PM (last entry 4:30 PM), closed Mon & 3rd Fri", address: "2-17-1 Sakae, Naka Ward, Nagoya 460-0008", transport: "Subway Higashiyama/Tsurumai Line to Fushimi Station (Exit 5, 10 min walk) | Meijo Line to Yaba-cho (5 min) | Taxi: ¥1,000", zone: "Sakae" },
            { activity: "Visit Tokugawa Art Museum and Garden", time: "9:00 AM - 11:30 AM", hours: "Museum 10:00 AM - 5:00 PM (last entry 4:30 PM), closed Mon", address: "1017 Tokugawa-cho, Higashi Ward, Nagoya 461-0023", transport: "JR Chuo Line to Ozone Station (South Exit, 10 min walk) | Bus: Nagoya Sightseeing Bus (Me-guru) | Taxi: ¥2,500", zone: "Higashi Ward" },
            { activity: "Explore Noritake Garden (pottery museum)", time: "9:00 AM - 11:30 AM", hours: "Open 10:00 AM - 5:00 PM (craft center), closed Mon", address: "3-1-36 Noritake-Shinmachi, Nishi Ward, Nagoya 451-8501", transport: "JR/Meitetsu to Nagoya Station (Taiko-dori Exit, 15 min walk) | Subway Higashiyama Line to Kamejima (5 min) | Taxi: ¥1,500", zone: "Noritake" }
        ],
        afternoon: [
            { activity: "Shop at Sakae district and Oasis 21", time: "1:00 PM - 4:00 PM", hours: "Shops 10:00 AM - 9:00 PM, Oasis 21 open 24hrs (shops vary)", address: "Sakae, Naka Ward, Nagoya 460-0008", transport: "Subway Higashiyama/Meijo Line to Sakae Station (multiple exits) | Bus: various to Sakae | Taxi: ¥1,000 from station", zone: "Sakae" },
            { activity: "Visit Port of Nagoya Public Aquarium", time: "1:00 PM - 4:00 PM", hours: "Open 9:30 AM - 5:30 PM (Jul-Sep to 8:00 PM), closed Mon (except holidays)", address: "1-3 Minato-machi, Minato Ward, Nagoya 455-0033", transport: "Subway Meiko Line to Nagoya-ko Station (Exit 3, 5 min walk) | Bus: to Nagoya Aquarium | Taxi: ¥4,000", zone: "Port" },
            { activity: "Afternoon at SCMAGLEV and Railway Park", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 5:30 PM (last entry 5:00 PM), closed Tue", address: "3-2-2 Kinjo-futo, Minato Ward, Nagoya 455-0848", transport: "Aonami Line from Nagoya Station to Kinjo-Futo Station (2 min walk) | Taxi: ¥4,500 from Nagoya Station", zone: "Kinjo" },
            { activity: "Explore Nagoya TV Tower and Hisaya-odori Park", time: "2:00 PM - 4:30 PM", hours: "Tower 10:00 AM - 10:00 PM (last entry 9:40 PM), park 24hrs", address: "3-6-15 Nishiki, Naka Ward, Nagoya 460-0003", transport: "Subway Higashiyama/Meijo Line to Sakae Station (Exit 4, 3 min walk) | Meijo Line to Hisaya-odori | Taxi: ¥1,000", zone: "Sakae" },
            { activity: "Visit Nagoya City Art Museum", time: "1:30 PM - 4:00 PM", hours: "Open 9:30 AM - 5:00 PM (Fri to 8:00 PM, last entry 30 min before), closed Mon", address: "2-17-25 Sakae, Naka Ward, Nagoya 460-0008", transport: "Subway Higashiyama/Tsurumai Line to Fushimi Station (Exit 5, 8 min walk) | Meijo Line to Yaba-cho | Taxi: ¥1,000", zone: "Sakae" },
            { activity: "Shopping at JR Central Towers and Midland Square", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 9:00 PM, restaurants 11:00 AM - 11:00 PM", address: "Above/near Nagoya Station", transport: "JR/Meitetsu/Kintetsu/Subway to Nagoya Station (direct connection to both) | Taxi: Not needed from station", zone: "Nagoya Station" },
            { activity: "Tour Arimatsu Tie-Dye Museum", time: "2:00 PM - 4:00 PM", hours: "Open 9:30 AM - 5:00 PM, closed Wed", address: "3008 Arimatsu, Midori Ward, Nagoya 458-0924", transport: "Meitetsu Nagoya Line to Arimatsu Station (10 min walk) | Bus: from Nagoya Station | Taxi: ¥6,000", zone: "Arimatsu" }
        ],
        evening: [
            { activity: "Dinner at Sakae (miso katsu, hitsumabushi, tebasaki)", time: "6:00 PM - 9:00 PM", hours: "Restaurants 5:00 PM - 11:00 PM", address: "Sakae dining district, Naka Ward, Nagoya", transport: "Subway to Sakae Station | Walking dining area | Taxi: ¥1,000-1,500 from Nagoya Station", zone: "Sakae" },
            { activity: "Night view from Midland Square Sky Promenade", time: "7:00 PM - 9:00 PM", hours: "Open 11:00 AM - 10:00 PM (last entry 9:30 PM)", address: "4-7-1 Meieki, Nakamura Ward, Nagoya 450-6001 (44-46F)", transport: "JR/Meitetsu to Nagoya Station (direct connection via underground) | Taxi: Not needed", zone: "Nagoya Station" },
            { activity: "Bar hopping in Sakae/Nishiki district", time: "8:00 PM - 11:00 PM", hours: "Bars 6:00 PM - 2:00 AM (some until 5:00 AM)", address: "Nishiki, Naka Ward, Nagoya 460-0003", transport: "Subway Higashiyama/Meijo Line to Sakae Station | Walking area | Taxi: ¥1,000 from Nagoya Station", zone: "Sakae" },
            { activity: "Oasis 21 night illumination", time: "7:00 PM - 9:00 PM", hours: "Illuminations dusk to 10:00 PM", address: "1-11-1 Higashisakura, Higashi Ward, Nagoya 461-0005", transport: "Subway to Sakae Station (Exit 14, direct connection) | Bus: various to Sakae | Taxi: ¥1,000", zone: "Sakae" },
            { activity: "Izakaya hopping in Meieki area", time: "7:00 PM - 10:00 PM", hours: "Izakayas 5:00 PM - midnight", address: "Around Nagoya Station, Nakamura/Nishi Ward", transport: "JR/Meitetsu/Kintetsu to Nagoya Station | Underground shopping area | Taxi: ¥800-1,200", zone: "Nagoya Station" },
            { activity: "Live music at Jazz clubs in Sakae", time: "8:00 PM - 11:00 PM", hours: "Shows 8:00 PM & 10:00 PM, venues open 7:00 PM - midnight", address: "Various in Sakae (e.g., JazzIn Lovely)", transport: "Subway to Sakae Station | Walking between venues | Taxi: ¥1,000-1,500", zone: "Sakae" },
            { activity: "Nagoya TV Tower observation deck at night", time: "7:00 PM - 9:00 PM", hours: "Open until 10:00 PM (last entry 9:40 PM)", address: "3-6-15 Nishiki, Naka Ward, Nagoya 460-0003", transport: "Subway to Sakae Station (Exit 4, 3 min walk) | Meijo Line to Hisaya-odori | Taxi: ¥1,000", zone: "Sakae" }
        ]
    },
    "Kamakura": {
        morning: [
            { activity: "Visit Great Buddha (Kotoku-in Temple)", time: "8:00 AM - 10:30 AM", hours: "Open daily 8:00 AM - 5:30 PM (Oct-Mar to 5:00 PM)", address: "4-2-28 Hase, Kamakura, Kanagawa 248-0016", transport: "Enoden Line from Kamakura to Hase Station (7 min walk) | Bus: from Kamakura Station to Daibutsu-mae | Taxi: ¥1,200", zone: "Hase" },
            { activity: "Explore Hase-dera Temple (hydrangeas Jun-Jul)", time: "8:00 AM - 11:00 AM", hours: "Open 8:00 AM - 5:00 PM (Oct-Feb 5:30 PM, Mar 5:00 PM)", address: "3-11-2 Hase, Kamakura, Kanagawa 248-0016", transport: "Enoden Line to Hase Station (5 min walk uphill) | Bus: to Hase Kannon | Taxi: ¥1,000 from Kamakura Station", zone: "Hase" },
            { activity: "Morning at Tsurugaoka Hachimangu Shrine", time: "8:00 AM - 11:00 AM", hours: "Shrine 5:00 AM - 9:00 PM, Museum 9:00 AM - 4:30 PM (closed Mon)", address: "2-1-31 Yukinoshita, Kamakura, Kanagawa 248-8588", transport: "JR Yokosuka Line to Kamakura Station (East Exit, 10 min walk up Wakamiya-oji) | Bus: various | Taxi: ¥800", zone: "Central Kamakura" },
            { activity: "Visit Kencho-ji Temple (Zen headquarters)", time: "8:30 AM - 11:00 AM", hours: "Open 8:30 AM - 4:30 PM", address: "8 Yamanouchi, Kamakura, Kanagawa 247-0062", transport: "JR Kita-Kamakura Station (Exit, 15 min walk) | Bus: from Kamakura to Kencho-ji | Taxi: ¥1,000 from Kamakura", zone: "Kita-Kamakura" },
            { activity: "Explore Engaku-ji Temple", time: "8:00 AM - 10:30 AM", hours: "Open 8:00 AM - 4:30 PM (Dec-Feb 8:00 AM - 4:00 PM)", address: "409 Yamanouchi, Kamakura, Kanagawa 247-0062", transport: "JR Yokosuka Line to Kita-Kamakura Station (West Exit, 1 min walk) | Taxi: ¥1,500 from Kamakura Station", zone: "Kita-Kamakura" },
            { activity: "Morning hike to Zeniarai Benzaiten Shrine (money washing)", time: "8:00 AM - 11:00 AM", hours: "Shrine 8:00 AM - 4:30 PM", address: "2-25-16 Sasuke, Kamakura, Kanagawa 248-0017", transport: "JR to Kamakura Station (West Exit, 25 min walk) | Bus: to Kamakura Shogakko-mae, then 15 min walk | Taxi: ¥1,200", zone: "Sasuke" },
            { activity: "Visit Hokoku-ji Temple (bamboo grove)", time: "9:00 AM - 11:00 AM", hours: "Open 9:00 AM - 4:00 PM", address: "2-7-4 Jomyoji, Kamakura, Kanagawa 248-0003", transport: "JR to Kamakura Station, then bus to Jomyoji/Taiheidai | 12 min walk from Kamakura | Taxi: ¥1,500", zone: "Jomyoji" }
        ],
        afternoon: [
            { activity: "Lunch on Komachi-dori shopping street", time: "12:00 PM - 2:00 PM", hours: "Most shops & restaurants 10:00 AM - 6:00 PM", address: "Komachi, Kamakura, Kanagawa 248-0006", transport: "JR Kamakura Station (East Exit, immediate) | Street runs parallel to station | Taxi: Not needed", zone: "Central Kamakura" },
            { activity: "Visit Hokoku-ji bamboo garden (tea ceremony)", time: "1:00 PM - 3:00 PM", hours: "Open 9:00 AM - 4:00 PM, tea house to 3:30 PM", address: "2-7-4 Jomyoji, Kamakura, Kanagawa 248-0003", transport: "Bus from Kamakura Station to Jomyoji | 12 min walk from station | Taxi: ¥1,500", zone: "Jomyoji" },
            { activity: "Explore Enoshima Island (bridge walk)", time: "2:00 PM - 5:00 PM", hours: "Island accessible 24hrs, escalator/shops 9:00 AM - 8:00 PM", address: "Enoshima, Fujisawa, Kanagawa 251-0036", transport: "Enoden Line from Kamakura to Enoshima Station (15 min walk to island) | Odakyu to Katase-Enoshima | Taxi: ¥3,000", zone: "Enoshima" },
            { activity: "Afternoon at Enoshima Sea Candle (lighthouse)", time: "2:00 PM - 4:30 PM", hours: "Open 9:00 AM - 8:00 PM (last entry 7:30 PM)", address: "2-3-28 Enoshima, Fujisawa, Kanagawa 251-0036", transport: "On Enoshima Island, escalator or 20 min walk up from bridge | Taxi: to island entrance ¥3,000", zone: "Enoshima" },
            { activity: "Visit Kamakura Museum of National Treasures", time: "1:00 PM - 4:00 PM", hours: "Open 9:00 AM - 4:30 PM (last entry 4:00 PM), closed Mon", address: "2-1-1 Yukinoshita, Kamakura, Kanagawa 248-0005", transport: "JR to Kamakura Station (East Exit, 10 min walk) | Within Tsurugaoka Hachimangu grounds | Taxi: ¥800", zone: "Central Kamakura" },
            { activity: "Beach walk at Yuigahama or Zaimokuza", time: "2:00 PM - 5:00 PM", hours: "Beaches open 24hrs, facilities seasonal", address: "Yuigahama or Zaimokuza Beach, Kamakura", transport: "Enoden to Yuigahama or Wadazuka Station (5-10 min walk) | Bus: from Kamakura Station | Taxi: ¥1,000", zone: "Beach Area" },
            { activity: "Tea and sweets in Kamakura cafes", time: "2:00 PM - 4:00 PM", hours: "Most cafes 11:00 AM - 6:00 PM, closed Wed (varies)", address: "Various in Komachi-dori and Hase area", transport: "Walking between cafes near Kamakura or Hase Station | Enoden for area hopping | Taxi: ¥800-1,200", zone: "Central/Hase" }
        ],
        evening: [
            { activity: "Sunset view from Enoshima Island", time: "5:00 PM - 7:00 PM", hours: "Island accessible until last train ~11:00 PM", address: "Enoshima, Fujisawa, Kanagawa 251-0036", transport: "Enoden to Enoshima Station | Odakyu to Katase-Enoshima | Last trains around 11:00 PM | Taxi: ¥3,000", zone: "Enoshima" },
            { activity: "Dinner in Kamakura (shirasu, local fish)", time: "6:00 PM - 8:30 PM", hours: "Most restaurants 11:00 AM - 9:00 PM (last order 8:00 PM)", address: "Restaurants in Komachi-dori and near Kamakura Station", transport: "JR to Kamakura Station | Enoden to Hase for seafood | Walking area | Taxi: ¥800-1,200", zone: "Central Kamakura" },
            { activity: "Evening walk along Enoden railway (photo spots)", time: "6:00 PM - 8:00 PM", hours: "Train runs until ~11:30 PM, scenic spots accessible 24hrs", address: "Along Enoden Line, especially Kamakurakokomae Station", transport: "Enoden Line (ride multiple stops) | Walk between stations | Taxi: ¥1,500-2,500 for longer distances", zone: "Enoden Line" },
            { activity: "Illumination at Hase-dera (special periods)", time: "6:00 PM - 8:00 PM", hours: "Evening illuminations during hydrangea season (Jun) & autumn, gates close 6:00-6:30 PM normally", address: "3-11-2 Hase, Kamakura, Kanagawa 248-0016", transport: "Enoden to Hase Station (5 min walk) | Bus: to Hase Kannon | Taxi: ¥1,000 from Kamakura Station", zone: "Hase" },
            { activity: "Evening shopping on Komachi-dori", time: "6:00 PM - 8:00 PM", hours: "Most shops close 6:00-7:00 PM, some cafes/restaurants until 9:00 PM", address: "Komachi-dori, Kamakura, Kanagawa 248-0006", transport: "JR to Kamakura Station (East Exit, immediate access) | Walking street | Taxi: Not needed", zone: "Central Kamakura" },
            { activity: "Kamakura traditional sweets tasting", time: "5:00 PM - 7:00 PM", hours: "Shops 9:00 AM - 6:00 PM (some close 5:00 PM)", address: "Various wagashi shops in Kamakura", transport: "JR to Kamakura Station | Enoden to Hase | Walking between shops | Taxi: ¥800-1,200", zone: "Central/Hase" },
            { activity: "Quiet evening at Meigetsu-in Temple (hydrangea season)", time: "5:00 PM - 6:00 PM", hours: "Open 9:00 AM - 4:00 PM (hydrangea season Jun to 5:00 PM)", address: "189 Yamanouchi, Kamakura, Kanagawa 247-0062", transport: "JR to Kita-Kamakura Station (10 min walk) | Bus: from Kamakura | Taxi: ¥1,500", zone: "Kita-Kamakura" }
        ]
    },
    "Nikko": {
        morning: [
            { activity: "Visit Toshogu Shrine (UNESCO World Heritage)", time: "8:00 AM - 11:00 AM", hours: "Apr-Oct 8:00 AM - 5:00 PM, Nov-Mar 8:00 AM - 4:00 PM", address: "2301 Sannai, Nikko, Tochigi 321-1431", transport: "Tobu/JR Nikko Station, then bus to Shinkyo or Nishi-Sando (10 min) | World Heritage bus | Taxi: ¥2,000", zone: "Nikko Shrines" },
            { activity: "Explore Rinnoji Temple", time: "8:00 AM - 10:30 AM", hours: "Apr-Oct 8:00 AM - 5:00 PM, Nov-Mar 8:00 AM - 4:00 PM", address: "2300 Sannai, Nikko, Tochigi 321-1494", transport: "Bus from Nikko Station to Shinkyo (15 min) | World Heritage shuttle | Taxi: ¥2,000 from station", zone: "Nikko Shrines" },
            { activity: "Morning at Shinkyo Bridge (Sacred Bridge)", time: "7:30 AM - 10:00 AM", hours: "Bridge viewing 24hrs, crossing Apr-Nov 8:00 AM - 5:00 PM (¥300)", address: "Kamihatsuishimachi, Nikko, Tochigi 321-1401", transport: "Bus from Nikko Station to Shinkyo (10 min) | 30 min walk from station | Taxi: ¥1,500", zone: "Nikko Shrines" },
            { activity: "Visit Futarasan Shrine", time: "8:00 AM - 11:00 AM", hours: "Apr-Oct 8:00 AM - 5:00 PM, Nov-Mar 8:00 AM - 4:00 PM", address: "2307 Sannai, Nikko, Tochigi 321-1431", transport: "Bus to Nishi-Sando stop | Walk from Toshogu (10 min) | Taxi: ¥2,000 from Nikko Station", zone: "Nikko Shrines" },
            { activity: "Morning hike to Takinoo Shrine", time: "8:00 AM - 11:00 AM", hours: "Open 24 hours, donations welcome", address: "2310-1 Sannai, Nikko, Tochigi 321-1431", transport: "15 min uphill walk from Toshogu Shrine | Bus to Toshogu area | Taxi: ¥2,500 from station", zone: "Nikko Shrines" },
            { activity: "Explore Nikko Botanical Garden", time: "9:00 AM - 11:30 AM", hours: "Apr-Nov 9:00 AM - 4:30 PM, closed Mon & Dec-Mar", address: "1842 Hanaishibaba-cho, Nikko, Tochigi 321-1435", transport: "Bus from Nikko Station to Sogo Kaikan-mae (10 min, then 3 min walk) | Taxi: ¥1,500", zone: "Central Nikko" },
            { activity: "Morning at Tamozawa Imperial Villa", time: "9:00 AM - 11:30 AM", hours: "Apr-Oct 9:00 AM - 5:00 PM (last entry 4:00 PM), Nov-Mar to 4:30 PM, closed Tue", address: "8-27 Honcho, Nikko, Tochigi 321-1434", transport: "Bus from Nikko Station to Tamozawa (7 min) | 20 min walk from station | Taxi: ¥1,200", zone: "Central Nikko" }
        ],
        afternoon: [
            { activity: "Visit Lake Chuzenji and Kegon Falls", time: "1:00 PM - 4:00 PM", hours: "Falls viewing 8:00 AM - 5:00 PM (Dec-Feb 9:00 AM - 4:30 PM), elevator ¥570", address: "Chugushi, Nikko, Tochigi 321-1661", transport: "Bus from Nikko Station to Chuzenji Onsen (45 min) | Bus to Kegon-no-taki (5 min from Chuzenji) | Taxi: ¥10,000", zone: "Okunikko" },
            { activity: "Explore Chuzenji Temple lakeside", time: "2:00 PM - 4:00 PM", hours: "Apr-Oct 8:00 AM - 5:00 PM, Nov-Mar 8:30 AM - 3:30 PM", address: "2578 Chugushi, Nikko, Tochigi 321-1661", transport: "Bus to Chuzenji Onsen from Nikko Station (45 min) | 5 min walk from bus stop | Taxi: ¥10,000 from Nikko", zone: "Okunikko" },
            { activity: "Afternoon at Ryuzu Falls", time: "2:00 PM - 4:00 PM", hours: "Falls accessible 24hrs, teahouse 9:00 AM - 5:00 PM (seasonal)", address: "Yumoto, Nikko, Tochigi 321-1662", transport: "Bus from Nikko Station to Ryuzu-no-taki (55 min) | From Chuzenji Onsen 10 min | Taxi: ¥12,000 from Nikko", zone: "Okunikko" },
            { activity: "Senjogahara Marshland hiking", time: "1:00 PM - 5:00 PM", hours: "Trail open 24hrs (best May-Oct), 3.5 km boardwalk ~2 hours", address: "Senjogahara, Nikko, Tochigi 321-1662", transport: "Bus from Nikko to Akanuma or Ryuzu-no-taki (start points) | Taxi: ¥13,000 to trailhead", zone: "Okunikko" },
            { activity: "Visit EDO Wonderland Nikko Edomura", time: "1:00 PM - 5:00 PM", hours: "Mar-Nov 9:00 AM - 5:00 PM, Dec-Feb 9:30 AM - 4:00 PM, closed Wed (except holidays)", address: "470-2 Karakura, Nikko, Tochigi 321-2524", transport: "Bus from Nikko or Kinugawa Onsen Station (15-20 min) | Taxi: ¥5,000 from Nikko", zone: "Karakura" },
            { activity: "Afternoon at Nikko National Park Visitor Center", time: "2:00 PM - 4:00 PM", hours: "Open 9:00 AM - 5:00 PM, closed Mon (or next day if Mon holiday)", address: "2-16 Honcho, Nikko, Tochigi 321-1434", transport: "Bus from Nikko Station to Nishi-Sando (5 min) | 15 min walk from station | Taxi: ¥1,000", zone: "Central Nikko" },
            { activity: "Shop at Nikko Yuba (tofu skin) specialty shops", time: "2:00 PM - 5:00 PM", hours: "Most shops 9:00 AM - 5:00 PM, restaurants to 6:00 PM", address: "Along approach to shrines, Kamihatsuishi area", transport: "Bus to Shinkyo from Nikko Station | Walking area | Taxi: ¥1,500 from station", zone: "Nikko Shrines" }
        ],
        evening: [
            { activity: "Dinner at Nikko yuba restaurant", time: "6:00 PM - 8:30 PM", hours: "Most restaurants 11:00 AM - 8:00 PM (last order 7:00 PM)", address: "Various near Nikko Station and shrine area", transport: "Walking from Nikko Station area | Bus to shrine area | Taxi: ¥1,000-2,000", zone: "Central Nikko" },
            { activity: "Evening soak at Kinugawa Onsen", time: "6:00 PM - 9:00 PM", hours: "Day-use onsen typically 10:00 AM - 9:00 PM (last entry 8:00 PM)", address: "Kinugawa Onsen, Nikko, Tochigi 321-2522", transport: "Train: Tobu Kinugawa Line from Tobu Nikko (30 min) | Bus from Nikko Station (40 min) | Taxi: ¥8,000", zone: "Kinugawa Onsen" },
            { activity: "Sunset at Lake Chuzenji", time: "5:00 PM - 7:00 PM", hours: "Lakeside accessible 24hrs, last bus down ~6:00-7:00 PM", address: "Chuzenji Lake, Nikko, Tochigi 321-1661", transport: "Bus from Nikko to Chuzenji Onsen | Must check last bus time for return | Taxi: ¥10,000", zone: "Okunikko" },
            { activity: "Evening walk through illuminated shrines (special events)", time: "6:00 PM - 8:00 PM", hours: "Special illuminations during cherry blossom (Apr-May) & autumn (Oct-Nov), 5:00 PM - 9:00 PM", address: "Toshogu and Futarasan Shrines area", transport: "Bus to Nishi-Sando or Shinkyo | Taxi: ¥2,000 from Nikko Station", zone: "Nikko Shrines" },
            { activity: "Nikko station area dining and shopping", time: "6:00 PM - 8:30 PM", hours: "Shops 9:00 AM - 6:00 PM, restaurants to 8:00 PM", address: "Around Tobu/JR Nikko Station", transport: "Direct at station | Walking area | Taxi: Not needed", zone: "Nikko Station" },
            { activity: "Traditional ryokan kaiseki dinner", time: "6:00 PM - 9:00 PM", hours: "Dinner served 6:00-7:00 PM start, reservation required", address: "Various ryokan in Nikko and Chuzenji Onsen", transport: "Most ryokan offer pickup from station | Bus to Chuzenji area | Taxi: ¥2,000-10,000", zone: "Nikko/Okunikko" },
            { activity: "Stargazing at Senjogahara (summer)", time: "7:00 PM - 9:00 PM", hours: "Best May-Sep, need car/tour, no public transport in evening", address: "Senjogahara Marshland, Nikko", transport: "Car rental or tour required (last bus down ~5-6:00 PM) | Overnight stay recommended", zone: "Okunikko" }
        ]
    },
    "Hakone": {
        morning: [
            { activity: "Hakone Shrine and torii gate at Lake Ashi", time: "8:00 AM - 10:30 AM", hours: "Shrine 24hrs, treasure hall 9:00 AM - 4:00 PM (closed Tue/Thu)", address: "80-1 Motohakone, Hakone, Kanagawa 250-0522", transport: "Bus from Hakone-Yumoto to Moto-Hakone-ko (40 min) | Pirate ship to Moto-Hakone | Taxi: ¥6,000 from Yumoto", zone: "Moto-Hakone" },
            { activity: "Morning cruise on Lake Ashi (pirate ship)", time: "9:00 AM - 10:30 AM", hours: "Ships 9:30 AM - 5:00 PM every 30-40 min (varies by season)", address: "Lake Ashi, departs from Togendai, Moto-Hakone, Hakone-machi ports", transport: "Bus to any port from Hakone-Yumoto | Ropeway to Togendai | Taxi: ¥5,000-7,000 to ports", zone: "Lake Ashi" },
            { activity: "Hakone Ropeway to Owakudani (volcanic valley)", time: "9:00 AM - 11:30 AM", hours: "Ropeway 9:00 AM - 5:00 PM (Feb-Nov 15 min), service suspended in bad weather", address: "Owakudani, Hakone, Kanagawa 250-0631", transport: "Hakone Ropeway from Sounzan or Togendai | Bus H from Hakone-Yumoto | Taxi: ¥8,000 from Yumoto", zone: "Owakudani" },
            { activity: "Visit Hakone Open-Air Museum", time: "9:00 AM - 11:30 AM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM)", address: "1121 Ninotaira, Hakone, Kanagawa 250-0407", transport: "Hakone Tozan Railway to Chokoku-no-Mori Station (2 min walk) | Bus from Hakone-Yumoto | Taxi: ¥3,000", zone: "Ninotaira" },
            { activity: "Morning walk along Old Tokaido Road (Hakone Hachiri)", time: "8:00 AM - 11:00 AM", hours: "Path open 24hrs, best in daylight, 30 min - 2 hours depending on section", address: "Old Tokaido Road between Moto-Hakone and Hakone-machi", transport: "Bus to Moto-Hakone or Hakone-machi | Walk the historic path | Taxi: ¥6,000 to start point", zone: "Moto-Hakone" },
            { activity: "Visit Hakone Sekisho (checkpoint barrier)", time: "9:00 AM - 11:00 AM", hours: "Mar-Nov 9:00 AM - 5:00 PM (last entry 4:30 PM), Dec-Feb 9:00 AM - 4:30 PM (last entry 4:00 PM)", address: "1 Hakone, Hakone, Kanagawa 250-0521", transport: "Bus from Hakone-Yumoto to Hakone-Sekisho-Ato (45 min) | Pirate ship to Hakone-machi port | Taxi: ¥7,000", zone: "Hakone-machi" },
            { activity: "Morning at Pola Museum of Art", time: "9:00 AM - 11:30 AM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM)", address: "1285 Kozukayama, Hakone, Kanagawa 250-0631", transport: "Bus S or M from Hakone-Yumoto to Pola Bijutsukan (40 min) | Free shuttle from Gora | Taxi: ¥6,000", zone: "Sengokuhara" }
        ],
        afternoon: [
            { activity: "Explore Gora Park and craft houses", time: "1:00 PM - 3:30 PM", hours: "Park 9:00 AM - 5:00 PM, craft houses vary", address: "1300 Gora, Hakone, Kanagawa 250-0408", transport: "Hakone Tozan Railway to Gora Station (5 min walk) | Cable car to Koen-Kami | Bus to Gora | Taxi: ¥4,000", zone: "Gora" },
            { activity: "Afternoon at Hakone Glass no Mori Museum", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 5:30 PM (last entry 5:00 PM)", address: "940-48 Sengokuhara, Hakone, Kanagawa 250-0631", transport: "Bus S or K from Hakone-Yumoto to Glass-no-Mori (35 min) | Taxi: ¥5,500 from Hakone-Yumoto", zone: "Sengokuhara" },
            { activity: "Visit Little Prince Museum", time: "2:00 PM - 4:00 PM", hours: "Open 9:00 AM - 6:00 PM (last entry 5:00 PM)", address: "909 Sengokuhara, Hakone, Kanagawa 250-0631", transport: "Bus S or K from Hakone-Yumoto to Kawamuko/Sengokuan-mae (35 min) | Taxi: ¥5,500 from Yumoto", zone: "Sengokuhara" },
            { activity: "Afternoon soak at Tenzan Onsen", time: "2:00 PM - 5:00 PM", hours: "Open 9:00 AM - 11:00 PM (last entry 10:00 PM)", address: "208 Yumotochaya, Hakone, Kanagawa 250-0315", transport: "Free shuttle bus from Hakone-Yumoto Station (10 min) | 15 min walk from station | Taxi: ¥1,500", zone: "Yumoto Chaya" },
            { activity: "Explore Sengokuhara Pampas Grass Field (autumn)", time: "2:00 PM - 4:00 PM", hours: "Field accessible 24hrs, best Sep-Nov", address: "Sengokuhara, Hakone, Kanagawa 250-0631", transport: "Bus S from Hakone-Yumoto to Sengokuhara-Suwanohara (30 min) | Taxi: ¥5,000 from Yumoto", zone: "Sengokuhara" },
            { activity: "Visit Narukawa Art Museum (Lake Ashi view)", time: "1:00 PM - 4:00 PM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM)", address: "570 Motohakone, Hakone, Kanagawa 250-0522", transport: "Bus from Hakone-Yumoto to Moto-Hakone (40 min, then 5 min walk) | Pirate ship | Taxi: ¥6,000", zone: "Moto-Hakone" },
            { activity: "Afternoon at Lalique Museum", time: "1:00 PM - 4:00 PM", hours: "Open 9:00 AM - 5:00 PM (last entry 4:30 PM)", address: "186-1 Sengokuhara, Hakone, Kanagawa 250-0631", transport: "Bus S from Hakone-Yumoto to Sengoku Annaijo-mae (30 min) | Taxi: ¥5,000 from Yumoto", zone: "Sengokuhara" }
        ],
        evening: [
            { activity: "Sunset view of Mt. Fuji from Lake Ashi", time: "5:00 PM - 7:00 PM", hours: "Best viewing Nov-Feb (clear winter days), lakeside accessible 24hrs", address: "Lake Ashi shoreline, Moto-Hakone or Hakone-machi", transport: "Bus to Moto-Hakone or Hakone-machi | Pirate ship (last ships ~5:00 PM) | Taxi: ¥6,000-7,000", zone: "Lake Ashi" },
            { activity: "Traditional kaiseki dinner at ryokan", time: "6:00 PM - 9:00 PM", hours: "Dinner typically served 6:00-7:00 PM start, reservation required", address: "Various ryokan throughout Hakone", transport: "Most ryokan offer pickup from Hakone-Yumoto Station | Taxi: ¥3,000-8,000 depending on location", zone: "Various" },
            { activity: "Evening onsen bath at ryokan", time: "7:00 PM - 10:00 PM", hours: "Onsen typically open 24hrs for guests, day-use until 9-10:00 PM", address: "Numerous hot spring facilities in Yumoto, Gora, Sengokuhara", transport: "Concentrated near stations | Walking in each area | Taxi: ¥1,500-6,000 between zones", zone: "Various" },
            { activity: "Night illumination at Gora Park (seasonal)", time: "6:00 PM - 8:00 PM", hours: "Special illuminations during events, park closes 5:00 PM normally", address: "1300 Gora, Hakone, Kanagawa 250-0408", transport: "Hakone Tozan Railway to Gora Station | Cable car to Koen-Kami | Taxi: ¥4,000 from Yumoto", zone: "Gora" },
            { activity: "Stargazing at Sengokuhara (clear nights)", time: "7:00 PM - 9:00 PM", hours: "Best viewing on clear nights, no facilities, need transportation", address: "Sengokuhara plateau area", transport: "Car recommended (last bus ~7:00 PM) | Taxi: ¥5,000+ from Hakone-Yumoto", zone: "Sengokuhara" },
            { activity: "Evening shopping at Hakone-Yumoto", time: "6:00 PM - 8:00 PM", hours: "Most shops 9:00 AM - 6:00 PM, some restaurants until 8:00 PM", address: "Around Hakone-Yumoto Station", transport: "Hakone Tozan Railway to Hakone-Yumoto Station | Bus terminus | Taxi: From other areas", zone: "Hakone-Yumoto" },
            { activity: "Private open-air bath (kashikiri rotenburo)", time: "7:00 PM - 9:00 PM", hours: "Available at select ryokan/hotels, reservation required, 45-60 min sessions", address: "Various ryokan offering private baths", transport: "Most accessible from Hakone-Yumoto, Gora, or lake areas | Taxi: ¥3,000-8,000", zone: "Various" }
        ]
    },
    "Bali": {
        morning: [
            { activity: "Sunrise at Mount Batur", time: "4:00 AM - 8:00 AM", hours: "Trek starts 4:00 AM, sunrise 6:00 AM" },
            { activity: "Visit Tanah Lot Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 7:00 PM" },
            { activity: "Yoga class in Ubud", time: "7:00 AM - 8:30 AM", hours: "Classes 7:00 AM, 9:00 AM, 4:00 PM" },
            { activity: "Explore rice terraces", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM" },
            { activity: "Visit Uluwatu Temple", time: "9:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 6:00 PM" },
            { activity: "Morning at Tegenungan Waterfall", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM" },
            { activity: "Surf lesson at Kuta Beach", time: "7:00 AM - 10:00 AM", hours: "Lessons available 7:00 AM - 5:00 PM" }
        ],
        afternoon: [
            { activity: "Lunch at beach club", time: "12:00 PM - 2:30 PM", hours: "Most clubs 9:00 AM - 11:00 PM" },
            { activity: "Visit Monkey Forest", time: "1:00 PM - 3:00 PM", hours: "Open daily 9:00 AM - 5:30 PM" },
            { activity: "Shopping in Seminyak", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 9:00 PM" },
            { activity: "Snorkeling at Blue Lagoon", time: "1:00 PM - 4:00 PM", hours: "Best time 8:00 AM - 4:00 PM" },
            { activity: "Visit Tirta Empul temple", time: "2:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 5:00 PM" },
            { activity: "Cooking class in Ubud", time: "2:00 PM - 5:00 PM", hours: "Classes 9:00 AM - 5:00 PM" },
            { activity: "ATV ride through jungle", time: "2:00 PM - 5:00 PM", hours: "Tours run 8:00 AM - 5:00 PM" }
        ],
        evening: [
            { activity: "Sunset at Tanah Lot", time: "5:00 PM - 7:00 PM", hours: "Best time 5:30 PM - 6:30 PM" },
            { activity: "Beach dinner at Jimbaran", time: "6:00 PM - 9:00 PM", hours: "Restaurants 11:00 AM - 10:00 PM" },
            { activity: "Kecak dance at Uluwatu", time: "6:00 PM - 7:15 PM", hours: "Daily performance 6:00 PM" },
            { activity: "Night market in Gianyar", time: "6:00 PM - 10:00 PM", hours: "Open daily 6:00 PM - 11:00 PM" },
            { activity: "Spa and massage", time: "7:00 PM - 9:00 PM", hours: "Most spas 9:00 AM - 10:00 PM" },
            { activity: "Beach club party", time: "8:00 PM - 11:00 PM", hours: "Clubs open 9:00 AM - 2:00 AM" },
            { activity: "Traditional Balinese dinner", time: "7:00 PM - 9:30 PM", hours: "Restaurants 6:00 PM - 11:00 PM" }
        ]
    },
    "Jakarta": {
        morning: [
            { activity: "Visit National Monument (Monas)", time: "8:00 AM - 11:00 AM", hours: "Open Tue-Sun 8:00 AM - 5:00 PM", address: "Gambir, Central Jakarta City, Jakarta 10110", transport: "TransJakarta Bus: Corridor 1 to Monas stop | Taxi: Rp 40,000-60,000 | Grab/Gojek available", zone: "Central Jakarta" },
            { activity: "Explore Old Town (Kota Tua)", time: "8:00 AM - 12:00 PM", hours: "Area open 24 hours, museums 9:00 AM - 4:00 PM", address: "Taman Fatahillah, Pinangsia, West Jakarta 11110", transport: "TransJakarta: Corridor 1 to Kota stop | KRL Commuter to Jakarta Kota Station | Bajaj from nearby areas", zone: "Kota Tua" },
            { activity: "Visit Istiqlal Mosque", time: "9:00 AM - 11:30 AM", hours: "Open daily 4:00 AM - 9:00 PM (non-prayer times)", address: "Jl. Taman Wijaya Kusuma, Pasar Baru, Central Jakarta 10710", transport: "TransJakarta to Monas, 10 min walk | Taxi: Rp 35,000 | Walking from Monas", zone: "Central Jakarta" },
            { activity: "Morning at Ancol Dreamland", time: "8:00 AM - 12:00 PM", hours: "Beach open 24 hours, attractions 9:00 AM - 6:00 PM", address: "Jl. Lodan Timur No.7, Ancol, North Jakarta 14430", transport: "TransJakarta: Corridor 5 to Ancol | Taxi: Rp 60,000-80,000 | Bajaj + walk", zone: "Ancol" },
            { activity: "Visit Ragunan Zoo", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 4:00 PM", address: "Jl. Harsono RM No.1, Ragunan, South Jakarta 12550", transport: "TransJakarta: Corridor 6 to Ragunan | Taxi: Rp 70,000-90,000 | Grab/Gojek", zone: "South Jakarta" },
            { activity: "Explore Taman Mini Indonesia", time: "8:00 AM - 12:00 PM", hours: "Open daily 7:00 AM - 10:00 PM", address: "Jl. Taman Mini Indonesia, East Jakarta 13560", transport: "TransJakarta + taxi combination | Taxi: Rp 80,000-100,000 | Grab/Gojek", zone: "East Jakarta" },
            { activity: "Visit Jakarta Cathedral", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Jl. Katedral No.7B, Pasar Baru, Central Jakarta 10710", transport: "TransJakarta to Monas, 10 min walk | Taxi: Rp 35,000 | Walking from Istiqlal", zone: "Central Jakarta" }
        ],
        afternoon: [
            { activity: "Lunch at Grand Indonesia Mall", time: "12:00 PM - 2:00 PM", hours: "Mall open 10:00 AM - 10:00 PM", address: "Jl. MH Thamrin No.1, Menteng, Central Jakarta 10310", transport: "MRT: Bundaran HI Station (Exit E) | TransJakarta Corridor 1 | Walking from Hotel Indonesia area", zone: "Thamrin" },
            { activity: "Shopping at Plaza Indonesia", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. MH Thamrin Kav. 28-30, Menteng, Central Jakarta 10350", transport: "MRT: Bundaran HI (connected by tunnel) | TransJakarta | Taxi: Rp 30,000-50,000", zone: "Thamrin" },
            { activity: "Visit National Museum", time: "1:00 PM - 4:00 PM", hours: "Open Tue-Sun 8:00 AM - 4:00 PM", address: "Jl. Medan Merdeka Barat No.12, Gambir, Central Jakarta 10110", transport: "TransJakarta to Monas, 5 min walk | MRT: Monas Station | Taxi: Rp 40,000", zone: "Central Jakarta" },
            { activity: "Explore Mangga Dua shopping", time: "2:00 PM - 6:00 PM", hours: "Shops open 9:00 AM - 6:00 PM", address: "Jl. Mangga Dua Raya, Ancol, North Jakarta 14430", transport: "TransJakarta Corridor 5 | Taxi: Rp 50,000-70,000 | Bajaj from nearby areas", zone: "North Jakarta" },
            { activity: "Visit Setu Babakan cultural village", time: "1:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Jl. RM Kahfi II, Srengseng Sawah, South Jakarta 12640", transport: "TransJakarta + taxi | Taxi from city: Rp 90,000-120,000 | Grab/Gojek", zone: "South Jakarta" },
            { activity: "Relax at Kota Kasablanka Mall", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. Casablanca Raya Kav. 88, Tebet, South Jakarta 12870", transport: "TransJakarta Corridor 9 to Casablanca | Taxi: Rp 50,000-70,000 | Walking from nearby hotels", zone: "Casablanca" },
            { activity: "Visit Museum MACAN", time: "1:00 PM - 5:00 PM", hours: "Open Tue-Sun 10:00 AM - 6:00 PM", address: "AKR Tower Level M, Jl. Panjang No.5, West Jakarta 11530", transport: "TransJakarta + taxi | Taxi from center: Rp 70,000-90,000 | Grab/Gojek", zone: "Kebon Jeruk" }
        ],
        evening: [
            { activity: "Sunset at Ancol Beach", time: "5:00 PM - 7:00 PM", hours: "Beach open 24 hours", address: "Jl. Lodan Timur No.7, Ancol, North Jakarta 14430", transport: "TransJakarta Corridor 5 | Taxi: Rp 60,000-80,000 | Bajaj + walk", zone: "Ancol" },
            { activity: "Dinner at SCBD area", time: "6:30 PM - 9:00 PM", hours: "Restaurants open 11:00 AM - 11:00 PM", address: "Sudirman Central Business District, South Jakarta 12190", transport: "TransJakarta Corridor 13 | MRT: ASEAN Station | Taxi: Rp 50,000-70,000", zone: "SCBD" },
            { activity: "Night market at Pasar Santa", time: "6:00 PM - 10:00 PM", hours: "Market open daily 10:00 AM - 10:00 PM, food vendors until 11:00 PM", address: "Jl. Cisanggiri II, Kebayoran Baru, South Jakarta 12160", transport: "TransJakarta Corridor 8 | Taxi: Rp 60,000-80,000 | Grab/Gojek", zone: "Kebayoran Baru" },
            { activity: "Rooftop bar at SKYE", time: "7:00 PM - 11:00 PM", hours: "Open daily 5:00 PM - 2:00 AM", address: "56th Floor, BCA Tower, Grand Indonesia, Central Jakarta 10310", transport: "MRT: Bundaran HI | TransJakarta Corridor 1 | Walking from Thamrin area", zone: "Thamrin" },
            { activity: "Live music at Jaya Pub", time: "8:00 PM - 11:00 PM", hours: "Open daily 5:00 PM - 1:00 AM", address: "Jl. Hayam Wuruk No.3A, Harmoni, Central Jakarta 10120", transport: "TransJakarta Corridor 1 to Harmoni | Taxi: Rp 40,000-60,000 | Grab/Gojek", zone: "Harmoni" },
            { activity: "Shopping at Blok M Square", time: "6:00 PM - 10:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. Melawai Raya, Blok M, South Jakarta 12160", transport: "MRT: Blok M Station (connected) | TransJakarta | Taxi: Rp 50,000-70,000", zone: "Blok M" },
            { activity: "Street food at Kemang", time: "7:00 PM - 10:00 PM", hours: "Vendors and restaurants 6:00 PM - 12:00 AM", address: "Jl. Kemang Raya, Mampang Prapatan, South Jakarta 12730", transport: "TransJakarta Corridor 6 + taxi | Taxi: Rp 60,000-80,000 | Grab/Gojek", zone: "Kemang" }
        ]
    },
    "Yogyakarta": {
        morning: [
            { activity: "Sunrise at Borobudur Temple", time: "4:30 AM - 8:00 AM", hours: "Sunrise package 4:30 AM - 8:00 AM, regular 6:00 AM - 5:00 PM", address: "Jl. Badrawati, Borobudur, Magelang, Central Java 56553", transport: "Pre-booked tour with hotel pickup | Private driver Rp 400,000-600,000 return | Rental car with driver", zone: "Borobudur" },
            { activity: "Visit Prambanan Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 5:00 PM", address: "Jl. Raya Loro Jonggrang, Prambanan, Sleman 55571", transport: "TransJogja Bus 1A from Malioboro (1 hour, Rp 5,000) | Taxi: Rp 100,000-150,000 | Tour package", zone: "Prambanan" },
            { activity: "Explore Kraton (Sultan's Palace)", time: "9:00 AM - 12:00 PM", hours: "Open Mon-Thu 8:30 AM - 2:00 PM, Fri 8:30 AM - 12:30 PM", address: "Jl. Rotowijayan Blok No. 1, Panembahan, Yogyakarta 55131", transport: "Becak from Malioboro (10 min, Rp 20,000) | Walking 15 min | TransJogja Bus", zone: "City Center" },
            { activity: "Visit Taman Sari Water Castle", time: "8:00 AM - 11:00 AM", hours: "Open daily 9:00 AM - 3:00 PM", address: "Jl. Taman, Patehan, Kraton, Yogyakarta 55133", transport: "Becak from Kraton (5 min, Rp 15,000) | Walking 10 min | TransJogja", zone: "City Center" },
            { activity: "Morning at Malioboro Street", time: "8:00 AM - 11:00 AM", hours: "Shops open 9:00 AM - 9:00 PM", address: "Jl. Malioboro, Sosromenduran, Yogyakarta 55271", transport: "Walking if staying nearby | Becak Rp 15,000-25,000 | TransJogja all routes", zone: "Malioboro" },
            { activity: "Visit Ullen Sentalu Museum", time: "8:30 AM - 11:30 AM", hours: "Open Tue-Sun 8:30 AM - 4:00 PM", address: "Jl. Boyong Kaliurang Km 25, Sleman, Yogyakarta 55581", transport: "Taxi: Rp 150,000-200,000 from city | Rental motorbike | Private driver recommended", zone: "Kaliurang" },
            { activity: "Explore Kota Gede silver village", time: "9:00 AM - 12:00 PM", hours: "Workshops open 9:00 AM - 5:00 PM", address: "Kota Gede, Kotagede, Yogyakarta 55171", transport: "TransJogja Bus 2 from Malioboro | Becak from city Rp 30,000-40,000 | Taxi: Rp 50,000", zone: "Kotagede" }
        ],
        afternoon: [
            { activity: "Lunch at Gudeg Yu Djum", time: "12:00 PM - 2:00 PM", hours: "Open 24 hours daily", address: "Jl. Kemetiran Kidul No.34, Pringgokusuman, Yogyakarta 55272", transport: "Becak from Malioboro (10 min, Rp 15,000) | Walking 20 min | TransJogja", zone: "City Center" },
            { activity: "Batik workshop at Batik Plentong", time: "1:00 PM - 4:00 PM", hours: "Workshops 9:00 AM - 5:00 PM daily", address: "Jl. Tirtodipuran No.48, Mantrijeron, Yogyakarta 55143", transport: "Becak from city center (15 min, Rp 20,000) | TransJogja | Taxi: Rp 30,000-50,000", zone: "Mantrijeron" },
            { activity: "Shopping at Beringharjo Market", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:00 AM - 5:00 PM", address: "Jl. Pabringan No.1, Ngupasan, Yogyakarta 55122", transport: "Walking from Malioboro (5 min) | Becak Rp 10,000 | TransJogja all routes", zone: "Malioboro" },
            { activity: "Visit Affandi Museum", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 4:00 PM", address: "Jl. Laksda Adisucipto No.167, Caturtunggal, Sleman 55281", transport: "TransJogja Bus 1A | Taxi: Rp 40,000-60,000 | Grab/Gojek available", zone: "North Yogyakarta" },
            { activity: "Explore Vredeburg Fort Museum", time: "1:00 PM - 4:00 PM", hours: "Open Tue-Sun 8:00 AM - 3:30 PM", address: "Jl. Margo Mulyo No.6, Ngupasan, Yogyakarta 55122", transport: "Walking from Malioboro (10 min) | Becak Rp 10,000 | TransJogja", zone: "City Center" },
            { activity: "Visit Sonobudoyo Museum", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 8:00 AM - 3:30 PM", address: "Jl. Pangurakan No.6, Ngupasan, Yogyakarta 55122", transport: "Walking from Malioboro (10 min) | Becak Rp 10,000 | TransJogja", zone: "City Center" },
            { activity: "Coffee tasting at Ijo Temple area", time: "2:00 PM - 5:00 PM", hours: "Temple open 6:00 AM - 6:00 PM, cafes 9:00 AM - 9:00 PM", address: "Sambirejo, Prambanan, Sleman 55571", transport: "Taxi: Rp 80,000-100,000 | Motorbike rental | Private driver", zone: "Prambanan" }
        ],
        evening: [
            { activity: "Sunset at Ratu Boko Temple", time: "4:30 PM - 6:30 PM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Jl. Raya Piyungan-Prambanan, Bokoharjo, Prambanan, Sleman 55571", transport: "Taxi from city: Rp 100,000-150,000 | Tour package | Motorbike rental", zone: "Prambanan" },
            { activity: "Ramayana Ballet at Prambanan", time: "7:00 PM - 9:00 PM", hours: "Performances May-Oct Tue/Thu/Sat 7:30 PM", address: "Prambanan Temple Complex, Sleman 55571", transport: "Pre-booked tour with transport | Taxi: Rp 150,000 return | Private driver", zone: "Prambanan" },
            { activity: "Dinner at House of Raminten", time: "6:00 PM - 9:00 PM", hours: "Open daily 10:00 AM - 11:00 PM", address: "Jl. Faridan M Noto No.7, Kotabaru, Yogyakarta 55224", transport: "Taxi from city: Rp 30,000-50,000 | Grab/Gojek | Becak Rp 20,000", zone: "Kotabaru" },
            { activity: "Alun-Alun Kidul night market", time: "7:00 PM - 10:00 PM", hours: "Market open daily 5:00 PM - 12:00 AM", address: "Alun-Alun Kidul, Patehan, Kraton, Yogyakarta 55133", transport: "Becak from city center (10 min, Rp 15,000) | Walking 15 min | TransJogja", zone: "City Center" },
            { activity: "Malioboro night shopping", time: "7:00 PM - 10:00 PM", hours: "Street vendors 6:00 PM - 11:00 PM", address: "Jl. Malioboro, Sosromenduran, Yogyakarta 55271", transport: "Walking if nearby | Becak Rp 15,000 | TransJogja all routes", zone: "Malioboro" },
            { activity: "Rooftop bar at The Phoenix Hotel", time: "6:00 PM - 10:00 PM", hours: "Open daily 11:00 AM - 11:00 PM", address: "Jl. Jenderal Sudirman No.9, Yogyakarta 55233", transport: "Taxi: Rp 20,000-40,000 | Grab/Gojek | Walking from Malioboro 15 min", zone: "Sudirman" },
            { activity: "Traditional Javanese dinner show", time: "7:00 PM - 9:30 PM", hours: "Shows daily 7:00 PM & 8:30 PM", address: "Various restaurants in city center", transport: "Hotel pickup often included | Taxi: Rp 30,000-50,000 | Becak Rp 20,000", zone: "City Center" }
        ]
    },
    "Lombok": {
        morning: [
            { activity: "Sunrise trek Mount Rinjani", time: "2:00 AM - 8:00 AM", hours: "Multi-day trek, 2-4 days packages available", address: "Sembalun Village, East Lombok 83656", transport: "Pre-booked trek package with transport from hotel | Private driver to Sembalun (3 hours, Rp 500,000)", zone: "Rinjani" },
            { activity: "Visit Sendang Gile & Tiu Kelep Waterfalls", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Senaru Village, North Lombok 83354", transport: "Private driver from Senggigi (1.5 hours, Rp 300,000) | Tour package | Motorbike rental", zone: "Senaru" },
            { activity: "Explore Gili Islands (Gili Trawangan)", time: "7:00 AM - 12:00 PM", hours: "Fast boats depart 8:00 AM - 4:00 PM", address: "Gili Trawangan Island (ferry from Bangsal Harbor)", transport: "Fast boat from Bangsal (30 min, Rp 85,000) | Private boat charter (Rp 500,000-800,000) | Hotel shuttle", zone: "Gili Trawangan" },
            { activity: "Visit Tanjung Aan Beach", time: "8:00 AM - 11:00 AM", hours: "Beach open 24 hours", address: "Tanjung Aan Beach, Pujut, Central Lombok 83573", transport: "Taxi from Kuta Lombok (15 min, Rp 80,000) | Motorbike rental Rp 70,000/day | Tour package", zone: "South Lombok" },
            { activity: "Snorkeling at Pink Beach", time: "8:00 AM - 11:30 AM", hours: "Best snorkeling 9:00 AM - 3:00 PM", address: "Pink Beach (Tangsi Beach), East Lombok", transport: "Boat tour from Tanjung Luar (30 min, Rp 150,000) | Private driver + boat (Rp 600,000) | Tour package", zone: "East Lombok" },
            { activity: "Visit traditional Sasak villages", time: "8:00 AM - 11:00 AM", hours: "Villages open to visitors sunrise to sunset", address: "Sade Village, Rembitan, Central Lombok 83363", transport: "Taxi from Kuta (20 min, Rp 100,000) | Motorbike rental | Tour with driver", zone: "Central Lombok" },
            { activity: "Morning at Senggigi Beach", time: "7:00 AM - 11:00 AM", hours: "Beach open 24 hours", address: "Senggigi Beach, West Lombok 83355", transport: "Walking if staying Senggigi | Taxi from Mataram (30 min, Rp 100,000) | Motorbike", zone: "Senggigi" }
        ],
        afternoon: [
            { activity: "Lunch at beachfront cafe", time: "12:00 PM - 2:00 PM", hours: "Most cafes open 9:00 AM - 10:00 PM", address: "Senggigi Beach Road, West Lombok 83355", transport: "Walking along beach | Taxi Rp 50,000 | Motorbike rental", zone: "Senggigi" },
            { activity: "Visit Malimbu Beach viewpoint", time: "2:00 PM - 4:30 PM", hours: "Viewpoint open 24 hours", address: "Malimbu Beach, North Lombok", transport: "Private driver from Senggigi (30 min, Rp 200,000) | Motorbike rental | Taxi", zone: "North Lombok" },
            { activity: "Shopping at Mataram Epicentrum Mall", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. Sriwijaya No.333, Mataram 83121", transport: "Taxi from Senggigi (30 min, Rp 100,000) | Grab/Gojek | Private driver", zone: "Mataram" },
            { activity: "Explore Pura Batu Bolong Temple", time: "3:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Senggigi Beach, West Lombok 83355", transport: "Walking from Senggigi center (15 min) | Taxi Rp 30,000 | Motorbike", zone: "Senggigi" },
            { activity: "Visit Benang Stokel & Kelambu Waterfalls", time: "1:00 PM - 5:00 PM", hours: "Open daily 7:00 AM - 5:00 PM", address: "Aik Berik, Central Lombok 83511", transport: "Private driver from Mataram (2 hours, Rp 400,000) | Tour package | Motorbike for experienced", zone: "Central Lombok" },
            { activity: "Relax at Kuta Mandalika Beach", time: "2:00 PM - 5:00 PM", hours: "Beach open 24 hours", address: "Kuta Beach, Pujut, Central Lombok 83573", transport: "Taxi from Senggigi (1.5 hours, Rp 350,000) | Private driver | Tour package", zone: "South Lombok" },
            { activity: "Visit Narmada Water Palace", time: "1:00 PM - 4:00 PM", hours: "Open daily 7:00 AM - 6:00 PM", address: "Lembuak, Narmada, West Lombok 83371", transport: "Taxi from Mataram (30 min, Rp 80,000) | Motorbike rental | Private driver", zone: "West Lombok" }
        ],
        evening: [
            { activity: "Sunset at Bukit Malimbu", time: "5:00 PM - 7:00 PM", hours: "Viewpoint open 24 hours", address: "Bukit Malimbu, North Lombok", transport: "Private driver from Senggigi (30 min, Rp 200,000) | Motorbike rental | Taxi", zone: "North Lombok" },
            { activity: "Dinner at Square Restaurant Senggigi", time: "6:30 PM - 9:00 PM", hours: "Open daily 11:00 AM - 11:00 PM", address: "Senggigi Beach, West Lombok 83355", transport: "Walking in Senggigi | Taxi Rp 50,000 | Motorbike rental", zone: "Senggigi" },
            { activity: "Night market at Ampenan", time: "6:00 PM - 10:00 PM", hours: "Market open daily 5:00 PM - 11:00 PM", address: "Jl. Yos Sudarso, Ampenan, Mataram 83511", transport: "Taxi from Senggigi (40 min, Rp 120,000) | Grab/Gojek | Private driver", zone: "Mataram" },
            { activity: "Live music at beach bars", time: "7:00 PM - 11:00 PM", hours: "Bars open 5:00 PM - 1:00 AM", address: "Various locations Senggigi Beach Road", transport: "Walking in Senggigi | Taxi Rp 30,000-50,000 | Motorbike", zone: "Senggigi" },
            { activity: "Traditional Sasak dance performance", time: "7:00 PM - 9:00 PM", hours: "Performances vary, check hotels", address: "Various cultural centers and hotels", transport: "Hotel often provides shuttle | Taxi Rp 50,000-100,000 | Pre-booked tour", zone: "Various" },
            { activity: "Rooftop dining at Qunci Villas", time: "6:00 PM - 10:00 PM", hours: "Restaurant open 7:00 AM - 11:00 PM", address: "Mangsit Beach, Senggigi, West Lombok 83355", transport: "Taxi from Senggigi (15 min, Rp 80,000) | Motorbike rental | Private driver", zone: "Mangsit" },
            { activity: "Beach bonfire at Selong Belanak", time: "7:00 PM - 10:00 PM", hours: "Beach open 24 hours, arrange with hotels", address: "Selong Belanak Beach, Central Lombok 83573", transport: "Private driver from Kuta (30 min, Rp 150,000) | Stay at beach resort | Motorbike", zone: "South Lombok" }
        ]
    },
    "Komodo Island": {
        morning: [
            { activity: "Komodo dragon trekking tour", time: "6:00 AM - 10:00 AM", hours: "Park open 6:00 AM - 5:00 PM daily", address: "Komodo National Park, East Nusa Tenggara", transport: "Pre-booked boat tour from Labuan Bajo (2-3 hours, $40-80/person) | Liveaboard packages | Speedboat charter", zone: "Komodo Island" },
            { activity: "Snorkeling at Pink Beach", time: "8:00 AM - 11:00 AM", hours: "Best snorkeling 9:00 AM - 3:00 PM", address: "Pink Beach (Pantai Merah), Komodo Island", transport: "Included in boat tour packages | Speedboat from Labuan Bajo (2.5 hours) | Liveaboard", zone: "Komodo Island" },
            { activity: "Visit Rinca Island for dragons", time: "7:00 AM - 11:00 AM", hours: "Park open 6:00 AM - 5:00 PM daily", address: "Rinca Island, Komodo National Park", transport: "Boat tour from Labuan Bajo (1.5 hours, included in packages) | Private boat charter", zone: "Rinca Island" },
            { activity: "Diving at Batu Bolong", time: "7:00 AM - 11:00 AM", hours: "Dive sites accessible sunrise to sunset", address: "Batu Bolong Dive Site, Komodo National Park", transport: "Dive boat from Labuan Bajo (2 hours) | Liveaboard packages | Dive center trips", zone: "Komodo Waters" },
            { activity: "Explore Padar Island viewpoint", time: "6:30 AM - 10:00 AM", hours: "Island accessible 6:00 AM - 6:00 PM", address: "Padar Island, Komodo National Park", transport: "Boat tour from Labuan Bajo (3 hours, included in packages) | Speedboat charter", zone: "Padar Island" },
            { activity: "Morning at Kelor Island", time: "8:00 AM - 11:00 AM", hours: "Island open sunrise to sunset", address: "Kelor Island, near Labuan Bajo", transport: "Short boat ride from Labuan Bajo (30 min, Rp 500,000 charter) | Included in day tours", zone: "Kelor Island" },
            { activity: "Snorkeling at Manta Point", time: "7:00 AM - 10:30 AM", hours: "Best manta sightings 8:00 AM - 11:00 AM", address: "Manta Point, Komodo National Park", transport: "Boat tour from Labuan Bajo (2 hours) | Dive/snorkel packages | Liveaboard", zone: "Komodo Waters" }
        ],
        afternoon: [
            { activity: "Lunch on boat tour", time: "12:00 PM - 2:00 PM", hours: "Meals included in most day tour packages", address: "Various islands in Komodo National Park", transport: "Included in boat tour package | Crew prepares meals on boat", zone: "On Boat" },
            { activity: "Snorkeling at Kanawa Island", time: "1:00 PM - 4:00 PM", hours: "Best conditions 10:00 AM - 4:00 PM", address: "Kanawa Island, near Labuan Bajo", transport: "Speedboat from Labuan Bajo (1 hour, included in tours) | Private charter", zone: "Kanawa Island" },
            { activity: "Visit Gili Lawa Darat", time: "2:00 PM - 5:00 PM", hours: "Island accessible sunrise to sunset", address: "Gili Lawa Darat, Komodo National Park", transport: "Boat tour (3 hours from Labuan Bajo) | Liveaboard stop | Speedboat charter", zone: "Gili Lawa" },
            { activity: "Diving at Crystal Rock", time: "1:00 PM - 4:00 PM", hours: "Afternoon dives subject to conditions", address: "Crystal Rock Dive Site, Komodo National Park", transport: "Dive boat from Labuan Bajo | Liveaboard packages | Dive center afternoon trips", zone: "Komodo Waters" },
            { activity: "Relax at Bidadari Island", time: "2:00 PM - 5:00 PM", hours: "Island open sunrise to sunset", address: "Bidadari Island, near Labuan Bajo", transport: "Short boat from Labuan Bajo (20 min, Rp 400,000 charter) | Day tour packages", zone: "Bidadari Island" },
            { activity: "Visit Rangko Cave", time: "1:00 PM - 4:00 PM", hours: "Cave accessible 8:00 AM - 5:00 PM", address: "Rangko Cave, Labuan Bajo area", transport: "Boat from Labuan Bajo (30 min, Rp 300,000 charter) | Combined with island tours", zone: "Mainland" },
            { activity: "Swimming at Tiga Island", time: "2:00 PM - 5:00 PM", hours: "Beach open sunrise to sunset", address: "Seraya Kecil (Tiga) Island, Labuan Bajo", transport: "Speedboat from Labuan Bajo (30 min) | Included in snorkel tours | Charter Rp 600,000", zone: "Tiga Island" }
        ],
        evening: [
            { activity: "Sunset at Kalong Island (flying foxes)", time: "5:00 PM - 7:00 PM", hours: "Best viewing 5:30 PM - 6:30 PM", address: "Kalong Island, Komodo National Park", transport: "Boat tour sunset package from Labuan Bajo | Private speedboat charter | Liveaboard", zone: "Kalong Island" },
            { activity: "Dinner at Made in Italy Labuan Bajo", time: "6:30 PM - 9:00 PM", hours: "Open daily 11:00 AM - 11:00 PM", address: "Jl. Soekarno Hatta, Labuan Bajo, Flores 86754", transport: "Walking in town | Taxi Rp 30,000-50,000 | Motorbike rental Rp 70,000/day", zone: "Labuan Bajo" },
            { activity: "Night dive at local sites", time: "6:00 PM - 8:30 PM", hours: "Night dives depart around 6:00 PM", address: "Near Labuan Bajo dive sites", transport: "Dive center boat pickup | Hotel to dive center taxi Rp 30,000 | Walk if nearby", zone: "Labuan Bajo" },
            { activity: "Seafood dinner at Paradise Bar", time: "6:00 PM - 9:00 PM", hours: "Open daily 10:00 AM - 11:00 PM", address: "Jl. Soekarno Hatta, Labuan Bajo 86754", transport: "Walking in Labuan Bajo center | Taxi Rp 20,000 | Most hotels nearby", zone: "Labuan Bajo" },
            { activity: "Rooftop bar at Le Pirate Beach Club", time: "6:00 PM - 10:00 PM", hours: "Bar open 11:00 AM - 11:00 PM", address: "Jl. Pantai Pede, Labuan Bajo 86754", transport: "Taxi from town (15 min, Rp 50,000) | Motorbike | Hotel shuttle if staying there", zone: "Pede Beach" },
            { activity: "Night market at Labuan Bajo", time: "6:00 PM - 10:00 PM", hours: "Market open daily 5:00 PM - 11:00 PM", address: "Near harbor, Labuan Bajo town center", transport: "Walking in town | Taxi Rp 20,000-30,000 | Most accommodations walking distance", zone: "Labuan Bajo" },
            { activity: "Stargazing on boat deck", time: "8:00 PM - 11:00 PM", hours: "If staying on liveaboard", address: "Komodo National Park waters", transport: "Liveaboard accommodation | Multi-day boat tour | Private yacht charter", zone: "On Boat" }
        ]
    },
    "Bandung": {
        morning: [
            { activity: "Sunrise at Tangkuban Perahu volcano", time: "6:00 AM - 9:00 AM", hours: "Open daily 7:00 AM - 5:00 PM", address: "Jl. Tangkuban Perahu, Lembang, West Bandung 40391", transport: "Private driver from Bandung (1 hour, Rp 300,000 return) | Tour package | Angkot L300 + ojek", zone: "Lembang" },
            { activity: "Visit Kawah Putih (White Crater)", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:00 PM", address: "Jl. Raya Soreang-Ciwidey, Ciwidey, Bandung 40973", transport: "Private driver (2 hours, Rp 500,000 return) | Tour package | Rental car with driver", zone: "Ciwidey" },
            { activity: "Explore Lembang area & Floating Market", time: "8:00 AM - 12:00 PM", hours: "Market open Fri-Sun 9:00 AM - 6:00 PM, weekdays 9:00 AM - 5:00 PM", address: "Jl. Grand Hotel No.33E, Lembang, West Bandung 40391", transport: "Angkot from Dago (1 hour, Rp 10,000) | Private driver Rp 250,000 | Taxi: Rp 150,000", zone: "Lembang" },
            { activity: "Morning at Dusun Bambu", time: "8:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "Jl. Kolonel Masturi KM 11, Sarimanah, Lembang 40559", transport: "Private driver from city (40 min, Rp 200,000) | Taxi: Rp 120,000 | Angkot + ojek", zone: "Lembang" },
            { activity: "Visit Tebing Keraton cliff viewpoint", time: "7:00 AM - 10:00 AM", hours: "Open daily 24 hours (best before 10:00 AM)", address: "Cimenyan, Bandung Regency, West Java 40192", transport: "Private driver (40 min, Rp 250,000) | Motorbike rental | Taxi: Rp 150,000", zone: "Cimenyan" },
            { activity: "Explore Farmhouse Lembang", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "Jl. Raya Lembang No.108, Lembang, West Bandung 40391", transport: "Angkot from Dago | Private driver Rp 200,000 | Taxi: Rp 100,000-150,000", zone: "Lembang" },
            { activity: "Visit Geology Museum", time: "9:00 AM - 12:00 PM", hours: "Open Mon-Thu 8:00 AM - 4:00 PM, Sat-Sun 8:00 AM - 2:00 PM", address: "Jl. Diponegoro No.57, Bandung 40122", transport: "Angkot in city (Rp 5,000) | Walking from hotels in city center | Taxi: Rp 30,000-50,000", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Lunch at Valley Bistro Cafe Dago", time: "12:00 PM - 2:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. IR. H. Juanda (Dago) No.16, Bandung 40135", transport: "Angkot on Dago street | Walking if staying Dago area | Taxi: Rp 30,000-50,000", zone: "Dago" },
            { activity: "Shopping at Cihampelas Walk", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. Cihampelas No.160, Cipaganti, Bandung 40131", transport: "Angkot Cicaheum-Cihampelas | Walking from Dago (15 min) | Taxi: Rp 20,000-40,000", zone: "Cihampelas" },
            { activity: "Visit Saung Angklung Udjo", time: "3:30 PM - 6:00 PM", hours: "Performances daily at 3:30 PM", address: "Jl. Padasuka No.118, Cibeunying Kidul, Bandung 40192", transport: "Angkot from city center | Private driver Rp 100,000 | Taxi: Rp 60,000-80,000", zone: "East Bandung" },
            { activity: "Tea plantation tour at Ciwidey", time: "1:00 PM - 5:00 PM", hours: "Plantations open 8:00 AM - 5:00 PM", address: "Various tea plantations, Ciwidey area, Bandung", transport: "Private driver (2 hours, Rp 500,000 full day) | Tour package | Rental car", zone: "Ciwidey" },
            { activity: "Shopping at Braga Street", time: "2:00 PM - 6:00 PM", hours: "Shops open 10:00 AM - 9:00 PM", address: "Jl. Braga, Sumur Bandung, Bandung 40111", transport: "Walking in city center | Angkot Rp 5,000 | Taxi: Rp 20,000-30,000", zone: "City Center" },
            { activity: "Visit Trans Studio Mall", time: "2:00 PM - 6:00 PM", hours: "Mall open 10:00 AM - 10:00 PM", address: "Jl. Gatot Subroto No.289, Cibangkong, Bandung 40273", transport: "Trans Metro Bandung bus | Angkot | Taxi: Rp 40,000-60,000", zone: "East Bandung" },
            { activity: "Explore Paris Van Java Mall", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. Sukajadi No.137-139, Sukajadi, Bandung 40162", transport: "Angkot Cicaheum-Ledeng | Taxi: Rp 30,000-50,000 | Walking from Dago area", zone: "Sukajadi" }
        ],
        evening: [
            { activity: "Sunset at Puncak Bintang viewpoint", time: "4:30 PM - 6:30 PM", hours: "Open daily 24 hours", address: "Jl. Kolonel Masturi, Cihideung, West Bandung", transport: "Private driver (45 min, Rp 250,000 return) | Motorbike rental | Taxi: Rp 150,000", zone: "Lembang" },
            { activity: "Dinner at The Valley Resort Cafe", time: "6:00 PM - 9:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Jl. Dago Giri KM 2.2, Mekarwangi, Lembang 40391", transport: "Private driver from city (30 min, Rp 150,000) | Taxi: Rp 100,000 | Motorbike", zone: "Dago Pakar" },
            { activity: "Braga Street night walk", time: "7:00 PM - 10:00 PM", hours: "Cafes and restaurants 6:00 PM - 12:00 AM", address: "Jl. Braga, Sumur Bandung, Bandung 40111", transport: "Walking in city center | Angkot | Taxi: Rp 20,000-30,000", zone: "City Center" },
            { activity: "Live music at Rumah Seni Sarasvati", time: "7:00 PM - 10:00 PM", hours: "Check schedule, usually Thu-Sun evenings", address: "Jl. Prof. Dr. Suriasmantri No.7, Bandung 40164", transport: "Taxi from city: Rp 40,000-60,000 | Angkot | Private driver", zone: "Cisitu" },
            { activity: "Night culinary tour at Paskal Food Market", time: "6:00 PM - 10:00 PM", hours: "Market open daily 11:00 AM - 11:00 PM", address: "Jl. Pasir Kaliki No.25-27, Bandung 40181", transport: "Walking from Paskal area | Angkot | Taxi: Rp 30,000-50,000", zone: "Pasir Kaliki" },
            { activity: "Rooftop bar at Hilton Bandung", time: "6:00 PM - 11:00 PM", hours: "Bar open 5:00 PM - 12:00 AM", address: "Jl. HOS. Tjokroaminoto No.41-43, Bandung 40181", transport: "Walking from city center hotels | Taxi: Rp 25,000-40,000 | Angkot", zone: "City Center" },
            { activity: "Pasar Baru night shopping", time: "7:00 PM - 10:00 PM", hours: "Market open daily 9:00 AM - 9:00 PM, food stalls until 11:00 PM", address: "Jl. Otto Iskandardinata, Bandung 40181", transport: "Walking in city | Angkot Rp 5,000 | Taxi: Rp 20,000-30,000", zone: "City Center" }
        ]
    },
    "Kuala Lumpur": {
        morning: [
            { activity: "Visit Petronas Twin Towers & KLCC Park", time: "8:30 AM - 11:30 AM", hours: "Towers: Tue-Sun 9:00 AM - 9:00 PM, closed Mon", address: "Kuala Lumpur City Centre, 50088 Kuala Lumpur", transport: "LRT: KLCC Station | Bus: GoKL Green Line | Grab: RM 15-25 from Bukit Bintang", zone: "KLCC" },
            { activity: "Explore Batu Caves Temple", time: "7:00 AM - 10:00 AM", hours: "Open daily 6:00 AM - 9:00 PM", address: "Gombak, 68100 Batu Caves, Selangor", transport: "KTM Komuter: Batu Caves Station | Bus: 11D from Titiwangsa | Grab: RM 30-40, 30 mins", zone: "Batu Caves" },
            { activity: "Tour Central Market & Chinatown", time: "9:00 AM - 12:00 PM", hours: "Market: 10:00 AM - 9:30 PM daily", address: "Jalan Hang Kasturi, City Centre, 50050 KL", transport: "LRT: Pasar Seni Station | Monorail: Maharajalela | Grab: RM 10-15 from KLCC", zone: "Chinatown" },
            { activity: "Visit Islamic Arts Museum", time: "9:30 AM - 12:00 PM", hours: "Open daily 10:00 AM - 6:00 PM", address: "Jalan Lembah Perdana, 50480 KL", transport: "LRT: KL Sentral, then Grab RM 8-12 | Bus: RapidKL B112 | Walking: 15 mins from Pasar Seni", zone: "Lake Gardens" },
            { activity: "Walk through KL Bird Park", time: "8:00 AM - 11:00 AM", hours: "Open daily 9:00 AM - 6:00 PM", address: "920, Jalan Cenderawasih, Perdana Botanical Gardens", transport: "Hop-on Hop-off Bus: Stop 18 | Grab: RM 12-18 from city | Bus: B112", zone: "Lake Gardens" },
            { activity: "Explore KL Forest Eco Park & Canopy Walk", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 6:00 PM", address: "Jalan Raja Chulan, Bukit Nanas, 50250 KL", transport: "Monorail: Bukit Nanas Station, 5 min walk | Grab: RM 8-12 | Walking: 10 mins from Bukit Bintang", zone: "Bukit Nanas" },
            { activity: "Tour Merdeka Square & Sultan Abdul Samad Building", time: "8:30 AM - 11:00 AM", hours: "Square open 24hrs, buildings exterior viewing", address: "Jalan Raja, City Centre, 50050 KL", transport: "LRT: Masjid Jamek Station | Monorail: Maharajalela | Grab: RM 10-15 | Walking area", zone: "City Centre" }
        ],
        afternoon: [
            { activity: "Shopping at Pavilion & Lot 10", time: "1:00 PM - 5:00 PM", hours: "Malls: 10:00 AM - 10:00 PM daily", address: "168, Jalan Bukit Bintang, 55100 KL", transport: "Monorail: Bukit Bintang Station | Bus: GoKL Purple Line | Grab: RM 12-18 from KLCC", zone: "Bukit Bintang" },
            { activity: "Visit National Museum & Planetarium", time: "2:00 PM - 5:00 PM", hours: "Museum: 9:00 AM - 6:00 PM daily", address: "Jabatan Muzium Malaysia, Jalan Damansara, 50566", transport: "LRT: KL Sentral, then Grab RM 10-15 | Bus: B112 | Hop-on Hop-off Bus", zone: "Lake Gardens" },
            { activity: "Explore Thean Hou Temple", time: "2:00 PM - 4:30 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "65, Persiaran Endah, Taman Persiaran Desa, 50460", transport: "LRT: Tun Sambanthan, then Grab RM 8-12 | Bus: RapidKL U63 | Taxi: RM 15-20", zone: "Mid Valley" },
            { activity: "Visit Aquaria KLCC", time: "2:00 PM - 5:00 PM", hours: "Open daily 10:00 AM - 8:00 PM", address: "Kuala Lumpur Convention Centre, Jalan Pinang", transport: "LRT: KLCC Station, direct connection | Walking: 5 mins from Petronas | Grab: RM 15-20", zone: "KLCC" },
            { activity: "Tour Royal Selangor Pewter Factory", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 5:00 PM", address: "4, Jalan Usahawan 6, Setapak Jaya, 53300 KL", transport: "LRT: Wangsa Maju, then Grab RM 10-15 | Taxi: RM 25-30 from city | Tours available", zone: "Setapak" },
            { activity: "Explore Berjaya Times Square & Shopping", time: "2:00 PM - 6:00 PM", hours: "Mall: 10:00 AM - 10:00 PM daily", address: "1, Jalan Imbi, Imbi, 55100 KL", transport: "Monorail: Imbi Station, direct | Bus: GoKL lines | Grab: RM 10-15 | Indoor theme park", zone: "Imbi" },
            { activity: "Visit KL Tower Observation Deck", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 10:00 PM", address: "2, Jalan Punchak, Off Jalan P. Ramlee, 50250", transport: "Monorail: Bukit Nanas, 10 min walk | Grab: RM 10-15 | Shuttle bus from Bukit Bintang", zone: "Bukit Nanas" }
        ],
        evening: [
            { activity: "Dinner at Jalan Alor Food Street", time: "6:30 PM - 9:00 PM", hours: "Stalls: 5:00 PM - 4:00 AM daily", address: "Jalan Alor, Bukit Bintang, 50200 KL", transport: "Monorail: Bukit Bintang, 5 min walk | Grab: RM 12-18 | Walking from Pavilion", zone: "Bukit Bintang" },
            { activity: "Heli Lounge Bar at rooftop", time: "7:00 PM - 10:00 PM", hours: "Open daily 5:00 PM - 1:00 AM", address: "34th Floor, Menara KH, Jalan Sultan Ismail", transport: "Monorail: Bukit Bintang, 10 min walk | Grab: RM 12-18 | Spectacular city views", zone: "Bukit Bintang" },
            { activity: "Petronas Towers Light Show & KLCC Fountain", time: "7:30 PM - 9:30 PM", hours: "Fountain shows: 7:30 PM, 8:00 PM, 8:30 PM, 9:00 PM", address: "KLCC Park, Kuala Lumpur City Centre", transport: "LRT: KLCC Station | Grab: RM 15-20 | Free outdoor show", zone: "KLCC" },
            { activity: "Night market at Petaling Street", time: "6:00 PM - 10:00 PM", hours: "Market: 9:00 AM - 11:00 PM daily", address: "Jalan Petaling, City Centre, 50000 KL", transport: "LRT: Pasar Seni Station | Grab: RM 10-15 | Bargaining expected", zone: "Chinatown" },
            { activity: "SkyBar at Traders Hotel", time: "6:00 PM - 9:00 PM", hours: "Open daily 6:00 PM - 1:00 AM", transport: "LRT: KLCC, 8 min walk | Grab: RM 15-20 | Pool bar with KLCC views", address: "Kuala Lumpur City Centre", zone: "KLCC" },
            { activity: "Explore Changkat Bukit Bintang nightlife", time: "8:00 PM - 12:00 AM", hours: "Bars: 5:00 PM - 3:00 AM", address: "Changkat Bukit Bintang, 50200 KL", transport: "Monorail: Bukit Bintang, 8 min walk | Grab: RM 12-18 | Bar street", zone: "Bukit Bintang" },
            { activity: "Dinner cruise on Lake Titiwangsa", time: "7:00 PM - 9:30 PM", hours: "Cruises: 7:00 PM & 8:30 PM", address: "Taman Tasik Titiwangsa, 53200 KL", transport: "LRT: Titiwangsa Station | Grab: RM 20-25 | Advance booking recommended", zone: "Titiwangsa" }
        ]
    },
    "Penang": {
        morning: [
            { activity: "Explore George Town UNESCO Heritage Zone", time: "8:00 AM - 11:30 AM", hours: "Walking tour 24hrs, most shops 10:00 AM - 6:00 PM", address: "Georgetown, 10200 George Town, Penang", transport: "Rapid Penang Bus: CAT (free) | Grab: RM 10-15 from hotels | Walking area", zone: "Georgetown" },
            { activity: "Visit Kek Lok Si Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 7:00 PM", address: "1000-L, Tingkat Lembah Ria 1, 11500 Ayer Itam", transport: "Rapid Penang: 201, 203, 204 | Grab: RM 15-20, 25 mins | Parking available", zone: "Ayer Itam" },
            { activity: "Tour Penang Hill & Funicular Railway", time: "8:30 AM - 12:00 PM", hours: "Funicular: 6:30 AM - 11:00 PM daily", address: "Jalan Stesen Bukit Bendera, 11500 Ayer Itam", transport: "Rapid Penang: 204 | Grab: RM 15-20 from Georgetown | Early visit recommended", zone: "Penang Hill" },
            { activity: "Visit Penang Peranakan Mansion", time: "9:30 AM - 12:00 PM", hours: "Open daily 9:30 AM - 5:00 PM", address: "29, Church St, George Town, 10200", transport: "Rapid Penang: CAT bus (free) | Grab: RM 8-12 | Walking: Central Georgetown", zone: "Georgetown" },
            { activity: "Explore Clan Jetties", time: "8:00 AM - 11:00 AM", hours: "Open 24hrs, temples 7:00 AM - 7:00 PM", address: "Pengkalan Weld, George Town, 10300", transport: "Rapid Penang: CAT | Grab: RM 10-15 | Walking: 15 mins from Komtar", zone: "Georgetown" },
            { activity: "Visit Penang Street Art & Murals Tour", time: "9:00 AM - 12:00 PM", hours: "24hrs outdoor murals", address: "Armenian Street & surrounding, 10200", transport: "Rapid Penang: CAT (free) | Grab: RM 8-12 | Walking tour recommended", zone: "Georgetown" },
            { activity: "Tour Khoo Kongsi Clan House", time: "9:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 5:00 PM", address: "18, Cannon Square, George Town, 10450", transport: "Rapid Penang: CAT | Grab: RM 10-12 | Walking: Central Georgetown area", zone: "Georgetown" }
        ],
        afternoon: [
            { activity: "Lunch at Gurney Drive Hawker Centre", time: "12:00 PM - 2:00 PM", hours: "Food stalls: 12:00 PM - 12:00 AM", address: "Persiaran Gurney, George Town, 10250", transport: "Rapid Penang: 101, 102, 103, 104 | Grab: RM 12-18 | Seafront dining", zone: "Gurney Drive" },
            { activity: "Visit Penang National Park & Canopy Walk", time: "1:00 PM - 5:00 PM", hours: "Park: 7:30 AM - 6:00 PM daily", address: "Jalan Hassan Abas, 11050 Teluk Bahang", transport: "Rapid Penang: 101 | Grab: RM 35-45, 45 mins | Boat to beaches available", zone: "Teluk Bahang" },
            { activity: "Explore Batu Ferringhi Beach", time: "2:00 PM - 5:30 PM", hours: "Beach 24hrs, water sports 9:00 AM - 6:00 PM", address: "Batu Ferringhi, 11100 Penang", transport: "Rapid Penang: 101, 102 | Grab: RM 25-35, 30 mins | Resort area", zone: "Batu Ferringhi" },
            { activity: "Visit Tropical Spice Garden", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "Lone Crag Villa, Jalan Teluk Bahang, 11050", transport: "Rapid Penang: 101 | Grab: RM 30-40 | Cooking classes available", zone: "Teluk Bahang" },
            { activity: "Shopping at Gurney Plaza & Paragon", time: "2:00 PM - 6:00 PM", hours: "Malls: 10:00 AM - 10:00 PM daily", address: "170, Persiaran Gurney, 10250", transport: "Rapid Penang: 101-104, CAT | Grab: RM 12-18 | Waterfront malls", zone: "Gurney Drive" },
            { activity: "Visit Penang Toy Museum", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "108, Lebuh Pantai, George Town, 10300", transport: "Rapid Penang: CAT | Grab: RM 10-12 | Walking distance from pier", zone: "Georgetown" },
            { activity: "Explore Little India & Markets", time: "2:00 PM - 5:30 PM", hours: "Shops: 10:00 AM - 8:00 PM", address: "Lebuh Pasar, George Town, 10200", transport: "Rapid Penang: CAT (free) | Grab: RM 8-12 | Market shopping area", zone: "Georgetown" }
        ],
        evening: [
            { activity: "Dinner at New Lane Hawker Centre (Lorong Baru)", time: "6:00 PM - 9:00 PM", hours: "Stalls: 6:00 PM - 1:00 AM", address: "New Lane (Lorong Baru), 10400 Penang", transport: "Rapid Penang: 101, 103, 104, CAT | Grab: RM 10-15 | Famous food street", zone: "Georgetown" },
            { activity: "Penang Hill Night Visit & Sky Dining", time: "6:30 PM - 9:30 PM", hours: "Funicular till 11:00 PM", address: "Jalan Stesen Bukit Bendera, 11500", transport: "Rapid Penang: 204 | Grab: RM 15-20 | Sunset & city lights view", zone: "Penang Hill" },
            { activity: "Batu Ferringhi Night Market", time: "7:00 PM - 11:00 PM", hours: "Market: 7:00 PM - 12:00 AM daily", address: "Jalan Batu Ferringhi, 11100", transport: "Rapid Penang: 101, 102 | Grab: RM 25-35 | Souvenir shopping", zone: "Batu Ferringhi" },
            { activity: "TOP Penang Rainbow Skywalk at Komtar", time: "6:00 PM - 9:00 PM", hours: "Open daily 10:00 AM - 10:00 PM", address: "Komtar, Jalan Penang, 10000", transport: "Rapid Penang: Most routes to Komtar | Grab: RM 10-15 | 68th floor", zone: "Georgetown" },
            { activity: "Sunset at Gurney Drive Promenade", time: "6:00 PM - 8:00 PM", hours: "Promenade 24hrs, stalls 12:00 PM - 12:00 AM", address: "Persiaran Gurney, 10250", transport: "Rapid Penang: 101-104 | Grab: RM 12-18 | Seaside walk", zone: "Gurney Drive" },
            { activity: "Bar hopping at Chulia Street", time: "8:00 PM - 12:00 AM", hours: "Bars: 6:00 PM - 2:00 AM", address: "Chulia Street, George Town, 10200", transport: "Rapid Penang: CAT | Grab: RM 10-12 | Backpacker area bars", zone: "Georgetown" },
            { activity: "Penang Street Food Tour by night", time: "7:00 PM - 10:00 PM", hours: "Various hawker centres till 1:00 AM", address: "Multiple locations in George Town", transport: "Walking tour | Grab between spots RM 8-15 | Guided tours available", zone: "Georgetown" }
        ]
    },
    "Langkawi": {
        morning: [
            { activity: "Cable Car & Sky Bridge at Gunung Mat Cincang", time: "8:00 AM - 11:30 AM", hours: "Open daily 9:30 AM - 7:00 PM", address: "Oriental Village, Burau Bay, 07000 Langkawi", transport: "Taxi: RM 25-35, 20 mins from Kuah | Hotel shuttles | Parking available", zone: "Pantai Kok" },
            { activity: "Island hopping tour (Pulau Dayang Bunting, Beras Basah, Singa Besar)", time: "9:00 AM - 1:00 PM", hours: "Tours 9:00 AM - 5:00 PM", address: "Depart from Kuah Jetty or Pantai Cenang", transport: "Boat tours RM 35-50 per person | Hotel pickups available | 4-hour tour", zone: "Island Tour" },
            { activity: "Visit Langkawi Wildlife Park", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:30 AM - 6:00 PM", address: "Lot 1485, Jalan Ayer Hangat, Kampung Belanga Pecah, 07000", transport: "Taxi: RM 15-25 from Kuah | Grab available | Free parking", zone: "Central" },
            { activity: "Explore Kilim Karst Geoforest Park mangrove tour", time: "8:00 AM - 12:00 PM", hours: "Tours 9:00 AM - 5:00 PM", address: "Kilim Karst Geoforest Park, 07000 Langkawi", transport: "Taxi: RM 30-40 from Pantai Cenang | Boat tours RM 80-120 | Half-day tour", zone: "Kilim" },
            { activity: "Visit Seven Wells Waterfall (Telaga Tujuh)", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Jalan Telaga Tujuh, Mukim Padang Matsirat, 07000", transport: "Taxi: RM 25-35 from beaches | Near Cable Car | Hiking trail 15-20 mins", zone: "Pantai Kok" },
            { activity: "Beach morning at Tanjung Rhu Beach", time: "8:00 AM - 11:30 AM", hours: "Beach open 24hrs", address: "Tanjung Rhu, Mukim Air Hangat, 07000", transport: "Taxi: RM 35-45 from Pantai Cenang | Secluded beach | Hotel shuttles", zone: "North" },
            { activity: "Tour Langkawi Craft Complex (Kompleks Kraf)", time: "9:00 AM - 12:00 PM", hours: "Open daily 10:00 AM - 6:00 PM, closed Fri 12-2:45 PM", address: "Jalan Teluk Yu, Kampung Kilim, 07000", transport: "Taxi: RM 20-30 from Kuah | Free entry | Batik demonstrations", zone: "Central" }
        ],
        afternoon: [
            { activity: "Underwater World Langkawi aquarium", time: "1:00 PM - 4:00 PM", hours: "Open daily 10:00 AM - 6:00 PM", address: "Pantai Cenang, 07000 Langkawi", transport: "Walking from Pantai Cenang hotels | Taxi: RM 15-25 from Kuah | Penguin feeding 11:30 AM", zone: "Pantai Cenang" },
            { activity: "Duty-free shopping at Kuah town", time: "2:00 PM - 5:30 PM", hours: "Shops: 9:00 AM - 7:00 PM, some close 9:00 PM", address: "Kuah Town, 07000 Langkawi", transport: "Central Kuah | Walking area | Taxi: RM 20-30 from beaches", zone: "Kuah" },
            { activity: "Visit Galeria Perdana (Mahathir's museum)", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:30 AM - 5:30 PM", address: "Jalan Air Hangat, Kampung Kilim, 07000", transport: "Taxi: RM 20-30 from Kuah | Near hot springs | Free entry", zone: "Central" },
            { activity: "Relax at Pantai Cenang Beach", time: "2:00 PM - 6:00 PM", hours: "Beach 24hrs, water sports 9:00 AM - 6:00 PM", address: "Pantai Cenang, 07000 Langkawi", transport: "Main beach area | Walking from hotels | Jet ski, parasailing available", zone: "Pantai Cenang" },
            { activity: "Visit Atma Alam Batik Art Village", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "Jln Teluk Baru, Padang Matsirat, 07100", transport: "Taxi: RM 20-30 from Pantai Cenang | Batik workshop | Cultural center", zone: "Padang Matsirat" },
            { activity: "Explore Cenang Mall & shopping", time: "2:00 PM - 6:00 PM", hours: "Mall: 10:00 AM - 10:00 PM daily", address: "Lot 909, Jalan Pantai Cenang, 07000", transport: "Walking from Pantai Cenang | Taxi: RM 15-20 from Kuah | Dining & shopping", zone: "Pantai Cenang" },
            { activity: "Visit Makam Mahsuri (Mahsuri's Tomb & Museum)", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Kampung Mawat, 07000 Langkawi", transport: "Taxi: RM 15-25 from Pantai Cenang | Cultural site | Traditional house", zone: "Mawat" }
        ],
        evening: [
            { activity: "Sunset cruise around Langkawi islands", time: "5:30 PM - 8:00 PM", hours: "Cruises depart 5:30-6:00 PM", address: "Depart from Perdana Quay or Royal Langkawi Yacht Club", transport: "Hotel pickups available | RM 150-250 per person | Dinner included", zone: "Kuah" },
            { activity: "Dinner at Pantai Cenang beachfront restaurants", time: "6:30 PM - 9:00 PM", hours: "Restaurants: 12:00 PM - 11:00 PM", address: "Pantai Cenang, 07000 Langkawi", transport: "Walking along beach | Taxi: RM 20-30 from Kuah | Seafood BBQ", zone: "Pantai Cenang" },
            { activity: "Bar hopping at Pantai Tengah", time: "8:00 PM - 11:00 PM", hours: "Bars: 5:00 PM - 1:00 AM", address: "Pantai Tengah, 07000 Langkawi", transport: "Taxi: RM 10-15 from Pantai Cenang | Beach bars | Live music", zone: "Pantai Tengah" },
            { activity: "Night market at Kuah (Wed, Sat, Sun)", time: "6:00 PM - 10:00 PM", hours: "Market: 6:00 PM - 11:00 PM", address: "Various locations in Kuah town", transport: "Taxi: RM 20-30 from beaches | Local food | Souvenirs", zone: "Kuah" },
            { activity: "Eagle feeding show at Kilim Jetty (sunset)", time: "5:30 PM - 7:00 PM", hours: "Daily at sunset, weather permitting", address: "Kilim Jetty, 07000 Langkawi", transport: "Taxi: RM 30-40 from Pantai Cenang | Part of geopark tours | Free viewing", zone: "Kilim" },
            { activity: "Live music at beach bars in Cenang", time: "8:00 PM - 12:00 AM", hours: "Bars: 5:00 PM - 1:00 AM", address: "Jalan Pantai Cenang, 07000", transport: "Walking along beach strip | Taxi: RM 20-30 | Multiple venues", zone: "Pantai Cenang" },
            { activity: "Stargazing at quiet beaches (Tanjung Rhu or Datai Bay)", time: "8:00 PM - 10:00 PM", hours: "Beach 24hrs, best after 8:00 PM", address: "Tanjung Rhu or Datai Bay", transport: "Taxi: RM 35-45 | Private beaches | Clear skies", zone: "North" }
        ]
    },
    "Malacca": {
        morning: [
            { activity: "Walk along Jonker Street & Heritage zone", time: "8:00 AM - 11:30 AM", hours: "Shops: 10:00 AM - 6:00 PM, weekend night market Fri-Sun", address: "Jalan Hang Jebat (Jonker Street), 75200 Melaka", transport: "Walking from city center | Panorama Melaka bus RM 5 | Grab: RM 8-12", zone: "Jonker Street" },
            { activity: "Visit A Famosa Fort & St. Paul's Hill", time: "8:00 AM - 11:00 AM", hours: "Open 24hrs, free entry", address: "Jalan Kota, Banda Hilir, 75000 Melaka", transport: "Walking from Dutch Square | Panorama bus | Grab: RM 8-12 | Historical ruins", zone: "Historic Center" },
            { activity: "Explore Dutch Square & Christ Church", time: "8:30 AM - 11:00 AM", hours: "Church: Mon-Sat 9:00 AM - 5:00 PM, Sun 9:00 AM - 12:00 PM", address: "Dutch Square, 75000 Melaka", transport: "Walking area | Panorama bus | Grab: RM 8-12 | Landmark clock tower", zone: "Dutch Square" },
            { activity: "Tour Baba & Nyonya Heritage Museum", time: "9:30 AM - 12:00 PM", hours: "Open daily 10:00 AM - 5:00 PM", address: "48-50, Jalan Tun Tan Cheng Lock, 75200", transport: "Walking from Jonker Street | Grab: RM 8-12 | Guided tours available", zone: "Jonker Street" },
            { activity: "Visit Cheng Hoon Teng Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 7:00 PM", address: "25, Jalan Tokong, 75200 Melaka", transport: "Walking from Jonker Street 5 mins | Grab: RM 8-12 | Oldest Chinese temple", zone: "Jonker Street" },
            { activity: "Explore Kampung Kling Mosque & Harmony Street", time: "9:00 AM - 11:30 AM", hours: "Mosque: 9:00 AM - 6:00 PM, closed during prayers", address: "Jalan Tukang Emas, 75200 Melaka", transport: "Walking from Jonker Street | Religious harmony area | Free entry", zone: "Harmony Street" },
            { activity: "Visit Malacca Sultanate Palace Museum", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 5:30 PM", address: "Jalan Kota, 75000 Melaka", transport: "Walking from A Famosa | Panorama bus | Grab: RM 10-15 | Replica palace", zone: "Historic Center" }
        ],
        afternoon: [
            { activity: "Lunch at Jonker Walk food stalls & chicken rice ball", time: "12:00 PM - 2:00 PM", hours: "Famous stalls: 10:00 AM - 5:00 PM (sell out early)", address: "Jonker Street area, 75200 Melaka", transport: "Walking area | Try chicken rice balls | Nyonya laksa", zone: "Jonker Street" },
            { activity: "Visit Stadthuys & Museums (History, Ethnography)", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 5:30 PM", address: "Dutch Square, Jalan Kota, 75000", transport: "Walking from Dutch Square | Combined tickets available | Red building", zone: "Dutch Square" },
            { activity: "Melaka River Cruise", time: "2:00 PM - 3:30 PM", hours: "Cruises: 9:00 AM - 11:00 PM daily", address: "Melaka River Cruise Jetty, Jalan Laksamana", transport: "Walking from Jonker Street | Grab: RM 8-12 | 45-min cruise RM 25-30", zone: "River" },
            { activity: "Shopping at Mahkota Parade Mall", time: "2:00 PM - 6:00 PM", hours: "Mall: 10:00 AM - 10:00 PM daily", address: "Jalan Merdeka, 75000 Melaka", transport: "Panorama bus | Grab: RM 10-15 from Jonker | Air-conditioned mall", zone: "Mahkota" },
            { activity: "Visit Maritime Museum & replica ship", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 5:30 PM", address: "Quayside Road, 75000 Melaka", transport: "Walking from Dutch Square 10 mins | Panorama bus | Ship replica museum", zone: "Riverside" },
            { activity: "Explore Menara Taming Sari (Revolving Tower)", time: "2:00 PM - 5:00 PM", hours: "Open daily 10:00 AM - 11:00 PM", address: "Jalan Merdeka, Banda Hilir, 75000", transport: "Walking from Dutch Square | Grab: RM 8-12 | 360° city views", zone: "Banda Hilir" },
            { activity: "Visit Melaka Straits Mosque (floating mosque)", time: "3:00 PM - 6:00 PM", hours: "Open daily 9:00 AM - 6:00 PM except prayer times", address: "Pulau Melaka, Jalan Pulau Melaka 8, 75000", transport: "Grab: RM 12-18, 15 mins | Sunset views | Modest dress required", zone: "Pulau Melaka" }
        ],
        evening: [
            { activity: "Jonker Street Night Market (Fri-Sun)", time: "6:00 PM - 11:00 PM", hours: "Night market: 6:00 PM - 12:00 AM", address: "Jonker Street, 75200 Melaka", transport: "Walking area | Grab: RM 8-12 | Food, souvenirs, antiques", zone: "Jonker Street" },
            { activity: "Dinner at Portuguese Settlement (Ujong Pasir)", time: "6:30 PM - 9:00 PM", hours: "Restaurants: 12:00 PM - 11:00 PM", address: "Portuguese Settlement, Ujong Pasir, 75050", transport: "Grab: RM 12-18, 10 mins | Seafood BBQ | Cultural shows weekends", zone: "Portuguese Square" },
            { activity: "River cruise at night (better lighting)", time: "7:00 PM - 8:30 PM", hours: "Evening cruises till 11:00 PM", address: "Melaka River Cruise Jetty", transport: "Walking from Jonker | Grab: RM 8-12 | Illuminated murals & buildings", zone: "River" },
            { activity: "Light show at Dutch Square", time: "7:30 PM - 8:30 PM", hours: "Shows: 7:00 PM - 11:00 PM", address: "Dutch Square, 75000 Melaka", transport: "Walking from Jonker 5 mins | Free viewing | Fountain light show", zone: "Dutch Square" },
            { activity: "Bar hopping at Heeren Street", time: "8:00 PM - 11:00 PM", hours: "Bars: 6:00 PM - 1:00 AM", address: "Jalan Tun Tan Cheng Lock (Heeren St)", transport: "Walking from Jonker Street | Grab: RM 8-12 | Heritage building bars", zone: "Heeren Street" },
            { activity: "Night cycling tour along river & heritage sites", time: "7:00 PM - 9:00 PM", hours: "Tours: 7:00 PM daily", address: "Depart from tour operators near Jonker", transport: "Meeting points in city center | Guided tours RM 50-80 | 2-hour cycle", zone: "City Tour" },
            { activity: "Visit The Shore Sky Tower at night", time: "7:00 PM - 9:30 PM", hours: "Open daily 10:00 AM - 10:30 PM", address: "Jalan Persisiran Bunga Raya, 75100", transport: "Grab: RM 12-18 from city | Oceanarium inside | Night views of straits", zone: "The Shore" }
        ]
    },
    "Kota Kinabalu": {
        morning: [
            { activity: "Visit Tunku Abdul Rahman Marine Park island hopping", time: "8:00 AM - 12:00 PM", hours: "Boats: 8:00 AM - 4:00 PM daily", address: "Jesselton Point Ferry Terminal, 88000 KK", transport: "Walking from waterfront | Taxi: RM 10-15 | Boats RM 20-30 return + park fee", zone: "Islands" },
            { activity: "Climb Mount Kinabalu summit attempt (2-day trek)", time: "7:00 AM - Start", hours: "Park: 7:00 AM - 6:00 PM, permits required", address: "Mount Kinabalu Park, Ranau, 89300 Sabah", transport: "Van/tour: RM 50-80, 2 hours | Permits RM 200-500 | Guide mandatory", zone: "Mount Kinabalu" },
            { activity: "Explore Sabah State Museum & Heritage Village", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 5:00 PM", address: "Jalan Muzium, 88300 Kota Kinabalu", transport: "City bus: 5A | Taxi: RM 10-15, 10 mins | Free entry", zone: "Sembulan" },
            { activity: "Visit Kota Kinabalu City Mosque (floating mosque)", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM except prayers", address: "Jalan Teluk Likas, 88400 Kota Kinabalu", transport: "City bus: 5A, 16 | Taxi: RM 12-18 | Modest dress, RM 5 entry", zone: "Likas" },
            { activity: "Tour Signal Hill Observatory Platform", time: "8:00 AM - 10:30 AM", hours: "Open 24hrs, free entry", address: "Signal Hill, 88300 Kota Kinabalu", transport: "Taxi: RM 10-15 | Walking: 20 mins uphill | Panoramic city views", zone: "Signal Hill" },
            { activity: "Lok Kawi Wildlife Park visit", time: "8:30 AM - 12:00 PM", hours: "Open daily 9:30 AM - 5:30 PM", address: "Jalan Lok Kawi, 88100 Penampang", transport: "Taxi: RM 30-40, 30 mins | Tour packages available | Orangutans & proboscis monkeys", zone: "Lok Kawi" },
            { activity: "Mari Mari Cultural Village experience", time: "9:00 AM - 12:00 PM", hours: "Tours: 10:00 AM, 2:00 PM, 10:30 AM (Sat)", address: "Inanam, Kota Kinabalu, 88450", transport: "Taxi: RM 30-40, 30 mins | Tours RM 180 per person | Advance booking", zone: "Inanam" }
        ],
        afternoon: [
            { activity: "Lunch at Filipino Market Seafood Restaurant", time: "12:00 PM - 2:00 PM", hours: "Market: 7:00 AM - 6:00 PM, restaurants till 10:00 PM", address: "Jalan Tun Fuad Stephens, 88000 KK", transport: "Walking from waterfront | Taxi: RM 8-12 | Fresh seafood", zone: "Waterfront" },
            { activity: "Shopping at Suria Sabah & Centre Point", time: "2:00 PM - 5:30 PM", hours: "Malls: 10:00 AM - 10:00 PM daily", address: "Jalan Tun Fuad Stephens, 88000", transport: "Walking from waterfront hotels | Taxi: RM 10-15 | Central malls", zone: "City Center" },
            { activity: "Visit Puh Toh Tze Buddhist Temple", time: "2:00 PM - 4:30 PM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Jalan Kolombong, 88300 Kota Kinabalu", transport: "City bus: 5A | Taxi: RM 12-18, 15 mins | Hilltop temple", zone: "Kolombong" },
            { activity: "Explore Gaya Street Sunday Market (Sun only)", time: "6:00 AM - 1:00 PM", hours: "Market: Sundays 6:00 AM - 1:00 PM", address: "Jalan Gaya, 88000 Kota Kinabalu", transport: "Walking from city center | Local crafts, food, pearls | Morning only", zone: "Gaya Street" },
            { activity: "Mangrove River Cruise at Kawa Kawa", time: "2:00 PM - 6:00 PM", hours: "Tours: afternoon/sunset slots", address: "Kawa Kawa Village, 89500 Kota Belud", transport: "Tour pickups RM 180-250 per person | 1.5 hours from KK | Proboscis monkeys & fireflies", zone: "Kawa Kawa" },
            { activity: "North Borneo Railway vintage train ride", time: "9:30 AM - 1:30 PM", hours: "Wed & Sat only, 9:30 AM departure", address: "Tanjung Aru Station, 88100 KK", transport: "Taxi: RM 12-18 to station | Advance booking | Colonial-era train to Papar", zone: "Tanjung Aru" },
            { activity: "Sabah Art Gallery visit", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 9:00 AM - 5:00 PM", address: "Sabah State Library Complex, 88300", transport: "City bus: 5A | Taxi: RM 10-15 | Local art exhibitions", zone: "Sembulan" }
        ],
        evening: [
            { activity: "Sunset at Tanjung Aru Beach", time: "5:30 PM - 7:30 PM", hours: "Beach 24hrs, food stalls 12:00 PM - 10:00 PM", address: "Tanjung Aru Beach, 88100 KK", transport: "Taxi: RM 12-18, 10 mins | City bus: 16 | Famous sunset spot", zone: "Tanjung Aru" },
            { activity: "Seafood dinner at Welcome Seafood Restaurant", time: "6:00 PM - 9:00 PM", hours: "Open daily 11:00 AM - 11:00 PM", address: "Asia City Complex, 88300 Kota Kinabalu", transport: "Taxi: RM 10-15 from city | Famous for butter prawns | Reservations recommended", zone: "Asia City" },
            { activity: "Night market at Sinsuran Complex", time: "5:00 PM - 10:00 PM", hours: "Market: 5:00 PM - 11:00 PM daily", address: "Jalan Sinsuran, 88000 Kota Kinabalu", transport: "Walking from city center | Taxi: RM 8-12 | Local food & souvenirs", zone: "Sinsuran" },
            { activity: "Fireflies watching tour at Klias Wetlands", time: "3:00 PM - 9:00 PM", hours: "Afternoon/evening tours daily", address: "Klias Wetlands, Beaufort, 89800 Sabah", transport: "Tour pickups RM 180-250 | 2 hours from KK | Dinner + boat cruise", zone: "Klias" },
            { activity: "Drinks at El Centro rooftop bar", time: "7:00 PM - 11:00 PM", hours: "Open daily 11:00 AM - 1:00 AM", address: "Hyatt Regency, Jalan Datuk Salleh Sulong, 88000", transport: "Taxi: RM 10-15 | Grab available | Ocean views", zone: "City Center" },
            { activity: "Explore Waterfront Esplanade & night food stalls", time: "6:00 PM - 10:00 PM", hours: "Esplanade 24hrs, stalls 5:00 PM - 11:00 PM", address: "Jalan Haji Saman, 88000 KK", transport: "Walking along waterfront | Taxi: RM 8-12 | BBQ seafood stalls", zone: "Waterfront" },
            { activity: "Bar hopping at Australian Place", time: "8:00 PM - 12:00 AM", hours: "Bars: 5:00 PM - 2:00 AM", address: "Block I, Lorong Dewan, 88000 KK", transport: "Walking from Waterfront | Taxi: RM 10-15 | Expat bars & clubs", zone: "City Center" }
        ]
    },
    "Johor Bahru": {
        morning: [
            { activity: "Visit Sultan Abu Bakar State Mosque", time: "8:00 AM - 11:00 AM", hours: "Sat-Thu 8:00 AM - 6:00 PM, Fri 8:00 AM - 12:00 PM & 2:00 PM - 6:00 PM", address: "Jalan Gertak Merah, 80000 JB", transport: "Bus: Causeway Link CW1, CW2 | Grab: RM 8-15 | Victorian-Moorish architecture", zone: "City Center" },
            { activity: "Explore Johor Bahru Old Chinese Temple", time: "8:00 AM - 10:30 AM", hours: "Daily 8:00 AM - 6:00 PM", address: "Jalan Trus, 80000 JB", transport: "Walking from JB Sentral | Bus: 777 | Grab: RM 6-10 | Historic temple", zone: "Heritage District" },
            { activity: "Shop at Johor Bahru City Square", time: "10:00 AM - 12:30 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "106-108, Jalan Wong Ah Fook, 80000", transport: "Walking from JB Sentral | Connected to Malaysia immigration | Major mall", zone: "City Center" },
            { activity: "Visit Arulmigu Sri Rajakaliamman Glass Temple", time: "8:00 AM - 11:30 AM", hours: "Daily 6:00 AM - 9:00 PM", address: "Jalan Dato Dalam, Taman Abad, 80250", transport: "Bus: 207 | Grab: RM 12-18 | Unique glass-decorated temple", zone: "Taman Abad" },
            { activity: "Tour Sultan Ibrahim Building", time: "9:00 AM - 11:00 AM", hours: "Weekdays 9:00 AM - 12:00 PM (exterior viewing)", address: "Bukit Timbalan, 80000 JB", transport: "Bus: CW1, 777 | Grab: RM 8-12 | Colonial architecture", zone: "Bukit Timbalan" },
            { activity: "Explore KSL City Mall", time: "10:00 AM - 12:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "33, Jalan Seladang, Taman Abad, 80250", transport: "Bus: 207 | Grab: RM 15-20 | Ice skating & entertainment", zone: "Taman Abad" },
            { activity: "Visit Angry Birds Activity Park", time: "10:00 AM - 12:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "Komtar JBCC, Jalan Wong Ah Fook, 80000", transport: "Walking from City Square | Bus: 777, CW1 | Family attraction", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Tour Istana Besar (Grand Palace Museum)", time: "1:00 PM - 3:30 PM", hours: "Sat-Thu 9:00 AM - 5:00 PM", address: "Jalan Tun Dr Ismail, 80000 JB", transport: "Bus: 777 | Grab: RM 10-15 | Royal heritage museum", zone: "Bukit Timbalan" },
            { activity: "Visit LEGOLAND Malaysia Resort", time: "10:00 AM - 5:00 PM", hours: "Daily 10:00 AM - 6:00 PM (varies)", address: "Nusajaya, 79250 Iskandar Puteri", transport: "Bus: LM1 from Larkin | Grab: RM 35-50, 40 mins | Theme park", zone: "Nusajaya" },
            { activity: "Explore Danga Bay waterfront", time: "2:00 PM - 5:00 PM", hours: "Park 24hrs, shops vary", address: "Jalan Skudai, 80200 JB", transport: "Bus: 222, 223 | Grab: RM 12-18 | Waterfront dining", zone: "Danga Bay" },
            { activity: "Shop at Mid Valley Southkey", time: "12:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "Persiaran Southkey 1, Kota Southkey, 80150", transport: "Bus: 101, 107 | Grab: RM 18-25 | Major shopping mall", zone: "Southkey" },
            { activity: "Visit Johor Zoo", time: "1:00 PM - 4:30 PM", hours: "Daily 8:00 AM - 6:00 PM", address: "Jalan Gertak Merah, 80000 JB", transport: "Bus: CW2 | Grab: RM 10-15 | Wildlife & gardens", zone: "City Center" },
            { activity: "Explore Paradigm Mall", time: "1:00 PM - 5:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "Skudai Highway, 81200 JB", transport: "Bus: 227 | Grab: RM 20-28 | Shopping & dining", zone: "Skudai" },
            { activity: "Visit Tan Hiok Nee Heritage Street", time: "2:00 PM - 5:00 PM", hours: "Shops: 10:00 AM - 6:00 PM (varies)", address: "Jalan Tan Hiok Nee, 80000 JB", transport: "Walking from City Square | Bus: 777 | Heritage & cafés", zone: "Heritage District" }
        ],
        evening: [
            { activity: "Sunset at Danga Bay promenade", time: "6:00 PM - 8:00 PM", hours: "Promenade 24hrs", address: "Jalan Skudai, 80200 JB", transport: "Bus: 222, 223 | Grab: RM 12-18 | Straits view", zone: "Danga Bay" },
            { activity: "Dinner at Meldrum Walk food street", time: "6:00 PM - 9:00 PM", hours: "Stalls: 5:00 PM - 11:00 PM", address: "Jalan Meldrum, 80000 JB", transport: "Walking from City Square | Bus: 777 | Local hawker food", zone: "City Center" },
            { activity: "Night market at Pasar Karat (Thieves Market)", time: "6:00 PM - 10:00 PM", hours: "Fri-Sun 6:00 PM - 12:00 AM", address: "Jalan Segget, 80000 JB", transport: "Walking from JB Sentral | Bus: 777 | Antiques & vintage", zone: "City Center" },
            { activity: "Karaoke at ToTo Music Cafe", time: "7:00 PM - 11:00 PM", hours: "Daily 6:00 PM - 2:00 AM", address: "38, Jalan Sutera Tanjung 8/4, 81300", transport: "Grab: RM 15-22 | Popular KTV lounge", zone: "Taman Sutera" },
            { activity: "Rooftop drinks at Sky Deck Bar", time: "7:00 PM - 11:00 PM", hours: "Daily 5:00 PM - 12:00 AM", address: "DoubleTree by Hilton, Jalan Ngee Heng, 80000", transport: "Walking from City Square | Grab: RM 8-12 | City views", zone: "City Center" },
            { activity: "Explore Taman Sentosa night food court", time: "6:00 PM - 10:00 PM", hours: "Daily 5:00 PM - 11:00 PM", address: "Jalan Straits View, Taman Sentosa, 80150", transport: "Bus: 39 | Grab: RM 18-25 | Local favorites", zone: "Taman Sentosa" },
            { activity: "Shopping at Komtar JBCC night market", time: "6:00 PM - 10:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "Jalan Wong Ah Fook, 80000 JB", transport: "Walking from JB Sentral | Bus: 777, CW1 | Urban mall", zone: "City Center" }
        ]
    },
    "Ipoh": {
        morning: [
            { activity: "Visit Kellie's Castle", time: "9:00 AM - 11:30 AM", hours: "Daily 9:00 AM - 6:00 PM", address: "Batu Gajah, 31000 Perak", transport: "Bus: 66 from Ipoh | Grab: RM 25-35, 30 mins | Unfinished mansion", zone: "Batu Gajah" },
            { activity: "Explore Sam Poh Tong Cave Temple", time: "8:00 AM - 11:00 AM", hours: "Daily 8:00 AM - 6:00 PM", address: "Gunung Rapat, 31350 Ipoh", transport: "Bus: 69 | Grab: RM 12-18 | Limestone cave temple", zone: "Gunung Rapat" },
            { activity: "Walk through Old Town Heritage Trail", time: "8:00 AM - 11:00 AM", hours: "24hrs street viewing", address: "Jalan Panglima, 30000 Ipoh", transport: "Walking from hotels | Bus: 33 | Colonial architecture", zone: "Old Town" },
            { activity: "Visit Perak Museum", time: "9:00 AM - 11:30 AM", hours: "Fri-Wed 9:00 AM - 5:00 PM, Thu closed", address: "Jalan Panglima Bukit Gantang Wahab, 30000", transport: "Walking from Old Town | Bus: 33 | Malaysia's oldest museum", zone: "Old Town" },
            { activity: "Tour Kek Lok Tong Cave Temple & Garden", time: "8:00 AM - 11:00 AM", hours: "Daily 7:00 AM - 6:00 PM", address: "Jalan Kuala Kangsar, Gunung Rapat, 31350", transport: "Bus: 69 | Grab: RM 15-20 | Zen garden in cave", zone: "Gunung Rapat" },
            { activity: "Explore Ipoh Railway Station", time: "8:00 AM - 10:00 AM", hours: "Station 24hrs (for photos)", address: "Jalan Panglima Bukit Gantang Wahab, 30000", transport: "Walking from Old Town | Bus: 2, 33 | 'Taj Mahal of Ipoh'", zone: "City Center" },
            { activity: "Visit Han Chin Pet Soo Museum", time: "9:00 AM - 11:30 AM", hours: "Tue-Fri 9:00 AM - 5:00 PM, Sat-Sun 9:00 AM - 6:00 PM", address: "3, Jalan Bijeh Timah, 30000 Ipoh", transport: "Walking from Old Town | Bus: 33 | Mining heritage", zone: "Old Town" }
        ],
        afternoon: [
            { activity: "Boat tour at Gua Tempurung Cave", time: "1:00 PM - 4:00 PM", hours: "Daily 9:00 AM - 5:00 PM (tours)", address: "Gopeng, 31600 Perak", transport: "Bus: 64 | Grab: RM 40-55, 45 mins | Limestone cave tours", zone: "Gopeng" },
            { activity: "Visit Lost World of Tambun Theme Park", time: "11:00 AM - 5:00 PM", hours: "Daily 11:00 AM - 6:00 PM", address: "1, Persiaran Lagun Sunway 1, 31150 Ipoh", transport: "Bus: 5 | Grab: RM 15-22 | Water park & hot springs", zone: "Tambun" },
            { activity: "Explore Concubine Lane (Lorong Panglima)", time: "2:00 PM - 5:00 PM", hours: "Shops: 10:00 AM - 6:00 PM (varies)", address: "Lorong Panglima, 30000 Ipoh", transport: "Walking from Old Town | Bus: 33 | Cafés & souvenirs", zone: "Old Town" },
            { activity: "Visit Perak Cave Temple", time: "1:00 PM - 3:30 PM", hours: "Daily 7:00 AM - 6:00 PM", address: "Jalan Kuala Kangsar, 31000 Ipoh", transport: "Bus: 66 | Grab: RM 10-15 | Buddhist temple with murals", zone: "Gunung Tasek" },
            { activity: "Shopping at Ipoh Parade", time: "1:00 PM - 5:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "105, Jalan Sultan Abdul Jalil, 30000", transport: "Walking from hotels | Bus: 33, 35 | Main shopping mall", zone: "City Center" },
            { activity: "Visit Qing Xin Ling Leisure & Cultural Village", time: "2:00 PM - 5:00 PM", hours: "Daily 8:00 AM - 6:00 PM", address: "Jalan Kuala Kangsar, 31000 Ipoh", transport: "Bus: 66 | Grab: RM 12-18 | Hillside temple complex", zone: "Gunung Tasek" },
            { activity: "Explore Birch Memorial Clock Tower area", time: "3:00 PM - 5:00 PM", hours: "24hrs outdoor viewing", address: "Jalan Dato Maharaja Lela, 30000 Ipoh", transport: "Walking from Old Town | Bus: 33 | Historic landmark", zone: "Old Town" }
        ],
        evening: [
            { activity: "Dinner at Ipoh Old Town white coffee shops", time: "6:00 PM - 8:30 PM", hours: "Most: 7:00 AM - 10:00 PM", address: "Various locations on Jalan Bandar Timah, 30000", transport: "Walking in Old Town | Bus: 33 | Famous white coffee", zone: "Old Town" },
            { activity: "Night market at Stadium Perak", time: "6:00 PM - 10:00 PM", hours: "Daily 5:00 PM - 11:00 PM", address: "Jalan Stadium, 31400 Ipoh", transport: "Bus: 10, 35 | Grab: RM 8-12 | Local street food", zone: "Stadium Area" },
            { activity: "Explore Gerbang Malam Night Market", time: "6:00 PM - 10:00 PM", hours: "Daily 5:00 PM - 11:00 PM", address: "Jalan Raja Musa Aziz, 30300 Ipoh", transport: "Bus: 1, 5 | Grab: RM 10-15 | Pasar malam favorites", zone: "Taman Cempaka" },
            { activity: "Pomelo tasting & buying at Tambun", time: "5:00 PM - 8:00 PM", hours: "Shops: 9:00 AM - 9:00 PM", address: "Tambun area, 31400 Ipoh", transport: "Bus: 5 | Grab: RM 15-20 | Famous Tambun pomelos", zone: "Tambun" },
            { activity: "Sunset at Gunung Lang Recreational Park", time: "5:30 PM - 7:30 PM", hours: "Daily 8:00 AM - 7:00 PM", address: "Changkat Lada, 31650 Ipoh", transport: "Bus: 68 | Grab: RM 20-28 | Lake & limestone hills", zone: "Changkat Lada" },
            { activity: "Drinks at WEIL Hotel rooftop bar", time: "7:00 PM - 11:00 PM", hours: "Daily 5:00 PM - 12:00 AM", address: "292, Jalan Sultan Idris Shah, 30000", transport: "Bus: 33 | Grab: RM 8-12 | City views", zone: "City Center" },
            { activity: "Street art hunting in Old Town", time: "6:00 PM - 9:00 PM", hours: "24hrs outdoor viewing", address: "Various lanes in Old Town, 30000 Ipoh", transport: "Walking tour | Bus: 33 | Murals & street art", zone: "Old Town" }
        ]
    },
    "Kuching": {
        morning: [
            { activity: "Visit Bako National Park", time: "7:00 AM - 12:00 PM", hours: "Park 8:00 AM - 5:00 PM daily", address: "Bako, 93050 Sarawak", transport: "Bus: 1 to Bako village, then boat RM 20 | 40km from Kuching | Proboscis monkeys", zone: "Bako" },
            { activity: "Explore Sarawak Museum Complex", time: "9:00 AM - 11:30 AM", hours: "Daily 9:00 AM - 4:45 PM", address: "Jalan Tun Abang Haji Openg, 93400 Kuching", transport: "Bus: 2A, 2C | Grab: RM 8-12 | Borneo heritage", zone: "City Center" },
            { activity: "Tour Kuching Waterfront & Fort Margherita", time: "8:00 AM - 11:00 AM", hours: "Waterfront 24hrs, Fort 9:00 AM - 4:45 PM", address: "Jalan Tun Abang Haji Openg, 93000", transport: "Walking along river | Bus: 2A, 3, 11 | Colonial landmarks", zone: "Waterfront" },
            { activity: "Visit Semenggoh Wildlife Centre", time: "8:00 AM - 11:00 AM", hours: "Daily 8:00 AM - 12:00 PM, feeding 9:00-10:00 AM", address: "Semenggoh, 93250 Kuching", transport: "Bus: K6, K10 | Grab: RM 35-45, 45 mins | Orangutan sanctuary", zone: "Semenggoh" },
            { activity: "Explore Main Bazaar antique shops", time: "9:00 AM - 11:30 AM", hours: "Most: 9:00 AM - 6:00 PM", address: "Main Bazaar, 93000 Kuching", transport: "Walking from waterfront | Bus: 2A | Antiques & crafts", zone: "Waterfront" },
            { activity: "Visit Cat Museum", time: "9:00 AM - 11:00 AM", hours: "Daily 9:00 AM - 5:00 PM", address: "Jalan Semenggoh, Bukit Siol, 93250", transport: "Bus: 2B, 2C | Grab: RM 15-20 | Quirky cat exhibits", zone: "Petra Jaya" },
            { activity: "Tour Kuching Mosque (Masjid Bahagian)", time: "8:00 AM - 10:30 AM", hours: "Daily for visitors outside prayer times", address: "Jalan Masjid, 93400 Kuching", transport: "Bus: 2A, 6 | Grab: RM 8-12 | Golden domes", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Visit Sarawak Cultural Village", time: "1:00 PM - 5:00 PM", hours: "Daily 9:00 AM - 5:00 PM", address: "Pantai Damai, Santubong, 93762", transport: "Bus: 2B then transfer | Grab: RM 45-60, 1hr | Living museum", zone: "Santubong" },
            { activity: "Explore Top Spot Food Court", time: "12:00 PM - 2:30 PM", hours: "Daily 5:00 PM - 11:00 PM (evening best)", address: "Jalan Padungan, 93100 Kuching", transport: "Bus: 2A, 11 | Grab: RM 8-12 | Famous seafood center", zone: "Padungan" },
            { activity: "Visit Damai Beach & Santubong", time: "2:00 PM - 5:00 PM", hours: "Beach 24hrs", address: "Damai Beach, Santubong, 93762", transport: "Bus: 2B | Grab: RM 50-65, 1hr | Beach resort area", zone: "Santubong" },
            { activity: "Shopping at The Spring Mall", time: "1:00 PM - 5:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "Jalan Simpang Tiga, 93350 Kuching", transport: "Bus: 11, 3H | Grab: RM 12-18 | Largest mall in Sarawak", zone: "Simpang Tiga" },
            { activity: "Visit Tua Pek Kong Temple", time: "2:00 PM - 4:00 PM", hours: "Daily 7:00 AM - 7:00 PM", address: "Jalan Tunku Abdul Rahman, 93100", transport: "Walking from waterfront | Bus: 2A | Oldest Chinese temple", zone: "Waterfront" },
            { activity: "Explore Carpenter Street", time: "2:00 PM - 5:00 PM", hours: "Shops: 9:00 AM - 6:00 PM (varies)", address: "Carpenter Street, 93000 Kuching", transport: "Walking from Main Bazaar | Bus: 2A | Heritage street", zone: "Chinatown" },
            { activity: "Visit Sunday Market (if Sunday)", time: "7:00 AM - 2:00 PM", hours: "Sunday only 7:00 AM - 2:00 PM", address: "Jalan Satok, 93400 Kuching", transport: "Bus: 6, 12A | Grab: RM 10-15 | Jungle produce market", zone: "Satok" }
        ],
        evening: [
            { activity: "Sunset river cruise on Sarawak River", time: "5:30 PM - 7:30 PM", hours: "Cruises: 5:00 PM - 7:00 PM daily", address: "Waterfront, 93000 Kuching", transport: "Walking to jetty | Cruise RM 15-25 | City lights view", zone: "Waterfront" },
            { activity: "Dinner at Top Spot Food Court", time: "6:00 PM - 9:00 PM", hours: "Daily 5:00 PM - 11:00 PM", address: "Jalan Padungan, 93100 Kuching", transport: "Bus: 2A, 11 | Grab: RM 8-12 | Fresh seafood BBQ", zone: "Padungan" },
            { activity: "Night walk at Kuching Waterfront", time: "7:00 PM - 10:00 PM", hours: "Promenade 24hrs, stalls evening", address: "Jalan Main Bazaar, 93000 Kuching", transport: "Walking | Bus: 2A | Food stalls & live music", zone: "Waterfront" },
            { activity: "Drinks at Ruai Bar & Bistro", time: "7:00 PM - 11:00 PM", hours: "Daily 5:00 PM - 12:00 AM", address: "93, Jalan Padungan, 93100 Kuching", transport: "Bus: 11 | Grab: RM 10-15 | Craft cocktails", zone: "Padungan" },
            { activity: "Explore Saturday Night Market (if Saturday)", time: "5:00 PM - 10:00 PM", hours: "Saturday 5:00 PM - 11:00 PM", address: "Jalan Satok, 93400 Kuching", transport: "Bus: 6, 12A | Grab: RM 10-15 | Food & goods", zone: "Satok" },
            { activity: "Karaoke at Red Box Karaoke", time: "7:00 PM - 11:00 PM", hours: "Daily 2:00 PM - 2:00 AM", address: "The Spring, Jalan Simpang Tiga, 93350", transport: "Bus: 11, 3H | Grab: RM 12-18 | KTV entertainment", zone: "Simpang Tiga" },
            { activity: "Night food hunt at Jalan Song hawker stalls", time: "6:00 PM - 10:00 PM", hours: "Stalls: 5:00 PM - 11:00 PM", address: "Jalan Song, 93350 Kuching", transport: "Bus: 3H | Grab: RM 15-20 | Local favorites", zone: "Song" }
        ]
    },
    "Sandakan": {
        morning: [
            { activity: "Visit Sepilok Orangutan Rehabilitation Centre", time: "9:00 AM - 12:00 PM", hours: "Daily 9:00 AM - 12:00 PM, 2:00 PM - 4:00 PM, feeding 10:00 AM & 3:00 PM", address: "Sepilok, 90000 Sandakan", transport: "Bus: 14 | Grab: RM 35-45, 45 mins | Famous orangutan center", zone: "Sepilok" },
            { activity: "Tour Bornean Sun Bear Conservation Centre", time: "9:00 AM - 11:30 AM", hours: "Daily 9:00 AM - 3:30 PM", address: "Sepilok, 90000 Sandakan", transport: "Next to Orangutan Centre | Bus: 14 | World's smallest bears", zone: "Sepilok" },
            { activity: "Visit Sandakan Heritage Trail", time: "8:00 AM - 11:00 AM", hours: "Outdoor 24hrs, buildings vary", address: "Various locations, 90000 Sandakan", transport: "Walking tour from town | Taxi: RM 10-15 | 11 heritage sites", zone: "City Center" },
            { activity: "Explore Puu Jih Shih Buddhist Temple", time: "8:00 AM - 11:00 AM", hours: "Daily 6:00 AM - 6:00 PM", address: "Off Jalan Leila, Tanah Merah, 90000", transport: "Taxi: RM 15-22 | Grab | Hilltop temple with bay views", zone: "Tanah Merah" },
            { activity: "Visit Sandakan Memorial Park", time: "8:00 AM - 10:30 AM", hours: "Daily 8:00 AM - 5:00 PM", address: "Mile 8, Jalan Labuk, 90000 Sandakan", transport: "Bus: 16 | Taxi: RM 18-25 | WWII POW camp site", zone: "Labuk Road" },
            { activity: "Tour Agnes Keith House Museum", time: "9:00 AM - 11:30 AM", hours: "Daily 9:00 AM - 5:00 PM", address: "Jalan Istana, 90000 Sandakan", transport: "Walking uphill from town | Taxi: RM 10-15 | Colonial mansion", zone: "Istana Hill" },
            { activity: "Visit Central Market (Pasar Pusat)", time: "6:00 AM - 10:00 AM", hours: "Daily 6:00 AM - 5:00 PM (morning best)", address: "Jalan Pryer, 90000 Sandakan", transport: "Walking in town | Taxi: RM 8-12 | Fresh seafood market", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Visit Rainforest Discovery Centre", time: "1:00 PM - 4:30 PM", hours: "Daily 8:00 AM - 5:00 PM", address: "Sepilok, 90000 Sandakan", transport: "Bus: 14 | Near Orangutan Centre | Canopy walkway", zone: "Sepilok" },
            { activity: "Island hopping to Turtle Islands Park", time: "9:00 AM - 5:00 PM", hours: "Tours daily, overnight packages available", address: "Selingan Island, 90000 Sandakan", transport: "Boat tours RM 250-400 | Book in advance | Green turtle nesting", zone: "Islands" },
            { activity: "Visit Labuk Bay Proboscis Monkey Sanctuary", time: "2:00 PM - 5:00 PM", hours: "Daily 9:30 AM - 5:00 PM, feeding 2:30 PM & 4:30 PM", address: "Labuk Bay, 90000 Sandakan", transport: "Tour packages RM 80-120 | 38km from town | Wild proboscis", zone: "Labuk Bay" },
            { activity: "Shopping at Harbour Mall", time: "1:00 PM - 5:00 PM", hours: "Daily 10:00 AM - 10:00 PM", address: "Jalan Pelabuhan Lama, 90000 Sandakan", transport: "Walking from waterfront | Taxi: RM 8-12 | Main shopping mall", zone: "City Center" },
            { activity: "Explore Sim Sim Water Village", time: "2:00 PM - 5:00 PM", hours: "24hrs (respect privacy)", address: "Jalan Buli Sim Sim, 90000 Sandakan", transport: "Taxi: RM 10-15 | Grab | Stilt village & seafood", zone: "Sim Sim" },
            { activity: "Visit St. Michael's & All Angels Church", time: "2:00 PM - 4:00 PM", hours: "Daily, check for services", address: "Jalan Singapura, 90000 Sandakan", transport: "Walking from town | Taxi: RM 10-15 | Stone church (1893)", zone: "City Center" },
            { activity: "Kinabatangan River wildlife cruise", time: "8:00 AM - 6:00 PM", hours: "Full day tours or overnight packages", address: "Kinabatangan River, 90000 Sandakan", transport: "Tour packages RM 350-600 | 2.5hrs from Sandakan | Wildlife safari", zone: "Kinabatangan" }
        ],
        evening: [
            { activity: "Sunset at Sandakan Bay waterfront", time: "5:30 PM - 7:30 PM", hours: "Promenade 24hrs", address: "Jalan Buli Sim Sim, 90000 Sandakan", transport: "Walking along waterfront | Taxi: RM 8-12 | Bay views", zone: "Waterfront" },
            { activity: "Seafood dinner at Sim Sim Water Village", time: "6:00 PM - 9:00 PM", hours: "Restaurants: 11:00 AM - 10:00 PM", address: "Jalan Buli Sim Sim, 90000 Sandakan", transport: "Taxi: RM 10-15 | Grab | Fresh seafood on stilts", zone: "Sim Sim" },
            { activity: "Night market at Sandakan Town", time: "6:00 PM - 10:00 PM", hours: "Daily 5:00 PM - 11:00 PM", address: "Near Central Market area, 90000", transport: "Walking in town | Taxi: RM 8-12 | Local street food", zone: "City Center" },
            { activity: "Drinks at Balin Roofgarden Bistro", time: "6:00 PM - 11:00 PM", hours: "Daily 5:00 PM - 12:00 AM", address: "4 Point Hotel, Jalan Pelabuhan, 90000", transport: "Walking from waterfront | Taxi: RM 10-15 | Rooftop bar", zone: "Waterfront" },
            { activity: "Night wildlife spotting at Rainforest Discovery Centre", time: "7:00 PM - 9:00 PM", hours: "Night walks by arrangement", address: "Sepilok, 90000 Sandakan", transport: "Tour packages RM 80-120 | Book ahead | Nocturnal animals", zone: "Sepilok" },
            { activity: "Karaoke at Music Box KTV", time: "7:00 PM - 11:00 PM", hours: "Daily 6:00 PM - 2:00 AM", address: "Harbour Mall, Jalan Pelabuhan Lama, 90000", transport: "Walking from town | Taxi: RM 8-12 | KTV lounge", zone: "City Center" },
            { activity: "Local food hunt at Bandar Ramai-Ramai", time: "6:00 PM - 10:00 PM", hours: "Evening stalls 5:00 PM - 11:00 PM", address: "Near Town Padang, 90000 Sandakan", transport: "Walking in town | Taxi: RM 8-12 | Local hawker favorites", zone: "City Center" }
        ]
    },
    "London": {
        morning: [
            { activity: "Visit Tower of London & Crown Jewels", time: "9:00 AM - 12:00 PM", hours: "Tue-Sat 9:00 AM - 5:30 PM, Sun-Mon 10:00 AM - 5:30 PM", address: "Tower Hill, London EC3N 4AB", transport: "Tube: Tower Hill (Circle, District), Tower Gateway (DLR) | Bus: 15, 42, 78, 100 | River bus: Tower Pier", zone: "City" },
            { activity: "Explore British Museum", time: "10:00 AM - 1:00 PM", hours: "Daily 10:00 AM - 5:00 PM (Fri till 8:30 PM)", address: "Great Russell St, Bloomsbury, WC1B 3DG", transport: "Tube: Tottenham Court Road (Central, Northern), Holborn (Central, Piccadilly), Russell Square (Piccadilly) | Bus: 1, 7, 8, 19, 25, 38, 55, 98", zone: "Bloomsbury" },
            { activity: "Tour Westminster Abbey & Big Ben", time: "9:30 AM - 12:00 PM", hours: "Mon-Fri 9:30 AM - 3:30 PM, Sat 9:00 AM - 3:00 PM", address: "20 Deans Yard, Westminster, SW1P 3PA", transport: "Tube: Westminster (Circle, District, Jubilee) | Bus: 11, 24, 88, 148, 211 | River bus: Westminster Pier", zone: "Westminster" },
            { activity: "Visit Buckingham Palace & Changing of Guard", time: "10:00 AM - 12:30 PM", hours: "State Rooms: Jul-Sep 9:30 AM - 7:30 PM | Guard: 11:00 AM", address: "Buckingham Palace, London SW1A 1AA", transport: "Tube: Victoria (Circle, District, Victoria), Green Park (Jubilee, Piccadilly, Victoria), St James's Park (Circle, District) | Bus: 11, 211, C1, C10", zone: "Westminster" },
            { activity: "Explore Tate Modern & Millennium Bridge", time: "10:00 AM - 1:00 PM", hours: "Sun-Thu 10:00 AM - 6:00 PM, Fri-Sat till 10:00 PM", address: "Bankside, London SE1 9TG", transport: "Tube: Southwark (Jubilee), Blackfriars (Circle, District) | Bus: 45, 63, 100, 381, RV1 | River bus: Bankside Pier", zone: "South Bank" },
            { activity: "Tour St Paul's Cathedral", time: "8:30 AM - 11:30 AM", hours: "Mon-Sat 8:30 AM - 4:00 PM (closed Sun except worship)", address: "St Paul's Churchyard, London EC4M 8AD", transport: "Tube: St Paul's (Central), Mansion House (Circle, District) | Bus: 4, 11, 15, 23, 26, 172", zone: "City" },
            { activity: "Visit Natural History Museum", time: "10:00 AM - 12:30 PM", hours: "Daily 10:00 AM - 5:50 PM (last entry 5:30 PM)", address: "Cromwell Rd, South Kensington, SW7 5BD", transport: "Tube: South Kensington (Circle, District, Piccadilly) | Bus: 14, 49, 70, 74, 345, 360, 414, C1", zone: "South Kensington" }
        ],
        afternoon: [
            { activity: "Shopping at Covent Garden & West End", time: "1:00 PM - 4:30 PM", hours: "Shops: 10:00 AM - 8:00 PM daily", address: "Covent Garden Piazza, London WC2E 8RF", transport: "Tube: Covent Garden (Piccadilly), Leicester Square (Northern, Piccadilly) | Bus: 9, 13, 15, 23, 139, 153", zone: "Covent Garden" },
            { activity: "Visit Borough Market & Southbank walk", time: "12:00 PM - 3:00 PM", hours: "Mon-Sat 10:00 AM - 5:00 PM (Fri-Sat till 6:00 PM)", address: "8 Southwark St, London SE1 1TL", transport: "Tube: London Bridge (Northern, Jubilee) | Bus: 43, 141, 149, 521, RV1 | River bus: London Bridge City Pier", zone: "South Bank" },
            { activity: "Explore Camden Market", time: "1:00 PM - 5:00 PM", hours: "Daily 10:00 AM - 6:00 PM (some stalls later)", address: "Camden Lock Place, London NW1 8AF", transport: "Tube: Camden Town (Northern), Chalk Farm (Northern) | Bus: 24, 27, 29, 31, 88, 134, 168, 214, 274", zone: "Camden" },
            { activity: "Tour Churchill War Rooms", time: "2:00 PM - 4:30 PM", hours: "Daily 9:30 AM - 6:00 PM (last entry 5:00 PM)", address: "Clive Steps, King Charles St, SW1A 2AQ", transport: "Tube: Westminster (Circle, District, Jubilee), St James's Park (Circle, District) | Bus: 11, 24, 88, 148, 211", zone: "Westminster" },
            { activity: "Visit Victoria & Albert Museum", time: "2:00 PM - 5:00 PM", hours: "Daily 10:00 AM - 5:45 PM (Fri till 10:00 PM)", address: "Cromwell Rd, Knightsbridge, SW7 2RL", transport: "Tube: South Kensington (Circle, District, Piccadilly) | Bus: 14, 49, 70, 74, 345, 360, 414, C1", zone: "South Kensington" },
            { activity: "Shopping at Harrods & Knightsbridge", time: "2:00 PM - 5:30 PM", hours: "Mon-Sat 10:00 AM - 9:00 PM, Sun 11:30 AM - 6:00 PM", address: "87-135 Brompton Rd, Knightsbridge, SW1X 7XL", transport: "Tube: Knightsbridge (Piccadilly) | Bus: 9, 10, 14, 19, 22, 52, 74, 137, 414, C1", zone: "Knightsbridge" },
            { activity: "Explore Notting Hill & Portobello Market", time: "1:00 PM - 4:00 PM", hours: "Mon-Sat 9:00 AM - 6:00 PM (best Sat morning)", address: "Portobello Rd, Notting Hill, W11", transport: "Tube: Notting Hill Gate (Central, Circle, District), Ladbroke Grove (Circle, Hammersmith & City) | Bus: 7, 23, 27, 28, 31, 52, 70, 328", zone: "Notting Hill" }
        ],
        evening: [
            { activity: "Thames River Dinner Cruise", time: "7:00 PM - 10:00 PM", hours: "Cruises depart 7:00-8:00 PM", address: "Westminster Pier, Victoria Embankment, SW1A 2JH", transport: "Tube: Westminster (Circle, District, Jubilee), Embankment (Bakerloo, Circle, District, Northern) | Bus: 11, 24, 88, 148, 211", zone: "Westminster" },
            { activity: "West End theatre show", time: "7:30 PM - 10:30 PM", hours: "Shows typically 7:30 PM & matinees", address: "Various theatres, West End, WC2", transport: "Tube: Leicester Square (Northern, Piccadilly), Piccadilly Circus (Bakerloo, Piccadilly), Covent Garden (Piccadilly) | Bus: 14, 19, 24, 29, 38, 176", zone: "West End" },
            { activity: "Sky Garden rooftop bar & sunset views", time: "6:00 PM - 9:00 PM", hours: "Mon-Fri 10:00 AM - 6:00 PM, Sat-Sun till 9:00 PM (book ahead)", address: "1 Sky Garden Walk, Fenchurch St, EC3M 8AF", transport: "Tube: Monument (Circle, District), Bank (Central, Northern, DLR, Waterloo & City), Fenchurch St (National Rail) | Bus: 15, 35, 40, 47, 48, 133, 344", zone: "City" },
            { activity: "Shoreditch nightlife & street art tour", time: "7:00 PM - 11:00 PM", hours: "Bars open 5:00 PM - 2:00 AM", address: "Shoreditch High St area, E1", transport: "Tube: Shoreditch High Street (Overground), Liverpool Street (Central, Circle, Hammersmith & City, Metropolitan, Elizabeth) | Bus: 8, 26, 35, 47, 48, 67, 78, 149, 242, 388", zone: "Shoreditch" },
            { activity: "London Eye & South Bank evening walk", time: "6:30 PM - 9:00 PM", hours: "Eye: 11:00 AM - 6:00 PM (later in summer)", address: "Riverside Building, County Hall, SE1 7PB", transport: "Tube: Waterloo (Bakerloo, Northern, Jubilee, Waterloo & City), Westminster (Circle, District, Jubilee) | Bus: 77, 211, 381, RV1", zone: "South Bank" },
            { activity: "Soho dining & cocktail bars", time: "7:00 PM - 11:00 PM", hours: "Restaurants: 12:00 PM - 11:00 PM, bars till 2:00 AM", address: "Soho, London W1", transport: "Tube: Piccadilly Circus (Bakerloo, Piccadilly), Leicester Square (Northern, Piccadilly), Tottenham Court Road (Central, Northern, Elizabeth) | Bus: 14, 19, 24, 29, 38, 176", zone: "Soho" },
            { activity: "Jazz night at Ronnie Scott's", time: "8:00 PM - 11:00 PM", hours: "Shows at 6:00 PM, 8:15 PM, 11:00 PM", address: "47 Frith St, Soho, W1D 4HT", transport: "Tube: Tottenham Court Road (Central, Northern, Elizabeth), Leicester Square (Northern, Piccadilly) | Bus: 14, 19, 24, 29, 38, 176", zone: "Soho" }
        ]
    },
    "Paris": {
        morning: [
            { activity: "Visit Eiffel Tower & Trocadéro Gardens", time: "8:00 AM - 11:00 AM", hours: "Open daily 9:30 AM - 11:45 PM", address: "Champ de Mars, 5 Avenue Anatole France, 75007 Paris", transport: "Metro: Bir-Hakeim (Line 6), Trocadéro (Lines 6, 9) | RER: Champ de Mars-Tour Eiffel (Line C) | Bus: 42, 69, 82, 87", zone: "7th Arrondissement" },
            { activity: "Explore Louvre Museum & Tuileries Garden", time: "9:00 AM - 12:00 PM", hours: "Wed-Mon 9:00 AM - 6:00 PM, closed Tue", address: "Rue de Rivoli, 75001 Paris", transport: "Metro: Palais Royal-Musée du Louvre (Lines 1, 7) | Bus: 21, 24, 27, 39, 48, 68, 69, 72, 81, 95", zone: "1st Arrondissement" },
            { activity: "Tour Notre-Dame & Sainte-Chapelle", time: "8:30 AM - 11:30 AM", hours: "Sainte-Chapelle: 9:00 AM - 5:00 PM daily", address: "6 Rue du Cloître Notre-Dame, 75004 Paris", transport: "Metro: Cité (Line 4), Saint-Michel (Line 4, RER B/C) | Bus: 21, 38, 47, 85, 96", zone: "Île de la Cité" },
            { activity: "Walk through Montmartre & Sacré-Cœur Basilica", time: "8:00 AM - 11:00 AM", hours: "Basilica: 6:00 AM - 10:30 PM daily", address: "35 Rue du Chevalier de la Barre, 75018 Paris", transport: "Metro: Anvers (Line 2), Abbesses (Line 12) | Funicular from Anvers | Bus: Montmartrobus", zone: "18th Arrondissement" },
            { activity: "Explore Musée d'Orsay", time: "9:30 AM - 12:00 PM", hours: "Tue-Sun 9:30 AM - 6:00 PM, Thu till 9:45 PM, closed Mon", address: "1 Rue de la Légion d'Honneur, 75007 Paris", transport: "Metro: Solférino (Line 12) | RER: Musée d'Orsay (Line C) | Bus: 63, 68, 69, 73, 83, 84, 94", zone: "7th Arrondissement" },
            { activity: "Visit Arc de Triomphe & Champs-Élysées", time: "9:00 AM - 11:30 AM", hours: "Arc: 10:00 AM - 10:30 PM daily", address: "Place Charles de Gaulle, 75008 Paris", transport: "Metro: Charles de Gaulle-Étoile (Lines 1, 2, 6, RER A) | Bus: 22, 30, 31, 52, 73, 92", zone: "8th Arrondissement" },
            { activity: "Tour Versailles Palace & Gardens", time: "8:30 AM - 12:00 PM", hours: "Tue-Sun 9:00 AM - 5:30 PM, closed Mon", address: "Place d'Armes, 78000 Versailles", transport: "RER C: Versailles Château - Rive Gauche | Train: From Gare Saint-Lazare to Versailles-Rive-Droite | 45 mins from Paris", zone: "Versailles" }
        ],
        afternoon: [
            { activity: "Lunch at Latin Quarter & explore Panthéon", time: "12:30 PM - 3:30 PM", hours: "Panthéon: 10:00 AM - 6:30 PM daily", address: "Place du Panthéon, 75005 Paris", transport: "Metro: Cardinal Lemoine (Line 10), Luxembourg (RER B) | Bus: 21, 27, 38, 82, 84, 85, 89", zone: "5th Arrondissement" },
            { activity: "Shopping at Galeries Lafayette & Printemps", time: "2:00 PM - 5:30 PM", hours: "Mon-Sat 9:30 AM - 8:00 PM, Sun 11:00 AM - 7:00 PM", address: "40 Boulevard Haussmann, 75009 Paris", transport: "Metro: Chaussée d'Antin-La Fayette (Lines 7, 9), Havre-Caumartin (Lines 3, 9, RER A) | Bus: 20, 21, 27, 29, 32, 42, 43, 52, 66, 68, 81, 95", zone: "9th Arrondissement" },
            { activity: "Visit Orangerie Museum & Place de la Concorde", time: "1:00 PM - 4:00 PM", hours: "Wed-Mon 9:00 AM - 6:00 PM, closed Tue", address: "Jardin des Tuileries, 75001 Paris", transport: "Metro: Concorde (Lines 1, 8, 12) | Bus: 24, 42, 52, 72, 73, 84, 94", zone: "1st Arrondissement" },
            { activity: "Explore Le Marais district & Place des Vosges", time: "2:00 PM - 5:30 PM", hours: "Area open 24hrs, shops typically 10:00 AM - 7:00 PM", address: "Place des Vosges, 75004 Paris", transport: "Metro: Saint-Paul (Line 1), Bastille (Lines 1, 5, 8) | Bus: 29, 69, 76, 96", zone: "4th Arrondissement" },
            { activity: "Visit Rodin Museum & Gardens", time: "2:00 PM - 5:00 PM", hours: "Tue-Sun 10:00 AM - 6:30 PM, closed Mon", address: "77 Rue de Varenne, 75007 Paris", transport: "Metro: Varenne (Line 13), Invalides (Lines 8, 13, RER C) | Bus: 69, 82, 87, 92", zone: "7th Arrondissement" },
            { activity: "Explore Père Lachaise Cemetery", time: "2:00 PM - 5:00 PM", hours: "Mon-Fri 8:00 AM - 5:30 PM, Sat 8:30 AM - 5:30 PM, Sun 9:00 AM - 5:30 PM", address: "16 Rue du Repos, 75020 Paris", transport: "Metro: Père Lachaise (Lines 2, 3), Philippe Auguste (Line 2) | Bus: 61, 69", zone: "20th Arrondissement" },
            { activity: "Tour Sainte-Chapelle & Conciergerie", time: "1:30 PM - 4:30 PM", hours: "Daily 9:00 AM - 5:00 PM (extended hours in summer)", address: "8 Boulevard du Palais, 75001 Paris", transport: "Metro: Cité (Line 4), Saint-Michel (Line 4, RER B/C) | Bus: 21, 27, 38, 85, 96", zone: "Île de la Cité" }
        ],
        evening: [
            { activity: "Seine River Dinner Cruise", time: "7:30 PM - 10:00 PM", hours: "Cruises depart 7:30-8:30 PM", address: "Port de la Bourdonnais, near Eiffel Tower, 75007", transport: "Metro: Bir-Hakeim (Line 6), Trocadéro (Lines 6, 9) | RER: Champ de Mars (Line C)", zone: "7th Arrondissement" },
            { activity: "Eiffel Tower light show & Trocadéro", time: "8:00 PM - 10:00 PM", hours: "Light show every hour till 1:00 AM", address: "Place du Trocadéro, 75016 Paris", transport: "Metro: Trocadéro (Lines 6, 9) | Bus: 22, 30, 32, 63, 72, 82", zone: "16th Arrondissement" },
            { activity: "Moulin Rouge cabaret show", time: "9:00 PM - 11:00 PM", hours: "Shows at 9:00 PM & 11:00 PM", address: "82 Boulevard de Clichy, 75018 Paris", transport: "Metro: Blanche (Line 2) | Bus: 30, 54, 68, 74, 80, 95", zone: "18th Arrondissement" },
            { activity: "Cocktails at rooftop bars (Perchoir, Molitor)", time: "7:00 PM - 11:00 PM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Various locations in 10th, 11th, 16th arr.", transport: "Metro varies by location | Taxi €15-25 from center", zone: "Various" },
            { activity: "Latin Quarter nightlife & jazz clubs", time: "8:00 PM - 12:00 AM", hours: "Clubs open 9:00 PM - 3:00 AM", address: "Rue de la Huchette area, 75005 Paris", transport: "Metro: Saint-Michel (Line 4, RER B/C) | Bus: 21, 27, 38, 85, 96", zone: "5th Arrondissement" },
            { activity: "Champs-Élysées evening stroll & shopping", time: "7:00 PM - 10:00 PM", hours: "Shops open till 11:00 PM-midnight", address: "Avenue des Champs-Élysées, 75008 Paris", transport: "Metro: Charles de Gaulle-Étoile (Lines 1, 2, 6), George V (Line 1), Franklin D. Roosevelt (Lines 1, 9)", zone: "8th Arrondissement" },
            { activity: "Night bike tour of illuminated Paris", time: "7:30 PM - 10:30 PM", hours: "Tours depart 7:30 PM", address: "Meeting point near Hôtel de Ville, 75004", transport: "Metro: Hôtel de Ville (Lines 1, 11) | Tour includes bike rental", zone: "City Tour" }
        ]
    },
    "Manchester": {
        morning: [
            { activity: "Visit Manchester Museum & University Quarter", time: "10:00 AM - 12:30 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Oxford Rd, Manchester M13 9PL", transport: "Bus: 41, 42, 43, 142, 143, 147 | Metrolink: St Peter's Square then bus | Free admission", zone: "University Quarter" },
            { activity: "Tour Old Trafford Stadium", time: "9:30 AM - 12:00 PM", hours: "Daily 9:40 AM - 4:30 PM (match days vary)", address: "Sir Matt Busby Way, Old Trafford, M16 0RA", transport: "Metrolink: Old Trafford (Altrincham line) | Bus: 250, 256, 263 from city | Match day experience", zone: "Old Trafford" },
            { activity: "Explore John Rylands Library", time: "10:00 AM - 12:00 PM", hours: "Tue-Sat 10:00 AM - 5:00 PM, Sun 12:00 PM - 5:00 PM, closed Mon", address: "150 Deansgate, Manchester M3 3EH", transport: "Metrolink: Deansgate-Castlefield, St Peter's Square | Bus: Free Metroshuttle 1, 2, 3 | Gothic architecture", zone: "City Center" },
            { activity: "Visit Science & Industry Museum", time: "10:00 AM - 12:30 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Liverpool Rd, Manchester M3 4FP", transport: "Metrolink: Deansgate-Castlefield | Bus: Free Metroshuttle 3 | Free admission", zone: "Castlefield" },
            { activity: "Walk through Northern Quarter for street art", time: "9:00 AM - 11:30 AM", hours: "24hrs street viewing, shops from 10:00 AM", address: "Stevenson Square area, Manchester M1", transport: "Metrolink: Piccadilly Gardens, Market Street | Bus: 17, 42, 43, 135, 197 | Indie shops & cafés", zone: "Northern Quarter" },
            { activity: "Tour Manchester Cathedral", time: "8:30 AM - 11:00 AM", hours: "Mon-Sat 8:30 AM - 5:00 PM, Sun 12:30 PM - 3:30 PM", address: "Victoria St, Manchester M3 1SX", transport: "Metrolink: Victoria, Shudehill | Bus: Free Metroshuttle 2 | Medieval architecture", zone: "City Center" },
            { activity: "Explore Manchester Art Gallery", time: "10:00 AM - 12:00 PM", hours: "Tue-Sun 10:00 AM - 5:00 PM, Thu till 9:00 PM, closed Mon", address: "Mosley St, Manchester M2 3JL", transport: "Metrolink: St Peter's Square, Piccadilly Gardens | Bus: Free Metroshuttle 1, 2, 3 | Free admission", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Shopping at Trafford Centre", time: "12:00 PM - 4:00 PM", hours: "Mon-Fri 10:00 AM - 10:00 PM, Sat 10:00 AM - 9:00 PM, Sun 12:00 PM - 6:00 PM", address: "Trafford Centre, Manchester M17 8AA", transport: "Bus: X50 from Piccadilly | Free parking | Europe's 2nd largest mall", zone: "Trafford Park" },
            { activity: "Visit Etihad Stadium & City Football Museum", time: "1:00 PM - 4:00 PM", hours: "Tours daily at various times", address: "Etihad Stadium, Rowsley St, Manchester M11 3FF", transport: "Metrolink: Etihad Campus (Ashton line) | Bus: 216, 217, 230-237", zone: "East Manchester" },
            { activity: "Explore MediaCityUK & The Lowry", time: "1:00 PM - 4:30 PM", hours: "The Lowry: Sun-Fri 11:00 AM - 5:00 PM, Sat 10:00 AM - 5:00 PM", address: "Pier 8, The Quays, Salford M50 3AZ", transport: "Metrolink: MediaCityUK | Bus: 50 from Piccadilly | BBC & ITV studios", zone: "Salford Quays" },
            { activity: "Visit Imperial War Museum North", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Trafford Wharf Rd, Trafford Park, M17 1TZ", transport: "Metrolink: Harbour City | Bus: 79, 250 | Free admission", zone: "Salford Quays" },
            { activity: "Shop at Arndale Centre", time: "12:00 PM - 4:00 PM", hours: "Mon-Fri 9:00 AM - 8:00 PM, Sat 9:00 AM - 7:00 PM, Sun 11:30 AM - 5:30 PM", address: "Market St, Manchester M4 3AQ", transport: "Metrolink: Market Street, Shudehill | Bus: Free Metroshuttle 1, 2, 3 | City center mall", zone: "City Center" },
            { activity: "Explore Castlefield canals & Roman Fort", time: "2:00 PM - 5:00 PM", hours: "Outdoor 24hrs", address: "Castlefield, Manchester M3", transport: "Metrolink: Deansgate-Castlefield | Bus: Free Metroshuttle 3 | Historic waterways", zone: "Castlefield" },
            { activity: "Visit People's History Museum", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Left Bank, Spinningfields, M3 3ER", transport: "Metrolink: Deansgate-Castlefield | Bus: Free Metroshuttle 3 | Free admission", zone: "Spinningfields" }
        ],
        evening: [
            { activity: "Dinner at Spinningfields restaurants", time: "6:00 PM - 8:30 PM", hours: "Most restaurants 12:00 PM - 11:00 PM", address: "Spinningfields, Manchester M3", transport: "Metrolink: Deansgate-Castlefield | Bus: Free Metroshuttle 1, 3 | Fine dining district", zone: "Spinningfields" },
            { activity: "Live music at Band on the Wall", time: "8:00 PM - 11:00 PM", hours: "Show times vary, typically 7:30-11:00 PM", address: "25 Swan St, Manchester M4 5JZ", transport: "Metrolink: Shudehill | Bus: 17, 135 | Historic music venue", zone: "Northern Quarter" },
            { activity: "Drinks at Cloud 23 rooftop bar", time: "7:00 PM - 11:00 PM", hours: "Daily 12:00 PM - 1:00 AM", address: "Hilton Manchester, 303 Deansgate, M3 4LQ", transport: "Metrolink: Deansgate-Castlefield | Bus: Free Metroshuttle 1, 3 | 23rd floor views", zone: "City Center" },
            { activity: "Comedy show at The Frog & Bucket", time: "8:00 PM - 10:30 PM", hours: "Shows Thu-Sat from 8:00 PM", address: "102 Oldham St, Manchester M4 1LJ", transport: "Metrolink: Piccadilly Gardens | Bus: 17, 42, 43 | Famous comedy club", zone: "Northern Quarter" },
            { activity: "Night out in Gay Village (Canal Street)", time: "8:00 PM - 12:00 AM", hours: "Bars/clubs: 5:00 PM - 3:00 AM", address: "Canal St, Manchester M1", transport: "Metrolink: Piccadilly Gardens | Bus: Free Metroshuttle 1, 2 | LGBTQ+ nightlife hub", zone: "Gay Village" },
            { activity: "Curry Mile food tour", time: "6:00 PM - 9:00 PM", hours: "Most restaurants 5:00 PM - 11:00 PM", address: "Wilmslow Rd, Rusholme, Manchester M14", transport: "Bus: 41, 42, 43, 111, 142, 143 from city | Famous curry restaurants", zone: "Rusholme" },
            { activity: "Theatre show at Palace Theatre", time: "7:30 PM - 10:30 PM", hours: "Show times typically 7:30 PM", address: "Oxford St, Manchester M1 6FT", transport: "Metrolink: St Peter's Square | Bus: Free Metroshuttle 1, 2, 3 | West End productions", zone: "City Center" }
        ]
    },
    "Edinburgh": {
        morning: [
            { activity: "Visit Edinburgh Castle", time: "9:30 AM - 12:00 PM", hours: "Daily 9:30 AM - 5:00 PM (6:00 PM in summer)", address: "Castlehill, Edinburgh EH1 2NG", transport: "Bus: Lothian 23, 27, 41, 42 to Royal Mile | Walking from Waverley Station 15 mins | Historic fortress", zone: "Old Town" },
            { activity: "Walk the Royal Mile & explore closes", time: "9:00 AM - 12:00 PM", hours: "Street 24hrs, shops from 9:00 AM", address: "Royal Mile, Edinburgh EH1", transport: "Bus: 35 runs entire length | Walking from Princes Street | Medieval street", zone: "Old Town" },
            { activity: "Climb Arthur's Seat", time: "7:00 AM - 10:00 AM", hours: "Park 24hrs, best at sunrise", address: "Holyrood Park, Edinburgh EH8 8HG", transport: "Bus: 6, 35 to Holyrood | Walking from Waverley 20 mins | Ancient volcano", zone: "Holyrood Park" },
            { activity: "Tour Palace of Holyroodhouse", time: "9:30 AM - 12:00 PM", hours: "Daily 9:30 AM - 4:30 PM (6:00 PM in summer)", address: "Canongate, Edinburgh EH8 8DX", transport: "Bus: 6, 35 to Holyrood | Walking from Waverley 25 mins | Royal residence", zone: "Holyrood" },
            { activity: "Explore National Museum of Scotland", time: "10:00 AM - 12:30 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Chambers St, Edinburgh EH1 1JF", transport: "Bus: 2, 23, 27, 41, 42, 45, 67 to George IV Bridge | Walking from Waverley 10 mins | Free admission", zone: "Old Town" },
            { activity: "Visit St Giles' Cathedral", time: "9:00 AM - 11:30 AM", hours: "Mon-Fri 9:00 AM - 7:00 PM, Sat 9:00 AM - 5:00 PM, Sun 1:00 PM - 5:00 PM", address: "High St, Royal Mile, Edinburgh EH1 1RE", transport: "Bus: 23, 27, 41, 42 to Royal Mile | Central Old Town location | Thistle Chapel", zone: "Old Town" },
            { activity: "Tour Scottish Parliament Building", time: "10:00 AM - 12:00 PM", hours: "Mon-Sat 10:00 AM - 5:00 PM (when not in session)", address: "Horse Wynd, Edinburgh EH99 1SP", transport: "Bus: 6, 35 to Holyrood | Modern architecture | Free tours available", zone: "Holyrood" }
        ],
        afternoon: [
            { activity: "Visit Scottish National Gallery", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:00 PM (Thu till 7:00 PM)", address: "The Mound, Edinburgh EH2 2EL", transport: "Bus: 23, 27, 41, 42 to The Mound | Princes Street Gardens location | Free admission", zone: "New Town" },
            { activity: "Explore Princes Street Gardens", time: "1:00 PM - 3:30 PM", hours: "Park 7:00 AM - dusk", address: "Princes St, Edinburgh EH2", transport: "Bus: All Princes Street buses | Walking from Waverley | Castle views", zone: "New Town" },
            { activity: "Visit Camera Obscura & World of Illusions", time: "1:00 PM - 4:00 PM", hours: "Daily 9:00 AM - 8:00 PM (varies by season)", address: "549 Castlehill, Royal Mile, EH1 2ND", transport: "Bus: 23, 27, 41, 42 to Royal Mile | Near castle entrance | 5 floors of fun", zone: "Old Town" },
            { activity: "Shop on Princes Street & George Street", time: "2:00 PM - 5:00 PM", hours: "Most shops Mon-Sat 9:00 AM - 6:00 PM, Sun 11:00 AM - 5:00 PM", address: "Princes St & George St, Edinburgh EH2", transport: "Bus: All city buses stop on Princes Street | Tram: Princes Street | Main shopping district", zone: "New Town" },
            { activity: "Tour Real Mary King's Close", time: "2:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 9:00 PM (last tour varies)", address: "2 Warriston's Close, High St, EH1 1PG", transport: "Bus: 23, 27, 41, 42 to Royal Mile | Underground street tour | Book ahead", zone: "Old Town" },
            { activity: "Visit Dean Village & Water of Leith", time: "2:00 PM - 5:00 PM", hours: "Village 24hrs, walkway always open", address: "Dean Village, Edinburgh EH4", transport: "Bus: 19, 36, 37, 41, 47, 113 | 20 mins walk from Princes Street | Hidden gem", zone: "Dean Village" },
            { activity: "Explore Scottish National Portrait Gallery", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:00 PM (Thu till 7:00 PM)", address: "1 Queen St, Edinburgh EH2 1JD", transport: "Bus: 8, 10, 11, 12, 16, 26, 44 to York Place | Free admission | Gothic Revival building", zone: "New Town" }
        ],
        evening: [
            { activity: "Sunset from Calton Hill", time: "5:30 PM - 7:30 PM", hours: "Park 24hrs", address: "Calton Hill, Edinburgh EH7 5AA", transport: "Bus: 26 to Royal Terrace | 15 mins walk from Waverley | Panoramic city views", zone: "Calton Hill" },
            { activity: "Traditional Scottish dinner with entertainment", time: "6:30 PM - 9:00 PM", hours: "Shows typically 7:00-9:00 PM", address: "Various venues on Royal Mile", transport: "Bus: 23, 27, 41, 42 to Royal Mile | Haggis, neeps & tatties | Bagpipes & dancing", zone: "Old Town" },
            { activity: "Ghost tour of Edinburgh's underground", time: "7:00 PM - 9:00 PM", hours: "Tours run 6:00 PM - 10:00 PM", address: "Various starting points on Royal Mile", transport: "Bus: 23, 27, 41, 42 to Royal Mile | Haunted vaults tour | Book ahead", zone: "Old Town" },
            { activity: "Drinks on Rose Street pubs crawl", time: "7:00 PM - 11:00 PM", hours: "Pubs: 11:00 AM - 1:00 AM", address: "Rose St, Edinburgh EH2", transport: "Bus: All Princes Street buses | Between Princes & George Streets | Historic pubs", zone: "New Town" },
            { activity: "Whisky tasting at The Scotch Whisky Experience", time: "6:00 PM - 9:00 PM", hours: "Daily 10:00 AM - 6:30 PM (last tour varies)", address: "354 Castlehill, Royal Mile, EH1 2NE", transport: "Bus: 23, 27, 41, 42 to Royal Mile | Near castle | Whisky collection tour", zone: "Old Town" },
            { activity: "Live folk music at Sandy Bell's", time: "8:00 PM - 11:00 PM", hours: "Mon-Sat 11:30 AM - 1:00 AM, Sun 12:30 PM - 1:00 AM", address: "25 Forrest Rd, Edinburgh EH1 2QH", transport: "Bus: 2, 23, 27, 41, 42 | Near Greyfriars Bobby | Traditional sessions", zone: "Old Town" },
            { activity: "Theatre at Edinburgh Playhouse", time: "7:30 PM - 10:30 PM", hours: "Show times typically 7:30 PM", address: "18-22 Greenside Pl, Edinburgh EH1 3AA", transport: "Bus: All Princes Street buses, walk 5 mins | Scotland's largest theatre", zone: "New Town" }
        ]
    },
    "Liverpool": {
        morning: [
            { activity: "Visit The Beatles Story Museum", time: "9:00 AM - 12:00 PM", hours: "Daily 9:00 AM - 5:00 PM (last entry 4:00 PM)", address: "Britannia Vaults, Albert Dock, L3 4AD", transport: "Bus: 1, 101, 82A to Albert Dock | Merseyrail: James Street 10 mins walk | Beatles history", zone: "Albert Dock" },
            { activity: "Tour Liverpool Cathedral", time: "8:00 AM - 11:00 AM", hours: "Daily 8:00 AM - 6:00 PM", address: "St James' Mt, Liverpool L1 7AZ", transport: "Bus: 86, 86A to Hope Street | Britain's largest cathedral | Tower climb", zone: "City Center" },
            { activity: "Explore Albert Dock & museums", time: "10:00 AM - 12:30 PM", hours: "Dock 24hrs, museums 10:00 AM - 5:00 PM", address: "Albert Dock, Liverpool L3 4BB", transport: "Bus: 1, 82A, 101 | Merseyrail: James Street | UNESCO World Heritage", zone: "Waterfront" },
            { activity: "Visit Tate Liverpool", time: "10:00 AM - 12:00 PM", hours: "Tue-Sun 10:00 AM - 5:50 PM, closed Mon", address: "Albert Dock, Liverpool L3 4BB", transport: "Bus: 1, 82A, 101 to Albert Dock | Modern art gallery | Free admission", zone: "Albert Dock" },
            { activity: "Tour Anfield Stadium (Liverpool FC)", time: "9:00 AM - 11:30 AM", hours: "Tours daily at various times", address: "Anfield Rd, Liverpool L4 0TH", transport: "Bus: 26, 17, 917 from city center | Museum & stadium tour | Book ahead", zone: "Anfield" },
            { activity: "Explore Cavern Quarter & Mathew Street", time: "9:00 AM - 11:30 AM", hours: "Street 24hrs, Cavern Club from 10:00 AM", address: "Mathew St, Liverpool L2 6RE", transport: "Bus: All city center buses | Merseyrail: James Street, Lime Street | Beatles birthplace", zone: "City Center" },
            { activity: "Visit Museum of Liverpool", time: "10:00 AM - 12:00 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Pier Head, Liverpool L3 1DG", transport: "Bus: 1, 82A, 101 to Pier Head | Waterfront location | Free admission", zone: "Waterfront" }
        ],
        afternoon: [
            { activity: "Shop at Liverpool ONE", time: "12:00 PM - 4:00 PM", hours: "Mon-Fri 9:00 AM - 8:00 PM, Sat 9:00 AM - 7:00 PM, Sun 11:00 AM - 5:00 PM", address: "Liverpool ONE, Liverpool L1 8JQ", transport: "Bus: All city buses | Merseyrail: Lime Street, James Street | Open-air shopping district", zone: "City Center" },
            { activity: "Visit Walker Art Gallery", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "William Brown St, Liverpool L3 8EL", transport: "Bus: 10A, 14, 20, 21 | Merseyrail: Lime Street 5 mins | Free admission | 'National Gallery of the North'", zone: "City Center" },
            { activity: "Explore Metropolitan Cathedral", time: "1:00 PM - 3:30 PM", hours: "Daily 7:30 AM - 6:00 PM (to 5:00 PM in winter)", address: "Cathedral House, Mount Pleasant, L3 5TQ", transport: "Bus: 86, 86A to Mount Pleasant | Modern architecture | Crypt tours available", zone: "City Center" },
            { activity: "Tour Goodison Park (Everton FC)", time: "1:00 PM - 3:30 PM", hours: "Tours daily at 11:00 AM & 1:00 PM (non-match days)", address: "Goodison Rd, Liverpool L4 4EL", transport: "Bus: 19, 20, 21 from city center | Historic stadium | Book ahead", zone: "Goodison" },
            { activity: "Visit World Museum", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "William Brown St, Liverpool L3 8EN", transport: "Bus: 10A, 14, 20, 21 | Next to Lime Street Station | Free admission | Planetarium", zone: "City Center" },
            { activity: "Ferry across the Mersey", time: "2:00 PM - 4:00 PM", hours: "Daily, frequent departures", address: "Pier Head, Liverpool L3 1DP", transport: "Bus: 1, 82A to Pier Head | 50-min river cruise | Iconic experience", zone: "Waterfront" },
            { activity: "Explore Baltic Triangle creative district", time: "2:00 PM - 5:00 PM", hours: "Area 24hrs, businesses vary", address: "Baltic Triangle, Liverpool L1", transport: "Bus: 82, 86 | 10 mins walk from Albert Dock | Street art, breweries, independent shops", zone: "Baltic Triangle" }
        ],
        evening: [
            { activity: "Sunset at Pier Head with Three Graces view", time: "5:30 PM - 7:30 PM", hours: "Waterfront 24hrs", address: "Pier Head, Liverpool L3 1DP", transport: "Bus: 1, 82A to Pier Head | UNESCO heritage buildings | Liver Building, Cunard, Port of Liverpool", zone: "Waterfront" },
            { activity: "Live music at Cavern Club", time: "8:00 PM - 11:00 PM", hours: "Daily 10:00 AM - 2:00 AM, live music from 1:00 PM", address: "10 Mathew St, Liverpool L2 6RE", transport: "Merseyrail: Lime Street, James Street | Beatles played here 292 times | Cover charge evening", zone: "City Center" },
            { activity: "Dinner at Albert Dock restaurants", time: "6:00 PM - 9:00 PM", hours: "Most restaurants 12:00 PM - 11:00 PM", address: "Albert Dock, Liverpool L3 4BB", transport: "Bus: 1, 82A, 101 | Waterfront dining | Various cuisines", zone: "Albert Dock" },
            { activity: "Comedy show at Hot Water Comedy Club", time: "8:00 PM - 10:30 PM", hours: "Shows Fri-Sat from 8:00 PM", address: "Hardman St, Liverpool L1 9AS", transport: "Bus: 86, 86A | Near Met Cathedral | Top UK comedians", zone: "City Center" },
            { activity: "Nightlife on Concert Square", time: "8:00 PM - 12:00 AM", hours: "Bars/clubs from 5:00 PM - 3:00 AM", address: "Concert Square, Liverpool L1 4AX", transport: "Bus: All city buses | Merseyrail: Lime Street 5 mins | Main nightlife hub", zone: "City Center" },
            { activity: "Theatre at Liverpool Empire", time: "7:30 PM - 10:30 PM", hours: "Show times typically 7:30 PM", address: "Lime St, Liverpool L1 1JE", transport: "Merseyrail: Lime Street opposite theatre | West End shows | Historic venue", zone: "City Center" },
            { activity: "Rooftop drinks at Panoramic 34", time: "7:00 PM - 11:00 PM", hours: "Daily 12:00 PM - 11:00 PM", address: "West Tower, Brook St, L3 9PJ", transport: "Bus: All city buses | 34th floor | City skyline views", zone: "City Center" }
        ]
    },
    "Oxford": {
        morning: [
            { activity: "Tour Oxford University colleges", time: "9:00 AM - 12:00 PM", hours: "Most colleges 10:00 AM - 5:00 PM", address: "University of Oxford, OX1", transport: "Walk within city center | Park & Ride from outskirts | Oxford Tube from London", zone: "City Center" },
            { activity: "Visit Bodleian Library", time: "9:00 AM - 12:00 PM", hours: "Mon-Sat 9:00 AM - 5:00 PM, Sun 11:00 AM - 5:00 PM", address: "Broad St, Oxford OX1 3BG", transport: "Walk: City center location | Bus: All city routes to High St | Historic reading rooms", zone: "City Center" },
            { activity: "Explore Ashmolean Museum", time: "10:00 AM - 12:30 PM", hours: "Tue-Sun 10:00 AM - 5:00 PM", address: "Beaumont St, Oxford OX1 2PH", transport: "Walk: 5 mins from colleges | Bus: 500, S5 to St Giles' | World's oldest museum", zone: "City Center" },
            { activity: "Walk around Christ Church Meadow", time: "8:00 AM - 11:00 AM", hours: "Open dawn to dusk", address: "St Aldate's, Oxford OX1 1DP", transport: "Walk: From Christ Church | Scenic riverside paths | Deer and cattle grazing", zone: "South Oxford" },
            { activity: "Visit Oxford Covered Market", time: "8:00 AM - 11:00 AM", hours: "Mon-Sat 8:00 AM - 5:30 PM, Sun 10:00 AM - 4:00 PM", address: "Market St, Oxford OX1 3DZ", transport: "Walk: Central location | Bus: All routes to Carfax | Local produce and cafes", zone: "City Center" },
            { activity: "Climb Carfax Tower for city views", time: "10:00 AM - 11:30 AM", hours: "Daily 10:00 AM - 5:00 PM (summer), 10:00 AM - 3:00 PM (winter)", address: "Queen St, Oxford OX1 1ET", transport: "Walk: City center junction | Bus: All routes to Carfax | 99 steps to top", zone: "City Center" },
            { activity: "Tour Radcliffe Camera", time: "9:30 AM - 11:00 AM", hours: "Tours available (book ahead)", address: "Radcliffe Sq, Oxford OX1 4AJ", transport: "Walk: Next to Bodleian | Iconic circular library | Photography spot", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Punting on River Cherwell", time: "12:00 PM - 3:00 PM", hours: "Daily 10:00 AM - dusk (seasonal)", address: "Cherwell Boathouse, Bardwell Rd, OX2 6ST", transport: "Bus: 2, 7, 20 to Summertown | Cycle: 15 mins from center | Punt hire £20-30/hr", zone: "North Oxford" },
            { activity: "Visit Blenheim Palace", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:30 PM", address: "Woodstock, OX20 1PP", transport: "Bus: S3 from city center 30 mins | Churchill's birthplace | Park £30, Palace £32", zone: "Woodstock" },
            { activity: "Explore Pitt Rivers Museum", time: "12:00 PM - 3:00 PM", hours: "Tue-Sun 12:00 PM - 4:30 PM", address: "South Parks Rd, Oxford OX1 3PP", transport: "Walk: 10 mins from center | Bus: 1, 5 to Parks Rd | Anthropology collections", zone: "University Parks" },
            { activity: "Walk through University Parks", time: "12:00 PM - 2:00 PM", hours: "Open dawn to dusk", address: "South Parks Rd, Oxford OX1 3RF", transport: "Walk: North of city center | Bus: 1, 5, 500 | River walks and sports fields", zone: "University Parks" },
            { activity: "Shopping on High Street", time: "1:00 PM - 4:00 PM", hours: "Most shops 9:00 AM - 6:00 PM", address: "High St, Oxford OX1", transport: "Walk: Main shopping street | Bus: All routes to High St | Mix of chains and independents", zone: "City Center" },
            { activity: "Visit Oxford Castle & Prison", time: "1:00 PM - 3:30 PM", hours: "Daily 10:00 AM - 5:30 PM", address: "44-46 Oxford Castle, OX1 1AY", transport: "Walk: 10 mins from center | Bus: All routes to Westgate | Tours £15, mound free", zone: "West Oxford" },
            { activity: "Explore Botanic Garden", time: "1:00 PM - 3:00 PM", hours: "Daily 9:00 AM - 6:00 PM (summer), 9:00 AM - 4:00 PM (winter)", address: "Rose Ln, Oxford OX1 4AZ", transport: "Walk: By Magdalen Bridge | Bus: All routes to High St | Oldest botanic garden", zone: "East Oxford" }
        ],
        evening: [
            { activity: "Sunset views from South Park", time: "6:00 PM - 8:00 PM", hours: "Open 24 hours", address: "South Park, Oxford OX4 1YN", transport: "Bus: 3, 8 to South Park | Walk: 20 mins from center | City views from hill", zone: "Headington" },
            { activity: "Traditional pub dinner", time: "6:00 PM - 9:00 PM", hours: "Most pubs 12:00 PM - 11:00 PM", address: "Various locations, try The Eagle & Child, St Giles'", transport: "Walk: Central pubs | Bus: All routes | Historic literary pubs", zone: "City Center" },
            { activity: "Evening concert at Sheldonian Theatre", time: "7:30 PM - 9:30 PM", hours: "Event dependent", address: "Broad St, Oxford OX1 3AZ", transport: "Walk: City center | Bus: All routes to High St | Classical concerts", zone: "City Center" },
            { activity: "Ghost tour of colleges", time: "7:00 PM - 9:00 PM", hours: "Tours typically 7:00 PM (seasonal)", address: "Meeting points vary", transport: "Walk: Tours cover city center | Book ahead | Spooky college history", zone: "City Center" },
            { activity: "Drinks at The Turf Tavern", time: "7:00 PM - 11:00 PM", hours: "Mon-Sat 11:00 AM - 11:00 PM, Sun 11:00 AM - 10:30 PM", address: "4-5 Bath Pl, Oxford OX1 3SU", transport: "Walk: Hidden alley off Holywell | Historic 13th-century pub | Bill Clinton drank here", zone: "City Center" },
            { activity: "Theatre at Oxford Playhouse", time: "7:30 PM - 10:00 PM", hours: "Show times typically 7:30 PM", address: "11-12 Beaumont St, OX1 2LW", transport: "Walk: Near Ashmolean | Bus: All routes to city center | Drama and comedy", zone: "City Center" },
            { activity: "Rooftop bar at The Varsity Club", time: "7:00 PM - 11:00 PM", hours: "Daily 12:00 PM - 11:00 PM", address: "9 High St, Oxford OX1 4AA", transport: "Walk: Central High St location | Dreaming Spires views | Smart casual dress", zone: "City Center" }
        ]
    },
    "Cambridge": {
        morning: [
            { activity: "Tour Cambridge University colleges", time: "9:00 AM - 12:00 PM", hours: "Most colleges 10:00 AM - 5:00 PM", address: "University of Cambridge, CB2", transport: "Walk within city center | Park & Ride from outskirts | Citi bus network", zone: "City Center" },
            { activity: "Visit King's College Chapel", time: "9:30 AM - 12:00 PM", hours: "Mon-Fri 9:45 AM - 3:30 PM, Sat 9:30 AM - 3:15 PM, Sun 1:15 PM - 2:30 PM", address: "King's Parade, Cambridge CB2 1ST", transport: "Walk: City center | Citi 1, 3, 7 to King's Parade | Gothic architecture £10", zone: "City Center" },
            { activity: "Explore Fitzwilliam Museum", time: "10:00 AM - 12:30 PM", hours: "Tue-Sat 10:00 AM - 5:00 PM, Sun 12:00 PM - 5:00 PM", address: "Trumpington St, Cambridge CB2 1RB", transport: "Walk: 10 mins from center | Citi 1, 3 to Trumpington St | Free entry", zone: "South Cambridge" },
            { activity: "Walk along The Backs", time: "8:00 AM - 11:00 AM", hours: "Open all day", address: "River Cam behind colleges", transport: "Walk: From city center | Scenic college views | Mathematical Bridge photo", zone: "City Center" },
            { activity: "Visit Cambridge Market Square", time: "8:00 AM - 11:00 AM", hours: "Mon-Sat 10:00 AM - 4:00 PM, Sun 10:00 AM - 4:00 PM", address: "Market Sq, Cambridge CB2 3QE", transport: "Walk: Central location | Citi: All routes to city center | 800+ years old", zone: "City Center" },
            { activity: "Climb Great St Mary's Church tower", time: "10:00 AM - 11:30 AM", hours: "Mon-Sat 10:00 AM - 4:30 PM, Sun 12:30 PM - 4:00 PM", address: "Senate House Hill, CB2 3PQ", transport: "Walk: City center | 123 steps | City views £5", zone: "City Center" },
            { activity: "Visit Kettle's Yard art gallery", time: "9:00 AM - 11:30 AM", hours: "Tue-Sun 11:00 AM - 5:00 PM", address: "Castle St, Cambridge CB3 0AQ", transport: "Walk: 15 mins from center | Citi 1, 3 to Castle St | Modern art, free", zone: "West Cambridge" }
        ],
        afternoon: [
            { activity: "Punting on River Cam", time: "12:00 PM - 3:00 PM", hours: "Daily 10:00 AM - dusk", address: "Quayside, Mill Ln, Cambridge", transport: "Walk: From city center | Hire £20-30/hr or chauffeur £20pp | Pass colleges", zone: "City Center" },
            { activity: "Visit Cambridge University Botanic Garden", time: "1:00 PM - 3:30 PM", hours: "Daily 10:00 AM - 6:00 PM (summer), 10:00 AM - 4:00 PM (winter)", address: "1 Brookside, Cambridge CB2 1JE", transport: "Walk: 15 mins from center | Citi 1, 3 to Botanic Garden | 40 acres £7", zone: "South Cambridge" },
            { activity: "Explore Anglesey Abbey", time: "1:00 PM - 4:00 PM", hours: "Wed-Sun 10:30 AM - 5:00 PM", address: "Quy Rd, Lode, Cambridge CB25 9EJ", transport: "Bus: 11 from Drummer St 30 mins | National Trust | House & gardens £15", zone: "Lode" },
            { activity: "Walk through Jesus Green", time: "12:00 PM - 2:00 PM", hours: "Open 24 hours", address: "Jesus Green, Cambridge CB4", transport: "Walk: North of center | Citi 1, 3 to Victoria Ave | Outdoor pool (summer)", zone: "North Cambridge" },
            { activity: "Shopping on Grafton Centre", time: "1:00 PM - 4:00 PM", hours: "Mon-Sat 9:00 AM - 6:00 PM, Sun 11:00 AM - 5:00 PM", address: "Grafton Centre, Cambridge CB1 1PS", transport: "Walk: 10 mins from center | Citi: All routes to center | Major retailers", zone: "East Cambridge" },
            { activity: "Visit Scott Polar Research Institute", time: "1:00 PM - 3:00 PM", hours: "Tue-Sat 10:00 AM - 4:00 PM", address: "Lensfield Rd, Cambridge CB2 1ER", transport: "Walk: 15 mins from center | Citi 1, 7 to Lensfield Rd | Polar exploration, free", zone: "South Cambridge" },
            { activity: "Explore Sedgwick Museum of Earth Sciences", time: "12:00 PM - 2:30 PM", hours: "Mon-Fri 10:00 AM - 1:00 PM, 2:00 PM - 5:00 PM, Sat 10:00 AM - 4:00 PM", address: "Downing St, Cambridge CB2 3EQ", transport: "Walk: City center | Citi: All routes to center | Fossils, free entry", zone: "City Center" }
        ],
        evening: [
            { activity: "Sunset at Castle Mound", time: "6:00 PM - 8:00 PM", hours: "Open 24 hours", address: "Shire Hall, Castle Hill, CB3 0AP", transport: "Walk: 15 mins from center | Citi 1, 3 to Castle St | Highest point in city", zone: "West Cambridge" },
            { activity: "Traditional pub dinner", time: "6:00 PM - 9:00 PM", hours: "Most pubs 12:00 PM - 11:00 PM", address: "Various locations, try The Eagle, Bene't St", transport: "Walk: Central pubs | DNA discovery pub | Historic atmosphere", zone: "City Center" },
            { activity: "Evensong at King's College Chapel", time: "5:30 PM - 6:15 PM", hours: "Term time: Mon-Sat 5:30 PM, Sun 10:30 AM & 3:30 PM", address: "King's Parade, Cambridge CB2 1ST", transport: "Walk: City center | Free but arrive early | World-famous choir", zone: "City Center" },
            { activity: "Ghost tour of Cambridge", time: "7:00 PM - 9:00 PM", hours: "Tours typically 7:00 PM (seasonal)", address: "Meeting points vary", transport: "Walk: Tours cover city center | Book ahead | College ghost stories", zone: "City Center" },
            { activity: "Drinks at The Mill pub", time: "7:00 PM - 11:00 PM", hours: "Mon-Sat 11:00 AM - 11:00 PM, Sun 11:00 AM - 10:30 PM", address: "14 Mill Ln, Cambridge CB2 1RX", transport: "Walk: By River Cam | Punting hub | Student favorite", zone: "City Center" },
            { activity: "Show at Cambridge Arts Theatre", time: "7:30 PM - 10:00 PM", hours: "Show times typically 7:30 PM", address: "6 St Edward's Passage, CB2 3PJ", transport: "Walk: City center | Citi: All routes | West End & comedy", zone: "City Center" },
            { activity: "Comedy at Cambridge Junction", time: "8:00 PM - 10:00 PM", hours: "Shows vary", address: "Clifton Way, Cambridge CB1 7GX", transport: "Walk: 15 mins from center | Citi 7 to Clifton Rd | Stand-up & music", zone: "South Cambridge" }
        ]
    },
    "Bath": {
        morning: [
            { activity: "Visit Roman Baths", time: "9:00 AM - 12:00 PM", hours: "Daily 9:00 AM - 6:00 PM (last entry 5:00 PM)", address: "Stall St, Bath BA1 1LZ", transport: "Walk: City center | Bus: All routes to Abbey | £25 adult entry", zone: "City Center" },
            { activity: "Explore Bath Abbey", time: "9:30 AM - 11:30 AM", hours: "Mon-Sat 9:30 AM - 5:30 PM, Sun 1:00 PM - 2:30 PM & 4:30 PM - 5:30 PM", address: "12 Kingston Buildings, BA1 1LT", transport: "Walk: Next to Roman Baths | Tower tours £8 | Gothic architecture", zone: "City Center" },
            { activity: "Walk the Royal Crescent", time: "8:00 AM - 11:00 AM", hours: "Exterior viewable 24 hours, No. 1 museum 10:00 AM - 5:00 PM", address: "Royal Crescent, Bath BA1 2LS", transport: "Walk: 15 mins uphill from center | Bus: U1, U18 to Royal Crescent | Iconic Georgian", zone: "Upper Town" },
            { activity: "Visit The Circus", time: "9:00 AM - 11:00 AM", hours: "Viewable 24 hours", address: "The Circus, Bath BA1 2ET", transport: "Walk: 10 mins from city center | Bus: U1, U18 | Circular Georgian terrace", zone: "Upper Town" },
            { activity: "Tour Fashion Museum", time: "10:00 AM - 12:00 PM", hours: "Daily 10:00 AM - 5:00 PM", address: "Assembly Rooms, Bennett St, BA1 2QH", transport: "Walk: 10 mins from center | Bus: U1, U18 to Assembly Rooms | £11 entry", zone: "Upper Town" },
            { activity: "Visit Pulteney Bridge", time: "8:00 AM - 10:00 AM", hours: "Viewable 24 hours", address: "Bridge St, Bath BA2 4AT", transport: "Walk: 5 mins from Abbey | Bus: All routes to city center | Shop-lined bridge", zone: "City Center" },
            { activity: "Explore Sally Lunn's Historic Eating House", time: "9:00 AM - 11:00 AM", hours: "Mon-Thu 10:00 AM - 6:00 PM, Fri-Sun 9:00 AM - 6:00 PM", address: "4 North Parade Passage, BA1 1NX", transport: "Walk: City center | Oldest house in Bath | Famous Bath buns", zone: "City Center" }
        ],
        afternoon: [
            { activity: "Relax at Thermae Bath Spa", time: "1:00 PM - 4:00 PM", hours: "Daily 9:00 AM - 9:30 PM (last entry 7:00 PM)", address: "Hot Bath St, Bath BA1 1SJ", transport: "Walk: City center | Bus: All routes | 2hr session £40-50, rooftop pool", zone: "City Center" },
            { activity: "Visit Jane Austen Centre", time: "1:00 PM - 3:00 PM", hours: "Daily 9:45 AM - 5:30 PM", address: "40 Gay St, Bath BA1 2NT", transport: "Walk: 10 mins from center | Bus: U1, U18 to Gay St | £15 entry", zone: "Upper Town" },
            { activity: "Explore Prior Park Landscape Garden", time: "1:00 PM - 4:00 PM", hours: "Daily 10:00 AM - 5:30 PM (seasonal)", address: "Ralph Allen Dr, Bath BA2 5AH", transport: "Bus: 2 from city center 15 mins | National Trust | Palladian Bridge £8", zone: "South Bath" },
            { activity: "Walk Victoria Park", time: "12:00 PM - 2:00 PM", hours: "Open 24 hours", address: "Marlborough Ln, Bath BA1 2NQ", transport: "Walk: 10 mins from center | Bus: U1, U18 | Royal Crescent views, botanical gardens", zone: "Upper Town" },
            { activity: "Shopping on Milsom Street", time: "1:00 PM - 4:00 PM", hours: "Most shops 9:00 AM - 6:00 PM", address: "Milsom St, Bath BA1", transport: "Walk: Main shopping street | Bus: All routes to center | High-end boutiques", zone: "City Center" },
            { activity: "Visit Holburne Museum", time: "1:00 PM - 3:30 PM", hours: "Mon-Sat 10:00 AM - 5:00 PM, Sun 11:00 AM - 5:00 PM", address: "Great Pulteney St, Bath BA2 4DB", transport: "Walk: 10 mins from center | Bus: All routes to Pulteney Bridge | Fine art, free", zone: "East Bath" },
            { activity: "Explore Bath Guildhall Market", time: "12:00 PM - 2:00 PM", hours: "Mon-Sat 9:00 AM - 5:00 PM", address: "High St, Bath BA1 5AW", transport: "Walk: City center | Covered market | Local produce and crafts", zone: "City Center" }
        ],
        evening: [
            { activity: "Sunset at Alexandra Park", time: "6:00 PM - 8:00 PM", hours: "Open 24 hours", address: "Alexandra Park, Bath BA2 4RA", transport: "Bus: 4, 5, 6 to Bathwick Hill | Walk: 20 mins from center | City views from hill", zone: "Bathwick" },
            { activity: "Traditional dinner at The Pump Room", time: "6:00 PM - 9:00 PM", hours: "Daily 12:00 PM - 9:00 PM", address: "Stall St, Bath BA1 1LZ", transport: "Walk: Next to Roman Baths | Live music | Elegant dining", zone: "City Center" },
            { activity: "Theatre at Theatre Royal Bath", time: "7:30 PM - 10:00 PM", hours: "Show times typically 7:30 PM", address: "Sawclose, Bath BA1 1ET", transport: "Walk: City center | Bus: All routes | West End productions", zone: "City Center" },
            { activity: "Ghost walk of Bath", time: "7:00 PM - 9:00 PM", hours: "Tours typically 7:00 PM year-round", address: "Meeting at Garrick's Head pub", transport: "Walk: Tours cover city center | Book ahead | Roman and Georgian ghosts", zone: "City Center" },
            { activity: "Drinks at The Dark Horse pub", time: "7:00 PM - 11:00 PM", hours: "Mon-Sat 12:00 PM - 12:00 AM, Sun 12:00 PM - 11:00 PM", address: "7 Kingsmead Sq, Bath BA1 2AB", transport: "Walk: 5 mins from center | Bus: All routes | Independent breweries", zone: "City Center" },
            { activity: "Show at Komedia Bath", time: "8:00 PM - 10:00 PM", hours: "Shows vary", address: "22-23 Westgate St, Bath BA1 1EP", transport: "Walk: City center | Comedy and cabaret | Booking recommended", zone: "City Center" },
            { activity: "Rooftop drinks at Thermae Bath Spa", time: "7:00 PM - 9:00 PM", hours: "Daily until 9:30 PM (last entry 7:00 PM)", address: "Hot Bath St, Bath BA1 1SJ", transport: "Walk: City center | Evening spa session | City lights from rooftop pool", zone: "City Center" }
        ]
    },
    "Rome": {
        morning: [
            { activity: "Visit the Colosseum", time: "8:30 AM - 11:30 AM", hours: "Daily 9:00 AM - 7:00 PM (summer), 9:00 AM - 4:30 PM (winter)", address: "Piazza del Colosseo, 1, 00184 Roma", transport: "Metro: Colosseo (Line B) | Bus: 51, 75, 85, 87 | Tram: 3 | €18 combo ticket", zone: "Ancient Rome" },
            { activity: "Explore Roman Forum & Palatine Hill", time: "9:00 AM - 12:00 PM", hours: "Daily 9:00 AM - 7:00 PM (summer)", address: "Via della Salara Vecchia, 5/6, 00186", transport: "Metro: Colosseo (Line B) | Same ticket as Colosseum | Walk from Colosseum", zone: "Ancient Rome" },
            { activity: "Tour Vatican Museums & Sistine Chapel", time: "9:00 AM - 12:00 PM", hours: "Mon-Sat 9:00 AM - 6:00 PM (last entry 4:00 PM)", address: "Viale Vaticano, 00165 Roma", transport: "Metro: Ottaviano (Line A) 10 min walk | Bus: 49, 492, 990 | €17, book ahead", zone: "Vatican" },
            { activity: "Visit St. Peter's Basilica", time: "8:00 AM - 11:00 AM", hours: "Daily 7:00 AM - 7:00 PM (Apr-Sep), 7:00 AM - 6:30 PM (Oct-Mar)", address: "Piazza San Pietro, 00120", transport: "Metro: Ottaviano (Line A) | Free entry | Dome climb €10 | Dress modestly", zone: "Vatican" },
            { activity: "Explore Pantheon", time: "9:00 AM - 11:00 AM", hours: "Mon-Sat 9:00 AM - 7:15 PM, Sun 9:00 AM - 6:00 PM", address: "Piazza della Rotonda, 00186", transport: "Walk: Central location | Bus: 62, 63, 81, 83, 85 to Largo Argentina | Free", zone: "Centro Storico" },
            { activity: "Trevi Fountain & Spanish Steps walk", time: "8:00 AM - 10:00 AM", hours: "Open 24 hours", address: "Piazza di Trevi, 00187", transport: "Metro: Barberini (Line A) 10 min walk | Bus: 62, 63 | Best early morning", zone: "Trevi" },
            { activity: "Visit Borghese Gallery & Gardens", time: "9:00 AM - 12:00 PM", hours: "Tue-Sun 9:00 AM - 7:00 PM (entry every 2 hours)", address: "Piazzale Scipione Borghese, 5, 00197", transport: "Metro: Flaminio (Line A) 15 min walk | Bus: 910 | €15, book ahead", zone: "Villa Borghese" }
        ],
        afternoon: [
            { activity: "Wander Trastevere neighborhood", time: "2:00 PM - 5:00 PM", hours: "All day", address: "Trastevere, 00153 Roma", transport: "Tram: 8 to Trastevere | Bus: H, 780 | Walk across Tiber | Narrow streets", zone: "Trastevere" },
            { activity: "Explore Villa Borghese park", time: "1:00 PM - 4:00 PM", hours: "Open dawn to dusk", address: "Piazzale Napoleone I, 00197", transport: "Metro: Flaminio, Spagna (Line A) | Bike rentals €5/hr | Boat lake", zone: "Villa Borghese" },
            { activity: "Visit Castel Sant'Angelo", time: "1:00 PM - 3:30 PM", hours: "Daily 9:00 AM - 7:30 PM", address: "Lungotevere Castello, 50, 00193", transport: "Bus: 34, 40, 62 | Walk from Vatican 15 mins | €14 | Rooftop views", zone: "Borgo" },
            { activity: "Campo de' Fiori market & piazza", time: "12:00 PM - 3:00 PM", hours: "Market Mon-Sat 7:00 AM - 2:00 PM", address: "Piazza Campo de' Fiori, 00186", transport: "Bus: 62, 64, 916 | Walk from Pantheon 10 mins | Flower market", zone: "Centro Storico" },
            { activity: "Shopping on Via del Corso", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 8:00 PM", address: "Via del Corso, 00187 Roma", transport: "Metro: Spagna, Flaminio (Line A) | Main shopping street | Mix of stores", zone: "Centro" },
            { activity: "Explore Capitoline Museums", time: "1:00 PM - 4:00 PM", hours: "Daily 9:30 AM - 7:30 PM", address: "Piazza del Campidoglio, 1, 00186", transport: "Bus: 81, 87, 175 to Piazza Venezia | Walk from Forum | €15", zone: "Ancient Rome" },
            { activity: "Visit Piazza Navona", time: "2:00 PM - 4:00 PM", hours: "Open 24 hours", address: "Piazza Navona, 00186 Roma", transport: "Bus: 62, 64, 70 | Walk from Pantheon 5 mins | Baroque fountains", zone: "Centro Storico" }
        ],
        evening: [
            { activity: "Sunset at Pincio Terrace", time: "6:00 PM - 8:00 PM", hours: "Open 24 hours", address: "Piazzale Napoleone I, 00187", transport: "Metro: Flaminio (Line A) | Walk through Villa Borghese | City views", zone: "Villa Borghese" },
            { activity: "Dinner in Trastevere", time: "7:00 PM - 10:00 PM", hours: "Restaurants 7:00 PM - 11:00 PM", address: "Trastevere district, 00153", transport: "Tram: 8 | Bus: H | Walk across Ponte Sisto | Authentic trattorias", zone: "Trastevere" },
            { activity: "Evening stroll at Piazza di Spagna", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours", address: "Piazza di Spagna, 00187", transport: "Metro: Spagna (Line A) | Spanish Steps illuminated | Designer shopping", zone: "Spagna" },
            { activity: "Opera at Teatro dell'Opera", time: "8:00 PM - 11:00 PM", hours: "Performance schedule varies", address: "Piazza Beniamino Gigli, 7, 00184", transport: "Metro: Repubblica (Line A) 10 min walk | Bus: 64, 70 | Book ahead", zone: "Esquilino" },
            { activity: "Aperitivo in Monti district", time: "6:00 PM - 9:00 PM", hours: "Bars 5:00 PM - 2:00 AM", address: "Monti neighborhood, 00184", transport: "Metro: Cavour (Line B) | Trendy bars | Drinks with snacks €8-12", zone: "Monti" },
            { activity: "Night tour of illuminated monuments", time: "8:00 PM - 10:30 PM", hours: "Tours typically 8:00 PM", address: "Meeting points vary", transport: "Various locations | Book ahead | Colosseum, Trevi, Pantheon", zone: "Centro" },
            { activity: "Rooftop drinks at Hotel Forum", time: "7:00 PM - 11:00 PM", hours: "Daily 7:00 PM - 12:00 AM", address: "Via Tor de' Conti, 25, 00184", transport: "Metro: Cavour (Line B) | Colosseum views | Smart casual", zone: "Ancient Rome" }
        ]
    },
    "Venice": {
        morning: [
            { activity: "Visit St. Mark's Basilica", time: "9:00 AM - 11:30 AM", hours: "Mon-Sat 9:30 AM - 5:00 PM, Sun 2:00 PM - 5:00 PM", address: "Piazza San Marco, 328, 30124 Venezia", transport: "Vaporetto: San Marco (Lines 1, 2) | Walk from Rialto 15 mins | Free, museum €5", zone: "San Marco" },
            { activity: "Explore Doge's Palace", time: "9:00 AM - 12:00 PM", hours: "Daily 9:00 AM - 7:00 PM (Apr-Oct), 9:00 AM - 6:00 PM (Nov-Mar)", address: "Piazza San Marco, 1, 30124", transport: "Vaporetto: San Marco | €28 combo with museums | Book Secret Itineraries tour", zone: "San Marco" },
            { activity: "Walk across Rialto Bridge & market", time: "8:00 AM - 11:00 AM", hours: "Market Mon-Sat 7:00 AM - 2:00 PM", address: "Ponte di Rialto, 30125 Venezia", transport: "Vaporetto: Rialto (Line 1) | Fish market iconic | Best morning", zone: "San Polo" },
            { activity: "Visit Peggy Guggenheim Collection", time: "10:00 AM - 12:00 PM", hours: "Wed-Mon 10:00 AM - 6:00 PM", address: "Dorsoduro, 701, 30123 Venezia", transport: "Vaporetto: Accademia (Line 1) | Modern art | Canal-side palace €16", zone: "Dorsoduro" },
            { activity: "Explore Gallerie dell'Accademia", time: "9:00 AM - 12:00 PM", hours: "Mon 8:15 AM - 2:00 PM, Tue-Sun 8:15 AM - 7:15 PM", address: "Campo della Carità, 1050, 30123", transport: "Vaporetto: Accademia (Line 1) | Venetian art | €12", zone: "Dorsoduro" },
            { activity: "Tour Basilica di Santa Maria della Salute", time: "9:00 AM - 11:00 AM", hours: "Daily 9:00 AM - 12:00 PM, 3:00 PM - 5:30 PM", address: "Dorsoduro, 1, 30123 Venezia", transport: "Vaporetto: Salute (Line 1) | Baroque church | Iconic dome", zone: "Dorsoduro" },
            { activity: "Visit Scuola Grande di San Rocco", time: "9:30 AM - 11:30 AM", hours: "Daily 9:30 AM - 5:30 PM", address: "San Polo, 3052, 30125 Venezia", transport: "Vaporetto: San Tomà (Line 1) | Tintoretto paintings | €10", zone: "San Polo" }
        ],
        afternoon: [
            { activity: "Gondola ride through canals", time: "2:00 PM - 3:00 PM", hours: "Daily 9:00 AM - 7:00 PM", address: "Various gondola stations", transport: "Fixed rate €80 daytime (30 mins) | Book ahead or negotiate | 6 people max", zone: "Various" },
            { activity: "Explore Murano island glassmaking", time: "1:00 PM - 4:00 PM", hours: "Shops 10:00 AM - 6:00 PM", address: "Murano, 30141 Venezia", transport: "Vaporetto: Murano (Lines 4.1, 4.2, 12, 13) from Fondamente Nove 10 mins", zone: "Murano" },
            { activity: "Visit Burano island colorful houses", time: "1:00 PM - 4:00 PM", hours: "All day", address: "Burano, 30142 Venezia", transport: "Vaporetto: Burano (Line 12) from Fondamente Nove 40 mins | Lace shops", zone: "Burano" },
            { activity: "Walking tour of Dorsoduro", time: "2:00 PM - 5:00 PM", hours: "All day", address: "Dorsoduro district, 30123", transport: "Vaporetto: Zattere (Lines 2, 5.1, 6) | Art galleries | Local atmosphere", zone: "Dorsoduro" },
            { activity: "Climb St. Mark's Campanile", time: "1:00 PM - 3:00 PM", hours: "Daily 9:30 AM - 9:15 PM (summer), 9:30 AM - 5:45 PM (winter)", address: "Piazza San Marco, 30124 Venezia", transport: "Vaporetto: San Marco | Elevator to top | €10 | 360° views", zone: "San Marco" },
            { activity: "Shopping at Mercerie", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 7:30 PM", address: "Mercerie, San Marco, 30124", transport: "Walk: Between Rialto and San Marco | Main shopping street | Mix of stores", zone: "San Marco" },
            { activity: "Visit Ca' Rezzonico Museum", time: "1:00 PM - 3:30 PM", hours: "Wed-Mon 10:00 AM - 6:00 PM (Apr-Oct), 10:00 AM - 5:00 PM (Nov-Mar)", address: "Dorsoduro, 3136, 30123", transport: "Vaporetto: Ca' Rezzonico (Line 1) | 18th-century palace | €10", zone: "Dorsoduro" }
        ],
        evening: [
            { activity: "Sunset at Rialto Bridge", time: "6:00 PM - 8:00 PM", hours: "Open 24 hours", address: "Ponte di Rialto, 30125", transport: "Vaporetto: Rialto (Line 1) | Grand Canal views | Photography spot", zone: "San Polo" },
            { activity: "Dinner in Cannaregio", time: "7:00 PM - 10:00 PM", hours: "Restaurants 7:00 PM - 11:00 PM", address: "Cannaregio district, 30121", transport: "Vaporetto: Ca' d'Oro, Fondamente Nove | Local bacari | Cicchetti tapas", zone: "Cannaregio" },
            { activity: "Opera at La Fenice Theatre", time: "8:00 PM - 11:00 PM", hours: "Performance schedule varies", address: "Campo San Fantin, 1965, 30124", transport: "Vaporetto: Santa Maria del Giglio (Line 1) | Historic opera house | Book ahead", zone: "San Marco" },
            { activity: "Evening walk through San Marco", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours", address: "Piazza San Marco, 30124", transport: "Vaporetto: San Marco | Square illuminated | Live music at cafes", zone: "San Marco" },
            { activity: "Aperitivo along Zattere promenade", time: "6:00 PM - 9:00 PM", hours: "Bars 6:00 PM - 12:00 AM", address: "Fondamenta delle Zattere, 30123", transport: "Vaporetto: Zattere (Lines 2, 5.1, 6) | Canal views | Spritz €4-7", zone: "Dorsoduro" },
            { activity: "Night photography from Accademia Bridge", time: "8:00 PM - 10:00 PM", hours: "Open 24 hours", address: "Ponte dell'Accademia, 30123", transport: "Vaporetto: Accademia (Line 1) | Grand Canal night views | Iconic shot", zone: "Dorsoduro" },
            { activity: "Jazz at Venice Jazz Club", time: "9:00 PM - 12:00 AM", hours: "Shows typically 9:00 PM & 10:30 PM", address: "Dorsoduro, 3102, 30123", transport: "Vaporetto: Ca' Rezzonico (Line 1) | Intimate venue | €25 cover", zone: "Dorsoduro" }
        ]
    },
    "Florence": {
        morning: [
            { activity: "Visit Uffizi Gallery", time: "8:15 AM - 11:30 AM", hours: "Tue-Sun 8:15 AM - 6:50 PM", address: "Piazzale degli Uffizi, 6, 50122 Firenze", transport: "Walk: City center | Bus: C1, C2 to Piazza della Signoria | €20, book ahead", zone: "Centro Storico" },
            { activity: "Climb Duomo & Brunelleschi's Dome", time: "8:30 AM - 11:00 AM", hours: "Mon-Fri 8:30 AM - 7:00 PM, Sat 8:30 AM - 5:00 PM", address: "Piazza del Duomo, 50122 Firenze", transport: "Walk: City center | Bus: C1, C2 | €18 dome climb | 463 steps", zone: "Duomo" },
            { activity: "Explore Accademia Gallery (David)", time: "9:00 AM - 12:00 PM", hours: "Tue-Sun 9:00 AM - 6:50 PM", address: "Via Ricasoli, 58/60, 50122", transport: "Walk: 10 mins from Duomo | Bus: C1 | €12, book ahead | Michelangelo's David", zone: "San Marco" },
            { activity: "Visit Palazzo Pitti", time: "8:30 AM - 11:30 AM", hours: "Tue-Sun 8:15 AM - 6:50 PM", address: "Piazza de' Pitti, 1, 50125 Firenze", transport: "Walk: Across Ponte Vecchio | Bus: C3, D | €16 includes gardens", zone: "Oltrarno" },
            { activity: "Walk through Boboli Gardens", time: "8:30 AM - 11:00 AM", hours: "Daily 8:15 AM - 6:30 PM (seasonal)", address: "Piazza de' Pitti, 1, 50125", transport: "Behind Palazzo Pitti | Included with Pitti ticket | Sculptures & views", zone: "Oltrarno" },
            { activity: "Tour Basilica di Santa Croce", time: "9:30 AM - 11:30 AM", hours: "Mon-Sat 9:30 AM - 5:00 PM, Sun 2:00 PM - 5:00 PM", address: "Piazza di Santa Croce, 16, 50122", transport: "Walk: East of center | Bus: C1, C2 | €8 | Tombs of Michelangelo, Galileo", zone: "Santa Croce" },
            { activity: "Visit San Lorenzo Market", time: "8:00 AM - 11:00 AM", hours: "Market daily 8:00 AM - 7:00 PM", address: "Piazza del Mercato Centrale, 50123", transport: "Walk: Near train station | Bus: C1 | Leather goods & food", zone: "San Lorenzo" }
        ],
        afternoon: [
            { activity: "Walk across Ponte Vecchio", time: "12:00 PM - 2:00 PM", hours: "Open 24 hours", address: "Ponte Vecchio, 50125 Firenze", transport: "Walk: City center | Medieval bridge | Jewelry shops | Photos", zone: "Centro" },
            { activity: "Explore Oltrarno artisan district", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 7:00 PM", address: "Oltrarno district, 50125", transport: "Walk: Across Arno | Bus: C3, D | Artisan workshops", zone: "Oltrarno" },
            { activity: "Visit Palazzo Vecchio", time: "1:00 PM - 4:00 PM", hours: "Daily 9:00 AM - 7:00 PM (Thu until 2:00 PM)", address: "Piazza della Signoria, 50122", transport: "Walk: City center | Bus: C1, C2 | €12.50 | Tower climb available", zone: "Signoria" },
            { activity: "Climb Giotto's Bell Tower", time: "1:00 PM - 3:00 PM", hours: "Daily 8:15 AM - 7:00 PM", address: "Piazza del Duomo, 50122 Firenze", transport: "Walk: Next to Duomo | 414 steps | €18 | City views", zone: "Duomo" },
            { activity: "Shopping on Via de' Tornabuoni", time: "2:00 PM - 5:00 PM", hours: "Shops 10:00 AM - 7:30 PM", address: "Via de' Tornabuoni, 50123", transport: "Walk: City center | Luxury boutiques | Designer shopping", zone: "Centro" },
            { activity: "Visit Bargello Museum", time: "1:00 PM - 3:30 PM", hours: "Daily 8:15 AM - 5:00 PM (closed 2nd & 4th Sun, 1st, 3rd, 5th Mon)", address: "Via del Proconsolo, 4, 50122", transport: "Walk: Near Duomo | Bus: C1, C2 | €9 | Renaissance sculptures", zone: "Centro" },
            { activity: "Explore Piazza della Repubblica", time: "2:00 PM - 4:00 PM", hours: "Open 24 hours", address: "Piazza della Repubblica, 50123", transport: "Walk: City center | Historic cafes | Carousel | Street performers", zone: "Centro" }
        ],
        evening: [
            { activity: "Sunset at Piazzale Michelangelo", time: "6:00 PM - 8:00 PM", hours: "Open 24 hours", address: "Piazzale Michelangelo, 50125", transport: "Bus: 12, 13 from center 15 mins | Walk: 20 mins uphill | Panoramic views", zone: "San Niccolò" },
            { activity: "Dinner in Oltrarno", time: "7:00 PM - 10:00 PM", hours: "Restaurants 7:00 PM - 11:00 PM", address: "Oltrarno district, 50125", transport: "Walk: Across Ponte Vecchio | Bus: C3, D | Authentic trattorias", zone: "Oltrarno" },
            { activity: "Gelato at Piazza della Signoria", time: "7:00 PM - 9:00 PM", hours: "Gelaterias 10:00 AM - 11:00 PM", address: "Piazza della Signoria, 50122", transport: "Walk: City center | Famous gelato shops | Evening atmosphere", zone: "Signoria" },
            { activity: "Opera at Teatro del Maggio Musicale", time: "8:00 PM - 11:00 PM", hours: "Performance schedule varies", address: "Piazzale Vittorio Gui, 1, 50144", transport: "Tram: T1 to Opera | Bus: 1, 17 | Modern opera house | Book ahead", zone: "Cascine" },
            { activity: "Wine bar in Santo Spirito", time: "7:00 PM - 10:00 PM", hours: "Bars 6:00 PM - 12:00 AM", address: "Piazza Santo Spirito, 50125", transport: "Walk: Oltrarno | Bus: D | Local scene | Tuscan wines", zone: "Santo Spirito" },
            { activity: "Evening stroll along Arno River", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours", address: "Lungarno walkways, 50122", transport: "Walk: City center | Illuminated bridges | Romantic views", zone: "Centro" },
            { activity: "Rooftop drinks at Palazzo Magnani Feroni", time: "7:00 PM - 11:00 PM", hours: "Daily 6:00 PM - 12:00 AM", address: "Borgo San Frediano, 5, 50124", transport: "Walk: Oltrarno | Bus: C4 | Duomo views | Smart casual", zone: "Oltrarno" }
        ]
    },
    "Singapore": {
        morning: [
            { activity: "Gardens by the Bay - Cloud Forest & Flower Dome (combined ticket)", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 9:00 PM", address: "18 Marina Gardens Dr, Singapore 018953", transport: "MRT: Bayfront (CE1/DT16), 10 min walk | Bus: 400 from Marina Bay | Taxi: $8-12 from city center", zone: "Marina Bay" },
            { activity: "Explore Marina Bay Sands SkyPark Observation Deck", time: "9:30 AM - 11:30 AM", hours: "Open daily 11:00 AM - 9:00 PM", address: "10 Bayfront Ave, Level 57, Singapore 018956", transport: "MRT: Bayfront (CE1/DT16), direct connection | Bus: 106, 133, 502A | Taxi: $10-15 from Orchard", zone: "Marina Bay" },
            { activity: "Singapore Zoo & River Wonders combo (morning safari)", time: "8:30 AM - 12:00 PM", hours: "Zoo: 8:30 AM - 6:00 PM daily", address: "80 Mandai Lake Rd, Singapore 729826", transport: "MRT: Khatib (NS14), then bus 927 | Bus: 138 from Ang Mo Kio | Taxi: $25-30 from city, 25 mins", zone: "Mandai" },
            { activity: "Walk through Singapore Botanic Gardens & Orchid Garden", time: "8:00 AM - 11:00 AM", hours: "Gardens 5:00 AM - 12:00 AM", address: "1 Cluny Rd, Singapore 259569", transport: "MRT: Botanic Gardens (CC19/DT9) | Bus: 7, 75, 77, 105, 123, 174 | Taxi: $12-18 from Marina Bay", zone: "Orchard" },
            { activity: "Visit National Museum of Singapore", time: "10:00 AM - 12:30 PM", hours: "Open daily 10:00 AM - 7:00 PM", address: "93 Stamford Rd, Singapore 178897", transport: "MRT: Bras Basah (CC2), 5 min walk | Bus: 36, 56, 77, 130, 162 | Taxi: $8-12 from Marina Bay", zone: "Civic District" },
            { activity: "Explore Merlion Park and Marina Bay Waterfront", time: "8:00 AM - 11:00 AM", hours: "Open 24 hours", address: "One Fullerton, Singapore 049213", transport: "MRT: Raffles Place (EW14/NS26), 10 min walk | Bus: 106, 111, 133 | Taxi: $10-15 from Orchard", zone: "Marina Bay" },
            { activity: "Tour Sultan Mosque and Arab Street in Kampong Glam", time: "9:00 AM - 12:00 PM", hours: "Mosque 10:00 AM - 12:00 PM, 2:00 PM - 4:00 PM", address: "3 Muscat St, Singapore 198833", transport: "MRT: Bugis (EW12/DT14), 10 min walk | Bus: 2, 12, 32, 33, 130 | Taxi: $10-12 from city center", zone: "Kampong Glam" }
        ],
        afternoon: [
            // Marina Bay Zone (Day 1 Afternoon - pairs with Gardens by the Bay morning)
            { activity: "Visit ArtScience Museum at Marina Bay Sands", time: "1:00 PM - 4:00 PM", hours: "Open daily 10:00 AM - 7:00 PM", address: "6 Bayfront Ave, Singapore 018974", transport: "MRT: Bayfront (CE1/DT16) | Bus: 97, 97e, 106, 133 | Taxi: $10-15 from Orchard Road", zone: "Marina Bay" },
            // Mandai Zone (Day 2 Afternoon - same area as Zoo morning)
            { activity: "Mandai Wildlife Reserve - Bird Paradise afternoon visit", time: "1:00 PM - 5:00 PM", hours: "Open 9:00 AM - 6:00 PM", address: "20 Mandai Lake Rd, Singapore 729825", transport: "MRT: Khatib (NS14), then bus 927 | Same area as Zoo | Taxi: $25-30", zone: "Mandai" },
            // Chinatown Zone (Day 3 Afternoon - pairs with Maxwell morning)
            { activity: "Explore Chinatown Heritage Centre and Buddha Tooth Relic Temple", time: "2:00 PM - 5:00 PM", hours: "Temple 7:00 AM - 7:00 PM", address: "Temple: 288 South Bridge Rd, Singapore 058840", transport: "MRT: Chinatown (DT19/NE4) | Bus: 33, 63, 80, 145, 166 | Taxi: $10-12 from Marina Bay", zone: "Chinatown" },
            // Kampong Glam/Little India Zone (Day 5 Afternoon - nearby zones)
            { activity: "Tour Little India - Sri Veeramakaliamman Temple & Tekka Market", time: "2:00 PM - 5:00 PM", hours: "Temple 5:30 AM - 12:15 PM, 4:00 PM - 9:15 PM", address: "Temple: 141 Serangoon Rd, Singapore 218042", transport: "MRT: Little India (NE7/DT12) | Bus: 23, 64, 65, 66, 147 | Taxi: $12-15 from Marina Bay", zone: "Little India" },
            // Orchard Zone (Day 4 Afternoon)
            { activity: "Lunch and shopping at Orchard Road malls (ION, Takashimaya)", time: "12:00 PM - 3:00 PM", hours: "Malls 10:00 AM - 10:00 PM", address: "ION Orchard: 2 Orchard Turn, Singapore 238801", transport: "MRT: Orchard (NS22) | Bus: 7, 14, 16, 77, 106, 111, 123, 174 | Taxi: $12-15 from Marina Bay", zone: "Orchard" },
            // Sentosa Zone (Day 6 Afternoon - full day Sentosa)
            { activity: "Sentosa Island - Universal Studios & S.E.A. Aquarium combo", time: "1:00 PM - 6:00 PM", hours: "USS: 12:00 PM - 7:00 PM, Aquarium: 10:00 AM - 5:00 PM", address: "8 Sentosa Gateway, Resorts World, Singapore 098269", transport: "MRT: HarbourFront (NE1/CC29), then Sentosa Express | Bus: RWS8 from VivoCity | Taxi: $20-25, 20 mins", zone: "Sentosa" },
            // Marina Bay Zone (Alt Day 1 - pairs with Merlion morning)
            { activity: "Singapore Flyer Giant Observation Wheel", time: "2:00 PM - 4:00 PM", hours: "Open daily 12:00 PM - 10:00 PM", address: "30 Raffles Ave, Singapore 039803", transport: "MRT: Promenade (CC4/DT15), 5 min walk | Bus: 106, 111, 133 | Taxi: $12-15 from city center", zone: "Marina Bay" }
        ],
        evening: [
            // Marina Bay Zone (Day 1 Evening - completes Marina Bay day)
            { activity: "Watch Spectra Light & Water Show at Marina Bay", time: "8:00 PM - 9:00 PM", hours: "Shows 8:00 PM & 9:00 PM daily", address: "Event Plaza, Marina Bay Sands, Singapore 018956", transport: "MRT: Bayfront (CE1/DT16) | Bus: 106, 133, 502A | Taxi: $10-15 from Orchard Road", zone: "Marina Bay" },
            // Mandai Zone (Day 2 Evening - completes Mandai wildlife day)
            { activity: "Night Safari at Mandai (same location as Zoo)", time: "7:15 PM - 10:00 PM", hours: "Open 7:15 PM - 12:00 AM", address: "80 Mandai Lake Rd, Singapore 729826", transport: "MRT: Khatib (NS14), then bus 927 | Bus: 138 from Ang Mo Kio | Taxi: $25-30 from city, 25 mins", zone: "Mandai" },
            // Chinatown Zone (Day 3 Evening - dinner in Chinatown area)
            { activity: "Food tour at Lau Pa Sat Hawker Centre", time: "6:30 PM - 9:00 PM", hours: "Open 24 hours", address: "18 Raffles Quay, Singapore 048582", transport: "MRT: Raffles Place (EW14/NS26), 3 min walk | Bus: 10, 57, 70, 100, 130 | Taxi: $8-10", zone: "CBD" },
            // Civic District/Clarke Quay Zone (Day 4 Evening)
            { activity: "Dinner at Clarke Quay riverside restaurants", time: "7:00 PM - 9:30 PM", hours: "Restaurants 6:00 PM - 11:00 PM", address: "3 River Valley Rd, Clarke Quay, Singapore 179024", transport: "MRT: Clarke Quay (NE5) | Bus: 32, 54, 195 | River taxi from Marina Bay | Taxi: $10-12", zone: "Clarke Quay" },
            // Kampong Glam Zone (Day 5 Evening - nearby to morning visit)
            { activity: "Visit Haji Lane for street art, cafes and boutique shopping", time: "6:00 PM - 9:00 PM", hours: "Shops 12:00 PM - 9:00 PM", address: "Haji Ln, Kampong Glam, Singapore", transport: "MRT: Bugis (EW12/DT14), 5 min walk | Bus: 2, 12, 32, 33 | Taxi: $10-12 from Marina Bay", zone: "Kampong Glam" },
            // Sentosa Zone (Day 6 Evening - completes Sentosa day)
            { activity: "Sentosa - Wings of Time show at Siloso Beach", time: "7:40 PM - 8:30 PM", hours: "Shows 7:40 PM & 8:40 PM", address: "Siloso Beach, Sentosa Island, Singapore", transport: "MRT: HarbourFront, Sentosa Express to Beach Station | Bus: 123 | Taxi: $20-25 from city", zone: "Sentosa" },
            // Marina Bay Zone (Alt Day 1 - rooftop bar)
            { activity: "Rooftop bar at CÈ LA VI or 1-Altitude", time: "7:00 PM - 10:00 PM", hours: "Most bars 5:00 PM - 1:00 AM", address: "CÈ LA VI: Marina Bay Sands Tower 3, Level 57", transport: "MRT: Bayfront (CE1/DT16) | Bus: 106, 133 | Taxi: $15-20 from Orchard Road", zone: "Marina Bay" }
        ]
    },
    "Dubai": {
        morning: [
            { activity: "Visit Burj Khalifa - At the Top (124th & 125th floors)", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:30 AM - 11:00 PM", address: "1 Sheikh Mohammed bin Rashid Blvd, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall (Red Line) | Taxi: AED 30-50 from Marina | Bus: F13 to Dubai Mall", zone: "Downtown Dubai" },
            { activity: "Explore Dubai Mall & Dubai Aquarium", time: "9:00 AM - 12:00 PM", hours: "Mall 10:00 AM - 12:00 AM, Aquarium 10:00 AM - 12:00 AM", address: "Financial Centre Rd, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall (Red Line), direct link | Taxi: AED 25-40 | Bus: F13, 27, 29", zone: "Downtown Dubai" },
            { activity: "Morning desert safari with dune bashing", time: "6:00 AM - 11:00 AM", hours: "Tours depart 6:00 AM", address: "Dubai Desert Conservation Reserve (pickup from hotel)", transport: "Tour includes hotel pickup/drop-off | Private 4x4 available | Group tours AED 150-250", zone: "Desert" },
            { activity: "Visit Jumeirah Mosque (guided tour)", time: "10:00 AM - 11:30 AM", hours: "Tours Sat-Thu 10:00 AM (closed Fri)", address: "Jumeirah Beach Rd, Jumeirah 1", transport: "Metro: World Trade Centre + taxi (AED 20) | Bus: 8, C10 | Taxi: AED 30-50 from Downtown", zone: "Jumeirah" },
            { activity: "Walk around Dubai Marina & Marina Walk", time: "8:00 AM - 11:00 AM", hours: "Marina open 24 hours, shops 10:00 AM - 10:00 PM", address: "Dubai Marina Walk, Dubai Marina", transport: "Metro: Dubai Marina or DMCC (Red Line) | Tram: Marina Towers, Marina Walk | Taxi: AED 25-40", zone: "Dubai Marina" },
            { activity: "Visit Dubai Frame", time: "9:00 AM - 11:00 AM", hours: "Open daily 9:00 AM - 9:00 PM", address: "Zabeel Park Jogging Track, Za'abeel", transport: "Metro: Al Jafiliya (Red Line) + taxi (AED 15) | Bus: 27, 29 | Taxi: AED 25-35 from Downtown", zone: "Zabeel" },
            { activity: "Explore Gold & Spice Souks in Deira", time: "9:00 AM - 12:00 PM", hours: "Most shops 9:00 AM - 10:00 PM, some close 1-4 PM", address: "Deira Gold Souk, Al Khor St, Deira", transport: "Metro: Al Ras (Green Line) | Abra (water taxi) from Bur Dubai (AED 1) | Bus: C3, C5 | Taxi: AED 30-40", zone: "Deira" }
        ],
        afternoon: [
            { activity: "Lunch at Dubai Mall food court or restaurants", time: "12:00 PM - 2:00 PM", hours: "Restaurants 10:00 AM - 12:00 AM", address: "The Dubai Mall, Financial Centre Rd", transport: "Metro: Burj Khalifa/Dubai Mall (Red Line) | Walking from Downtown hotels | Taxi: AED 25-40", zone: "Downtown Dubai" },
            { activity: "Visit Mall of the Emirates & Ski Dubai", time: "1:00 PM - 5:00 PM", hours: "Mall 10:00 AM - 12:00 AM, Ski Dubai 10:00 AM - 11:00 PM", address: "Sheikh Zayed Rd, Al Barsha", transport: "Metro: Mall of the Emirates (Red Line), direct | Bus: F55, 32 | Taxi: AED 30-50 from Downtown", zone: "Al Barsha" },
            { activity: "Beach time at Kite Beach or JBR Beach", time: "2:00 PM - 5:00 PM", hours: "Beaches open 24 hours, facilities 7:00 AM - 10:00 PM", address: "Jumeirah Beach Residence, Dubai Marina", transport: "Metro: Jumeirah Lakes Towers + tram to JBR | Tram: JBR 1 or 2 | Taxi: AED 35-50", zone: "JBR" },
            { activity: "Visit La Mer Beach & shopping", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 12:00 AM", address: "Jumeirah 1, near Jumeirah Beach Hotel", transport: "Taxi: AED 30-45 from Downtown | Bus: 8, X28 | No direct metro, taxi recommended", zone: "Jumeirah" },
            { activity: "Explore Global Village (seasonal Oct-Apr)", time: "4:00 PM - 7:00 PM", hours: "Open 4:00 PM - 12:00 AM (seasonal)", address: "Sheikh Mohammed Bin Zayed Rd, Dubailand", transport: "Free shuttle buses from key locations | Taxi: AED 60-80 from Marina | Bus: 103, 104, 105, 106", zone: "Dubailand" },
            { activity: "Visit IMG Worlds of Adventure (indoor theme park)", time: "12:00 PM - 5:00 PM", hours: "Open daily 12:00 PM - 10:00 PM", address: "Sheikh Mohammed Bin Zayed Rd, City of Arabia", transport: "Taxi: AED 50-70 from Downtown | Free shuttle from select hotels | Bus: F09", zone: "City of Arabia" },
            { activity: "Shopping at City Walk Dubai", time: "2:00 PM - 6:00 PM", hours: "Shops 10:00 AM - 12:00 AM", address: "Al Safa St, Al Wasl, Jumeirah", transport: "Metro: Business Bay + taxi (AED 15) | Bus: 27, 29 | Taxi: AED 20-35 from Downtown", zone: "Al Wasl" }
        ],
        evening: [
            { activity: "Dubai Fountain show & dinner at Downtown", time: "6:00 PM - 9:00 PM", hours: "Shows every 30 min from 6:00 PM", address: "Burj Khalifa Lake, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall | Walking from Dubai Mall | Taxi: AED 25-40", zone: "Downtown Dubai" },
            { activity: "Sunset dhow cruise on Dubai Creek", time: "6:00 PM - 8:30 PM", hours: "Cruises depart 6:00 PM & 8:30 PM", address: "Deira Old Souk Abra Station or Bur Dubai", transport: "Metro: Al Ghubaiba (Green Line) | Abra to Deira | Taxi: AED 30-40 | Hotel pickup often included", zone: "Dubai Creek" },
            { activity: "Evening desert safari with BBQ dinner", time: "3:00 PM - 9:00 PM", hours: "Pickup 3-4 PM, return 9-10 PM", address: "Dubai Desert (hotel pickup included)", transport: "All packages include hotel pickup/drop-off | Private tours available | Shared tours AED 180-300", zone: "Desert" },
            { activity: "Visit At the Top Sky (148th floor Burj Khalifa)", time: "7:00 PM - 9:00 PM", hours: "Open 8:30 AM - 11:00 PM", address: "Burj Khalifa, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall | Walking from Dubai Mall | Taxi: AED 25-40", zone: "Downtown Dubai" },
            { activity: "Dinner at Atlantis The Palm & Lost Chambers Aquarium", time: "6:00 PM - 10:00 PM", hours: "Aquarium 10:00 AM - 10:00 PM, restaurants vary", address: "Crescent Rd, The Palm Jumeirah", transport: "Monorail: Atlantis Aquaventure | Taxi: AED 60-80 from Marina | Hotel shuttle available", zone: "Palm Jumeirah" },
            { activity: "Marina Dhow Cruise dinner", time: "8:00 PM - 10:00 PM", hours: "Cruises 8:00 PM & 10:00 PM nightly", address: "Dubai Marina Yacht Club", transport: "Metro: Dubai Marina or DMCC | Tram: Marina stations | Taxi: AED 30-50", zone: "Dubai Marina" },
            { activity: "Visit The Dubai Fountain boardwalk & Souk Al Bahar", time: "7:00 PM - 10:00 PM", hours: "Souk 10:00 AM - 11:00 PM, fountain shows until 11:00 PM", address: "Souk Al Bahar, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall | Walking from mall | Taxi: AED 25-40", zone: "Downtown Dubai" }
        ]
    },
    "Hanoi": {
        morning: [
            { activity: "Visit Hoan Kiem Lake & Ngoc Son Temple", time: "6:00 AM - 9:00 AM", hours: "Lake open 24 hours, temple 7:00 AM - 6:00 PM", address: "Hoan Kiem Lake, Hoan Kiem District, Hanoi", transport: "Walking from Old Quarter | Taxi: 30,000-50,000 VND | Grab bike: 15,000-25,000 VND", zone: "Hoan Kiem" },
            { activity: "Explore Old Quarter streets (36 Streets)", time: "7:00 AM - 11:00 AM", hours: "Shops open 8:00 AM - 6:00 PM", address: "Old Quarter, Hoan Kiem District, Hanoi", transport: "Walking tour recommended | Cyclo ride 100,000 VND/hour | Electric car tours available", zone: "Old Quarter" },
            { activity: "Visit Ho Chi Minh Mausoleum & Complex", time: "8:00 AM - 11:00 AM", hours: "Tue-Thu, Sat-Sun 8:00 AM - 11:00 AM (closed Mon, Fri & afternoons)", address: "2 Hung Vuong, Dien Ban, Ba Dinh, Hanoi", transport: "Bus: 09, 18, 22 | Taxi: 60,000-80,000 VND from Old Quarter | Grab: 40,000-60,000 VND", zone: "Ba Dinh" },
            { activity: "Tour Temple of Literature (Van Mieu)", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "58 Quoc Tu Giam, Van Mieu, Dong Da, Hanoi", transport: "Bus: 02, 03, 38 | Taxi: 50,000-70,000 VND from Old Quarter | Walking 30 min", zone: "Dong Da" },
            { activity: "Visit West Lake & Tran Quoc Pagoda", time: "7:00 AM - 10:00 AM", hours: "Pagoda open 7:30 AM - 6:00 PM", address: "Thanh Nien Rd, Yen Phu, Tay Ho, Hanoi", transport: "Bus: 31, 33, 50 | Taxi: 80,000-100,000 VND from center | Grab: 60,000-80,000 VND", zone: "Tay Ho" },
            { activity: "Explore Long Bien Bridge & market", time: "6:00 AM - 9:00 AM", hours: "Market 5:00 AM - 8:00 AM daily", address: "Long Bien Bridge, Long Bien District, Hanoi", transport: "Walking from Old Quarter (20 min) | Taxi: 40,000-60,000 VND | Grab bike: 20,000-30,000 VND", zone: "Long Bien" },
            { activity: "Visit Hanoi Train Street", time: "8:00 AM - 11:00 AM", hours: "Trains pass 3:15 PM, 6:00 PM, 7:30 PM, 8:30 PM (view anytime)", address: "Ngo 224 Le Duan or Tran Phu St, Hoan Kiem, Hanoi", transport: "Walking from Old Quarter (10 min) | Taxi: 30,000-40,000 VND | Easy to find", zone: "Old Quarter" }
        ],
        afternoon: [
            { activity: "Lunch at Cha Ca La Vong or Bun Cha Huong Lien (Obama's restaurant)", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 11:00 AM - 2:00 PM, 5:00 PM - 9:00 PM", address: "Bun Cha: 24 Le Van Huu, Phan Chu Trinh, Hoan Kiem", transport: "Walking in Old Quarter | Taxi: 30,000-50,000 VND | Grab: 20,000-35,000 VND", zone: "Hoan Kiem" },
            { activity: "Visit Hoa Lo Prison (Hanoi Hilton)", time: "1:00 PM - 3:30 PM", hours: "Open daily 8:00 AM - 5:00 PM", address: "1 Hoa Lo, Tran Hung Dao, Hoan Kiem, Hanoi", transport: "Walking from Old Quarter (15 min) | Taxi: 40,000-60,000 VND | Bus: 02, 09, 18", zone: "Hoan Kiem" },
            { activity: "Explore Vietnam Museum of Ethnology", time: "1:00 PM - 4:30 PM", hours: "Open Tue-Sun 8:30 AM - 5:30 PM", address: "Nguyen Van Huyen, Nghia Do, Cau Giay, Hanoi", transport: "Bus: 14 from Old Quarter | Taxi: 120,000-150,000 VND | Grab: 80,000-100,000 VND", zone: "Cau Giay" },
            { activity: "Shopping at Dong Xuan Market", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:00 AM - 7:00 PM", address: "Dong Xuan St, Hoan Kiem, Hanoi", transport: "Walking from Old Quarter | Taxi: 30,000-40,000 VND | Located in Old Quarter north", zone: "Old Quarter" },
            { activity: "Visit Thang Long Water Puppet Theatre", time: "3:00 PM - 4:30 PM", hours: "Shows at 3:00, 4:00, 5:00, 6:15, 8:00 PM", address: "57B Dinh Tien Hoang, Hoan Kiem, Hanoi", transport: "Walking from Hoan Kiem Lake | Taxi: 30,000-50,000 VND | Book tickets in advance", zone: "Hoan Kiem" },
            { activity: "Relax at Lotte Center Observation Deck", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 10:00 PM", address: "54 Lieu Giai, Ngoc Khanh, Ba Dinh, Hanoi", transport: "Bus: 09, 22, 33 | Taxi: 70,000-90,000 VND from Old Quarter | Grab: 50,000-70,000 VND", zone: "Ba Dinh" },
            { activity: "Walk around St. Joseph's Cathedral area", time: "2:00 PM - 5:00 PM", hours: "Cathedral open 5:00 AM - 12:00 PM, 2:00 PM - 7:00 PM", address: "40 Nha Chung, Hang Trong, Hoan Kiem, Hanoi", transport: "Walking from Hoan Kiem Lake (5 min) | Taxi: 25,000-35,000 VND | Central location", zone: "Hoan Kiem" }
        ],
        evening: [
            { activity: "Sunset at West Lake & Tay Ho area", time: "5:00 PM - 7:00 PM", hours: "Lake open 24 hours, cafes until 11:00 PM", address: "West Lake (Ho Tay), Tay Ho District, Hanoi", transport: "Bus: 31, 33, 50 | Taxi: 80,000-100,000 VND | Grab: 60,000-80,000 VND", zone: "Tay Ho" },
            { activity: "Dinner at Old Quarter street food tour", time: "6:00 PM - 9:00 PM", hours: "Street vendors 5:00 PM - 11:00 PM", address: "Various streets in Old Quarter, Hoan Kiem", transport: "Walking tour recommended | Food tours 400,000-600,000 VND | Self-guided walking", zone: "Old Quarter" },
            { activity: "Weekend Night Market at Old Quarter", time: "7:00 PM - 11:00 PM", hours: "Friday-Sunday 6:00 PM - 12:00 AM", address: "Hang Dao, Hang Ngang, Hang Duong Streets", transport: "Walking from Hoan Kiem Lake | Streets closed to traffic | Central location", zone: "Old Quarter" },
            { activity: "Ta Hien Beer Street experience", time: "7:00 PM - 11:00 PM", hours: "Bars open 5:00 PM - 1:00 AM", address: "Ta Hien St, Hang Buom, Hoan Kiem, Hanoi", transport: "Walking from Old Quarter (5 min) | Taxi: 25,000-40,000 VND | Very central", zone: "Old Quarter" },
            { activity: "Watch Train Street trains pass by", time: "6:00 PM - 8:30 PM", hours: "Trains at 3:15 PM, 6:00 PM, 7:30 PM, 8:30 PM", address: "Train Street, Tran Phu/Le Duan, Hoan Kiem", transport: "Walking from Old Quarter (10 min) | Taxi: 30,000-40,000 VND | Arrive 15 min early", zone: "Old Quarter" },
            { activity: "Rooftop bar at Press Club or Summit Lounge", time: "6:00 PM - 10:00 PM", hours: "Bars open 5:00 PM - 12:00 AM", address: "Summit Lounge: Pan Pacific Hanoi, 1 Thanh Nien", transport: "Taxi: 100,000-120,000 VND from Old Quarter | Grab: 70,000-90,000 VND", zone: "Ba Dinh" },
            { activity: "Thang Long Water Puppet Show (evening)", time: "8:00 PM - 9:00 PM", hours: "Evening shows 6:15 PM & 8:00 PM", address: "57B Dinh Tien Hoang, Hoan Kiem, Hanoi", transport: "Walking from Hoan Kiem Lake | Taxi: 30,000-50,000 VND | Book ahead", zone: "Hoan Kiem" }
        ]
    },
    "Ho Chi Minh City": {
        morning: [
            { activity: "Visit Reunification Palace (Independence Palace)", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:30 AM - 11:00 AM, 1:00 PM - 4:00 PM", address: "135 Nam Ky Khoi Nghia, Ben Thanh, District 1, HCMC", transport: "Walking from District 1 center | Taxi: 30,000-50,000 VND | Bus: 03, 06, 36", zone: "District 1" },
            { activity: "Explore Notre-Dame Cathedral & Post Office", time: "8:00 AM - 11:00 AM", hours: "Cathedral 8:00 AM - 11:00 AM, 3:00 PM - 4:00 PM; Post Office 7:00 AM - 7:00 PM", address: "01 Cong xa Paris, Ben Nghe, District 1, HCMC", transport: "Walking from Dong Khoi St | Taxi: 25,000-40,000 VND | Very central", zone: "District 1" },
            { activity: "Visit War Remnants Museum", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:30 AM - 12:00 PM, 1:30 PM - 5:00 PM", address: "28 Vo Van Tan, Ward 6, District 3, HCMC", transport: "Walking from District 1 (20 min) | Taxi: 40,000-60,000 VND | Bus: 04, 06, 07", zone: "District 3" },
            { activity: "Explore Ben Thanh Market", time: "7:00 AM - 11:00 AM", hours: "Market 6:00 AM - 6:00 PM, night market 6:00 PM - 12:00 AM", address: "Le Loi, Ben Thanh, District 1, HCMC", transport: "Walking from District 1 hotels | Taxi: 30,000-50,000 VND | Central landmark", zone: "District 1" },
            { activity: "Visit Jade Emperor Pagoda", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "73 Mai Thi Luu, Da Kao, District 1, HCMC", transport: "Taxi: 50,000-70,000 VND from center | Grab: 35,000-55,000 VND | Bus: 01, 28", zone: "District 1" },
            { activity: "Morning at Binh Tay Market (Cholon)", time: "7:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "57A Thap Muoi, Ward 2, District 6, HCMC", transport: "Taxi: 80,000-100,000 VND from District 1 | Bus: 01, 102 | Grab: 60,000-80,000 VND", zone: "District 6" },
            { activity: "Cu Chi Tunnels day trip", time: "7:00 AM - 12:00 PM", hours: "Open daily 7:00 AM - 5:00 PM", address: "Phu Hiep, Cu Chi District, HCMC (70km from city)", transport: "Tour bus with pickup (250,000-350,000 VND) | Private car 800,000-1,200,000 VND return | Public bus 13", zone: "Cu Chi" }
        ],
        afternoon: [
            { activity: "Lunch at Pho 2000 or Banh Xeo 46A", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 10:00 AM - 10:00 PM", address: "Pho 2000: 1-3 Phan Chu Trinh, District 1", transport: "Walking in District 1 | Taxi: 25,000-40,000 VND | Near Ben Thanh Market", zone: "District 1" },
            { activity: "Visit Saigon Central Post Office (interior)", time: "1:00 PM - 4:00 PM", hours: "Open daily 7:00 AM - 7:00 PM", address: "2 Cong xa Paris, Ben Nghe, District 1, HCMC", transport: "Walking from Dong Khoi area | Taxi: 25,000-40,000 VND | Next to Notre-Dame", zone: "District 1" },
            { activity: "Shopping on Dong Khoi Street", time: "2:00 PM - 6:00 PM", hours: "Shops 9:00 AM - 10:00 PM", address: "Dong Khoi St, Ben Nghe, District 1, HCMC", transport: "Walking from Nguyen Hue | Taxi: 30,000-45,000 VND | Bus: 03, 04, 06", zone: "District 1" },
            { activity: "Visit Bitexco Financial Tower Skydeck", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:30 AM - 9:30 PM", address: "36 Ho Tung Mau, Ben Nghe, District 1, HCMC", transport: "Walking from Nguyen Hue (10 min) | Taxi: 30,000-50,000 VND | Grab: 25,000-40,000 VND", zone: "District 1" },
            { activity: "Explore Museum of Vietnamese History", time: "1:00 PM - 4:30 PM", hours: "Open daily 8:00 AM - 11:30 AM, 1:30 PM - 5:00 PM", address: "2 Nguyen Binh Khiem, Ben Nghe, District 1, HCMC", transport: "Walking from zoo area | Taxi: 40,000-60,000 VND | Bus: 01, 19", zone: "District 1" },
            { activity: "Relax at Saigon Zoo & Botanical Gardens", time: "1:00 PM - 5:00 PM", hours: "Open daily 7:00 AM - 6:00 PM", address: "2 Nguyen Binh Khiem, Ben Nghe, District 1, HCMC", transport: "Taxi: 40,000-60,000 VND from center | Bus: 01, 02, 14 | Walking 20 min", zone: "District 1" },
            { activity: "Visit Thien Hau Temple in Cholon", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:00 AM - 5:30 PM", address: "710 Nguyen Trai, District 5, HCMC", transport: "Taxi: 70,000-90,000 VND from District 1 | Bus: 01 | Grab: 50,000-70,000 VND", zone: "District 5" }
        ],
        evening: [
            { activity: "Sunset Saigon River cruise", time: "5:00 PM - 7:30 PM", hours: "Cruises depart 5:00 PM & 7:00 PM", address: "Bach Dang Wharf, District 1, HCMC", transport: "Walking from Dong Khoi (10 min) | Taxi: 30,000-50,000 VND | Many piers along river", zone: "District 1" },
            { activity: "Dinner at rooftop bar (Chill Skybar, Social Club)", time: "6:00 PM - 10:00 PM", hours: "Most rooftop bars 5:00 PM - 1:00 AM", address: "Chill Skybar: 26 Le Thanh Ton, District 1", transport: "Walking in District 1 | Taxi: 30,000-50,000 VND | Grab: 25,000-40,000 VND", zone: "District 1" },
            { activity: "Nguyen Hue Walking Street experience", time: "7:00 PM - 10:00 PM", hours: "Pedestrian street 24/7, vendors 6:00 PM - 11:00 PM", address: "Nguyen Hue Blvd, Ben Nghe, District 1, HCMC", transport: "Walking from hotels | Taxi: 25,000-40,000 VND | Central location", zone: "District 1" },
            { activity: "AO Show at Saigon Opera House", time: "6:00 PM - 7:30 PM", hours: "Shows 6:00 PM & 8:00 PM (check schedule)", address: "07 Cong Truong Lam Son, Ben Nghe, District 1", transport: "Walking from Dong Khoi | Taxi: 30,000-50,000 VND | Book tickets ahead", zone: "District 1" },
            { activity: "Ben Thanh Night Market street food", time: "7:00 PM - 11:00 PM", hours: "Night market 6:00 PM - 12:00 AM", address: "Around Ben Thanh Market, Le Loi, District 1", transport: "Walking from District 1 | Taxi: 30,000-50,000 VND | Very central", zone: "District 1" },
            { activity: "Bui Vien Walking Street nightlife", time: "8:00 PM - 12:00 AM", hours: "Bars open 5:00 PM - 2:00 AM", address: "Bui Vien, Pham Ngu Lao, District 1, HCMC", transport: "Walking from District 1 (15 min) | Taxi: 35,000-50,000 VND | Backpacker area", zone: "District 1" },
            { activity: "Dinner cruise on Saigon River", time: "7:00 PM - 9:30 PM", hours: "Evening cruises 7:00 PM & 8:30 PM", address: "Various piers along Bach Dang, District 1", transport: "Walking from Dong Khoi area | Taxi: 30,000-50,000 VND | Hotel pickup available", zone: "District 1" }
        ]
    },
    "New York": {
        morning: [
            { activity: "Visit Statue of Liberty and Ellis Island Museum", time: "8:30 AM - 12:00 PM", hours: "First ferry 8:30 AM, last 3:30 PM" },
            { activity: "Walk across Brooklyn Bridge at sunrise", time: "6:30 AM - 9:00 AM", hours: "Open 24 hours" },
            { activity: "Explore Central Park - Bethesda Fountain, Bow Bridge, The Mall", time: "8:00 AM - 11:30 AM", hours: "Park open 6:00 AM - 1:00 AM" },
            { activity: "Metropolitan Museum of Art (The Met)", time: "10:00 AM - 1:00 PM", hours: "Open 10:00 AM - 5:00 PM, Fri-Sat till 9:00 PM" },
            { activity: "9/11 Memorial & Museum", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 8:00 PM" },
            { activity: "Grand Central Terminal and New York Public Library", time: "9:00 AM - 12:00 PM", hours: "Terminal open 5:30 AM - 2:00 AM" },
            { activity: "High Line Park walk from Meatpacking to Hudson Yards", time: "8:00 AM - 11:00 AM", hours: "Open 7:00 AM - 10:00 PM" }
        ],
        afternoon: [
            { activity: "Lunch in Times Square and Broadway theater district", time: "12:00 PM - 2:30 PM", hours: "Restaurants vary" },
            { activity: "American Museum of Natural History", time: "1:00 PM - 5:00 PM", hours: "Open daily 10:00 AM - 5:30 PM" },
            { activity: "Shopping on Fifth Avenue (Saks, Tiffany & Co, Apple Store)", time: "2:00 PM - 5:00 PM", hours: "Most stores 10:00 AM - 8:00 PM" },
            { activity: "Visit MoMA (Museum of Modern Art)", time: "2:00 PM - 5:00 PM", hours: "Open 10:30 AM - 5:30 PM" },
            { activity: "Rockefeller Center and Top of the Rock Observation", time: "2:00 PM - 4:30 PM", hours: "Open 9:00 AM - 11:00 PM" },
            { activity: "Explore SoHo and Greenwich Village neighborhoods", time: "2:00 PM - 6:00 PM", hours: "Shops/cafes vary" },
            { activity: "Chelsea Market food hall and shopping", time: "1:00 PM - 4:00 PM", hours: "Open 8:00 AM - 9:00 PM" }
        ],
        evening: [
            { activity: "Broadway show in Theater District", time: "7:00 PM - 10:00 PM", hours: "Most shows 7:00 PM or 8:00 PM" },
            { activity: "Sunset from Empire State Building Observatory", time: "6:30 PM - 9:00 PM", hours: "Open 9:00 AM - 12:00 AM" },
            { activity: "Dinner in Little Italy or Chinatown", time: "7:00 PM - 9:30 PM", hours: "Most restaurants 5:00 PM - 11:00 PM" },
            { activity: "Brooklyn Bridge Park and DUMBO night views", time: "7:00 PM - 9:30 PM", hours: "Park open 6:00 AM - 1:00 AM" },
            { activity: "Jazz club in Greenwich Village (Blue Note, Village Vanguard)", time: "8:00 PM - 11:00 PM", hours: "Shows 8:00 PM & 10:30 PM" },
            { activity: "Rooftop bar in Midtown (230 Fifth, The Press Lounge)", time: "7:00 PM - 10:00 PM", hours: "Most bars 4:00 PM - 2:00 AM" },
            { activity: "Times Square at night - lights and street performers", time: "8:00 PM - 10:00 PM", hours: "Open 24 hours" }
        ]
    },
    "London": {
        morning: [
            { activity: "Tower of London and Crown Jewels exhibition", time: "9:00 AM - 12:00 PM", hours: "Open 9:00 AM - 5:30 PM" },
            { activity: "Buckingham Palace and Changing of the Guard", time: "10:00 AM - 12:00 PM", hours: "Ceremony 11:00 AM (Mon, Wed, Fri, Sun)" },
            { activity: "British Museum - Egyptian, Greek and Roman galleries", time: "9:30 AM - 12:30 PM", hours: "Open daily 10:00 AM - 5:00 PM" },
            { activity: "Westminster Abbey and Houses of Parliament", time: "9:30 AM - 12:00 PM", hours: "Abbey 9:30 AM - 3:30 PM (closed Sun)" },
            { activity: "St Paul's Cathedral and climb to the dome", time: "9:00 AM - 12:00 PM", hours: "Open Mon-Sat 8:30 AM - 4:30 PM" },
            { activity: "Borough Market food tour and breakfast", time: "8:00 AM - 11:00 AM", hours: "Mon-Sat 10:00 AM - 5:00 PM" },
            { activity: "Hyde Park and Kensington Gardens walk", time: "8:00 AM - 11:00 AM", hours: "Open 5:00 AM - 12:00 AM" }
        ],
        afternoon: [
            { activity: "Lunch at Covent Garden and street performances", time: "12:00 PM - 2:30 PM", hours: "Market 10:00 AM - 8:00 PM" },
            { activity: "National Gallery in Trafalgar Square", time: "1:00 PM - 4:00 PM", hours: "Open daily 10:00 AM - 6:00 PM, Fri till 9:00 PM" },
            { activity: "Tate Modern contemporary art museum", time: "2:00 PM - 5:00 PM", hours: "Open 10:00 AM - 6:00 PM" },
            { activity: "Shopping on Oxford Street and Regent Street", time: "2:00 PM - 5:00 PM", hours: "Most shops 10:00 AM - 9:00 PM" },
            { activity: "Visit Harrods department store in Knightsbridge", time: "1:00 PM - 4:00 PM", hours: "Open 10:00 AM - 9:00 PM" },
            { activity: "Camden Market for alternative fashion and street food", time: "1:00 PM - 5:00 PM", hours: "Open daily 10:00 AM - 6:00 PM" },
            { activity: "Churchill War Rooms underground museum", time: "2:00 PM - 4:00 PM", hours: "Open daily 9:30 AM - 6:00 PM" }
        ],
        evening: [
            { activity: "West End theater show in Leicester Square", time: "7:30 PM - 10:30 PM", hours: "Most shows 7:30 PM" },
            { activity: "Thames River dinner cruise past Tower Bridge", time: "7:00 PM - 9:30 PM", hours: "Cruises depart 7:00 PM & 8:30 PM" },
            { activity: "Ride the London Eye at sunset", time: "6:30 PM - 8:00 PM", hours: "Open 11:00 AM - 8:30 PM" },
            { activity: "Pub dinner in traditional English pub (Ye Olde Cheshire Cheese)", time: "6:00 PM - 9:00 PM", hours: "Most pubs 11:00 AM - 11:00 PM" },
            { activity: "Sky Garden rooftop bar with city views", time: "7:00 PM - 10:00 PM", hours: "Open Mon-Fri 7:00 AM - 12:00 AM" },
            { activity: "Explore Soho nightlife and Chinatown", time: "8:00 PM - 11:00 PM", hours: "Bars/clubs vary" },
            { activity: "Evening walk along South Bank to see Tower Bridge lit up", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours" }
        ]
    },
    "Seoul": {
        morning: [
            { activity: "Visit Gyeongbokgung Palace", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 5:00 PM, closed Tue", address: "161 Sajik-ro, Jongno-gu, Seoul", transport: "Line 3 Gyeongbokgung Station Exit 5", zone: "Jongno" },
            { activity: "Explore Bukchon Hanok Village", time: "9:00 AM - 12:00 PM", hours: "Open 24 hours (quiet hours 10:00 AM - 3:00 PM)", address: "37 Gyedong-gil, Jongno-gu, Seoul", transport: "Line 3 Anguk Station Exit 2", zone: "Jongno" },
            { activity: "Watch Changing of Guard Ceremony", time: "10:00 AM - 10:30 AM", hours: "10:00 AM & 2:00 PM daily, not Mon", address: "Gyeongbokgung Palace Main Gate", transport: "Line 3 Gyeongbokgung Station", zone: "Jongno" },
            { activity: "Visit N Seoul Tower", time: "10:00 AM - 12:00 PM", hours: "Open daily 10:00 AM - 11:00 PM", address: "105 Namsangongwon-gil, Yongsan-gu, Seoul", transport: "Cable car from Myeongdong or bus", zone: "Yongsan" },
            { activity: "Tour Changdeokgung Palace & Secret Garden", time: "9:00 AM - 12:00 PM", hours: "Tue-Sun 9:00 AM - 5:30 PM", address: "99 Yulgok-ro, Jongno-gu, Seoul", transport: "Line 3 Anguk Station Exit 3", zone: "Jongno" },
            { activity: "Explore Insadong Art Street", time: "10:00 AM - 12:00 PM", hours: "Shops 10:00 AM - 9:00 PM", address: "Insadong-gil, Jongno-gu, Seoul", transport: "Line 3 Anguk Station Exit 6", zone: "Jongno" },
            { activity: "Visit Jogyesa Temple", time: "9:00 AM - 11:00 AM", hours: "Open daily 4:00 AM - 9:00 PM", address: "55 Ujeongguk-ro, Jongno-gu, Seoul", transport: "Line 3 Anguk Station Exit 6", zone: "Jongno" }
        ],
        afternoon: [
            { activity: "Shopping at Myeongdong", time: "2:00 PM - 5:00 PM", hours: "Most shops 10:00 AM - 10:00 PM", address: "Myeongdong-gil, Jung-gu, Seoul", transport: "Line 4 Myeongdong Station Exit 6", zone: "Jung-gu" },
            { activity: "Explore Gangnam District", time: "2:00 PM - 6:00 PM", hours: "Shops 11:00 AM - 11:00 PM", address: "Gangnam-gu, Seoul", transport: "Line 2 Gangnam Station", zone: "Gangnam" },
            { activity: "Visit COEX Mall & Aquarium", time: "1:00 PM - 5:00 PM", hours: "Mall 10:30 AM - 10:00 PM, Aquarium 10:00 AM - 8:00 PM", address: "513 Yeongdong-daero, Gangnam-gu, Seoul", transport: "Line 2 Samseong Station Exit 5", zone: "Gangnam" },
            { activity: "Tour Dongdaemun Design Plaza", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours, exhibitions vary", address: "281 Eulji-ro, Jung-gu, Seoul", transport: "Line 2/4/5 Dongdaemun History Station Exit 1", zone: "Jung-gu" },
            { activity: "Explore Hongdae area & street art", time: "2:00 PM - 6:00 PM", hours: "Shops 12:00 PM - 11:00 PM", address: "Hongik-ro, Mapo-gu, Seoul", transport: "Line 2 Hongik University Station Exit 9", zone: "Mapo" },
            { activity: "Visit National Museum of Korea", time: "1:00 PM - 5:00 PM", hours: "Tue-Fri 10:00 AM - 6:00 PM, Wed/Sat til 9:00 PM", address: "137 Seobinggo-ro, Yongsan-gu, Seoul", transport: "Line 4 Ichon Station Exit 2", zone: "Yongsan" },
            { activity: "Relax at Cheonggyecheon Stream", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours", address: "Cheonggyecheon-ro, Jung-gu, Seoul", transport: "Line 1 City Hall Station", zone: "Jung-gu" }
        ],
        evening: [
            { activity: "Han River cruise", time: "7:00 PM - 9:00 PM", hours: "Cruises 7:00 PM - 10:00 PM", address: "Various piers along Han River", transport: "Multiple subway stations", zone: "Han River" },
            { activity: "Korean BBQ dinner in Mapo", time: "6:00 PM - 9:00 PM", hours: "Most restaurants 5:00 PM - 1:00 AM", address: "Mapo-gu, Seoul", transport: "Line 2 Hongdae Station", zone: "Mapo" },
            { activity: "Namsan Tower night view", time: "7:00 PM - 10:00 PM", hours: "Observatory til 11:00 PM", address: "105 Namsangongwon-gil, Yongsan-gu", transport: "Cable car or bus", zone: "Yongsan" },
            { activity: "Dongdaemun Night Market shopping", time: "8:00 PM - 11:00 PM", hours: "Most shops 8:00 PM - 5:00 AM", address: "Dongdaemun Market, Jung-gu, Seoul", transport: "Line 1/4 Dongdaemun Station", zone: "Jung-gu" },
            { activity: "Itaewon nightlife & international dining", time: "7:00 PM - 11:00 PM", hours: "Bars/clubs til 4:00 AM", address: "Itaewon-ro, Yongsan-gu, Seoul", transport: "Line 6 Itaewon Station Exit 1", zone: "Yongsan" },
            { activity: "Traditional Korean performance at Chongdong Theater", time: "7:00 PM - 9:00 PM", hours: "Shows Tue-Sun 8:00 PM", address: "43-15 Jeongdong-gil, Jung-gu, Seoul", transport: "Line 2 City Hall Station Exit 12", zone: "Jung-gu" },
            { activity: "Lotte World Tower night observation", time: "7:00 PM - 10:00 PM", hours: "Open til 11:00 PM", address: "300 Olympic-ro, Songpa-gu, Seoul", transport: "Line 2/8 Jamsil Station", zone: "Songpa" }
        ]
    },
    "Busan": {
        morning: [
            { activity: "Sunrise at Haeundae Beach", time: "6:00 AM - 9:00 AM", hours: "Open 24 hours", address: "Haeundae Beach-ro, Haeundae-gu, Busan", transport: "Line 2 Haeundae Station Exit 3/5", zone: "Haeundae" },
            { activity: "Visit Haedong Yonggungsa Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 5:00 AM - 7:00 PM", address: "86 Yonggung-gil, Gijang-gun, Busan", transport: "Bus 181 from Haeundae", zone: "Gijang" },
            { activity: "Explore Jagalchi Fish Market", time: "8:00 AM - 11:00 AM", hours: "Open daily 5:00 AM - 10:00 PM", address: "52 Jagalchihaean-ro, Jung-gu, Busan", transport: "Line 1 Jagalchi Station Exit 10", zone: "Jung-gu" },
            { activity: "Walk Songdo Beach Skywalk", time: "9:00 AM - 11:00 AM", hours: "Open 24 hours", address: "Songdo Beach, Seo-gu, Busan", transport: "Line 1 Jagalchi then bus 6, 71", zone: "Seo-gu" },
            { activity: "Visit Gamcheon Culture Village", time: "9:00 AM - 12:00 PM", hours: "Shops/galleries 9:00 AM - 6:00 PM", address: "203 Gamnae 2-ro, Saha-gu, Busan", transport: "Bus from Toseong Station", zone: "Saha" },
            { activity: "Tour Beomeosa Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 7:00 PM", address: "250 Beomeosa-ro, Geumjeong-gu, Busan", transport: "Line 1 Beomeosa Station then bus 90", zone: "Geumjeong" },
            { activity: "Explore Yongdusan Park & Busan Tower", time: "9:00 AM - 12:00 PM", hours: "Park 24hrs, Tower 10:00 AM - 10:00 PM", address: "37-55 Yongdusan-gil, Jung-gu, Busan", transport: "Line 1 Nampo Station Exit 1", zone: "Jung-gu" }
        ],
        afternoon: [
            { activity: "Shopping at Shinsegae Centum City", time: "2:00 PM - 5:00 PM", hours: "Open daily 10:30 AM - 8:00 PM", address: "35 Centum nam-daero, Haeundae-gu, Busan", transport: "Line 2 Centum City Station Exit 12", zone: "Haeundae" },
            { activity: "Busan Cinema Center tour", time: "2:00 PM - 4:00 PM", hours: "Open daily 10:00 AM - 9:00 PM", address: "120 Suyeonggangbyeon-daero, Haeundae-gu", transport: "Line 2 Centum City Station", zone: "Haeundae" },
            { activity: "Walk along Gwangalli Beach", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours", address: "Gwangalli Beach-ro, Suyeong-gu, Busan", transport: "Line 2 Gwangan Station Exit 3/5", zone: "Suyeong" },
            { activity: "Visit Taejongdae Resort Park", time: "1:00 PM - 5:00 PM", hours: "Open daily 4:00 AM - 12:00 AM", address: "24 Jeonmang-ro, Yeongdo-gu, Busan", transport: "Bus 8, 30, 66, 88 from Nampo", zone: "Yeongdo" },
            { activity: "Haeundae Traditional Market", time: "2:00 PM - 5:00 PM", hours: "Most stalls 9:00 AM - 9:00 PM", address: "Gunam-ro, Haeundae-gu, Busan", transport: "Line 2 Haeundae Station Exit 7", zone: "Haeundae" },
            { activity: "Explore BIFF Square", time: "2:00 PM - 5:00 PM", hours: "Street food stalls 10:00 AM - 10:00 PM", address: "36 Gudeok-ro, Jung-gu, Busan", transport: "Line 1 Nampo Station Exit 1", zone: "Jung-gu" },
            { activity: "Visit UN Memorial Cemetery", time: "2:00 PM - 4:00 PM", hours: "Tue-Sun 9:00 AM - 6:00 PM", address: "93 UN pyeonghwa-ro, Nam-gu, Busan", transport: "Line 2 Daeyeon Station Exit 3", zone: "Nam-gu" }
        ],
        evening: [
            { activity: "Gwangandaegyo Bridge light show", time: "7:00 PM - 9:00 PM", hours: "Lights on sunset to midnight", address: "View from Gwangalli Beach", transport: "Line 2 Gwangan Station", zone: "Suyeong" },
            { activity: "Fresh seafood dinner at Jagalchi", time: "6:00 PM - 9:00 PM", hours: "Restaurants 11:00 AM - 10:00 PM", address: "Jagalchi Market, Jung-gu", transport: "Line 1 Jagalchi Station", zone: "Jung-gu" },
            { activity: "Haeundae Beach night walk", time: "7:00 PM - 10:00 PM", hours: "Open 24 hours", address: "Haeundae Beach-ro, Haeundae-gu", transport: "Line 2 Haeundae Station", zone: "Haeundae" },
            { activity: "Seomyeon nightlife district", time: "8:00 PM - 11:00 PM", hours: "Bars/clubs til 3:00 AM", address: "Seomyeon-ro, Busanjin-gu, Busan", transport: "Line 1/2 Seomyeon Station", zone: "Busanjin" },
            { activity: "Night cruise from Marine City", time: "7:00 PM - 9:00 PM", hours: "Cruises 7:00 PM - 10:00 PM", address: "Marine City, Haeundae-gu", transport: "Line 2 Centum City then walk", zone: "Haeundae" },
            { activity: "Rooftop bar at LCT Tower", time: "7:00 PM - 11:00 PM", hours: "Open 5:00 PM - 2:00 AM", address: "LCT The Sharp, Haeundae-gu", transport: "Line 2 Haeundae Station", zone: "Haeundae" },
            { activity: "Traditional Korean spa (jjimjilbang)", time: "8:00 PM - 11:00 PM", hours: "Many open 24 hours", address: "Various locations throughout Busan", transport: "Near major stations", zone: "Various" }
        ]
    },
    "Hoi An": {
        morning: [
            { activity: "Sunrise at An Bang Beach", time: "5:30 AM - 8:00 AM", hours: "Beach open 24 hours", address: "An Bang Beach, Cam An, Hoi An, Quang Nam", transport: "Bicycle from Old Town (15 min) | Taxi: 80,000-100,000 VND | Grab bike: 40,000-60,000 VND", zone: "An Bang" },
            { activity: "Explore Hoi An Ancient Town", time: "7:00 AM - 11:00 AM", hours: "Old Town open 24 hours, tickets valid 10 days", address: "Hoi An Ancient Town, Minh An, Hoi An", transport: "Walking throughout old town | Bicycle rental 20,000-30,000 VND/day | Central area", zone: "Ancient Town" },
            { activity: "Visit Japanese Covered Bridge", time: "8:00 AM - 10:00 AM", hours: "Open daily 7:00 AM - 9:00 PM", address: "Tran Phu St, Minh An, Hoi An, Quang Nam", transport: "Walking in old town | Bicycle | Part of old town ticket", zone: "Ancient Town" },
            { activity: "Morning at Tra Que Vegetable Village", time: "7:00 AM - 11:00 AM", hours: "Village open sunrise to sunset", address: "Tra Que Village, Cam Ha, Hoi An, Quang Nam", transport: "Bicycle from old town (15 min) | Taxi: 100,000-120,000 VND | Cooking class tours available", zone: "Cam Ha" },
            { activity: "Visit Cam Thanh Water Coconut Village", time: "8:00 AM - 11:00 AM", hours: "Tours 7:00 AM - 5:00 PM", address: "Cam Thanh, Hoi An, Quang Nam", transport: "Bicycle 20 min | Taxi: 120,000-150,000 VND | Tour with basket boat included", zone: "Cam Thanh" },
            { activity: "Explore Assembly Halls (Phuc Kien, Cantonese)", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:30 PM", address: "46 Tran Phu St, Minh An, Hoi An (Phuc Kien)", transport: "Walking in old town | Bicycle | Part of old town ticket", zone: "Ancient Town" },
            { activity: "Visit Museum of Trade Ceramics", time: "8:30 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "80 Tran Phu St, Minh An, Hoi An", transport: "Walking in old town | Bicycle | Old town ticket required", zone: "Ancient Town" }
        ],
        afternoon: [
            { activity: "Lunch at Morning Glory or White Rose Restaurant", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 11:00 AM - 10:00 PM", address: "Morning Glory: 106 Nguyen Thai Hoc, Minh An", transport: "Walking in old town | Bicycle | Very central location", zone: "Ancient Town" },
            { activity: "Beach time at Cua Dai Beach", time: "2:00 PM - 5:00 PM", hours: "Beach open 24 hours", address: "Cua Dai Beach, Cua Dai, Hoi An, Quang Nam", transport: "Bicycle 15 min | Taxi: 70,000-90,000 VND | Grab: 50,000-70,000 VND", zone: "Cua Dai" },
            { activity: "Tailor shopping & fittings", time: "2:00 PM - 6:00 PM", hours: "Most tailors 8:00 AM - 9:00 PM", address: "Various tailors along Tran Phu & Le Loi", transport: "Walking in old town | Bicycle | Central locations", zone: "Ancient Town" },
            { activity: "Vietnamese cooking class", time: "2:00 PM - 5:00 PM", hours: "Classes morning & afternoon", address: "Various cooking schools in Hoi An", transport: "Hotel pickup often included | Bicycle to school | Market tour included", zone: "Ancient Town" },
            { activity: "Visit Tan Ky Old House & heritage houses", time: "1:00 PM - 4:00 PM", hours: "Open daily 8:00 AM - 12:00 PM, 2:00 PM - 5:30 PM", address: "101 Nguyen Thai Hoc, Minh An, Hoi An", transport: "Walking in old town | Bicycle | Old town ticket", zone: "Ancient Town" },
            { activity: "Explore art galleries & shops", time: "2:00 PM - 6:00 PM", hours: "Galleries 9:00 AM - 9:00 PM", address: "Nguyen Thai Hoc St & surrounding, Minh An", transport: "Walking in old town | Bicycle | Central area", zone: "Ancient Town" },
            { activity: "Relax at An Bang Beach cafes", time: "2:00 PM - 5:00 PM", hours: "Beach clubs 8:00 AM - 10:00 PM", address: "An Bang Beach, Cam An, Hoi An", transport: "Bicycle 15 min | Taxi: 80,000-100,000 VND | Beach clubs with loungers", zone: "An Bang" }
        ],
        evening: [
            { activity: "Sunset basket boat ride on Thu Bon River", time: "5:00 PM - 7:00 PM", hours: "Boats available 5:00 AM - 9:00 PM", address: "Bach Dang St riverside, Minh An, Hoi An", transport: "Walking to riverfront | Bicycle | Boat rides 20,000-50,000 VND", zone: "Ancient Town" },
            { activity: "Lantern release ceremony on river", time: "6:30 PM - 8:00 PM", hours: "Best on full moon nights", address: "Thu Bon River, various points in old town", transport: "Walking in old town | Bicycle | Lanterns 10,000-20,000 VND", zone: "Ancient Town" },
            { activity: "Hoi An Night Market", time: "6:00 PM - 10:00 PM", hours: "Market open 5:00 PM - 11:00 PM", address: "Nguyen Hoang St, An Hoi Peninsula, Hoi An", transport: "Walking from old town (5 min) | Bicycle | Cross Japanese bridge", zone: "An Hoi" },
            { activity: "Dinner at riverside restaurants", time: "6:00 PM - 9:00 PM", hours: "Restaurants 11:00 AM - 11:00 PM", address: "Bach Dang St, Minh An, Hoi An", transport: "Walking in old town | Bicycle | Riverside locations", zone: "Ancient Town" },
            { activity: "Evening stroll through lantern-lit streets", time: "7:00 PM - 10:00 PM", hours: "Best after sunset, especially 14th lunar month", address: "Throughout Ancient Town, Minh An", transport: "Walking | Bicycle | Most atmospheric 7-9 PM", zone: "Ancient Town" },
            { activity: "Traditional music performance at heritage house", time: "7:00 PM - 8:30 PM", hours: "Performances most evenings", address: "Various heritage houses, check old town schedule", transport: "Walking in old town | Bicycle | Small performance fee", zone: "Ancient Town" },
            { activity: "Drinks at rooftop bars (Mango Mango, Dive Bar)", time: "7:00 PM - 11:00 PM", hours: "Bars 5:00 PM - 12:00 AM", address: "Various locations in old town", transport: "Walking in old town | Bicycle | Central locations", zone: "Ancient Town" }
        ]
    },
    "Da Nang": {
        morning: [
            { activity: "Sunrise at My Khe Beach", time: "5:30 AM - 8:00 AM", hours: "Beach open 24 hours", address: "My Khe Beach, Phuoc My, Son Tra, Da Nang", transport: "Taxi: 60,000-80,000 VND from city | Grab: 40,000-60,000 VND | Bus: 01", zone: "Son Tra" },
            { activity: "Visit Marble Mountains", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:30 PM", address: "52 Huyen Tran Cong Chua, Hoa Hai, Ngu Hanh Son", transport: "Taxi: 100,000-120,000 VND | Bus: 01 | Grab: 70,000-90,000 VND", zone: "Ngu Hanh Son" },
            { activity: "Explore Linh Ung Pagoda (Son Tra Peninsula)", time: "7:00 AM - 10:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Son Tra Peninsula, Tho Quang, Son Tra, Da Nang", transport: "Motorbike rental 150,000 VND/day | Taxi: 200,000-250,000 VND return | Grab", zone: "Son Tra" },
            { activity: "Visit Cham Museum", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:00 PM", address: "02 2/9 St, Binh Hien, Hai Chau, Da Nang", transport: "Walking from city center | Taxi: 40,000-60,000 VND | Bus: 01, 08", zone: "Hai Chau" },
            { activity: "Morning at Ba Na Hills (Golden Bridge)", time: "7:00 AM - 12:00 PM", hours: "Cable car 7:00 AM - 9:30 PM", address: "Hoa Ninh, Hoa Vang, Da Nang (40km from city)", transport: "Tour bus 150,000-250,000 VND | Private car 600,000-800,000 VND | Shuttle available", zone: "Ba Na Hills" },
            { activity: "Visit Dragon Bridge area", time: "8:00 AM - 11:00 AM", hours: "Bridge open 24 hours, fire/water show Sat-Sun 9:00 PM", address: "Dragon Bridge, Bach Dang St, Hai Chau, Da Nang", transport: "Walking along riverfront | Taxi: 50,000-70,000 VND | Bus: 01", zone: "Hai Chau" },
            { activity: "Explore Non Nuoc Beach & village", time: "8:00 AM - 11:00 AM", hours: "Beach open 24 hours", address: "Non Nuoc Beach, Hoa Hai, Ngu Hanh Son, Da Nang", transport: "Taxi: 120,000-150,000 VND | Bus: 01 | Grab: 80,000-100,000 VND", zone: "Ngu Hanh Son" }
        ],
        afternoon: [
            { activity: "Lunch at Madame Lan or Banh Xeo Ba Duong", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 10:00 AM - 10:00 PM", address: "Madame Lan: 4 Bach Dang St, Hai Chau", transport: "Walking in city center | Taxi: 40,000-60,000 VND | Riverside location", zone: "Hai Chau" },
            { activity: "Shopping at Han Market", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:00 AM - 7:00 PM", address: "119 Tran Phu St, Hai Chau, Da Nang", transport: "Walking from city center | Taxi: 30,000-50,000 VND | Bus: 01, 06", zone: "Hai Chau" },
            { activity: "Visit Asia Park & Sun Wheel", time: "2:00 PM - 6:00 PM", hours: "Open daily 3:00 PM - 10:00 PM", address: "01 Phan Dang Luu, Hoa Cuong Bac, Hai Chau", transport: "Taxi: 60,000-80,000 VND | Bus: 06 | Grab: 40,000-60,000 VND", zone: "Hai Chau" },
            { activity: "Beach time at My Khe or An Thuong Beach", time: "2:00 PM - 5:00 PM", hours: "Beaches open 24 hours", address: "My Khe Beach, Phuoc My, Son Tra, Da Nang", transport: "Taxi: 60,000-80,000 VND | Walking from beach area hotels | Bus: 01", zone: "Son Tra" },
            { activity: "Explore Vincom Plaza shopping center", time: "2:00 PM - 6:00 PM", hours: "Open daily 9:30 AM - 10:00 PM", address: "910-912 Ngo Quyen St, An Hai Bac, Son Tra", transport: "Taxi: 70,000-90,000 VND | Bus: 01 | Grab: 50,000-70,000 VND", zone: "Son Tra" },
            { activity: "Visit Love Lock Bridge (Cau Tinh Yeu)", time: "3:00 PM - 5:00 PM", hours: "Bridge open 24 hours", address: "Tran Thi Ly Bridge, Hai Chau, Da Nang", transport: "Taxi: 50,000-70,000 VND | Walking from riverfront | Bus: 06", zone: "Hai Chau" },
            { activity: "Relax at spa or beach club", time: "2:00 PM - 5:00 PM", hours: "Most spas 9:00 AM - 10:00 PM", address: "Various locations along My Khe Beach", transport: "Walking from beach hotels | Taxi: 60,000-80,000 VND | Many beachfront options", zone: "Son Tra" }
        ],
        evening: [
            { activity: "Sunset at Son Tra Peninsula viewpoints", time: "5:00 PM - 7:00 PM", hours: "Peninsula accessible sunrise to sunset", address: "Son Tra Peninsula, Tho Quang, Son Tra", transport: "Motorbike rental | Taxi: 200,000-250,000 VND return | Grab", zone: "Son Tra" },
            { activity: "Dragon Bridge fire & water show", time: "9:00 PM - 9:30 PM", hours: "Shows Saturday & Sunday 9:00 PM", address: "Dragon Bridge, Bach Dang St, Hai Chau", transport: "Walking along riverfront | Taxi: 50,000-70,000 VND | Arrive 8:30 PM for spot", zone: "Hai Chau" },
            { activity: "Dinner at riverside restaurants (Bach Dang St)", time: "6:00 PM - 9:00 PM", hours: "Restaurants 10:00 AM - 11:00 PM", address: "Bach Dang St, Hai Chau, Da Nang", transport: "Walking along river | Taxi: 40,000-60,000 VND | Many seafood options", zone: "Hai Chau" },
            { activity: "Night food tour or street food at Con Market", time: "7:00 PM - 10:00 PM", hours: "Street vendors 6:00 PM - 11:00 PM", address: "Con Market area, Hai Chau, Da Nang", transport: "Taxi: 50,000-70,000 VND | Walking from center | Food tours available", zone: "Hai Chau" },
            { activity: "Rooftop bar at Sky36 or Top of The Bay", time: "6:00 PM - 11:00 PM", hours: "Bars 5:00 PM - 12:00 AM", address: "Sky36: Novotel Danang Premier Han River", transport: "Taxi: 60,000-80,000 VND | Walking from riverfront | Grab: 40,000-60,000 VND", zone: "Hai Chau" },
            { activity: "Evening walk on Han River Bridge", time: "7:00 PM - 10:00 PM", hours: "Bridge rotates Sat-Sun 1:00 AM for boats", address: "Han River Bridge, Bach Dang St, Hai Chau", transport: "Walking along riverfront | Taxi: 40,000-60,000 VND | Very central", zone: "Hai Chau" },
            { activity: "An Thuong Beach night scene", time: "7:00 PM - 11:00 PM", hours: "Beach bars 5:00 PM - 1:00 AM", address: "An Thuong Beach, My An, Ngu Hanh Son", transport: "Taxi: 80,000-100,000 VND | Grab: 60,000-80,000 VND | Beach area bars", zone: "Ngu Hanh Son" }
        ]
    },
    "Halong Bay": {
        morning: [
            { activity: "Sunrise on cruise deck (overnight cruise)", time: "5:30 AM - 7:30 AM", hours: "If on overnight cruise", address: "Halong Bay cruise boats", transport: "Overnight cruise included | Tai chi on deck often offered", zone: "Halong Bay" },
            { activity: "Visit Sung Sot Cave (Surprise Cave)", time: "8:00 AM - 11:00 AM", hours: "Open 7:00 AM - 5:00 PM", address: "Bo Hon Island, Halong Bay, Quang Ninh", transport: "Included in cruise tours | Boat access only | Entrance 200,000 VND", zone: "Bo Hon Island" },
            { activity: "Kayaking around limestone karsts", time: "8:00 AM - 11:00 AM", hours: "Best morning or late afternoon", address: "Various locations in Halong Bay", transport: "Included in most cruise packages | Life jackets provided", zone: "Halong Bay" },
            { activity: "Visit Ti Top Island & beach", time: "9:00 AM - 11:30 AM", hours: "Open daily sunrise to sunset", address: "Ti Top Island, Halong Bay, Quang Ninh", transport: "Included in cruise tours | Boat access only | Swimming & viewpoint climb", zone: "Ti Top Island" },
            { activity: "Explore Luon Cave by bamboo boat", time: "8:00 AM - 11:00 AM", hours: "Cave accessible 7:00 AM - 5:00 PM", address: "Bo Hon Island, Halong Bay", transport: "Included in tours | Local rowers | Alternative to kayaking", zone: "Bo Hon Island" },
            { activity: "Visit floating fishing village (Cua Van)", time: "8:00 AM - 11:00 AM", hours: "Village accessible sunrise to sunset", address: "Cua Van Floating Village, Halong Bay", transport: "Included in some cruise packages | Boat access only | Village tour 100,000-150,000 VND", zone: "Halong Bay" },
            { activity: "Morning Tai Chi on cruise deck", time: "6:00 AM - 7:00 AM", hours: "Most cruises offer morning tai chi", address: "Cruise boat deck, Halong Bay", transport: "Included in cruise package | Instructor provided", zone: "Halong Bay" }
        ],
        afternoon: [
            { activity: "Lunch on cruise boat", time: "12:00 PM - 2:00 PM", hours: "Meals included in cruise packages", address: "Halong Bay cruise boats", transport: "Included in cruise | Usually seafood buffet or set menu", zone: "Halong Bay" },
            { activity: "Swimming at secluded beaches", time: "2:00 PM - 4:00 PM", hours: "Best at low/mid tide", address: "Various beaches in Halong Bay (Ti Top, Ba Trai Dao)", transport: "Included in cruise schedule | Boat access | Life jackets available", zone: "Halong Bay" },
            { activity: "Visit Thien Cung Cave (Heavenly Palace Cave)", time: "1:00 PM - 3:30 PM", hours: "Open 7:00 AM - 5:00 PM", address: "Dau Go Island, Halong Bay, Quang Ninh", transport: "Included in some cruise tours | Boat access | Entrance 200,000 VND", zone: "Dau Go Island" },
            { activity: "Explore Dau Go Cave (Wooden Stakes Cave)", time: "2:00 PM - 4:00 PM", hours: "Open 7:00 AM - 5:00 PM", address: "Dau Go Island, Halong Bay", transport: "Near Thien Cung Cave | Boat access | Often combined visit", zone: "Dau Go Island" },
            { activity: "Visit pearl farm", time: "2:00 PM - 4:00 PM", hours: "Tours 8:00 AM - 5:00 PM", address: "Various locations in Halong Bay", transport: "Included in some cruise itineraries | Boat access | Optional shopping", zone: "Halong Bay" },
            { activity: "Afternoon kayaking or swimming", time: "3:00 PM - 5:00 PM", hours: "Depends on cruise schedule", address: "Various spots in Halong Bay", transport: "Equipment provided by cruise | Safety briefing included", zone: "Halong Bay" },
            { activity: "Cooking demonstration on boat", time: "4:00 PM - 5:30 PM", hours: "Many cruises offer cooking classes", address: "Cruise boat, Halong Bay", transport: "Included in cruise package | Learn spring rolls, etc.", zone: "Halong Bay" }
        ],
        evening: [
            { activity: "Sunset cocktails on deck", time: "5:00 PM - 7:00 PM", hours: "Happy hour on most cruises", address: "Cruise boat sundeck, Halong Bay", transport: "Included in cruise | Sunset viewing from deck", zone: "Halong Bay" },
            { activity: "Dinner on cruise boat", time: "7:00 PM - 9:00 PM", hours: "Dinner service 7-9 PM", address: "Halong Bay cruise boats", transport: "Included in cruise package | Usually multi-course set menu", zone: "Halong Bay" },
            { activity: "Squid fishing from boat", time: "8:00 PM - 10:00 PM", hours: "Night activity on cruises", address: "Cruise boat, Halong Bay", transport: "Equipment provided | Catch can be cooked by crew", zone: "Halong Bay" },
            { activity: "Karaoke on cruise boat", time: "8:00 PM - 11:00 PM", hours: "Entertainment after dinner", address: "Cruise boat lounge, Halong Bay", transport: "Included in cruise | Social activity", zone: "Halong Bay" },
            { activity: "Stargazing on deck", time: "9:00 PM - 11:00 PM", hours: "Clear nights best", address: "Cruise boat deck, Halong Bay", transport: "Included | Minimal light pollution | Stunning night sky", zone: "Halong Bay" },
            { activity: "Movie night or live music (luxury cruises)", time: "8:00 PM - 10:00 PM", hours: "Varies by cruise", address: "Cruise boat, Halong Bay", transport: "Included in luxury cruise packages", zone: "Halong Bay" },
            { activity: "Nighttime kayaking (some cruises)", time: "7:00 PM - 9:00 PM", hours: "Weather dependent", address: "Calm areas in Halong Bay", transport: "Provided by cruise | Headlamps provided | Guided activity", zone: "Halong Bay" }
        ]
    },
    "Hue": {
        morning: [
            { activity: "Visit Imperial City (Citadel)", time: "7:00 AM - 11:00 AM", hours: "Open daily 6:30 AM - 5:30 PM", address: "Tran Hung Dao St, Phu Hoa, Hue City", transport: "Walking from center | Taxi: 40,000-60,000 VND | Cyclo tour 150,000-200,000 VND", zone: "Phu Hoa" },
            { activity: "Explore Thien Mu Pagoda", time: "7:00 AM - 10:00 AM", hours: "Open daily 6:30 AM - 6:00 PM", address: "Kim Long, Huong Long, Hue City", transport: "Taxi: 80,000-100,000 VND | Dragon boat from city | Bicycle 30 min", zone: "Huong Long" },
            { activity: "Visit Tomb of Khai Dinh", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:30 PM", address: "Chau Chu Mountain, Thuy Bang, Huong Thuy", transport: "Taxi: 150,000-200,000 VND return | Tour 200,000-300,000 VND | Motorbike 12km", zone: "Huong Thuy" },
            { activity: "Explore Tomb of Minh Mang", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:30 PM", address: "Huong Tho, Huong Tra, Thua Thien Hue", transport: "Taxi: 200,000-250,000 VND return | Tour package | Motorbike 15km", zone: "Huong Tra" },
            { activity: "Visit Tomb of Tu Duc", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:30 PM", address: "Duong Xuan Thuong, Thuy Xuan, Hue City", transport: "Taxi: 120,000-150,000 VND return | Bicycle 1 hour | Tour included", zone: "Thuy Xuan" },
            { activity: "Morning dragon boat cruise on Perfume River", time: "8:00 AM - 11:00 AM", hours: "Boats depart 8 AM & 2 PM", address: "Toa Kham Boat Station, Le Loi St, Hue", transport: "Walking to boat station | Tour includes tombs & pagoda | 200,000-350,000 VND", zone: "Hue City" },
            { activity: "Visit Dong Ba Market", time: "6:00 AM - 10:00 AM", hours: "Market open 5:00 AM - 7:00 PM", address: "2 Tran Hung Dao, Phu Hoi, Hue City", transport: "Walking from center | Cyclo 30,000-50,000 VND | Taxi: 40,000-60,000 VND", zone: "Phu Hoi" }
        ],
        afternoon: [
            { activity: "Lunch at Com Hen or Bun Bo Hue restaurants", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 10:00 AM - 9:00 PM", address: "Various locations, try 15 Ly Thuong Kiet", transport: "Walking in city center | Cyclo | Taxi: 30,000-50,000 VND", zone: "Hue City" },
            { activity: "Visit Hue Royal Antiquities Museum", time: "1:00 PM - 4:00 PM", hours: "Open daily 7:00 AM - 5:30 PM", address: "3 Le Truc St, Phu Hoi, Hue City", transport: "Walking from Citadel | Taxi: 40,000-60,000 VND | Inside Imperial City", zone: "Phu Hoi" },
            { activity: "Explore Thanh Toan Tile Bridge & village", time: "2:00 PM - 5:00 PM", hours: "Bridge open 24 hours, village sunrise-sunset", address: "Thanh Thuy Chanh, Thuy Thanh, Huong Thuy", transport: "Taxi: 150,000-180,000 VND return | Bicycle tour 2 hours | 8km from city", zone: "Huong Thuy" },
            { activity: "Shopping at Trang Tien Bridge area", time: "2:00 PM - 6:00 PM", hours: "Shops 8:00 AM - 10:00 PM", address: "Trang Tien Bridge, Le Loi St, Hue City", transport: "Walking from center | Cyclo | Central location", zone: "Hue City" },
            { activity: "Visit An Hien Garden House", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "58 Nguyen Phuc Nguyen, Huong Long, Hue", transport: "Taxi: 60,000-80,000 VND | Bicycle 20 min | Traditional garden house", zone: "Huong Long" },
            { activity: "Relax at Thuan An Beach", time: "2:00 PM - 5:00 PM", hours: "Beach open 24 hours", address: "Thuan An Town, Phu Vang, Thua Thien Hue", transport: "Taxi: 200,000-250,000 VND return | Bus: 20 (1 hour) | 15km from Hue", zone: "Phu Vang" },
            { activity: "Explore Bach Ma National Park", time: "1:00 PM - 5:00 PM", hours: "Park open 6:00 AM - 5:00 PM", address: "Bach Ma National Park, Phu Loc, Thua Thien Hue", transport: "Private car 600,000-800,000 VND | Tour 400,000-600,000 VND | 45km from Hue", zone: "Bach Ma" }
        ],
        evening: [
            { activity: "Sunset dragon boat ride on Perfume River", time: "4:30 PM - 6:30 PM", hours: "Sunset cruises 4:30-6:00 PM departure", address: "Toa Kham Boat Station, Le Loi St, Hue", transport: "Walking to pier | Taxi: 40,000-60,000 VND | Sunset cruise 150,000-250,000 VND", zone: "Hue City" },
            { activity: "Dinner at Madam Thu Restaurant or Ancient Hue", time: "6:00 PM - 9:00 PM", hours: "Restaurants 10:00 AM - 10:00 PM", address: "Madam Thu: 28/4 Le Loi St, Vinh Ninh, Hue", transport: "Walking in center | Cyclo | Taxi: 40,000-60,000 VND", zone: "Vinh Ninh" },
            { activity: "Hue Royal Court Music performance", time: "7:00 PM - 8:30 PM", hours: "Shows various times, check venues", address: "Royal Theater or restaurants offering shows", transport: "Taxi: 50,000-70,000 VND | Often at Imperial City | Book ahead", zone: "Phu Hoa" },
            { activity: "Dong Ba Night Market", time: "6:00 PM - 10:00 PM", hours: "Night market 6:00 PM - 11:00 PM", address: "Tran Hung Dao St, near Dong Ba Market, Hue", transport: "Walking from center | Cyclo 30,000-50,000 VND | Taxi: 40,000-60,000 VND", zone: "Phu Hoi" },
            { activity: "Evening walk along Perfume River", time: "6:00 PM - 9:00 PM", hours: "Riverside promenade open 24 hours", address: "Le Loi St riverside, Hue City", transport: "Walking from center | Very central | Night views of bridges", zone: "Hue City" },
            { activity: "Rooftop bar at Imperial Hotel or Indochine Palace", time: "6:00 PM - 11:00 PM", hours: "Bars 5:00 PM - 12:00 AM", address: "Various hotels along Le Loi St, Hue", transport: "Walking in center | Taxi: 40,000-60,000 VND | Citadel views", zone: "Hue City" },
            { activity: "Street food tour of Nguyen Dinh Chieu Walking Street", time: "7:00 PM - 10:00 PM", hours: "Walking street Fri-Sun 7:00 PM - 11:00 PM", address: "Nguyen Dinh Chieu St, Phu Hoi, Hue", transport: "Walking from center | Cyclo | Weekend pedestrian street", zone: "Phu Hoi" }
        ]
    },
    "Jeju Island": {
        morning: [
            { activity: "Sunrise at Seongsan Ilchulbong Peak", time: "5:30 AM - 9:00 AM", hours: "Open daily 7:00 AM - 7:00 PM (6:00 PM winter)", address: "284-12 Ilchul-ro, Seongsan-eup, Seogwipo", transport: "Bus 710 from Jeju City", zone: "East Jeju" },
            { activity: "Visit Manjanggul Lava Tube", time: "9:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 6:00 PM", address: "182 Manjanggul-gil, Gujwa-eup, Jeju", transport: "Bus 201 from Jeju City", zone: "East Jeju" },
            { activity: "Explore Seongeup Folk Village", time: "9:00 AM - 12:00 PM", hours: "Open daily 8:30 AM - 6:00 PM", address: "3294-1 Seongeup-ri, Pyoseon-myeon, Seogwipo", transport: "Bus 710, 730", zone: "East Jeju" },
            { activity: "Hallasan National Park hiking", time: "7:00 AM - 12:00 PM", hours: "Trails open dawn to 1:00 PM (summit trail)", address: "2070-61 1100-ro, Jeju-si", transport: "Bus 740, 1100 from Jeju City", zone: "Central Jeju" },
            { activity: "Visit Hamdeok Beach", time: "8:00 AM - 11:00 AM", hours: "Open 24 hours", address: "Hamdeok-ri, Jochon-eup, Jeju", transport: "Bus 201 from Jeju City", zone: "North Jeju" },
            { activity: "Jeju Stone Park tour", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "2023 Namjo-ro, Jeju-si", transport: "Bus 240 from Jeju City", zone: "Central Jeju" },
            { activity: "Udo Island ferry & bike tour", time: "8:00 AM - 12:00 PM", hours: "Ferries 8:00 AM - 5:00 PM", address: "Seongsan Port, Seongsan-eup", transport: "Bus 710 to Seongsan Port", zone: "East Jeju" }
        ],
        afternoon: [
            { activity: "Visit Cheonjiyeon Waterfall", time: "2:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 9:30 PM (til 10:30 PM summer)", address: "2-15 Cheonji-dong, Seogwipo", transport: "Bus 600 from Jeju City", zone: "Seogwipo" },
            { activity: "Explore Jeongbang Waterfall", time: "1:00 PM - 3:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "33 Chilsimni-ro 214beon-gil, Seogwipo", transport: "Walking distance from Seogwipo", zone: "Seogwipo" },
            { activity: "Shopping at Dongmun Traditional Market", time: "2:00 PM - 5:00 PM", hours: "Open daily 7:00 AM - 9:00 PM", address: "20 Gwandeok-ro 14-gil, Jeju-si", transport: "Jeju City center", zone: "Jeju City" },
            { activity: "Visit Teddy Bear Museum", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 7:00 PM", address: "2889 Jungmun관광ro, Seogwipo", transport: "Bus 600, 610 to Jungmun", zone: "Southwest Jeju" },
            { activity: "Explore Spirited Garden", time: "1:00 PM - 4:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "675 Nokchabunjae-ro, Hangyeong-myeon", transport: "Rental car recommended", zone: "West Jeju" },
            { activity: "O'sulloc Tea Museum & Green Tea Fields", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "15 Sinhwayeoksa-ro, Andeok-myeon, Seogwipo", transport: "Bus 610, 755", zone: "Southwest Jeju" },
            { activity: "Jusangjeolli Cliff viewing", time: "2:00 PM - 4:00 PM", hours: "Open 24 hours", address: "36-30 Ieodo-ro, Seogwipo", transport: "Bus 600 to Jungmun", zone: "Southwest Jeju" }
        ],
        evening: [
            { activity: "Sunset at Yongmeori Coast", time: "5:30 PM - 7:30 PM", hours: "Open daily 9:00 AM - 6:00 PM (tide dependent)", address: "36-10 Sanbang-ro, Andeok-myeon, Seogwipo", transport: "Bus 750", zone: "Southwest Jeju" },
            { activity: "Jeju Black Pork BBQ dinner", time: "6:00 PM - 9:00 PM", hours: "Most restaurants 11:00 AM - 10:00 PM", address: "Various locations - Dongmun area popular", transport: "Jeju City center", zone: "Jeju City" },
            { activity: "Night walk at Iho Tewoo Beach", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours", address: "Iho-dong, Jeju-si", transport: "Bus 100 from Jeju City", zone: "Jeju City" },
            { activity: "Traditional Haenyeo (sea women) show", time: "7:00 PM - 8:30 PM", hours: "Shows vary by season", address: "Sehwa Folk Village, Gujwa-eup", transport: "Tour booking recommended", zone: "East Jeju" },
            { activity: "Seogwipo Maeil Olle Market night food", time: "6:00 PM - 9:00 PM", hours: "Market 7:00 AM - 9:00 PM", address: "18 Jungang-ro 62beon-gil, Seogwipo", transport: "Seogwipo city center", zone: "Seogwipo" },
            { activity: "Stargazing at Muljangori Oreum", time: "8:00 PM - 10:00 PM", hours: "Open 24 hours (weather dependent)", address: "San 39-8 Seongyo-ri, Hangyeong-myeon", transport: "Rental car required", zone: "West Jeju" },
            { activity: "Jeju City nightlife at Yeon-dong", time: "8:00 PM - 11:00 PM", hours: "Bars/restaurants til 2:00 AM", address: "Yeon-dong, Jeju-si", transport: "Bus 100, 200 series", zone: "Jeju City" }
        ]
    },
    "Beijing": {
        morning: [
            { activity: "Visit Forbidden City", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:30 AM - 5:00 PM, closed Mon", address: "4 Jingshan Front St, Dongcheng District, Beijing", transport: "Line 1 Tiananmen East Station Exit A", zone: "Dongcheng" },
            { activity: "Explore Tiananmen Square", time: "8:00 AM - 11:00 AM", hours: "Open daily 5:00 AM - 10:00 PM", address: "Dongcheng District, Beijing", transport: "Line 1 Tiananmen West/East Station", zone: "Dongcheng" },
            { activity: "Temple of Heaven Park", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 10:00 PM, temple 8:00 AM - 5:30 PM", address: "1 Tiantan E Rd, Dongcheng District, Beijing", transport: "Line 5 Tiantan Dongmen Station Exit A", zone: "Dongcheng" },
            { activity: "Summer Palace morning walk", time: "7:00 AM - 11:00 AM", hours: "Open daily 6:30 AM - 8:00 PM", address: "19 Xinjian Gongmen Rd, Haidian District, Beijing", transport: "Line 4 Beigongmen Station Exit D", zone: "Haidian" },
            { activity: "Lama Temple (Yonghe Temple)", time: "9:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 4:30 PM", address: "12 Yonghegong St, Dongcheng District, Beijing", transport: "Line 2/5 Yonghegong Station Exit C", zone: "Dongcheng" },
            { activity: "Beijing National Stadium (Bird's Nest)", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "1 National Stadium S Rd, Chaoyang District, Beijing", transport: "Line 8 Olympic Sports Center Station Exit B", zone: "Chaoyang" },
            { activity: "Jingshan Park for city views", time: "6:30 AM - 11:00 AM", hours: "Open daily 6:30 AM - 9:00 PM", address: "44 Jingshan W St, Xicheng District, Beijing", transport: "Line 6 Nanluoguxiang Station then walk 15 min", zone: "Xicheng" }
        ],
        afternoon: [
            { activity: "Lunch at Quanjude Roast Duck", time: "12:00 PM - 2:00 PM", hours: "Open daily 11:00 AM - 10:00 PM", address: "32 Qianmen St, Dongcheng District, Beijing", transport: "Line 2 Qianmen Station Exit A", zone: "Dongcheng" },
            { activity: "Walk the Great Wall at Mutianyu", time: "1:00 PM - 5:00 PM", hours: "Open daily 7:30 AM - 6:00 PM", address: "Mutianyu Village, Huairou District, Beijing", transport: "Tourist bus from Dongzhimen Transport Hub", zone: "Huairou" },
            { activity: "Explore 798 Art District", time: "2:00 PM - 5:00 PM", hours: "Galleries open 10:00 AM - 6:00 PM", address: "4 Jiuxianqiao Rd, Chaoyang District, Beijing", transport: "Line 14 Jiangtai Station Exit B then taxi", zone: "Chaoyang" },
            { activity: "Nanluoguxiang hutong shopping", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Nanluoguxiang, Dongcheng District, Beijing", transport: "Line 6/8 Nanluoguxiang Station Exit E", zone: "Dongcheng" },
            { activity: "Beijing Planning Exhibition Hall", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 9:00 AM - 5:00 PM, closed Mon", address: "20 Qianmen E St, Dongcheng District, Beijing", transport: "Line 2 Qianmen Station Exit B", zone: "Dongcheng" },
            { activity: "Beihai Park boat ride", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:30 AM - 9:00 PM", address: "1 Wenjin St, Xicheng District, Beijing", transport: "Line 6 Beihai North Station Exit B", zone: "Xicheng" },
            { activity: "Prince Gong's Mansion", time: "1:00 PM - 4:30 PM", hours: "Open daily 8:30 AM - 5:00 PM", address: "17 Qianhai W St, Xicheng District, Beijing", transport: "Line 6 Beihai North Station then walk 10 min", zone: "Xicheng" }
        ],
        evening: [
            { activity: "Peking Opera at Liyuan Theatre", time: "7:30 PM - 9:00 PM", hours: "Shows daily 7:30 PM", address: "175 Yongan Rd, Xuanwu District, Beijing", transport: "Line 2 Hepingmen Station Exit C", zone: "Xuanwu" },
            { activity: "Night market at Wangfujing Snack Street", time: "6:00 PM - 10:00 PM", hours: "Open daily 5:00 PM - 11:00 PM", address: "Wangfujing St, Dongcheng District, Beijing", transport: "Line 1 Wangfujing Station Exit A", zone: "Dongcheng" },
            { activity: "Sanlitun nightlife area", time: "7:00 PM - 11:00 PM", hours: "Bars/clubs open 6:00 PM - 2:00 AM", address: "Sanlitun Rd, Chaoyang District, Beijing", transport: "Line 10 Tuanjiehu Station Exit B", zone: "Chaoyang" },
            { activity: "Houhai Lake bar street", time: "6:00 PM - 11:00 PM", hours: "Bars open 5:00 PM - 2:00 AM", address: "Houhai, Xicheng District, Beijing", transport: "Line 6 Nanluoguxiang Station then walk 15 min", zone: "Xicheng" },
            { activity: "Acrobatic show at Chaoyang Theatre", time: "7:15 PM - 8:30 PM", hours: "Shows daily 5:15 PM & 7:15 PM", address: "36 Dongsanhuan Beilu, Chaoyang District, Beijing", transport: "Line 10 Hujialou Station Exit B", zone: "Chaoyang" },
            { activity: "Ghost Street (Gui Jie) food tour", time: "7:00 PM - 10:00 PM", hours: "Restaurants open 5:00 PM - 4:00 AM", address: "Dongzhimen Inner St, Dongcheng District, Beijing", transport: "Line 2/13 Dongzhimen Station Exit B", zone: "Dongcheng" },
            { activity: "National Centre for the Performing Arts", time: "7:30 PM - 10:00 PM", hours: "Shows vary, building open 9:00 AM - 8:00 PM", address: "2 W Chang'an Ave, Xicheng District, Beijing", transport: "Line 1 Tiananmen West Station Exit C", zone: "Xicheng" }
        ]
    },
    "Shanghai": {
        morning: [
            { activity: "Walk the Bund waterfront", time: "7:00 AM - 11:00 AM", hours: "Open 24 hours", address: "Zhongshan Dong Yi Rd, Huangpu District, Shanghai", transport: "Line 2/10 Nanjing East Rd Station Exit 1", zone: "Huangpu" },
            { activity: "Yu Garden and Bazaar", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:30 AM - 5:00 PM", address: "218 Anren St, Huangpu District, Shanghai", transport: "Line 10 Yuyuan Garden Station Exit 1", zone: "Huangpu" },
            { activity: "Shanghai Museum", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 5:00 PM, closed Mon", address: "201 Renmin Ave, Huangpu District, Shanghai", transport: "Line 1/2/8 People's Square Station Exit 1", zone: "Huangpu" },
            { activity: "Jade Buddha Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 4:30 PM", address: "170 Anyuan Rd, Putuo District, Shanghai", transport: "Line 13 Jiangning Rd Station Exit 1", zone: "Putuo" },
            { activity: "Tianzifang art district exploration", time: "9:00 AM - 12:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Lane 210 Taikang Rd, Huangpu District, Shanghai", transport: "Line 9 Dapuqiao Station Exit 1", zone: "Huangpu" },
            { activity: "Oriental Pearl Tower observation", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 10:00 PM", address: "1 Century Ave, Pudong District, Shanghai", transport: "Line 2 Lujiazui Station Exit 1", zone: "Pudong" },
            { activity: "Jing'an Temple visit", time: "7:30 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:00 PM", address: "1686 Nanjing W Rd, Jing'an District, Shanghai", transport: "Line 2/7 Jing'an Temple Station Exit 1", zone: "Jing'an" }
        ],
        afternoon: [
            { activity: "Lunch at Nanxiang Steamed Bun Restaurant", time: "12:00 PM - 2:00 PM", hours: "Open daily 8:00 AM - 9:00 PM", address: "85 Yuyuan Rd, Huangpu District, Shanghai", transport: "Line 10 Yuyuan Garden Station Exit 2", zone: "Huangpu" },
            { activity: "Shanghai World Financial Center", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 11:00 PM", address: "100 Century Ave, Pudong District, Shanghai", transport: "Line 2 Lujiazui Station Exit 6", zone: "Pudong" },
            { activity: "French Concession stroll", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours, shops 10:00 AM - 10:00 PM", address: "Fuxing Rd area, Xuhui District, Shanghai", transport: "Line 1 Changshu Rd Station Exit 1", zone: "Xuhui" },
            { activity: "Nanjing Road shopping", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Nanjing Rd, Huangpu District, Shanghai", transport: "Line 2/10 Nanjing East Rd Station", zone: "Huangpu" },
            { activity: "Shanghai Tower observation deck", time: "1:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 10:00 PM", address: "501 Yincheng Middle Rd, Pudong District, Shanghai", transport: "Line 2 Lujiazui Station Exit 3", zone: "Pudong" },
            { activity: "Zhujiajiao Water Town", time: "1:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Zhujiajiao Town, Qingpu District, Shanghai", transport: "Tourist bus from Shanghai Stadium", zone: "Qingpu" },
            { activity: "Shanghai Propaganda Poster Art Centre", time: "2:00 PM - 4:30 PM", hours: "Open daily 10:00 AM - 5:00 PM", address: "868 Huashan Rd, Changning District, Shanghai", transport: "Line 1 Changshu Rd Station Exit 2 then taxi", zone: "Changning" }
        ],
        evening: [
            { activity: "Huangpu River cruise", time: "7:00 PM - 9:00 PM", hours: "Cruises depart 6:00 PM - 9:30 PM", address: "Shiliupu Pier, Zhongshan Dong Er Rd, Huangpu District", transport: "Line 2 Lujiazui Station then taxi", zone: "Huangpu" },
            { activity: "Xintiandi nightlife and dining", time: "6:00 PM - 11:00 PM", hours: "Restaurants/bars 11:00 AM - 2:00 AM", address: "Lane 181 Taicang Rd, Huangpu District, Shanghai", transport: "Line 10/13 Xintiandi Station Exit 1", zone: "Huangpu" },
            { activity: "Acrobatic show at Shanghai Centre Theatre", time: "7:30 PM - 9:00 PM", hours: "Shows daily 7:30 PM", address: "1376 Nanjing W Rd, Jing'an District, Shanghai", transport: "Line 2/7 Jing'an Temple Station Exit 4", zone: "Jing'an" },
            { activity: "Bund light show viewing", time: "7:00 PM - 9:00 PM", hours: "Light show 7:00 PM - 10:00 PM", address: "The Bund, Zhongshan Dong Yi Rd, Huangpu District", transport: "Line 2/10 Nanjing East Rd Station", zone: "Huangpu" },
            { activity: "Cloud 9 rooftop bar at Grand Hyatt", time: "8:00 PM - 11:00 PM", hours: "Open daily 5:00 PM - 2:00 AM", address: "Jin Mao Tower, 88 Century Ave, Pudong District", transport: "Line 2 Lujiazui Station Exit 6", zone: "Pudong" },
            { activity: "Found 158 nightlife complex", time: "7:00 PM - 12:00 AM", hours: "Bars/clubs 6:00 PM - 4:00 AM", address: "158 Julu Rd, Jing'an District, Shanghai", transport: "Line 2 Jing'an Temple Station Exit 2", zone: "Jing'an" },
            { activity: "ERA: Intersection of Time show", time: "7:30 PM - 9:00 PM", hours: "Shows daily 7:30 PM & 4:00 PM (Sat/Sun)", address: "2266 Gonghexin Rd, Zhabei District, Shanghai", transport: "Line 1 Shanghai Circus World Station Exit 1", zone: "Zhabei" }
        ]
    },
    "Hong Kong": {
        morning: [
            { activity: "Victoria Peak via Peak Tram", time: "8:00 AM - 11:00 AM", hours: "Tram 7:00 AM - 12:00 AM daily", address: "33 Garden Rd, Central, Hong Kong", transport: "MTR Central Station Exit J2 then shuttle 15C", zone: "Central" },
            { activity: "Man Mo Temple visit", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "124-126 Hollywood Rd, Sheung Wan, Hong Kong", transport: "MTR Sheung Wan Station Exit A2", zone: "Sheung Wan" },
            { activity: "Tai O fishing village", time: "9:00 AM - 12:00 PM", hours: "Village open 24/7, shops 9:00 AM - 6:00 PM", address: "Tai O, Lantau Island, Hong Kong", transport: "MTR Tung Chung Station then Bus 11", zone: "Lantau" },
            { activity: "Wong Tai Sin Temple", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:30 PM", address: "2 Chuk Yuen Village, Wong Tai Sin, Kowloon", transport: "MTR Wong Tai Sin Station Exit B2", zone: "Wong Tai Sin" },
            { activity: "Hong Kong Park and aviary", time: "8:00 AM - 11:30 AM", hours: "Open daily 6:00 AM - 11:00 PM", address: "19 Cotton Tree Dr, Central, Hong Kong", transport: "MTR Admiralty Station Exit C1", zone: "Central" },
            { activity: "Chi Lin Nunnery and Nan Lian Garden", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 4:30 PM", address: "5 Chi Lin Dr, Diamond Hill, Kowloon", transport: "MTR Diamond Hill Station Exit C2", zone: "Diamond Hill" },
            { activity: "Star Ferry crossing", time: "8:00 AM - 11:00 AM", hours: "Ferries 6:30 AM - 11:30 PM", address: "Central Pier 7, Central, Hong Kong", transport: "MTR Central Station Exit A", zone: "Central" }
        ],
        afternoon: [
            { activity: "Dim sum lunch at Tim Ho Wan", time: "12:00 PM - 2:00 PM", hours: "Open daily 10:00 AM - 9:30 PM", address: "Shop 12A, Hong Kong Station, Central", transport: "MTR Hong Kong Station Exit A", zone: "Central" },
            { activity: "Tsim Sha Tsui waterfront promenade", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours", address: "Tsim Sha Tsui Promenade, Kowloon", transport: "MTR Tsim Sha Tsui Station Exit E", zone: "Tsim Sha Tsui" },
            { activity: "Hong Kong Museum of History", time: "1:00 PM - 5:00 PM", hours: "Open Mon-Wed & Fri 10:00 AM - 6:00 PM, Sat-Sun 10:00 AM - 7:00 PM, closed Thu", address: "100 Chatham Rd S, Tsim Sha Tsui, Kowloon", transport: "MTR Tsim Sha Tsui Station Exit B2", zone: "Tsim Sha Tsui" },
            { activity: "Temple Street Night Market early visit", time: "3:00 PM - 5:00 PM", hours: "Stalls open 4:00 PM - 11:00 PM", address: "Temple St, Yau Ma Tei, Kowloon", transport: "MTR Jordan Station Exit A", zone: "Yau Ma Tei" },
            { activity: "Ladies Market shopping", time: "2:00 PM - 5:00 PM", hours: "Open daily 12:00 PM - 11:00 PM", address: "Tung Choi St, Mong Kok, Kowloon", transport: "MTR Mong Kok Station Exit D3", zone: "Mong Kok" },
            { activity: "Ocean Park", time: "1:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 7:00 PM", address: "Ocean Park Rd, Aberdeen, Hong Kong", transport: "MTR Admiralty Station then Bus 629", zone: "Southern" },
            { activity: "Ngong Ping 360 cable car and Big Buddha", time: "1:00 PM - 5:00 PM", hours: "Cable car 10:00 AM - 6:00 PM Mon-Fri, 9:00 AM - 6:30 PM Sat-Sun", address: "11 Tat Tung Rd, Tung Chung, Lantau", transport: "MTR Tung Chung Station Exit B", zone: "Lantau" }
        ],
        evening: [
            { activity: "Symphony of Lights show", time: "8:00 PM - 8:30 PM", hours: "Show daily 8:00 PM", address: "Tsim Sha Tsui Waterfront, Kowloon", transport: "MTR Tsim Sha Tsui Station Exit E", zone: "Tsim Sha Tsui" },
            { activity: "Temple Street Night Market", time: "7:00 PM - 10:00 PM", hours: "Stalls open 4:00 PM - 11:00 PM", address: "Temple St, Yau Ma Tei, Kowloon", transport: "MTR Jordan Station Exit A", zone: "Yau Ma Tei" },
            { activity: "Lan Kwai Fong nightlife", time: "8:00 PM - 12:00 AM", hours: "Bars/clubs 5:00 PM - 4:00 AM", address: "Lan Kwai Fong, Central, Hong Kong", transport: "MTR Central Station Exit D2", zone: "Central" },
            { activity: "Ozone rooftop bar at Ritz-Carlton", time: "7:00 PM - 11:00 PM", hours: "Open daily 5:00 PM - 1:00 AM", address: "118F, 1 Austin Rd W, Tsim Sha Tsui, Kowloon", transport: "MTR Kowloon Station Exit C1", zone: "Tsim Sha Tsui" },
            { activity: "Avenue of Stars walk", time: "7:00 PM - 9:00 PM", hours: "Open 24 hours", address: "Tsim Sha Tsui Waterfront, Kowloon", transport: "MTR Tsim Sha Tsui Station Exit J", zone: "Tsim Sha Tsui" },
            { activity: "Victoria Harbour dinner cruise", time: "7:00 PM - 9:30 PM", hours: "Cruises depart 7:00 PM & 9:00 PM", address: "Central Pier 9, Central, Hong Kong", transport: "MTR Central Station Exit A", zone: "Central" },
            { activity: "Aqua Luna junk boat cruise", time: "6:30 PM - 8:00 PM", hours: "Cruises 2:30 PM, 4:00 PM, 5:30 PM, 6:30 PM, 7:30 PM", address: "Tsim Sha Tsui Public Pier, Kowloon", transport: "MTR Tsim Sha Tsui Station Exit L6", zone: "Tsim Sha Tsui" }
        ]
    },
    "Xian": {
        morning: [
            { activity: "Terracotta Warriors Museum", time: "8:30 AM - 12:00 PM", hours: "Open daily 8:30 AM - 5:00 PM", address: "Lintong District, Xi'an, Shaanxi", transport: "Tourist Bus 306 from Xian Railway Station", zone: "Lintong" },
            { activity: "Ancient City Wall bike ride", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 10:00 PM", address: "South Gate, Yanta District, Xi'an", transport: "Metro Line 2 Yongningmen Station Exit A", zone: "Yanta" },
            { activity: "Great Mosque visit", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 7:00 PM", address: "30 Huajue Ln, Lianhu District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit D", zone: "Lianhu" },
            { activity: "Big Wild Goose Pagoda", time: "9:00 AM - 12:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Yanta Rd, Yanta District, Xi'an", transport: "Metro Line 3/4 Dayan Pagoda Station Exit A", zone: "Yanta" },
            { activity: "Shaanxi History Museum", time: "9:00 AM - 12:00 PM", hours: "Open Tue-Sun 8:30 AM - 6:00 PM, closed Mon", address: "91 Xiaozhai E Rd, Yanta District, Xi'an", transport: "Metro Line 2 Xiaozhai Station Exit B", zone: "Yanta" },
            { activity: "Small Wild Goose Pagoda", time: "8:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 5:00 PM", address: "72 Youyi W Rd, Beilin District, Xi'an", transport: "Metro Line 2 Nanshaomen Station Exit A", zone: "Beilin" },
            { activity: "Morning market at Huimin Street", time: "7:00 AM - 11:00 AM", hours: "Market open 7:00 AM - 11:00 PM", address: "Huimin St, Lianhu District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit C", zone: "Lianhu" }
        ],
        afternoon: [
            { activity: "Lunch at Muslim Quarter", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 10:00 AM - 10:00 PM", address: "Beiyuanmen, Lianhu District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit D", zone: "Lianhu" },
            { activity: "Bell Tower and Drum Tower", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 9:00 PM", address: "Bell Tower Sq, Beilin District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit A", zone: "Beilin" },
            { activity: "Tang Paradise theme park", time: "2:00 PM - 6:00 PM", hours: "Open daily 9:00 AM - 10:00 PM", address: "99 Furong E Rd, Yanta District, Xi'an", transport: "Metro Line 4 Dayan Pagoda Station Exit D", zone: "Yanta" },
            { activity: "Beilin Museum (Forest of Steles)", time: "1:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "15 Sanxue St, Beilin District, Xi'an", transport: "Metro Line 2 Yongningmen Station Exit C", zone: "Beilin" },
            { activity: "Daming Palace National Heritage Park", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 6:00 PM", address: "Daming Palace, Weiyang District, Xi'an", transport: "Metro Line 4 Daming Palace Station Exit C", zone: "Weiyang" },
            { activity: "Giant Wild Goose Pagoda North Square", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours, fountain show times vary", address: "Yanta District, Xi'an", transport: "Metro Line 3/4 Dayan Pagoda Station Exit A", zone: "Yanta" },
            { activity: "Hanyangling Museum", time: "1:00 PM - 4:30 PM", hours: "Open Tue-Sun 8:30 AM - 5:30 PM, closed Mon", address: "Zhangjiawan, Weicheng District, Xianyang", transport: "Airport bus Line 4 then taxi", zone: "Xianyang" }
        ],
        evening: [
            { activity: "Tang Dynasty Show with dinner", time: "7:00 PM - 9:00 PM", hours: "Shows daily 7:00 PM & 8:30 PM", address: "75 Chang'an Rd, Yanta District, Xi'an", transport: "Metro Line 2 Xiaozhai Station then taxi", zone: "Yanta" },
            { activity: "Muslim Quarter night food tour", time: "6:00 PM - 10:00 PM", hours: "Stalls open 6:00 PM - 12:00 AM", address: "Beiyuanmen, Lianhu District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit D", zone: "Lianhu" },
            { activity: "City Wall night bike tour", time: "7:00 PM - 9:00 PM", hours: "Wall open till 10:00 PM", address: "South Gate, Yanta District, Xi'an", transport: "Metro Line 2 Yongningmen Station Exit A", zone: "Yanta" },
            { activity: "Giant Wild Goose Pagoda fountain show", time: "8:30 PM - 9:00 PM", hours: "Shows 8:30 PM daily", address: "North Square, Yanta District, Xi'an", transport: "Metro Line 3/4 Dayan Pagoda Station Exit A", zone: "Yanta" },
            { activity: "Defu Lane bar street", time: "7:00 PM - 11:00 PM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Defu Ln, Lianhu District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit E", zone: "Lianhu" },
            { activity: "Tang West Market night walk", time: "7:00 PM - 10:00 PM", hours: "Market open 10:00 AM - 10:00 PM", address: "118 Laodong S Rd, Lianhu District, Xi'an", transport: "Metro Line 1 Laodong Nanlu Station Exit C", zone: "Lianhu" },
            { activity: "Bell Tower evening illumination", time: "7:00 PM - 9:00 PM", hours: "Illuminated 7:00 PM - 10:00 PM", address: "Bell Tower Sq, Beilin District, Xi'an", transport: "Metro Line 2 Zhonglou Station Exit A", zone: "Beilin" }
        ]
    },
    "Chengdu": {
        morning: [
            { activity: "Giant Panda Breeding Research Base", time: "8:00 AM - 11:30 AM", hours: "Open daily 7:30 AM - 6:00 PM", address: "1375 Xiongmao Ave, Chenghua District, Chengdu", transport: "Metro Line 3 Panda Avenue Station Exit A then bus", zone: "Chenghua" },
            { activity: "Wenshu Monastery", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "66 Wenshu Yuan St, Qingyang District, Chengdu", transport: "Metro Line 1 Wenshu Monastery Station Exit A", zone: "Qingyang" },
            { activity: "People's Park tea house experience", time: "9:00 AM - 12:00 PM", hours: "Park open 6:30 AM - 10:00 PM", address: "12 Shaocheng Rd, Qingyang District, Chengdu", transport: "Metro Line 2 People's Park Station Exit A", zone: "Qingyang" },
            { activity: "Jinli Ancient Street morning walk", time: "8:00 AM - 11:00 AM", hours: "Street open 24 hours, shops 8:00 AM - 11:00 PM", address: "231 Wuhou Shrine St, Wuhou District, Chengdu", transport: "Metro Line 3 Gaoshengqiao Station Exit A", zone: "Wuhou" },
            { activity: "Wuhou Shrine", time: "9:00 AM - 12:00 PM", hours: "Open daily 8:00 AM - 8:00 PM", address: "231 Wuhou Shrine St, Wuhou District, Chengdu", transport: "Metro Line 3 Gaoshengqiao Station Exit A", zone: "Wuhou" },
            { activity: "Du Fu Thatched Cottage", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "37 Qinghua Rd, Qingyang District, Chengdu", transport: "Metro Line 4 Caotang Beilu Station Exit C", zone: "Qingyang" },
            { activity: "Qingyang Palace Taoist temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "9 Yierhuanlu Xier Section, Qingyang District", transport: "Metro Line 2 Tonghuimen Station Exit B", zone: "Qingyang" }
        ],
        afternoon: [
            { activity: "Sichuan hotpot lunch", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 11:00 AM - 10:00 PM", address: "Various locations, Chunxi Rd area recommended", transport: "Metro Line 2/3 Chunxi Road Station", zone: "Jinjiang" },
            { activity: "Chunxi Road shopping district", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Chunxi Rd, Jinjiang District, Chengdu", transport: "Metro Line 2/3 Chunxi Road Station Exit A", zone: "Jinjiang" },
            { activity: "Kuanzhai Alley historic streets", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours, shops 10:00 AM - 11:00 PM", address: "Kuanzhai Alley, Qingyang District, Chengdu", transport: "Metro Line 4 Kuanzhai Alley Station Exit A", zone: "Qingyang" },
            { activity: "Sichuan Opera face-changing show", time: "3:00 PM - 5:00 PM", hours: "Shows 3:00 PM & 8:00 PM daily", address: "Shufeng Yayun Teahouse, Qingyang District", transport: "Metro Line 3 Gaoshengqiao Station then taxi", zone: "Qingyang" },
            { activity: "Leshan Giant Buddha day trip", time: "12:00 PM - 6:00 PM", hours: "Open daily 7:30 AM - 6:30 PM", address: "Lingyun Rd, Shizhong District, Leshan", transport: "High-speed train from Chengdu East Station", zone: "Leshan" },
            { activity: "Jinsha Site Museum", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 8:00 AM - 6:00 PM, closed Mon", address: "2 Jinsha Site Rd, Qingyang District, Chengdu", transport: "Metro Line 7 Jinsha Site Museum Station Exit A", zone: "Qingyang" },
            { activity: "Tianfu Square and Sichuan Museum", time: "2:00 PM - 5:00 PM", hours: "Square 24/7, museum 9:00 AM - 5:00 PM Tue-Sun", address: "251 Renmin South Rd, Wuhou District, Chengdu", transport: "Metro Line 1/2 Tianfu Square Station Exit B", zone: "Wuhou" }
        ],
        evening: [
            { activity: "Sichuan Opera at Shufeng Yayun", time: "8:00 PM - 9:30 PM", hours: "Evening show 8:00 PM daily", address: "Qintai Rd, Qingyang District, Chengdu", transport: "Metro Line 3 Gaoshengqiao Station then taxi", zone: "Qingyang" },
            { activity: "Jinli Ancient Street night market", time: "6:00 PM - 10:00 PM", hours: "Street open till midnight", address: "231 Wuhou Shrine St, Wuhou District, Chengdu", transport: "Metro Line 3 Gaoshengqiao Station Exit A", zone: "Wuhou" },
            { activity: "Jiuyan Bridge nightlife area", time: "7:00 PM - 12:00 AM", hours: "Bars/clubs 6:00 PM - 2:00 AM", address: "Jiuyan Bridge, Jinjiang District, Chengdu", transport: "Metro Line 2 Niuwangmiao Station Exit B", zone: "Jinjiang" },
            { activity: "Anshun Bridge and river walk", time: "7:00 PM - 10:00 PM", hours: "Bridge illuminated 7:00 PM - 11:00 PM", address: "Anshun Bridge, Qingyang District, Chengdu", transport: "Metro Line 4 Kuanzhai Alley Station then walk", zone: "Qingyang" },
            { activity: "339 TV Tower area", time: "7:00 PM - 11:00 PM", hours: "Shops/restaurants 10:00 AM - 12:00 AM", address: "339 Mengzhuiwan St, Chenghua District, Chengdu", transport: "Metro Line 3 Sichuan Radio and TV Tower Station", zone: "Chenghua" },
            { activity: "Lan Kwai Fong Chengdu bar street", time: "8:00 PM - 12:00 AM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Shuijing Fang St, Jinjiang District, Chengdu", transport: "Metro Line 2 Dongmen Bridge Station Exit C", zone: "Jinjiang" },
            { activity: "Taikoo Li evening shopping and dining", time: "6:00 PM - 10:00 PM", hours: "Shops 10:00 AM - 10:00 PM", address: "8 Zhongshamao St, Jinjiang District, Chengdu", transport: "Metro Line 2/3 Chunxi Road Station Exit B", zone: "Jinjiang" }
        ]
    },
    "Guilin": {
        morning: [
            { activity: "Li River cruise to Yangshuo", time: "8:00 AM - 12:00 PM", hours: "Cruises depart 9:00 AM - 10:30 AM", address: "Zhujiang Pier, Xiangshan District, Guilin", transport: "Bus 100 to Zhujiang Pier", zone: "Xiangshan" },
            { activity: "Reed Flute Cave", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:00 AM - 5:30 PM", address: "Ludi Rd, Xiufeng District, Guilin", transport: "Bus 3 to Reed Flute Cave", zone: "Xiufeng" },
            { activity: "Elephant Trunk Hill", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:30 AM - 9:30 PM", address: "1 Minzhu Rd, Xiangshan District, Guilin", transport: "Bus 2/16 to Xiangshan Park", zone: "Xiangshan" },
            { activity: "Seven Star Park and Cave", time: "7:30 AM - 11:30 AM", hours: "Open daily 6:30 AM - 7:00 PM", address: "1 Qixing Rd, Qixing District, Guilin", transport: "Bus 10/11 to Seven Star Park", zone: "Qixing" },
            { activity: "Fubo Hill sunrise", time: "6:30 AM - 10:00 AM", hours: "Open daily 6:30 AM - 6:30 PM", address: "Fubo Rd, Xiufeng District, Guilin", transport: "Bus 2 to Fubo Hill", zone: "Xiufeng" },
            { activity: "Daxu Ancient Town", time: "9:00 AM - 12:00 PM", hours: "Town open 24/7, attractions 8:00 AM - 6:00 PM", address: "Daxu Town, Lingchuan County, Guilin", transport: "Bus from Guilin Bus Station", zone: "Lingchuan" },
            { activity: "Jingjiang Prince Palace", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "1 Wangcheng Rd, Xiufeng District, Guilin", transport: "Bus 1/22 to Jingjiang Prince Palace", zone: "Xiufeng" }
        ],
        afternoon: [
            { activity: "Lunch at Yangshuo West Street", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 10:00 AM - 11:00 PM", address: "West St, Yangshuo County, Guilin", transport: "Bus from Guilin to Yangshuo", zone: "Yangshuo" },
            { activity: "Two Rivers Four Lakes cruise", time: "2:00 PM - 5:00 PM", hours: "Cruises 9:30 AM, 2:30 PM, 7:30 PM", address: "Wenming Pier, Xiangshan District, Guilin", transport: "Bus 2 to Wenming Pier", zone: "Xiangshan" },
            { activity: "Yangshuo countryside bike tour", time: "2:00 PM - 5:00 PM", hours: "Bike rentals 8:00 AM - 6:00 PM", address: "Yangshuo Town, Yangshuo County, Guilin", transport: "Bus from Guilin to Yangshuo", zone: "Yangshuo" },
            { activity: "Longji Rice Terraces", time: "1:00 PM - 6:00 PM", hours: "Open 24/7, best in afternoon light", address: "Longji Village, Longsheng County, Guilin", transport: "Bus from Guilin Bus Station", zone: "Longsheng" },
            { activity: "Yao Mountain cable car", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 5:30 PM", address: "Yaoshan Rd, Qixing District, Guilin", transport: "Bus 24 to Yao Mountain", zone: "Qixing" },
            { activity: "Solitary Beauty Peak", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Inside Prince Palace, Xiufeng District", transport: "Bus 1/22 to Jingjiang Prince Palace", zone: "Xiufeng" },
            { activity: "South Creek Park boat ride", time: "2:00 PM - 5:00 PM", hours: "Open daily 6:30 AM - 10:00 PM", address: "Xiangshan District, Guilin", transport: "Bus 11 to South Creek Park", zone: "Xiangshan" }
        ],
        evening: [
            { activity: "Impression Liu Sanjie show", time: "7:45 PM - 9:00 PM", hours: "Shows 7:45 PM & 9:00 PM daily", address: "Li River, Yangshuo County, Guilin", transport: "Bus from Yangshuo West Street", zone: "Yangshuo" },
            { activity: "Zhengyang Pedestrian Street", time: "6:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 11:00 PM", address: "Zhengyang Rd, Xiufeng District, Guilin", transport: "Bus 2/3 to Zhengyang Pedestrian Street", zone: "Xiufeng" },
            { activity: "Two Rivers Four Lakes night cruise", time: "7:30 PM - 9:30 PM", hours: "Evening cruise departs 7:30 PM", address: "Wenming Pier, Xiangshan District, Guilin", transport: "Bus 2 to Wenming Pier", zone: "Xiangshan" },
            { activity: "Yangshuo West Street nightlife", time: "7:00 PM - 11:00 PM", hours: "Bars open 6:00 PM - 2:00 AM", address: "West St, Yangshuo County, Guilin", transport: "Bus from Guilin to Yangshuo", zone: "Yangshuo" },
            { activity: "Sun and Moon Twin Pagodas illumination", time: "7:00 PM - 10:00 PM", hours: "Illuminated 7:00 PM - 11:00 PM", address: "Shanhu Lake, Xiangshan District, Guilin", transport: "Bus 2/23 to Lijiang Theater", zone: "Xiangshan" },
            { activity: "Night food market at Niko Niko Do", time: "6:00 PM - 10:00 PM", hours: "Market open 6:00 PM - 12:00 AM", address: "Zhongshan Rd, Xiufeng District, Guilin", transport: "Bus 2 to Zhongshan Rd", zone: "Xiufeng" },
            { activity: "Riyue Bay night walk", time: "7:00 PM - 10:00 PM", hours: "Open 24 hours", address: "Riyue Bay, Xiangshan District, Guilin", transport: "Bus 11 to Riyue Bay", zone: "Xiangshan" }
        ]
    },
    "Hangzhou": {
        morning: [
            { activity: "West Lake sunrise walk", time: "6:00 AM - 10:00 AM", hours: "Lake open 24 hours", address: "West Lake Scenic Area, Xihu District, Hangzhou", transport: "Metro Line 1 Longxiangqiao Station Exit D", zone: "Xihu" },
            { activity: "Lingyin Temple", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 6:00 PM", address: "1 Fayun Nong, Xihu District, Hangzhou", transport: "Bus 7/807 to Lingyin", zone: "Xihu" },
            { activity: "Leifeng Pagoda", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 5:30 PM", address: "15 Nanshan Rd, Xihu District, Hangzhou", transport: "Bus Y3 to Leifeng Pagoda", zone: "Xihu" },
            { activity: "Six Harmonies Pagoda", time: "8:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "16 Zhijiang Rd, Xihu District, Hangzhou", transport: "Bus 4/308 to Liuhe Pagoda", zone: "Xihu" },
            { activity: "Longjing Tea Village", time: "8:00 AM - 12:00 PM", hours: "Tea houses open 8:00 AM - 6:00 PM", address: "Longjing Village, Xihu District, Hangzhou", transport: "Bus 27/87 to Longjing Tea Village", zone: "Xihu" },
            { activity: "Xixi Wetland Park", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 5:30 PM", address: "518 Tianmushan Rd, Xihu District, Hangzhou", transport: "Metro Line 2 Fengtan Rd Station then bus", zone: "Xihu" },
            { activity: "Baoshi Hill sunrise hike", time: "6:30 AM - 10:00 AM", hours: "Open 24 hours", address: "Baochu Rd, Xihu District, Hangzhou", transport: "Bus 7 to Baochu Pagoda", zone: "Xihu" }
        ],
        afternoon: [
            { activity: "Lunch at Lou Wai Lou", time: "12:00 PM - 2:00 PM", hours: "Open daily 11:00 AM - 9:00 PM", address: "30 Gushan Rd, Xihu District, Hangzhou", transport: "Bus K7 to Gushan", zone: "Xihu" },
            { activity: "West Lake boat cruise", time: "2:00 PM - 4:00 PM", hours: "Boats 8:00 AM - 5:00 PM", address: "Hubin Pier, Xihu District, Hangzhou", transport: "Metro Line 1 Longxiangqiao Station Exit D", zone: "Xihu" },
            { activity: "Hefang Street shopping", time: "2:00 PM - 5:00 PM", hours: "Shops open 9:00 AM - 10:00 PM", address: "Hefang St, Shangcheng District, Hangzhou", transport: "Metro Line 1 Dingan Rd Station Exit C", zone: "Shangcheng" },
            { activity: "China National Tea Museum", time: "1:00 PM - 4:30 PM", hours: "Open Tue-Sun 8:30 AM - 4:30 PM, closed Mon", address: "88 Longjing Rd, Xihu District, Hangzhou", transport: "Bus 27 to Tea Museum", zone: "Xihu" },
            { activity: "Three Pools Mirroring the Moon", time: "2:00 PM - 5:00 PM", hours: "Accessible by boat 8:00 AM - 5:00 PM", address: "West Lake, Xihu District, Hangzhou", transport: "Boat from Hubin Pier", zone: "Xihu" },
            { activity: "Hangzhou Songcheng", time: "2:00 PM - 6:00 PM", hours: "Open daily 10:00 AM - 9:00 PM", address: "148 Zhijiang Rd, Xihu District, Hangzhou", transport: "Bus 4/308 to Songcheng", zone: "Xihu" },
            { activity: "Broken Bridge stroll", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours", address: "Beishan St, Xihu District, Hangzhou", transport: "Bus K7 to Broken Bridge", zone: "Xihu" }
        ],
        evening: [
            { activity: "Impression West Lake show", time: "7:45 PM - 9:00 PM", hours: "Shows 7:45 PM daily (seasonal)", address: "West Lake, Yue Lake Scenic Area", transport: "Bus Y2 to Yue Temple", zone: "Xihu" },
            { activity: "West Lake Musical Fountain", time: "7:00 PM - 9:00 PM", hours: "Shows 7:00 PM & 8:00 PM", address: "Hubin Rd, Xihu District, Hangzhou", transport: "Metro Line 1 Longxiangqiao Station Exit D", zone: "Xihu" },
            { activity: "Night cruise on West Lake", time: "7:00 PM - 9:00 PM", hours: "Evening cruises 6:30 PM - 8:30 PM", address: "Hubin Pier, Xihu District, Hangzhou", transport: "Metro Line 1 Longxiangqiao Station Exit D", zone: "Xihu" },
            { activity: "Hefang Street night market", time: "6:00 PM - 10:00 PM", hours: "Night stalls 6:00 PM - 11:00 PM", address: "Hefang St, Shangcheng District, Hangzhou", transport: "Metro Line 1 Dingan Rd Station Exit C", zone: "Shangcheng" },
            { activity: "Hubin International Shopping District", time: "7:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Hubin Rd, Shangcheng District, Hangzhou", transport: "Metro Line 1 Longxiangqiao Station Exit A", zone: "Shangcheng" },
            { activity: "Qinghefang Ancient Street evening", time: "6:00 PM - 10:00 PM", hours: "Shops open till 10:00 PM", address: "Qinghefang St, Shangcheng District, Hangzhou", transport: "Metro Line 1 Dingan Rd Station Exit C", zone: "Shangcheng" },
            { activity: "Xianghu Lake Night Walk", time: "7:00 PM - 10:00 PM", hours: "Open 24 hours", address: "Xiaoshan District, Hangzhou", transport: "Metro Line 1 Xianghu Station Exit A", zone: "Xiaoshan" }
        ]
    },
    "Shenzhen": {
        morning: [
            { activity: "Window of the World theme park", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 10:30 PM", address: "9037 Shennan Rd, Nanshan District, Shenzhen", transport: "Metro Line 1/2 Window of the World Station Exit A", zone: "Nanshan" },
            { activity: "Splendid China Folk Village", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 9:30 PM", address: "Overseas Chinese Town, Nanshan District, Shenzhen", transport: "Metro Line 1 OCT Station Exit A", zone: "Nanshan" },
            { activity: "Lianhuashan Park morning hike", time: "6:30 AM - 10:00 AM", hours: "Open daily 6:00 AM - 11:00 PM", address: "6030 Hongli Rd, Futian District, Shenzhen", transport: "Metro Line 3/4 Lianhua Village Station Exit D", zone: "Futian" },
            { activity: "Dapeng Fortress ancient town", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 5:00 PM", address: "Dapeng Town, Longgang District, Shenzhen", transport: "Bus E11 from Yinhu Bus Station", zone: "Longgang" },
            { activity: "Fairy Lake Botanical Garden", time: "8:00 AM - 11:30 AM", hours: "Open daily 6:00 AM - 9:00 PM", address: "160 Xianhu Rd, Luohu District, Shenzhen", transport: "Metro Line 2 Xianhu Station Exit A then bus", zone: "Luohu" },
            { activity: "Mangrove Nature Reserve bird watching", time: "7:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 6:00 PM", address: "Futian District, Shenzhen Bay", transport: "Metro Line 9 Shenzhen Bay Park Station Exit D", zone: "Futian" },
            { activity: "Dafen Oil Painting Village", time: "9:00 AM - 12:00 PM", hours: "Galleries open 9:00 AM - 6:00 PM", address: "Buji, Longgang District, Shenzhen", transport: "Metro Line 3 Dafen Station Exit C", zone: "Longgang" }
        ],
        afternoon: [
            { activity: "Lunch at Dongmen Pedestrian Street", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 10:00 AM - 10:00 PM", address: "Dongmen Rd, Luohu District, Shenzhen", transport: "Metro Line 1/3 Laojie Station Exit D", zone: "Luohu" },
            { activity: "Shenzhen Museum", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 10:00 AM - 6:00 PM, closed Mon", address: "6 Fuzhong Yi Rd, Futian District, Shenzhen", transport: "Metro Line 3/4 Civic Center Station Exit B", zone: "Futian" },
            { activity: "Huaqiangbei Electronics Market", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 8:00 PM", address: "Huaqiang N Rd, Futian District, Shenzhen", transport: "Metro Line 2 Huaqiang Rd Station Exit A", zone: "Futian" },
            { activity: "OCT-LOFT Creative Culture Park", time: "2:00 PM - 5:00 PM", hours: "Galleries open 10:00 AM - 10:00 PM", address: "Xiangshan Rd, Nanshan District, Shenzhen", transport: "Metro Line 1 Qiaocheng East Station Exit A", zone: "Nanshan" },
            { activity: "SeaWorld Culture and Arts Center", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 10:00 AM - 6:00 PM, closed Mon", address: "1187 Wanghai Rd, Nanshan District, Shenzhen", transport: "Metro Line 2 Seaworld Station Exit C", zone: "Nanshan" },
            { activity: "Shenzhen Bay Park cycling", time: "2:00 PM - 5:00 PM", hours: "Park open 6:00 AM - 11:00 PM", address: "Binhai Blvd, Nanshan District, Shenzhen", transport: "Metro Line 9 Shenzhen Bay Park Station Exit C", zone: "Nanshan" },
            { activity: "Happy Valley theme park", time: "1:00 PM - 6:00 PM", hours: "Open daily 9:30 AM - 9:00 PM", address: "Qiaocheng W St, Nanshan District, Shenzhen", transport: "Metro Line 1/2 Window of the World Station Exit A", zone: "Nanshan" }
        ],
        evening: [
            { activity: "Coco Park shopping and dining", time: "6:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Fuhua 3rd Rd, Futian District, Shenzhen", transport: "Metro Line 1 Shopping Park Station Exit A", zone: "Futian" },
            { activity: "Seaworld nightlife area", time: "7:00 PM - 11:00 PM", hours: "Bars/restaurants 6:00 PM - 2:00 AM", address: "Taizi Rd, Nanshan District, Shenzhen", transport: "Metro Line 2 Seaworld Station Exit A", zone: "Nanshan" },
            { activity: "Shenzhen Bay light show", time: "7:00 PM - 9:00 PM", hours: "Show 7:30 PM & 9:00 PM", address: "Shenzhen Bay Park, Nanshan District", transport: "Metro Line 9 Shenzhen Bay Park Station Exit D", zone: "Nanshan" },
            { activity: "Kingkey 100 observation deck", time: "7:00 PM - 10:00 PM", hours: "Open daily 9:00 AM - 10:00 PM", address: "5016 Shennan E Rd, Luohu District, Shenzhen", transport: "Metro Line 1/2 Grand Theatre Station Exit F", zone: "Luohu" },
            { activity: "Huaqiangbei night electronics shopping", time: "7:00 PM - 10:00 PM", hours: "Many shops open till 10:00 PM", address: "Huaqiang N Rd, Futian District, Shenzhen", transport: "Metro Line 2 Huaqiang Rd Station Exit A", zone: "Futian" },
            { activity: "Bar Street at OCT", time: "8:00 PM - 12:00 AM", hours: "Bars open 6:00 PM - 2:00 AM", address: "OCT Area, Nanshan District, Shenzhen", transport: "Metro Line 1 OCT Station Exit B", zone: "Nanshan" },
            { activity: "Civic Center light show", time: "7:00 PM - 9:00 PM", hours: "Illuminated 7:00 PM - 10:00 PM", address: "Fuzhong Yi Rd, Futian District, Shenzhen", transport: "Metro Line 3/4 Civic Center Station Exit B", zone: "Futian" }
        ]
    },
    "Guangzhou": {
        morning: [
            { activity: "Canton Tower observation deck", time: "9:00 AM - 11:30 AM", hours: "Open daily 9:00 AM - 11:00 PM", address: "222 Yuejiang W Rd, Haizhu District, Guangzhou", transport: "Metro Line 3 Canton Tower Station Exit B", zone: "Haizhu" },
            { activity: "Chen Clan Ancestral Hall", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:30 AM - 5:30 PM", address: "34 Enlong Li, Liwan District, Guangzhou", transport: "Metro Line 1 Chen Clan Academy Station Exit D", zone: "Liwan" },
            { activity: "Yuexiu Park and Five Rams Statue", time: "6:30 AM - 11:00 AM", hours: "Open daily 6:00 AM - 9:00 PM", address: "988 Jiefang N Rd, Yuexiu District, Guangzhou", transport: "Metro Line 2 Yuexiu Park Station Exit B", zone: "Yuexiu" },
            { activity: "Sun Yat-sen Memorial Hall", time: "9:00 AM - 12:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "259 Dongfeng Middle Rd, Yuexiu District", transport: "Metro Line 2 Sun Yat-sen Memorial Hall Station Exit A", zone: "Yuexiu" },
            { activity: "Shamian Island colonial architecture", time: "8:00 AM - 11:30 AM", hours: "Island open 24/7, cafes 8:00 AM - 10:00 PM", address: "Shamian St, Liwan District, Guangzhou", transport: "Metro Line 1 Huangsha Station Exit F", zone: "Liwan" },
            { activity: "Guangzhou Museum (Zhenhai Tower)", time: "9:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 5:30 PM", address: "988 Jiefang N Rd, Yuexiu District, Guangzhou", transport: "Metro Line 2 Yuexiu Park Station Exit B", zone: "Yuexiu" },
            { activity: "Baiyun Mountain sunrise hike", time: "6:00 AM - 10:00 AM", hours: "Open daily 6:00 AM - 9:00 PM", address: "Tonghe, Baiyun District, Guangzhou", transport: "Metro Line 3 Yongkai Station then bus", zone: "Baiyun" }
        ],
        afternoon: [
            { activity: "Dim sum lunch at Panxi Restaurant", time: "12:00 PM - 2:00 PM", hours: "Open daily 7:00 AM - 10:00 PM", address: "151 Longjin W Rd, Liwan District, Guangzhou", transport: "Metro Line 5 Zhongshanba Station Exit C", zone: "Liwan" },
            { activity: "Guangzhou Opera House tour", time: "2:00 PM - 4:00 PM", hours: "Tours 2:00 PM & 3:00 PM Tue-Sun", address: "1 Zhujiang W Rd, Tianhe District, Guangzhou", transport: "Metro Line 3/5 Zhujiang New Town Station Exit B1", zone: "Tianhe" },
            { activity: "Beijing Road Pedestrian Street", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Beijing Rd, Yuexiu District, Guangzhou", transport: "Metro Line 1/2 Gongyuanqian Station Exit D", zone: "Yuexiu" },
            { activity: "Redtory Art & Design Factory", time: "2:00 PM - 5:00 PM", hours: "Galleries open 10:00 AM - 7:00 PM", address: "128 Yuancun Si Heng Rd, Tianhe District", transport: "Metro Line 5 Yuancun Station Exit B", zone: "Tianhe" },
            { activity: "Pearl River New City walk", time: "2:00 PM - 5:00 PM", hours: "Open 24 hours", address: "Tianhe District, Guangzhou", transport: "Metro Line 3/5 Zhujiang New Town Station Exit A", zone: "Tianhe" },
            { activity: "Chimelong Safari Park", time: "1:00 PM - 6:00 PM", hours: "Open daily 9:30 AM - 6:00 PM", address: "299 Hanxi Avenue, Panyu District, Guangzhou", transport: "Metro Line 3 Hanxi Changlong Station Exit E", zone: "Panyu" },
            { activity: "Sacred Heart Cathedral", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 11:30 AM, 2:30 PM - 5:00 PM", address: "56 Yide Rd, Yuexiu District, Guangzhou", transport: "Metro Line 2/6 Haizhu Square Station Exit B2", zone: "Yuexiu" }
        ],
        evening: [
            { activity: "Pearl River night cruise", time: "7:00 PM - 9:00 PM", hours: "Cruises depart 7:00 PM - 9:30 PM", address: "Tianzi Pier, Yuexiu District, Guangzhou", transport: "Metro Line 2/6 Haizhu Square Station Exit A1", zone: "Yuexiu" },
            { activity: "Canton Tower light show", time: "7:00 PM - 10:00 PM", hours: "Light show 7:00 PM - 11:00 PM", address: "222 Yuejiang W Rd, Haizhu District, Guangzhou", transport: "Metro Line 3 Canton Tower Station Exit B", zone: "Haizhu" },
            { activity: "Shangxiajiu Pedestrian Street night market", time: "6:00 PM - 10:00 PM", hours: "Shops open till 11:00 PM", address: "Shangxiajiu Rd, Liwan District, Guangzhou", transport: "Metro Line 1 Changshou Rd Station Exit D", zone: "Liwan" },
            { activity: "Zhujiang New Town CBD lights", time: "7:00 PM - 10:00 PM", hours: "Buildings illuminated 7:00 PM - 11:00 PM", address: "Tianhe District, Guangzhou", transport: "Metro Line 3/5 Zhujiang New Town Station Exit B1", zone: "Tianhe" },
            { activity: "Baiyun International Convention Center area", time: "7:00 PM - 11:00 PM", hours: "Restaurants/bars open till midnight", address: "Liuxi Rd, Baiyun District, Guangzhou", transport: "Metro Line 3 Baiyun Avenue Station Exit A", zone: "Baiyun" },
            { activity: "Yanjiang Bar Street", time: "8:00 PM - 12:00 AM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Yanjiang Rd, Yuexiu District, Guangzhou", transport: "Metro Line 6 Beijing Rd Station Exit B", zone: "Yuexiu" },
            { activity: "Chimelong International Circus", time: "7:30 PM - 9:00 PM", hours: "Shows daily 7:30 PM", address: "299 Hanxi Ave, Panyu District, Guangzhou", transport: "Metro Line 3 Hanxi Changlong Station Exit E", zone: "Panyu" }
        ]
    },
    "Suzhou": {
        morning: [
            { activity: "Humble Administrator's Garden", time: "7:30 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:30 PM", address: "178 Dongbei St,姑苏区, Suzhou", transport: "Metro Line 4 Beisita Station Exit 1", zone: "Gusu" },
            { activity: "Lingering Garden", time: "7:30 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:00 PM", address: "338 Liuyuan Rd, Gusu District, Suzhou", transport: "Metro Line 2 Shilu Station then bus 406", zone: "Gusu" },
            { activity: "Tiger Hill morning climb", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:30 PM", address: "8 Huqiu Rd, Gusu District, Suzhou", transport: "Metro Line 2 Shilu Station then bus 32", zone: "Gusu" },
            { activity: "Master of Nets Garden", time: "8:00 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:00 PM", address: "11 Kuojiatou Alley, Gusu District, Suzhou", transport: "Metro Line 1 Xiangmen Station Exit 4", zone: "Gusu" },
            { activity: "Pingjiang Road ancient street", time: "8:00 AM - 12:00 PM", hours: "Street open 24/7, shops 9:00 AM - 10:00 PM", address: "Pingjiang Rd, Gusu District, Suzhou", transport: "Metro Line 1 Xiangmen Station Exit 5", zone: "Gusu" },
            { activity: "Hanshan Temple", time: "7:30 AM - 11:00 AM", hours: "Open daily 7:30 AM - 5:00 PM", address: "24 Hanshan Temple Ln, Gusu District, Suzhou", transport: "Metro Line 1 Lixiang Rd Station Exit 3 then bus", zone: "Gusu" },
            { activity: "Suzhou Museum", time: "9:00 AM - 12:00 PM", hours: "Open Tue-Sun 9:00 AM - 5:00 PM, closed Mon", address: "204 Dongbei St, Gusu District, Suzhou", transport: "Metro Line 4 Beisita Station Exit 1", zone: "Gusu" }
        ],
        afternoon: [
            { activity: "Lunch at Deyuelou Restaurant", time: "12:00 PM - 2:00 PM", hours: "Open daily 11:00 AM - 9:00 PM", address: "43 Guanqian St, Gusu District, Suzhou", transport: "Metro Line 1 Leqiao Station Exit 2", zone: "Gusu" },
            { activity: "Tongli Water Town", time: "1:00 PM - 5:00 PM", hours: "Open daily 7:30 AM - 5:30 PM", address: "Tongli Town, Wujiang District, Suzhou", transport: "Bus from Suzhou Bus Station", zone: "Wujiang" },
            { activity: "Zhouzhuang Water Town", time: "1:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 5:00 PM", address: "Zhouzhuang Town, Kunshan, Suzhou", transport: "Tourist bus from Suzhou North Station", zone: "Kunshan" },
            { activity: "Silk Museum visit", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 5:00 PM", address: "2001 Renmin Rd, Gusu District, Suzhou", transport: "Metro Line 1 Nanmen Station Exit 1", zone: "Gusu" },
            { activity: "Couple's Garden Retreat", time: "2:00 PM - 5:00 PM", hours: "Open daily 7:30 AM - 5:00 PM", address: "11 Couple's Garden Ln, Gusu District, Suzhou", transport: "Metro Line 4 Xijiaochang Station Exit 4", zone: "Gusu" },
            { activity: "Shantang Street exploration", time: "2:00 PM - 5:00 PM", hours: "Street open 24/7, shops 9:00 AM - 10:00 PM", address: "Shantang St, Gusu District, Suzhou", transport: "Metro Line 2 Shantang Street Station Exit 3", zone: "Gusu" },
            { activity: "Pan Gate Scenic Area", time: "2:00 PM - 5:00 PM", hours: "Open daily 7:30 AM - 5:30 PM", address: "1 Dongtai St, Gusu District, Suzhou", transport: "Metro Line 1 Panmen Station Exit 1", zone: "Gusu" }
        ],
        evening: [
            { activity: "Classical garden night tour at Master of Nets", time: "7:30 PM - 9:00 PM", hours: "Night shows Mar-Nov 7:30 PM", address: "11 Kuojiatou Alley, Gusu District, Suzhou", transport: "Metro Line 1 Xiangmen Station Exit 4", zone: "Gusu" },
            { activity: "Shantang Street night market", time: "6:00 PM - 10:00 PM", hours: "Shops/restaurants open till 11:00 PM", address: "Shantang St, Gusu District, Suzhou", transport: "Metro Line 2 Shantang Street Station Exit 3", zone: "Gusu" },
            { activity: "Jinji Lake light show", time: "7:00 PM - 9:00 PM", hours: "Music fountain show 8:00 PM", address: "Jinji Lake, Suzhou Industrial Park", transport: "Metro Line 1 Dongfang Zhimen Station Exit 2", zone: "SIP" },
            { activity: "Guanqian Street shopping and dining", time: "6:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Guanqian St, Gusu District, Suzhou", transport: "Metro Line 1 Leqiao Station Exit 2", zone: "Gusu" },
            { activity: "Suzhou Centre Mall evening", time: "7:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "138 Ganjiang Rd E, Suzhou Industrial Park", transport: "Metro Line 1 Xinghai Square Station Exit 5", zone: "SIP" },
            { activity: "Pingjiang Road night walk", time: "7:00 PM - 10:00 PM", hours: "Cafes/bars open till midnight", address: "Pingjiang Rd, Gusu District, Suzhou", transport: "Metro Line 1 Xiangmen Station Exit 5", zone: "Gusu" },
            { activity: "Ferris Wheel Park", time: "7:00 PM - 10:00 PM", hours: "Open daily 9:00 AM - 10:00 PM", address: "Jinji Lake, Suzhou Industrial Park", transport: "Metro Line 1 Cultural Expo Center Station Exit 1", zone: "SIP" }
        ]
    },
    "Nanjing": {
        morning: [
            { activity: "Sun Yat-sen Mausoleum", time: "8:00 AM - 11:30 AM", hours: "Open Tue-Sun 8:00 AM - 5:00 PM, closed Mon", address: "7 Shirenling, Xuanwu District, Nanjing", transport: "Metro Line 2 Xiamafang Station Exit 1 then bus", zone: "Xuanwu" },
            { activity: "Ming Xiaoling Mausoleum", time: "7:30 AM - 11:00 AM", hours: "Open daily 6:30 AM - 6:30 PM", address: "Purple Mountain Scenic Area, Xuanwu District", transport: "Metro Line 2 Xiamafang Station Exit 1 then bus", zone: "Xuanwu" },
            { activity: "Xuanwu Lake Park", time: "6:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 9:00 PM", address: "1 Xuanwu Alley, Xuanwu District, Nanjing", transport: "Metro Line 1 Xuanwumen Station Exit 3", zone: "Xuanwu" },
            { activity: "Nanjing City Wall walk", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 9:00 PM", address: "Zhonghua Gate Section, Qinhuai District", transport: "Metro Line 1 Zhonghuamen Station Exit 2", zone: "Qinhuai" },
            { activity: "Presidential Palace", time: "8:30 AM - 11:30 AM", hours: "Open Tue-Sun 8:30 AM - 6:00 PM, closed Mon", address: "292 Changjiang Rd, Xuanwu District, Nanjing", transport: "Metro Line 2/3 Daxinggong Station Exit 5", zone: "Xuanwu" },
            { activity: "Linggu Temple morning visit", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:30 PM", address: "Purple Mountain Scenic Area, Xuanwu District", transport: "Metro Line 2 Zhongling Station Exit 1", zone: "Xuanwu" },
            { activity: "Jiming Temple", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 5:00 PM", address: "1 Jiming Temple Rd, Xuanwu District, Nanjing", transport: "Metro Line 3/4 Jiming Temple Station Exit 4", zone: "Xuanwu" }
        ],
        afternoon: [
            { activity: "Lunch at Nanjing Impressions", time: "12:00 PM - 2:00 PM", hours: "Open daily 11:00 AM - 9:00 PM", address: "52-54 Pingjiangfu Rd, Qinhuai District", transport: "Metro Line 3 Fuzimiao Station Exit 3", zone: "Qinhuai" },
            { activity: "Confucius Temple (Fuzimiao) area", time: "2:00 PM - 5:00 PM", hours: "Temple 8:00 AM - 9:00 PM, area 24/7", address: "152 Gongyuan St, Qinhuai District, Nanjing", transport: "Metro Line 1/3 Sanshanjie or Fuzimiao Station", zone: "Qinhuai" },
            { activity: "Qinhuai River boat cruise", time: "2:00 PM - 4:00 PM", hours: "Cruises 9:00 AM - 9:00 PM", address: "Fuzimiao Pier, Qinhuai District, Nanjing", transport: "Metro Line 3 Fuzimiao Station Exit 1", zone: "Qinhuai" },
            { activity: "Nanjing Museum", time: "1:00 PM - 5:00 PM", hours: "Open Tue-Sun 9:00 AM - 5:00 PM, closed Mon", address: "321 Zhongshan E Rd, Xuanwu District, Nanjing", transport: "Metro Line 2 Minggugong Station Exit 1", zone: "Xuanwu" },
            { activity: "1912 District shopping", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Changjiang Rd, Xuanwu District, Nanjing", transport: "Metro Line 2 Daxinggong Station Exit 4", zone: "Xuanwu" },
            { activity: "Nanjing Massacre Memorial Hall", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 8:30 AM - 5:30 PM, closed Mon", address: "418 Shuiximen St, Jianye District, Nanjing", transport: "Metro Line 2 Yunjinlu Station Exit 2", zone: "Jianye" },
            { activity: "Zifeng Tower observation deck", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 10:00 PM", address: "1 Zhongyang Rd, Gulou District, Nanjing", transport: "Metro Line 1 Gulou Station Exit 4A", zone: "Gulou" }
        ],
        evening: [
            { activity: "Confucius Temple night market", time: "6:00 PM - 10:00 PM", hours: "Market open till 11:00 PM", address: "Fuzimiao area, Qinhuai District, Nanjing", transport: "Metro Line 3 Fuzimiao Station Exit 1", zone: "Qinhuai" },
            { activity: "Qinhuai River night cruise", time: "7:00 PM - 9:00 PM", hours: "Night cruises 7:00 PM - 9:30 PM", address: "Fuzimiao Pier, Qinhuai District, Nanjing", transport: "Metro Line 3 Fuzimiao Station Exit 1", zone: "Qinhuai" },
            { activity: "1912 Bar Street nightlife", time: "8:00 PM - 12:00 AM", hours: "Bars/clubs open 6:00 PM - 2:00 AM", address: "Changjiang Rd, Xuanwu District, Nanjing", transport: "Metro Line 2 Daxinggong Station Exit 4", zone: "Xuanwu" },
            { activity: "Xinjiekou shopping district evening", time: "6:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Xinjiekou, Qinhuai District, Nanjing", transport: "Metro Line 1/2 Xinjiekou Station", zone: "Qinhuai" },
            { activity: "Nanjing Eye Pedestrian Bridge", time: "7:00 PM - 10:00 PM", hours: "Bridge illuminated 7:00 PM - 10:00 PM", address: "Jianye District, Nanjing", transport: "Metro Line 10 Lvbo Station Exit 2", zone: "Jianye" },
            { activity: "Laomendong night walk", time: "6:00 PM - 10:00 PM", hours: "Shops/restaurants open till 11:00 PM", address: "Laomendong, Qinhuai District, Nanjing", transport: "Metro Line 1 Sanshanjie Station Exit 3", zone: "Qinhuai" },
            { activity: "Deji Plaza luxury shopping", time: "7:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "18 Zhongshan Rd, Xuanwu District, Nanjing", transport: "Metro Line 1/2 Xinjiekou Station Exit 19", zone: "Xuanwu" }
        ]
    },
    "Chongqing": {
        morning: [
            { activity: "Dazu Rock Carvings", time: "8:00 AM - 12:00 PM", hours: "Open daily 8:30 AM - 6:00 PM", address: "Dazu District, Chongqing", transport: "Bus from Caiyuanba Bus Station", zone: "Dazu" },
            { activity: "Ciqikou Ancient Town", time: "8:00 AM - 11:30 AM", hours: "Town open 24/7, shops 8:00 AM - 10:00 PM", address: "Ciqikou, Shapingba District, Chongqing", transport: "Metro Line 1 Ciqikou Station Exit 2", zone: "Shapingba" },
            { activity: "People's Liberation Monument", time: "9:00 AM - 12:00 PM", hours: "Square open 24/7", address: "Jiefangbei, Yuzhong District, Chongqing", transport: "Metro Line 2 Linjiangmen Station Exit 1B", zone: "Yuzhong" },
            { activity: "Eling Park city views", time: "7:00 AM - 11:00 AM", hours: "Open daily 6:00 AM - 10:00 PM", address: "66 Eling Zheng St, Yuzhong District, Chongqing", transport: "Metro Line 1 Eling Station Exit 2", zone: "Yuzhong" },
            { activity: "Three Gorges Museum", time: "9:00 AM - 12:00 PM", hours: "Open Tue-Sun 9:00 AM - 5:00 PM, closed Mon", address: "236 Renmin Rd, Yuzhong District, Chongqing", transport: "Metro Line 2 Zengjiayan Station Exit 1A", zone: "Yuzhong" },
            { activity: "Hongya Cave morning visit", time: "8:00 AM - 11:00 AM", hours: "Open daily 9:00 AM - 11:00 PM", address: "88 Binjiang Rd, Yuzhong District, Chongqing", transport: "Metro Line 1/6 Xiaoshizi Station Exit 9", zone: "Yuzhong" },
            { activity: "Chaotianmen Square and dock", time: "8:00 AM - 11:00 AM", hours: "Square open 24/7", address: "Yuzhong District, Chongqing", transport: "Metro Line 1/6 Xiaoshizi Station Exit 8", zone: "Yuzhong" }
        ],
        afternoon: [
            { activity: "Chongqing hotpot lunch", time: "12:00 PM - 2:00 PM", hours: "Restaurants open 11:00 AM - 11:00 PM", address: "Various locations, Jiefangbei area popular", transport: "Metro Line 2 Linjiangmen Station", zone: "Yuzhong" },
            { activity: "Yangtze River Cableway", time: "2:00 PM - 4:00 PM", hours: "Open daily 7:00 AM - 10:30 PM", address: "151 Xinhua Rd, Yuzhong District, Chongqing", transport: "Metro Line 1/6 Xiaoshizi Station Exit 5B", zone: "Yuzhong" },
            { activity: "Wulong Karst day trip", time: "1:00 PM - 6:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Wulong District, Chongqing", transport: "High-speed train from Chongqing North Station", zone: "Wulong" },
            { activity: "Yangtze River cruise", time: "2:00 PM - 5:00 PM", hours: "Cruises depart 2:00 PM & 7:30 PM", address: "Chaotianmen Dock, Yuzhong District", transport: "Metro Line 1/6 Xiaoshizi Station Exit 8", zone: "Yuzhong" },
            { activity: "Gele Mountain Forest Park", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Shapingba District, Chongqing", transport: "Bus 210 from Shapingba", zone: "Shapingba" },
            { activity: "Guanyinqiao Pedestrian Street", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Jiangbei District, Chongqing", transport: "Metro Line 3/6 Guanyinqiao Station", zone: "Jiangbei" },
            { activity: "Southern Mountain One Tree viewpoint", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 10:30 PM", address: "Nan'an District, Chongqing", transport: "Metro Line 6 Shangxin St Station then bus", zone: "Nan'an" }
        ],
        evening: [
            { activity: "Hongya Cave night illumination", time: "7:00 PM - 10:00 PM", hours: "Illuminated 6:00 PM - 11:00 PM", address: "88 Binjiang Rd, Yuzhong District, Chongqing", transport: "Metro Line 1/6 Xiaoshizi Station Exit 9", zone: "Yuzhong" },
            { activity: "Jiefangbei nightlife and shopping", time: "7:00 PM - 11:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Jiefangbei, Yuzhong District, Chongqing", transport: "Metro Line 2 Linjiangmen Station Exit 1B", zone: "Yuzhong" },
            { activity: "Nanshan One Tree night views", time: "7:00 PM - 10:00 PM", hours: "Open till 10:30 PM", address: "Nan'an District, Chongqing", transport: "Metro Line 6 Shangxin St Station then bus", zone: "Nan'an" },
            { activity: "Yangtze River night cruise", time: "7:30 PM - 9:30 PM", hours: "Evening cruise departs 7:30 PM", address: "Chaotianmen Dock, Yuzhong District", transport: "Metro Line 1/6 Xiaoshizi Station Exit 8", zone: "Yuzhong" },
            { activity: "Jiangbeizui CBD light show", time: "7:00 PM - 10:00 PM", hours: "Buildings illuminated 7:00 PM - 11:00 PM", address: "Jiangbei District, Chongqing", transport: "Metro Line 6 Dabei Station Exit 2", zone: "Jiangbei" },
            { activity: "Guanyinqiao bar street", time: "8:00 PM - 12:00 AM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Jiangbei District, Chongqing", transport: "Metro Line 3/6 Guanyinqiao Station Exit 5", zone: "Jiangbei" },
            { activity: "Two Rivers Night Cruise", time: "7:30 PM - 9:30 PM", hours: "Cruises depart 7:30 PM & 8:30 PM", address: "Chaotianmen Dock, Yuzhong District", transport: "Metro Line 1/6 Xiaoshizi Station Exit 8", zone: "Yuzhong" }
        ]
    },
    "Kunming": {
        morning: [
            { activity: "Stone Forest (Shilin)", time: "8:00 AM - 12:00 PM", hours: "Open daily 7:00 AM - 6:00 PM", address: "Shilin Yi Autonomous County, Kunming", transport: "Bus from East Bus Station", zone: "Shilin" },
            { activity: "Green Lake Park", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 10:00 PM", address: "67 Cuihu S Rd, Wuhua District, Kunming", transport: "Bus 100 to Green Lake", zone: "Wuhua" },
            { activity: "Western Hills Dragon Gate", time: "8:00 AM - 11:30 AM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Western Hills, Xishan District, Kunming", transport: "Bus 6/51 to Gaoyao", zone: "Xishan" },
            { activity: "Yuantong Temple", time: "8:00 AM - 11:00 AM", hours: "Open daily 8:00 AM - 5:00 PM", address: "30 Yuantong St, Wuhua District, Kunming", transport: "Metro Line 2 Yuantong St Station Exit B", zone: "Wuhua" },
            { activity: "Golden Temple Park", time: "7:30 AM - 11:00 AM", hours: "Open daily 7:30 AM - 6:00 PM", address: "7 Shuangfeng Rd, Panlong District, Kunming", transport: "Bus 10/71 to Jindian", zone: "Panlong" },
            { activity: "Dianchi Lake morning walk", time: "7:00 AM - 11:00 AM", hours: "Lakefront open 24/7", address: "Xishan District, Kunming", transport: "Bus 73 to Dianchi Lake", zone: "Xishan" },
            { activity: "Jiuxiang Caves", time: "8:00 AM - 12:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "Yiliang County, Kunming", transport: "Tourist bus from East Bus Station", zone: "Yiliang" }
        ],
        afternoon: [
            { activity: "Yunnan cuisine lunch at 1910 La Gare", time: "12:00 PM - 2:00 PM", hours: "Open daily 11:00 AM - 10:00 PM", address: "North of Green Lake, Wuhua District", transport: "Bus 100 to Green Lake", zone: "Wuhua" },
            { activity: "Yunnan Nationalities Village", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 5:30 PM", address: "1310 Dianchi Rd, Xishan District, Kunming", transport: "Bus 73/44 to Nationalities Village", zone: "Xishan" },
            { activity: "Kunming City Museum", time: "2:00 PM - 5:00 PM", hours: "Open Tue-Sun 10:00 AM - 5:00 PM, closed Mon", address: "201 Tuodong Rd, Panlong District, Kunming", transport: "Metro Line 1/2 Tangzixiang Station Exit C", zone: "Panlong" },
            { activity: "Daguan Park and pavilion", time: "2:00 PM - 5:00 PM", hours: "Open daily 7:00 AM - 7:00 PM", address: "284 Daguan Rd, Xishan District, Kunming", transport: "Bus 4 to Daguan Park", zone: "Xishan" },
            { activity: "Flowers and Birds Market", time: "2:00 PM - 5:00 PM", hours: "Market open 9:00 AM - 8:00 PM", address: "Shangtong St, Wuhua District, Kunming", transport: "Metro Line 2 Yuantong St Station Exit A", zone: "Wuhua" },
            { activity: "Kunming Old Street exploration", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 10:00 PM", address: "Wenming St, Wuhua District, Kunming", transport: "Metro Line 1/2 Tangzixiang Station", zone: "Wuhua" },
            { activity: "Haigeng Park by Dianchi Lake", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 6:00 PM", address: "Haigeng, Xishan District, Kunming", transport: "Bus 44/73 to Haigeng Park", zone: "Xishan" }
        ],
        evening: [
            { activity: "Green Lake Park evening stroll", time: "6:00 PM - 9:00 PM", hours: "Open till 10:00 PM", address: "67 Cuihu S Rd, Wuhua District, Kunming", transport: "Bus 100 to Green Lake", zone: "Wuhua" },
            { activity: "Nanping Pedestrian Street", time: "7:00 PM - 10:00 PM", hours: "Shops open 10:00 AM - 11:00 PM", address: "Nanping St, Wuhua District, Kunming", transport: "Metro Line 1/2 Nanping St Station", zone: "Wuhua" },
            { activity: "Jinma Biji Historic District night walk", time: "6:00 PM - 10:00 PM", hours: "Shops open till 11:00 PM", address: "Jinbi Rd, Xishan District, Kunming", transport: "Metro Line 3 Jinbi Square Station", zone: "Xishan" },
            { activity: "Kunming Night Market food tour", time: "7:00 PM - 10:00 PM", hours: "Stalls open 6:00 PM - 12:00 AM", address: "Various locations near Nanping St", transport: "Metro Line 1/2 Nanping St Station", zone: "Wuhua" },
            { activity: "Dianchi Lake sunset viewing", time: "6:00 PM - 8:00 PM", hours: "Lakefront accessible 24/7", address: "Dianchi Lake, Xishan District, Kunming", transport: "Bus 73 to Dianchi Lake", zone: "Xishan" },
            { activity: "Wenlin Street bars and cafes", time: "8:00 PM - 12:00 AM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Wenlin St, Wuhua District, Kunming", transport: "Metro Line 2 Yuantong St Station then walk", zone: "Wuhua" },
            { activity: "Kunming Grand Theatre show", time: "7:30 PM - 9:30 PM", hours: "Show times vary", address: "1918 Chunrong St, Guandu District, Kunming", transport: "Metro Line 3 East Bus Station", zone: "Guandu" }
        ]
    },
    "Lijiang": {
        morning: [
            { activity: "Lijiang Old Town sunrise", time: "6:30 AM - 10:00 AM", hours: "Town open 24/7, shops from 8:00 AM", address: "Lijiang Old Town, Gucheng District, Lijiang", transport: "Bus 2/13 to Lijiang Old Town", zone: "Gucheng" },
            { activity: "Black Dragon Pool Park", time: "7:00 AM - 11:00 AM", hours: "Open daily 7:00 AM - 7:00 PM", address: "1 Minzhu Rd, Gucheng District, Lijiang", transport: "Walk from Old Town north gate", zone: "Gucheng" },
            { activity: "Jade Dragon Snow Mountain", time: "7:00 AM - 12:00 PM", hours: "Cable cars 7:30 AM - 4:00 PM", address: "Yulong Naxi Autonomous County, Lijiang", transport: "Tourist bus from Lijiang Bus Station", zone: "Yulong" },
            { activity: "Mu Palace (Wood Mansion)", time: "8:30 AM - 11:30 AM", hours: "Open daily 8:30 AM - 5:30 PM", address: "49 Guangyi Alley, Gucheng District, Lijiang", transport: "Walk within Old Town", zone: "Gucheng" },
            { activity: "Baisha Village and frescoes", time: "8:00 AM - 11:30 AM", hours: "Village open 24/7, frescoes 8:00 AM - 6:00 PM", address: "Baisha Town, Yulong County, Lijiang", transport: "Bus 6 to Baisha", zone: "Yulong" },
            { activity: "Shuhe Ancient Town", time: "8:00 AM - 12:00 PM", hours: "Town open 24/7, shops 8:00 AM - 10:00 PM", address: "Shuhe Town, Gucheng District, Lijiang", transport: "Bus 11 to Shuhe", zone: "Gucheng" },
            { activity: "Lion Hill morning hike", time: "7:00 AM - 10:00 AM", hours: "Park open 6:00 AM - 10:00 PM", address: "Lijiang Old Town, Gucheng District, Lijiang", transport: "Walk from Old Town Square", zone: "Gucheng" }
        ],
        afternoon: [
            { activity: "Naxi cuisine lunch at Naxi Ancient Music Hall", time: "12:00 PM - 2:00 PM", hours: "Restaurant open 11:00 AM - 9:00 PM", address: "Dongdajie, Gucheng District, Lijiang", transport: "Walk within Old Town", zone: "Gucheng" },
            { activity: "Tiger Leaping Gorge day trip", time: "1:00 PM - 6:00 PM", hours: "Gorge accessible 7:00 AM - 6:00 PM", address: "Hutiao Gorge Town, Shangri-La", transport: "Private tour or bus from Lijiang", zone: "Shangri-La" },
            { activity: "Blue Moon Valley", time: "2:00 PM - 5:00 PM", hours: "Open daily 7:00 AM - 6:00 PM", address: "Jade Dragon Snow Mountain area, Yulong County", transport: "Tourist bus with Jade Dragon ticket", zone: "Yulong" },
            { activity: "Dongba Culture Museum", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:30 AM - 5:30 PM", address: "10 Baisha Rd, Gucheng District, Lijiang", transport: "Bus 6 to Baisha then walk", zone: "Gucheng" },
            { activity: "Lijiang Thousand Turtle Mountain", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Qiangui Mountain, Gucheng District, Lijiang", transport: "Bus 11 from Old Town", zone: "Gucheng" },
            { activity: "Lashi Lake horseback riding", time: "2:00 PM - 5:00 PM", hours: "Activities 8:00 AM - 6:00 PM", address: "Lashi Town, Yulong County, Lijiang", transport: "Taxi or tour from Lijiang (30 min)", zone: "Yulong" },
            { activity: "Lijiang Mural exhibition", time: "2:00 PM - 5:00 PM", hours: "Open daily 8:00 AM - 6:00 PM", address: "Baisha Village, Yulong County, Lijiang", transport: "Bus 6 to Baisha", zone: "Yulong" }
        ],
        evening: [
            { activity: "Impression Lijiang show", time: "7:00 PM - 8:30 PM", hours: "Shows 7:00 PM daily (weather permitting)", address: "Jade Dragon Snow Mountain Theater, Yulong County", transport: "Tour bus included with ticket", zone: "Yulong" },
            { activity: "Lijiang Old Town bar street", time: "7:00 PM - 12:00 AM", hours: "Bars open 6:00 PM - 2:00 AM", address: "Xinhua St, Gucheng District, Lijiang", transport: "Walk within Old Town", zone: "Gucheng" },
            { activity: "Naxi Ancient Music performance", time: "8:00 PM - 9:30 PM", hours: "Shows nightly 8:00 PM", address: "Dongdajie, Gucheng District, Lijiang", transport: "Walk within Old Town", zone: "Gucheng" },
            { activity: "Four Square Street evening market", time: "6:00 PM - 10:00 PM", hours: "Market 6:00 PM - 11:00 PM", address: "Sifang St, Gucheng District, Lijiang", transport: "Walk within Old Town", zone: "Gucheng" },
            { activity: "Shuhe Ancient Town night walk", time: "7:00 PM - 10:00 PM", hours: "Illuminated till 11:00 PM", address: "Shuhe Town, Gucheng District, Lijiang", transport: "Bus 11 to Shuhe", zone: "Gucheng" },
            { activity: "Sakura House bar rooftop", time: "8:00 PM - 12:00 AM", hours: "Open 7:00 PM - 2:00 AM", address: "Xinyi St, Gucheng District, Lijiang", transport: "Walk within Old Town", zone: "Gucheng" },
            { activity: "Lion Hill night view", time: "7:00 PM - 9:00 PM", hours: "Park open till 10:00 PM", address: "Lijiang Old Town, Gucheng District, Lijiang", transport: "Walk from Old Town Square", zone: "Gucheng" }
        ]
    }
};

// Generic activities for cities not in database
const genericActivities = {
    morning: [
        { activity: "Visit local museum and art galleries", time: "9:00 AM - 12:00 PM", hours: "Typically open 9:00 AM - 5:00 PM" },
        { activity: "Explore historic city center", time: "8:00 AM - 11:00 AM", hours: "Best visited early morning" },
        { activity: "Morning food market tour", time: "7:00 AM - 10:00 AM", hours: "Markets open 6:00 AM - 12:00 PM" },
        { activity: "Sunrise viewing at scenic spot", time: "6:00 AM - 8:00 AM", hours: "Accessible 24 hours" },
        { activity: "Breakfast at renowned local café", time: "8:00 AM - 10:00 AM", hours: "Cafes open 7:00 AM - 11:00 AM" },
        { activity: "Walking tour of old town", time: "9:00 AM - 12:00 PM", hours: "Tours depart 9:00 AM & 2:00 PM" },
        { activity: "Visit religious monuments", time: "8:00 AM - 11:00 AM", hours: "Usually open 8:00 AM - 6:00 PM" }
    ],
    afternoon: [
        { activity: "Lunch at traditional restaurant", time: "12:00 PM - 2:00 PM", hours: "Most restaurants 11:00 AM - 10:00 PM" },
        { activity: "Shopping in main district", time: "2:00 PM - 5:00 PM", hours: "Shops open 10:00 AM - 8:00 PM" },
        { activity: "Visit cultural landmarks", time: "2:00 PM - 5:00 PM", hours: "Open daily 9:00 AM - 6:00 PM" },
        { activity: "Guided city walking tour", time: "2:00 PM - 5:00 PM", hours: "Tours available 9:00 AM - 5:00 PM" },
        { activity: "Relax at local park or beach", time: "1:00 PM - 5:00 PM", hours: "Open sunrise to sunset" },
        { activity: "Visit modern attractions", time: "2:00 PM - 5:00 PM", hours: "Typically 10:00 AM - 9:00 PM" },
        { activity: "Explore local neighborhoods", time: "2:00 PM - 6:00 PM", hours: "Best in afternoon/evening" }
    ],
    evening: [
        { activity: "Sunset at viewpoint", time: "5:30 PM - 7:00 PM", hours: "Accessible 24 hours" },
        { activity: "Dinner cruise or river tour", time: "7:00 PM - 9:30 PM", hours: "Cruises depart 6:30 PM & 8:00 PM" },
        { activity: "Night market exploration", time: "7:00 PM - 10:00 PM", hours: "Markets 6:00 PM - 11:00 PM" },
        { activity: "Live music or entertainment show", time: "8:00 PM - 10:30 PM", hours: "Shows start 8:00 PM & 10:00 PM" },
        { activity: "Fine dining experience", time: "7:00 PM - 10:00 PM", hours: "Reservations recommended" },
        { activity: "Local bar or pub crawl", time: "8:00 PM - 11:00 PM", hours: "Bars open 6:00 PM - 2:00 AM" },
        { activity: "Evening cultural performance", time: "7:30 PM - 9:30 PM", hours: "Performances nightly 7:30 PM" }
    ]
};

// Hotel Recommendations by City and Budget
const hotelRecommendations = {
    "Kuala Lumpur": {
        budget: [
            { name: "Backhome Kuala Lumpur", zone: "Bukit Bintang", price: "RM 40-70/night", rating: "4.0★", features: ["Hostel style", "Social area", "Near shopping"], address: "30 Jalan Tun HS Lee, 50000 KL", transport: "LRT: Pasar Seni, 5 min walk | Monorail: Maharajalela" },
            { name: "Reggae Mansion KL", zone: "Chinatown", price: "RM 35-60/night", rating: "4.0★", features: ["Party hostel", "Rooftop bar", "Central"], address: "158 Jalan Tun H S Lee, 50000 KL", transport: "LRT: Pasar Seni, 3 min walk | Walking to attractions" },
            { name: "CapsulePod Hotel", zone: "KLCC", price: "RM 50-85/night", rating: "4.0★", features: ["Modern capsules", "Near Petronas", "Budget"], address: "Jalan Ampang, 50450 KL", transport: "LRT: KLCC, 8 min walk | Grab: RM 8-12" }
        ],
        moderate: [
            { name: "Element by Westin", zone: "Bukit Bintang", price: "RM 250-380/night", rating: "4.0★", features: ["Modern design", "Pool", "Shopping area"], address: "Ilham Tower, Jalan Binjai, 50450 KL", transport: "Monorail: Bukit Bintang, 10 min walk | Grab: RM 10-15" },
            { name: "Aloft Kuala Lumpur Sentral", zone: "KL Sentral", price: "RM 280-420/night", rating: "4.5★", features: ["Trendy hotel", "Rooftop bar", "Transit hub"], address: "Jalan Stesen Sentral, 50470 KL", transport: "LRT/KTM: KL Sentral, direct connection | All trains" },
            { name: "DoubleTree by Hilton", zone: "KLCC", price: "RM 320-480/night", rating: "4.5★", features: ["KLCC views", "Pool", "Near Petronas"], address: "Jalan Pinang, 50450 KL", transport: "LRT: KLCC, 5 min walk | Grab: RM 10-15" }
        ],
        luxury: [
            { name: "The Ritz-Carlton KL", zone: "Bukit Bintang", price: "RM 700-1200/night", rating: "5.0★", features: ["Luxury spa", "Fine dining", "Central"], address: "168 Jalan Imbi, 55100 KL", transport: "Monorail: Imbi, direct | Starhill Gallery connection" },
            { name: "Mandarin Oriental KL", zone: "KLCC", price: "RM 800-1400/night", rating: "5.0★", features: ["Petronas views", "Spa", "Butler service"], address: "Kuala Lumpur City Centre, 50088 KL", transport: "LRT: KLCC, direct connection | Shopping mall access" },
            { name: "Grand Hyatt Kuala Lumpur", zone: "KLCC", price: "RM 650-1100/night", rating: "5.0★", features: ["Modern luxury", "Pool", "City views"], address: "12 Jalan Pinang, 50450 KL", transport: "LRT: KLCC, 5 min walk | Grab: RM 12-18" }
        ]
    },
    "Penang": {
        budget: [
            { name: "Ryokan Muntri Boutique Hostel", zone: "Georgetown", price: "RM 40-75/night", rating: "4.5★", features: ["Japanese style", "Clean", "Central"], address: "62 Jalan Muntri, 10200 George Town", transport: "Rapid: CAT bus (free) | Grab: RM 10-15 | Walking to attractions" },
            { name: "Old Penang Guesthouse", zone: "Georgetown", price: "RM 35-65/night", rating: "4.0★", features: ["Heritage building", "Dorms & privates", "Social"], address: "44 Love Lane, 10200 George Town", transport: "Walking area | Rapid: CAT | Grab: RM 8-12 from Komtar" },
            { name: "Carnarvon House", zone: "Georgetown", price: "RM 45-80/night", rating: "4.0★", features: ["Backpacker vibe", "Kitchen", "Central"], address: "38 Lebuh Carnarvon, 10100", transport: "Rapid: CAT bus | Grab: RM 10-15 | Heritage zone" }
        ],
        moderate: [
            { name: "Eastern & Oriental Hotel", zone: "Georgetown", price: "RM 450-700/night", rating: "4.5★", features: ["Colonial heritage", "Seafront", "Spa"], address: "10 Lebuh Farquhar, 10200", transport: "Rapid: CAT | Grab: RM 12-18 | Historic hotel since 1885" },
            { name: "G Hotel Gurney", zone: "Gurney Drive", price: "RM 320-480/night", rating: "4.5★", features: ["Modern luxury", "Rooftop pool", "Mall access"], address: "168A Persiaran Gurney, 10250", transport: "Rapid: 101, 102, 103 | Grab: RM 15-20 | Beach area" },
            { name: "Jen Penang Georgetown", zone: "Georgetown", price: "RM 280-420/night", rating: "4.0★", features: ["Central", "Pool", "UNESCO zone"], address: "Magazine Circus, 10300 George Town", transport: "Rapid: CAT | Grab: RM 10-15 | Walking to attractions" }
        ],
        luxury: [
            { name: "Shangri-La Rasa Sayang Resort", zone: "Batu Ferringhi", price: "RM 800-1400/night", rating: "5.0★", features: ["Beach resort", "Multiple pools", "Garden wing"], address: "Batu Ferringhi Beach, 11100", transport: "Rapid: 101 | Grab: RM 35-45 from Georgetown | Airport shuttle" },
            { name: "The Prestige Hotel", zone: "Georgetown", price: "RM 500-900/night", rating: "5.0★", features: ["Boutique luxury", "Heritage", "Pool"], address: "8 Gat Lebuh Gereja, 10300", transport: "Rapid: CAT | Grab: RM 12-18 | Armenian Street area" },
            { name: "Hard Rock Hotel Penang", zone: "Batu Ferringhi", price: "RM 600-1100/night", rating: "4.5★", features: ["Beach resort", "Rock spa", "Family friendly"], address: "Batu Ferringhi Beach, 11100", transport: "Rapid: 101, 102 | Grab: RM 30-40 | Resort area" }
        ]
    },
    "Langkawi": {
        budget: [
            { name: "Gecko Guesthouse", zone: "Pantai Cenang", price: "RM 50-90/night", rating: "4.0★", features: ["Beach walk", "Budget rooms", "Friendly"], address: "Jalan Pantai Cenang, 07000", transport: "Walking to beach 5 mins | Taxi: RM 25-35 from airport" },
            { name: "Langkawi Backpackers Lodge", zone: "Pantai Cenang", price: "RM 35-70/night", rating: "3.5★", features: ["Dorms & rooms", "Social area", "Tours"], address: "Lot 1363, Pantai Cenang, 07000", transport: "Walking to beach | Taxi: RM 25-30 from airport" },
            { name: "Malibest Resort", zone: "Pantai Cenang", price: "RM 80-140/night", rating: "4.0★", features: ["Pool", "Near beach", "Value"], address: "Pantai Cenang, 07000 Langkawi", transport: "Walking to beach 3 mins | Taxi: RM 25-35 from airport" }
        ],
        moderate: [
            { name: "Meritus Pelangi Beach Resort", zone: "Pantai Cenang", price: "RM 350-550/night", rating: "4.5★", features: ["Beachfront", "Multiple pools", "Family"], address: "Pantai Cenang, 07000 Langkawi", transport: "Beach access | Taxi: RM 30-40 from airport | Resort shuttle" },
            { name: "Berjaya Langkawi Resort", zone: "Burau Bay", price: "RM 320-480/night", rating: "4.0★", features: ["Rainforest setting", "Private beach", "Chalets"], address: "Karong Berkunci 200, Burau Bay, 07000", transport: "Taxi: RM 35-45, 25 mins from airport | Resort shuttle available" },
            { name: "Holiday Villa Beach Resort", zone: "Pantai Tengah", price: "RM 280-420/night", rating: "4.0★", features: ["Beach resort", "Pool", "Restaurant"], address: "Pantai Tengah, 07000 Langkawi", transport: "Beachfront | Taxi: RM 30-40 from airport" }
        ],
        luxury: [
            { name: "The Datai Langkawi", zone: "Datai Bay", price: "RM 1800-3500/night", rating: "5.0★", features: ["Rainforest luxury", "Private beach", "Spa"], address: "Jalan Teluk Datai, 07000", transport: "Taxi: RM 80-100 from airport, 45 mins | Exclusive resort" },
            { name: "Four Seasons Resort Langkawi", zone: "Tanjung Rhu", price: "RM 1500-2800/night", rating: "5.0★", features: ["Beach pavilions", "Spa", "Fine dining"], address: "Jalan Tanjung Rhu, 07000", transport: "Taxi: RM 60-80, 30 mins from airport | Private transfers" },
            { name: "The Ritz-Carlton Langkawi", zone: "Pantai Kok", price: "RM 1200-2200/night", rating: "5.0★", features: ["Beachfront villas", "Spa", "Luxury"], address: "Jalan Pantai Kok, 07000", transport: "Taxi: RM 35-45 from airport | Near Cable Car" }
        ]
    },
    "Malacca": {
        budget: [
            { name: "The Rucksack Caratel", zone: "Jonker Street", price: "RM 45-85/night", rating: "4.0★", features: ["Heritage building", "Dorms & privates", "Central"], address: "108 Jalan Tun Tan Cheng Lock, 75200", transport: "Walking to attractions | Grab: RM 8-12 from bus station" },
            { name: "Discovery Café & Guesthouse", zone: "Jonker Street", price: "RM 40-75/night", rating: "4.0★", features: ["Budget rooms", "Café", "Social"], address: "3 Jalan Bunga Raya, 75200 Melaka", transport: "Walking area | Grab: RM 8-12 | Heritage zone" },
            { name: "Hallmark Hotel Leisure", zone: "Dutch Square", price: "RM 80-140/night", rating: "3.5★", features: ["Budget hotel", "Pool", "Central"], address: "Plaza Mahkota, 75000 Melaka", transport: "Walking to attractions | Grab: RM 10-15" }
        ],
        moderate: [
            { name: "The Pines Melaka", zone: "Jonker Street", price: "RM 280-420/night", rating: "4.5★", features: ["Heritage boutique", "Pool", "Rooftop bar"], address: "68-70 Jalan Tun Tan Cheng Lock, 75200", transport: "Walking area | Grab: RM 8-12 | Night market access" },
            { name: "Ramada Plaza by Wyndham", zone: "Jonker Street", price: "RM 250-380/night", rating: "4.0★", features: ["Pool", "Central", "Good value"], address: "111 Jalan PM 4, Plaza Mahkota, 75000", transport: "Walking to heritage zone | Grab: RM 10-15" },
            { name: "DoubleTree by Hilton", zone: "Melaka Raya", price: "RM 320-480/night", rating: "4.5★", features: ["Modern hotel", "Rooftop pool", "Views"], address: "Jalan Bendahara, 75100 Melaka", transport: "Grab: RM 12-18 to Jonker | Walking to river" }
        ],
        luxury: [
            { name: "Casa del Rio Melaka", zone: "River", price: "RM 600-1000/night", rating: "5.0★", features: ["River views", "Heritage style", "Spa"], address: "88 Jalan Kota Laksamana, 75200", transport: "Grab: RM 10-15 | Walking to Jonker | River cruise nearby" },
            { name: "The Majestic Malacca", zone: "Town Center", price: "RM 700-1200/night", rating: "5.0★", features: ["Colonial luxury", "Spa", "Fine dining"], address: "188 Jalan Bunga Raya, 75100", transport: "Grab: RM 12-18 | Walking to attractions | Historic mansion" },
            { name: "Hatten Hotel Melaka", zone: "Jonker Street", price: "RM 450-800/night", rating: "4.5★", features: ["Sky Tower access", "Modern", "Oceanarium"], address: "Jalan Merdeka, 75000 Melaka", transport: "Walking to heritage zone | Grab: RM 10-15 | Tower views" }
        ]
    },
    "Kota Kinabalu": {
        budget: [
            { name: "Akinabalu Youth Hostel", zone: "City Center", price: "RM 40-80/night", rating: "4.0★", features: ["Budget friendly", "Social area", "Tours"], address: "Lot G15A, Wisma Merdeka, 88000 KK", transport: "Walking to waterfront | Taxi: RM 8-12 | City bus nearby" },
            { name: "North Borneo Cabin", zone: "Gaya Street", price: "RM 50-90/night", rating: "4.0★", features: ["Capsule pods", "Clean", "Central"], address: "Lot 18, Jalan Gaya, 88000 KK", transport: "Walking to Sunday market | Taxi: RM 10-15 | City center" },
            { name: "Lucy's Homestay", zone: "Waterfront", price: "RM 45-85/night", rating: "3.5★", features: ["Backpacker style", "Kitchen", "Sea view"], address: "Jalan Haji Saman, 88000 KK", transport: "Walking to waterfront | Taxi: RM 10-15 | Ferry terminal nearby" }
        ],
        moderate: [
            { name: "Hyatt Centric Kota Kinabalu", zone: "City Center", price: "RM 380-580/night", rating: "4.5★", features: ["Modern hotel", "Rooftop pool", "Sea views"], address: "Jalan Datuk Salleh Sulong, 88000", transport: "Walking to waterfront | Taxi: RM 12-18 | Central location" },
            { name: "Hotel Shangri-La Kota Kinabalu", zone: "Tanjung Aru", price: "RM 420-650/night", rating: "4.5★", features: ["Beach resort", "Multiple pools", "Sunset views"], address: "Tanjung Aru, 88100 KK", transport: "Taxi: RM 15-20, 10 mins from center | Beach access" },
            { name: "Le Meridien Kota Kinabalu", zone: "Waterfront", price: "RM 350-520/night", rating: "4.5★", features: ["Harbor views", "Pool", "Central"], address: "Jalan Tun Fuad Stephens, 88000", transport: "Walking to Filipino Market | Taxi: RM 10-15 | Waterfront" }
        ],
        luxury: [
            { name: "The Magellan Sutera Resort", zone: "Sutera Harbor", price: "RM 600-1100/night", rating: "5.0★", features: ["Resort complex", "Golf", "Marina"], address: "1 Sutera Harbour Blvd, 88100", transport: "Taxi: RM 20-30, 15 mins | Hotel shuttle | Resort area" },
            { name: "Gaya Island Resort", zone: "Gaya Island", price: "RM 1200-2200/night", rating: "5.0★", features: ["Private island", "Spa", "Eco resort"], address: "Malohom Bay, Pulau Gaya, 88000", transport: "Boat: 10 mins from Jesselton Point | Resort transfers | Exclusive" },
            { name: "Shangri-La Rasa Ria Resort", zone: "Pantai Dalit", price: "RM 800-1500/night", rating: "5.0★", features: ["Beach resort", "Nature reserve", "Spa"], address: "Pantai Dalit, Tuaran, 89208", transport: "Taxi: RM 60-80, 45 mins from KK | Resort shuttle available" }
        ]
    },
    "Johor Bahru": {
        budget: [
            { name: "Tune Hotel Danga Bay", zone: "Danga Bay", price: "RM 50-90/night", rating: "3.5★", features: ["Budget chain", "Clean rooms", "Near waterfront"], address: "Jalan Skudai, 80200 JB", transport: "Bus: 222, 223 | Grab: RM 15-22 from JB Sentral | Walking to Danga Bay" },
            { name: "Hotel KSL City", zone: "Taman Abad", price: "RM 65-120/night", rating: "3.5★", features: ["Budget hotel", "Mall attached", "Ice rink access"], address: "33, Jalan Seladang, 80250 JB", transport: "Bus: 207 | Grab: RM 18-25 from JB Sentral | Connected to KSL Mall" },
            { name: "Grand Paragon Hotel", zone: "City Center", price: "RM 80-140/night", rating: "3.5★", features: ["Central location", "Near CIQ", "Budget comfort"], address: "18, Jalan Wong Ah Fook, 80000 JB", transport: "Walking from JB Sentral 10 mins | Bus: 777, CW1 | Near City Square" }
        ],
        moderate: [
            { name: "DoubleTree by Hilton", zone: "City Center", price: "RM 280-450/night", rating: "4.5★", features: ["Rooftop bar", "Heritage area", "Modern rooms"], address: "12, Jalan Ngee Heng, 80000 JB", transport: "Walking from City Square | Grab: RM 8-12 | Near heritage district" },
            { name: "Amari Johor Bahru", zone: "City Center", price: "RM 320-520/night", rating: "4.5★", features: ["Modern hotel", "Rooftop pool", "City views"], address: "Plaza Pelangi, Jalan Kuning, 80000 JB", transport: "Grab: RM 12-18 | Bus: 101 | Near shopping malls" },
            { name: "Renaissance Johor Bahru Hotel", zone: "City Center", price: "RM 350-550/night", rating: "4.5★", features: ["Marriott brand", "Central mall", "Conference hotel"], address: "Jalan Bukit Meldrum, 80300 JB", transport: "Walking from JB Sentral | Bus: 777 | Connected to shopping" }
        ],
        luxury: [
            { name: "Pulai Springs Resort", zone: "Pulai", price: "RM 450-800/night", rating: "5.0★", features: ["Golf resort", "Two courses", "Nature retreat"], address: "20km, Jalan Pontian Lama, 81110 Pulai", transport: "Taxi: RM 40-55, 30 mins from JB | Resort transfers | Golf packages" },
            { name: "Hotel Jen Puteri Harbour", zone: "Nusajaya", price: "RM 380-650/night", rating: "4.5★", features: ["Marina views", "Near LEGOLAND", "Family resort"], address: "Jalan Laksamana 1, Puteri Harbour, 79100", transport: "Grab: RM 45-60 from JB | Near attractions | Family-friendly" },
            { name: "Somerset Medini Nusajaya", zone: "Nusajaya", price: "RM 420-750/night", rating: "4.5★", features: ["Serviced apartments", "Near LEGOLAND", "Mall attached"], address: "Medini Signature, Jalan Medini Utara 4, 79250", transport: "Bus: LM1 | Grab: RM 40-55 | Near theme parks" }
        ]
    },
    "Ipoh": {
        budget: [
            { name: "M Boutique Station 18", zone: "Old Town", price: "RM 60-110/night", rating: "4.0★", features: ["Budget boutique", "Heritage area", "Clean rooms"], address: "2, Persiaran Greentown 3, 30450 Ipoh", transport: "Bus: 33, 35 | Grab: RM 10-15 | Walking to attractions" },
            { name: "Cititel Express Ipoh", zone: "City Center", price: "RM 70-120/night", rating: "3.5★", features: ["Budget chain", "Near station", "Business hotel"], address: "18, Jalan S.P. Seenivasagam, 30000 Ipoh", transport: "Walking from station | Bus: 33 | Central location" },
            { name: "Sun Inns Hotel Ipoh", zone: "Klebang", price: "RM 55-95/night", rating: "3.5★", features: ["Budget chain", "Clean", "Near highway"], address: "Jalan Kuala Kangsar, 31200 Ipoh", transport: "Bus: 66 | Grab: RM 15-20 | Near Lost World" }
        ],
        moderate: [
            { name: "The Banjaran Hotsprings Retreat", zone: "Tambun", price: "RM 1200-2200/night", rating: "5.0★", features: ["Luxury spa", "Hot springs", "Cave villas"], address: "1, Persiaran Lagun Sunway 1, 31150 Ipoh", transport: "Grab: RM 25-35, 30 mins | Resort transfers | Natural hot springs" },
            { name: "Weil Hotel", zone: "City Center", price: "RM 220-380/night", rating: "4.5★", features: ["Modern hotel", "Rooftop bar", "Central location"], address: "292, Jalan Sultan Idris Shah, 30000 Ipoh", transport: "Walking from Old Town | Bus: 33 | Rooftop pool" },
            { name: "The Haven All Suite Resort", zone: "Tambun", price: "RM 350-600/night", rating: "4.5★", features: ["Resort", "Near Lost World", "Family suites"], address: "Jalan Medan Ipoh 1C, 31400 Ipoh", transport: "Bus: 5 | Grab: RM 20-30 | Hot springs access" }
        ],
        luxury: [
            { name: "The Banjaran Hotsprings Retreat", zone: "Tambun", price: "RM 1200-2200/night", rating: "5.0★", features: ["Award-winning spa", "Geothermal caves", "Exclusive retreat"], address: "1, Persiaran Lagun Sunway 1, 31150 Ipoh", transport: "Grab: RM 25-35 | Airport transfers | Ultra-luxury wellness" },
            { name: "WEIL Hotel", zone: "City Center", price: "RM 280-480/night", rating: "4.5★", features: ["Rooftop infinity pool", "Sky bar", "Modern luxury"], address: "292, Jalan Sultan Idris Shah, 30000 Ipoh", transport: "Walking from Old Town | Bus: 33 | City skyline views" },
            { name: "Syeun Hotel", zone: "City Center", price: "RM 250-420/night", rating: "4.0★", features: ["Boutique hotel", "Heritage charm", "Premium rooms"], address: "88, Jalan Sultan Abdul Jalil, 30300 Ipoh", transport: "Bus: 33, 35 | Grab: RM 10-15 | Near Ipoh Parade" }
        ]
    },
    "Kuching": {
        budget: [
            { name: "Abell Hotel", zone: "City Center", price: "RM 65-120/night", rating: "3.5★", features: ["Budget hotel", "Central location", "Near waterfront"], address: "1, Jalan Masjid, 93400 Kuching", transport: "Walking to waterfront 5 mins | Bus: 2A | Near Main Bazaar" },
            { name: "Tune Hotel Kuching", zone: "City Center", price: "RM 50-95/night", rating: "3.5★", features: ["Budget chain", "Clean rooms", "WiFi"], address: "Jalan Borneo, 93100 Kuching", transport: "Bus: 2A, 11 | Grab: RM 8-12 | Walking to attractions" },
            { name: "Harbour View Hotel", zone: "Waterfront", price: "RM 80-140/night", rating: "3.5★", features: ["River views", "Budget comfort", "Central"], address: "Jalan Temple, 93100 Kuching", transport: "Walking along waterfront | Bus: 2A | Near Main Bazaar" }
        ],
        moderate: [
            { name: "Hilton Kuching", zone: "City Center", price: "RM 320-550/night", rating: "4.5★", features: ["International brand", "Rooftop pool", "City center"], address: "Jalan Tunku Abdul Rahman, 93100 Kuching", transport: "Walking to waterfront | Bus: 2A, 11 | Central location" },
            { name: "Pullman Kuching", zone: "City Center", price: "RM 280-480/night", rating: "4.5★", features: ["French brand", "Modern rooms", "Near shopping"], address: "Jalan Mathies, 93100 Kuching", transport: "Bus: 2A | Grab: RM 10-15 | Near Top Spot" },
            { name: "The Ranee Boutique Suites", zone: "Waterfront", price: "RM 350-600/night", rating: "4.5★", features: ["Boutique hotel", "River views", "Heritage charm"], address: "Jalan Tunku Abdul Rahman, 93100 Kuching", transport: "Walking along waterfront | Bus: 2A | Premium location" }
        ],
        luxury: [
            { name: "Damai Beach Resort", zone: "Santubong", price: "RM 450-850/night", rating: "5.0★", features: ["Beach resort", "Rainforest setting", "Golf course"], address: "Teluk Bandung, Santubong, 93762", transport: "Grab: RM 55-70, 1hr from city | Resort transfers | Secluded beach" },
            { name: "The Waterfront Hotel", zone: "Waterfront", price: "RM 380-650/night", rating: "4.5★", features: ["River frontage", "Premium rooms", "Central luxury"], address: "Jalan Tunku Abdul Rahman, 93100 Kuching", transport: "Walking along waterfront | Bus: 2A | Prime location" },
            { name: "Imperial Hotel Kuching", zone: "City Center", price: "RM 320-580/night", rating: "4.5★", features: ["Business hotel", "Conference facilities", "Modern"], address: "Jalan Datuk Tawi Sli, 93450 Kuching", transport: "Bus: 6, 11 | Grab: RM 12-18 | Shopping district" }
        ]
    },
    "Sandakan": {
        budget: [
            { name: "Hotel Sandakan", zone: "City Center", price: "RM 60-110/night", rating: "3.5★", features: ["Budget hotel", "Central location", "Basic comfort"], address: "4th Avenue, Jalan Pelabuhan, 90000", transport: "Walking to waterfront | Taxi: RM 8-12 | Near Central Market" },
            { name: "NAK Hotel", zone: "City Center", price: "RM 75-130/night", rating: "3.5★", features: ["Modern budget", "Clean rooms", "WiFi"], address: "Block 28, 3rd Avenue, 90000 Sandakan", transport: "Walking in town | Taxi: RM 10-15 | Near shopping" },
            { name: "City View Hotel", zone: "City Center", price: "RM 65-120/night", rating: "3.0★", features: ["Budget option", "Central", "No frills"], address: "Lot 1, Block 23, 90000 Sandakan", transport: "Walking to attractions | Taxi: RM 8-12 | Basic amenities" }
        ],
        moderate: [
            { name: "Four Points by Sheraton Sandakan", zone: "Waterfront", price: "RM 280-480/night", rating: "4.5★", features: ["Marriott brand", "Rooftop bar", "Bay views"], address: "Jalan Pelabuhan, 90000 Sandakan", transport: "Walking to waterfront | Taxi: RM 10-15 | Premium location" },
            { name: "Sabah Hotel Sandakan", zone: "City Center", price: "RM 220-380/night", rating: "4.0★", features: ["Established hotel", "Central", "Business facilities"], address: "Km 1, Jalan Utara, 90000 Sandakan", transport: "Walking to town | Taxi: RM 10-15 | Near attractions" },
            { name: "Sepilok Nature Resort", zone: "Sepilok", price: "RM 320-550/night", rating: "4.5★", features: ["Eco resort", "Near orangutans", "Rainforest setting"], address: "Sepilok, 90000 Sandakan", transport: "Bus: 14 | Tour packages | Near wildlife centers" }
        ],
        luxury: [
            { name: "Sepilok Forest Edge Resort", zone: "Sepilok", price: "RM 450-800/night", rating: "4.5★", features: ["Eco luxury", "Rainforest villas", "Wildlife viewing"], address: "Sepilok, 90000 Sandakan", transport: "Tour transfers | Near Orangutan Centre | Exclusive resort" },
            { name: "Kinabatangan Riverside Lodge", zone: "Kinabatangan", price: "RM 550-1000/night", rating: "5.0★", features: ["Wildlife lodge", "River cruises", "Full board"], address: "Kinabatangan River, 90000 Sandakan", transport: "Tour packages only | 2.5hrs from Sandakan | Premium safari experience" },
            { name: "Selingan Turtle Island Resort", zone: "Turtle Islands", price: "RM 600-950/night", rating: "4.5★", features: ["Island resort", "Turtle watching", "Exclusive"], address: "Selingan Island, 90000 Sandakan", transport: "Boat transfers | Package tours | Limited capacity" }
        ]
    },
    "London": {
        budget: [
            { name: "Generator London", zone: "King's Cross", price: "£25-60/night", rating: "4.0★", features: ["Modern hostel", "Bar & café", "Near stations"], address: "37 Tavistock Place, WC1H 9SE", transport: "Tube: King's Cross St Pancras (Northern, Piccadilly, Victoria, Circle, Hammersmith & City, Metropolitan) | Bus: 17, 45, 46, 63, 91, 205, 214" },
            { name: "Safestay Holland Park", zone: "Holland Park", price: "£20-55/night", rating: "4.0★", features: ["Jacobean mansion", "Gardens", "Kitchen"], address: "Holland Walk, Kensington, W8 7QU", transport: "Tube: Holland Park (Central), High Street Kensington (Circle, District) | Bus: 9, 10, 27, 28, 31, 49, 328" },
            { name: "Wombat's City Hostel", zone: "Tower Hill", price: "£22-58/night", rating: "3.5★", features: ["Clean dorms", "Social vibe", "Near Tower"], address: "7 Dock St, Tower Hill, E1 8LL", transport: "Tube: Tower Hill (Circle, District), Aldgate (Circle, Metropolitan) | Bus: 15, 42, 78, 100, 254" }
        ],
        moderate: [
            { name: "The Hoxton Shoreditch", zone: "Shoreditch", price: "£150-250/night", rating: "4.5★", features: ["Trendy design", "Hip area", "Restaurant"], address: "81 Great Eastern St, Shoreditch, EC2A 3HU", transport: "Tube: Old Street (Northern), Shoreditch High Street (Overground) | Bus: 8, 26, 35, 47, 48, 55, 78, 149, 242" },
            { name: "Citizen M Tower of London", zone: "Tower Hill", price: "£140-220/night", rating: "4.5★", features: ["Modern pods", "Rooftop bar", "Tech-savvy"], address: "40 Trinity Square, Tower Hill, EC3N 4DJ", transport: "Tube: Tower Hill (Circle, District), Tower Gateway (DLR) | Bus: 15, 42, 78, 100 | River bus: Tower Pier" },
            { name: "The Zetter Clerkenwell", zone: "Clerkenwell", price: "£160-280/night", rating: "4.5★", features: ["Boutique hotel", "Rooftop studios", "Trendy area"], address: "86-88 Clerkenwell Rd, EC1M 5RJ", transport: "Tube: Farringdon (Circle, Hammersmith & City, Metropolitan, Elizabeth), Barbican (Circle, Hammersmith & City, Metropolitan) | Bus: 55, 243, 274, 341, 476" }
        ],
        luxury: [
            { name: "The Savoy", zone: "Covent Garden", price: "£500-1200/night", rating: "5.0★", features: ["Iconic hotel", "Thames views", "Art Deco"], address: "Strand, London WC2R 0EU", transport: "Tube: Covent Garden (Piccadilly), Charing Cross (Bakerloo, Northern) | Bus: 6, 9, 11, 13, 15, 23, 77A, 91, 176" },
            { name: "Claridge's", zone: "Mayfair", price: "£600-1500/night", rating: "5.0★", features: ["Art Deco luxury", "Afternoon tea", "Michelin dining"], address: "Brook St, Mayfair, W1K 4HR", transport: "Tube: Bond Street (Central, Elizabeth), Oxford Circus (Bakerloo, Central, Victoria) | Bus: 6, 7, 10, 23, 73, 98, 137, 159, 390" },
            { name: "The Langham London", zone: "Marylebone", price: "£450-1000/night", rating: "5.0★", features: ["Historic hotel", "Regent St views", "Palm Court"], address: "1C Portland Place, Regent St, W1B 1JA", transport: "Tube: Oxford Circus (Bakerloo, Central, Victoria) | Bus: 6, 7, 10, 12, 23, 73, 88, 94, 98, 137, 139, 159, 189, 390, 453" }
        ]
    },
    "Paris": {
        budget: [
            { name: "Generator Paris", zone: "10th Arr", price: "€35-70/night", rating: "4.0★", features: ["Trendy hostel", "Bar", "Near Gare du Nord"], address: "9-11 Place du Colonel Fabien, 75010", transport: "Metro: Colonel Fabien (Line 2) | Gare du Nord 10 mins | Bus: 26, 46, 54, 60" },
            { name: "St Christopher's Inn", zone: "Gare du Nord", price: "€30-65/night", rating: "3.5★", features: ["Party hostel", "Bar & club", "Free WiFi"], address: "159 Rue de Crimée, 75019", transport: "Metro: Crimée (Line 7) | Gare du Nord: Bus 54, 26 | Near La Villette" },
            { name: "Mije Hostels", zone: "Le Marais", price: "€40-80/night", rating: "4.0★", features: ["Historic buildings", "Central location", "Breakfast included"], address: "6 Rue de Fourcy, 75004", transport: "Metro: Saint-Paul (Line 1), Pont Marie (Line 7) | Bus: 67, 69, 76, 96" }
        ],
        moderate: [
            { name: "Hotel Henriette", zone: "13th Arr", price: "€140-220/night", rating: "4.5★", features: ["Boutique hotel", "Garden patio", "Near Latin Quarter"], address: "9 Rue des Gobelins, 75013", transport: "Metro: Les Gobelins (Line 7) | Place d'Italie (Lines 5, 6, 7) | Bus: 27, 47, 83, 91" },
            { name: "Hotel Fabric", zone: "11th Arr", price: "€160-260/night", rating: "4.5★", features: ["Industrial chic", "Trendy area", "Boutique style"], address: "31 Rue de la Folie Méricourt, 75011", transport: "Metro: Oberkampf (Lines 5, 9), Saint-Ambroise (Line 9) | Bus: 46, 56, 61, 69" },
            { name: "Hotel Caron de Beaumarchais", zone: "Le Marais", price: "€180-280/night", rating: "4.0★", features: ["18th century charm", "Boutique", "Central"], address: "12 Rue Vieille du Temple, 75004", transport: "Metro: Hôtel de Ville (Lines 1, 11), Saint-Paul (Line 1) | Bus: 29, 69, 76, 96" }
        ],
        luxury: [
            { name: "Hôtel Plaza Athénée", zone: "8th Arr", price: "€800-1800/night", rating: "5.0★", features: ["Iconic luxury", "Eiffel views", "Dior spa"], address: "25 Avenue Montaigne, 75008", transport: "Metro: Alma-Marceau (Line 9), Franklin D. Roosevelt (Lines 1, 9) | Bus: 42, 63, 72, 80, 92" },
            { name: "Le Meurice", zone: "1st Arr", price: "€900-2000/night", rating: "5.0★", features: ["Palace hotel", "Tuileries views", "2-star Michelin"], address: "228 Rue de Rivoli, 75001", transport: "Metro: Tuileries (Line 1), Concorde (Lines 1, 8, 12) | Bus: 24, 72, 94" },
            { name: "Shangri-La Hotel Paris", zone: "16th Arr", price: "€750-1600/night", rating: "5.0★", features: ["Former palace", "Eiffel views", "Michelin dining"], address: "10 Avenue d'Iéna, 75116", transport: "Metro: Iéna (Line 9), Trocadéro (Lines 6, 9) | Bus: 32, 63, 82" }
        ]
    },
    "Singapore": {
        budget: [
            { name: "Hotel 81 Bugis", zone: "Kampong Glam", price: "$45-60/night", rating: "3.5★", features: ["Free WiFi", "24-hour reception", "Near MRT"], address: "31 Middle Rd", transport: "MRT: Bugis, 2 min walk" },
            { name: "Fragrance Hotel Pearl", zone: "Chinatown", price: "$50-70/night", rating: "3.5★", features: ["Clean rooms", "Central location"], address: "38 Mosque St", transport: "MRT: Chinatown, 5 min walk" },
            { name: "Capsule Pod Boutique Hostel", zone: "Chinatown", price: "$25-40/night", rating: "4.0★", features: ["Modern capsules", "Lockers"], address: "18 Mosque St", transport: "MRT: Chinatown, 3 min walk" },
            { name: "The Pod @ Beach Road", zone: "Civic District", price: "$35-55/night", rating: "4.0★", features: ["Capsule hotel", "Common lounge", "Near attractions"], address: "289 Beach Rd", transport: "MRT: Nicoll Highway, 5 min walk" },
            { name: "Adler Hostel", zone: "Little India", price: "$20-35/night", rating: "4.0★", features: ["Budget friendly", "Free breakfast", "Social vibe"], address: "259 Beach Rd", transport: "MRT: Lavender, 3 min walk" },
            { name: "Betel Box Hostel", zone: "Chinatown", price: "$30-45/night", rating: "4.5★", features: ["Colorful design", "Kitchen access", "Walking tours"], address: "200 Joo Chiat Rd", transport: "Bus: 16, 33 to hostel" },
            { name: "Dream Lodge", zone: "Little India", price: "$28-42/night", rating: "3.5★", features: ["Budget rooms", "Near MRT", "24hr check-in"], address: "19 Dunlop St", transport: "MRT: Little India, 2 min walk" },
            { name: "Rucksack Inn @ Lavender", zone: "Kampong Glam", price: "$32-48/night", rating: "4.0★", features: ["Backpacker haven", "Lockers", "Free WiFi"], address: "458 Lavender St", transport: "MRT: Lavender, 8 min walk" }
        ],
        moderate: [
            { name: "Hotel Boss", zone: "Civic District", price: "$90-120/night", rating: "4.0★", features: ["Rooftop pool", "Near attractions"], address: "500 Jalan Sultan", transport: "MRT: Lavender, 5 min walk" },
            { name: "Oasia Hotel Downtown", zone: "CBD", price: "$140-180/night", rating: "4.5★", features: ["Sky terraces", "Gym & pool"], address: "100 Peck Seah St", transport: "MRT: Tanjong Pagar, 3 min" },
            { name: "Park Hotel Clarke Quay", zone: "Clarke Quay", price: "$120-160/night", rating: "4.0★", features: ["River views", "Rooftop pool"], address: "1 Unity St", transport: "MRT: Clarke Quay, direct" },
            { name: "Village Hotel Bugis", zone: "Kampong Glam", price: "$110-145/night", rating: "4.0★", features: ["Rooftop pool", "Family rooms", "Central"], address: "390 Victoria St", transport: "MRT: Bugis, 5 min walk" },
            { name: "Park Regis Singapore", zone: "Clarke Quay", price: "$95-130/night", rating: "4.0★", features: ["River view", "Pool", "Good value"], address: "23 Merchant Rd", transport: "MRT: Clarke Quay, 3 min walk" },
            { name: "Jen Orchardgateway", zone: "Orchard", price: "$135-175/night", rating: "4.5★", features: ["Shopping district", "Rooftop pool", "Modern"], address: "277 Orchard Rd", transport: "MRT: Somerset, direct" },
            { name: "YOTEL Singapore", zone: "Orchard", price: "$125-165/night", rating: "4.0★", features: ["Compact smart rooms", "Tech savvy", "Near shopping"], address: "366 Orchard Rd", transport: "MRT: Orchard, 2 min walk" },
            { name: "Holiday Inn Express Clarke Quay", zone: "Clarke Quay", price: "$100-140/night", rating: "4.0★", features: ["Free breakfast", "River proximity", "Clean"], address: "2 Magazine Rd", transport: "MRT: Clarke Quay, 5 min walk" },
            { name: "Hotel Clover The Arts", zone: "Little India", price: "$85-115/night", rating: "4.0★", features: ["Art themed", "Boutique hotel", "Affordable"], address: "5 Unity St", transport: "MRT: Little India, 8 min walk" }
        ],
        luxury: [
            { name: "Marina Bay Sands", zone: "Marina Bay", price: "$350-600/night", rating: "5.0★", features: ["Infinity pool", "Casino", "Shopping"], address: "10 Bayfront Ave", transport: "MRT: Bayfront, direct" },
            { name: "Raffles Hotel", zone: "Civic District", price: "$600-1000/night", rating: "5.0★", features: ["Historic luxury", "Butler service"], address: "1 Beach Rd", transport: "MRT: City Hall, 5 min walk" },
            { name: "The Ritz-Carlton Millenia", zone: "Marina Bay", price: "$400-700/night", rating: "5.0★", features: ["Marina views", "Spa"], address: "7 Raffles Ave", transport: "MRT: Promenade, 8 min walk" },
            { name: "The Fullerton Hotel", zone: "Marina Bay", price: "$380-650/night", rating: "5.0★", features: ["Heritage building", "Riverside location", "Luxury spa"], address: "1 Fullerton Square", transport: "MRT: Raffles Place, 5 min walk" },
            { name: "Shangri-La Singapore", zone: "Orchard", price: "$320-550/night", rating: "5.0★", features: ["Garden oasis", "Multiple pools", "Fine dining"], address: "22 Orange Grove Rd", transport: "MRT: Orchard, 10 min walk" },
            { name: "Capella Singapore", zone: "Sentosa", price: "$450-800/night", rating: "5.0★", features: ["Island resort", "Private villas", "Michelin dining"], address: "1 The Knolls, Sentosa", transport: "Sentosa Express + shuttle" },
            { name: "The St. Regis Singapore", zone: "Orchard", price: "$400-750/night", rating: "5.0★", features: ["Butler service", "Shopping access", "Luxury"], address: "29 Tanglin Rd", transport: "MRT: Orchard, 12 min walk" },
            { name: "Mandarin Oriental Singapore", zone: "Marina Bay", price: "$380-680/night", rating: "5.0★", features: ["Marina views", "Spa sanctuary", "Fine dining"], address: "5 Raffles Ave", transport: "MRT: Esplanade, 5 min walk" },
            { name: "Four Seasons Hotel", zone: "Orchard", price: "$420-720/night", rating: "5.0★", features: ["Orchard views", "Rooftop pool", "Impeccable service"], address: "190 Orchard Blvd", transport: "MRT: Orchard, 8 min walk" }
        ]
    },
    "Bangkok": {
        budget: [
            { name: "Lub d Bangkok Siam", zone: "Siam", price: "$15-35/night", rating: "4.0★", features: ["Social hostel", "Rooftop bar"], address: "925 Rama 1 Rd", transport: "BTS: National Stadium, 5 min" },
            { name: "The Yard Hostel", zone: "Ari", price: "$20-40/night", rating: "4.5★", features: ["Trendy design", "Cafe"], address: "63/5 Phahonyothin Soi 7", transport: "BTS: Ari, 3 min walk" },
            { name: "Oneday Hostel", zone: "Sukhumvit", price: "$18-35/night", rating: "4.0★", features: ["Modern pods", "Near nightlife"], address: "235 Sukhumvit Soi 26", transport: "BTS: Phrom Phong, 8 min" }
        ],
        moderate: [
            { name: "Eastin Grand Sathorn", zone: "Sathorn", price: "$80-120/night", rating: "4.5★", features: ["Rooftop pool", "BTS connected"], address: "33/1 South Sathorn Rd", transport: "BTS: Surasak, 2 min walk" },
            { name: "Grande Centre Point Ratchadamri", zone: "Siam", price: "$100-150/night", rating: "4.5★", features: ["Central location", "Sky pool"], address: "153/2 Mahatlek Luang 1", transport: "BTS: Ratchadamri, direct" },
            { name: "Ibis Bangkok Riverside", zone: "Riverside", price: "$60-90/night", rating: "4.0★", features: ["River shuttle", "Pool"], address: "27 Charoennakorn Rd", transport: "Free shuttle to BTS" }
        ],
        luxury: [
            { name: "Mandarin Oriental", zone: "Riverside", price: "$350-600/night", rating: "5.0★", features: ["Historic luxury", "River views", "Spa"], address: "48 Oriental Ave", transport: "Hotel shuttle to BTS" },
            { name: "The Siam Hotel", zone: "Riverside", price: "$400-700/night", rating: "5.0★", features: ["Art deco", "Private villas"], address: "3/2 Khao Rd", transport: "Private boat shuttle" },
            { name: "Rosewood Bangkok", zone: "Silom", price: "$300-550/night", rating: "5.0★", features: ["Modern luxury", "Rooftop bar"], address: "1041/38 Ploenchit Rd", transport: "BTS: Phloen Chit, 5 min" }
        ]
    },
    "Tokyo": {
        budget: [
            { name: "Khaosan Tokyo Origami", zone: "Asakusa", price: "$25-45/night", rating: "4.0★", features: ["Japanese style", "Near temples"], address: "2-4-8 Kuramae, Taito-ku", transport: "Toei: Kuramae, 2 min" },
            { name: "Book and Bed Tokyo", zone: "Shinjuku", price: "$35-60/night", rating: "4.5★", features: ["Bookstore concept", "Cozy pods"], address: "1-17-7 Nishi-Shinjuku", transport: "JR: Shinjuku, 8 min walk" },
            { name: "Grids Tokyo Akihabara", zone: "Akihabara", price: "$40-70/night", rating: "4.0★", features: ["Modern design", "Lounge"], address: "2-13-23 Sotokanda", transport: "JR: Akihabara, 5 min walk" }
        ],
        moderate: [
            { name: "Hotel Gracery Shinjuku", zone: "Shinjuku", price: "$120-180/night", rating: "4.0★", features: ["Godzilla view", "Central"], address: "1-19-1 Kabukicho", transport: "JR: Shinjuku, 5 min walk" },
            { name: "Mitsui Garden Ginza Premier", zone: "Ginza", price: "$150-220/night", rating: "4.5★", features: ["Onsen bath", "Shopping access"], address: "8-13-1 Ginza", transport: "Metro: Ginza, 3 min walk" },
            { name: "Hotel Ryumeikan", zone: "Tokyo Station", price: "$100-160/night", rating: "4.0★", features: ["Business hotel", "Great location"], address: "1-3-22 Yaesu", transport: "JR: Tokyo Station, 3 min" }
        ],
        luxury: [
            { name: "The Peninsula Tokyo", zone: "Marunouchi", price: "$500-900/night", rating: "5.0★", features: ["Palace views", "Michelin dining"], address: "1-8-1 Yurakucho", transport: "Metro: Hibiya, direct" },
            { name: "Aman Tokyo", zone: "Otemachi", price: "$700-1200/night", rating: "5.0★", features: ["Minimalist luxury", "Spa"], address: "1-5-6 Otemachi", transport: "Metro: Otemachi, direct" },
            { name: "Park Hyatt Tokyo", zone: "Shinjuku", price: "$400-750/night", rating: "5.0★", features: ["Lost in Translation hotel"], address: "3-7-1-2 Nishi Shinjuku", transport: "Metro: Shinjuku, 12 min" }
        ]
    },
    "Kyoto": {
        budget: [
            { name: "Len Kyoto Kawaramachi", zone: "Kawaramachi", price: "$30-55/night", rating: "4.0★", features: ["Modern hostel", "Social lounge", "Central"], address: "23 Nakanocho, Higashinotoin, Shijo-agaru, Shimogyo-ku", transport: "Hankyu: Kawaramachi Station, 3 min walk" },
            { name: "Piece Hostel Sanjo", zone: "Sanjo", price: "$25-50/night", rating: "4.5★", features: ["Renovated machiya", "Café", "Cultural events"], address: "565-7 Nabeyacho, Nakagyo-ku", transport: "Subway Tozai Line: Kyoto Shiyakusho-mae Station, 2 min walk" },
            { name: "K's House Kyoto", zone: "Kyoto Station", price: "$28-48/night", rating: "4.0★", features: ["Backpacker friendly", "Rooftop terrace", "Near station"], address: "418 Nanbacho, Matsubara-agaru, Dotemachi-dori, Shimogyo-ku", transport: "JR Kyoto Station (Karasuma Exit), 10 min walk | Bus: 205 to Shichijo-Omiya" }
        ],
        moderate: [
            { name: "Hotel Resol Trinity Kyoto", zone: "Kawaramachi", price: "$110-170/night", rating: "4.0★", features: ["Public bath", "Breakfast", "Shopping area"], address: "284-1 Daikokucho, Nakagyo-ku", transport: "Hankyu: Kawaramachi Station, 5 min walk | Subway: Karasuma Station" },
            { name: "Mitsui Garden Hotel Kyoto Sanjo", zone: "Sanjo", price: "$130-200/night", rating: "4.5★", features: ["Public onsen", "Modern design", "Central"], address: "292 Naramono-cho, Nakagyo-ku", transport: "Subway Tozai Line: Kyoto Shiyakusho-mae Station (Exit 4), 1 min walk" },
            { name: "Hotel Gran Ms Kyoto", zone: "Kyoto Station", price: "$95-150/night", rating: "4.0★", features: ["Large rooms", "Public bath", "Near station"], address: "Higashino Toin-dori, Shichijo-sagaru, Shimogyo-ku", transport: "JR Kyoto Station (Karasuma Central Exit), 5 min walk" }
        ],
        luxury: [
            { name: "Ritz-Carlton Kyoto", zone: "Kamogawa", price: "$600-1100/night", rating: "5.0★", features: ["River views", "Spa", "Michelin dining"], address: "Kamogawa Nijo-Ohashi Hotori, Nakagyo-ku", transport: "Subway Tozai Line: Kyoto Shiyakusho-mae Station (Exit 2), 3 min walk" },
            { name: "Four Seasons Kyoto", zone: "Higashiyama", price: "$700-1300/night", rating: "5.0★", features: ["Temple garden", "Onsen", "Historic setting"], address: "445-3 Myohoin Maekawa-cho, Higashiyama-ku", transport: "Keihan Line: Shichijo Station, 10 min walk | Taxi: ¥1,500 from Kyoto Station" },
            { name: "Suiran, Luxury Collection Hotel", zone: "Arashiyama", price: "$500-900/night", rating: "5.0★", features: ["River location", "Private onsen", "Serene setting"], address: "12 Sagatenryuji Manobaba-cho, Ukyo-ku", transport: "JR Sagano Line: Saga-Arashiyama Station, 15 min walk | Taxi: ¥2,500 from Kyoto Station" }
        ]
    },
    "Osaka": {
        budget: [
            { name: "J-Hoppers Osaka Universal", zone: "Universal City", price: "$22-42/night", rating: "4.0★", features: ["Near USJ", "Social atmosphere", "Kitchen"], address: "2-2-9 Shimaya, Konohana-ku", transport: "JR Yumesaki Line: Universal City Station, 5 min walk" },
            { name: "Hostel 64 Osaka", zone: "Namba", price: "$25-45/night", rating: "4.5★", features: ["Design hostel", "Café bar", "Dotonbori nearby"], address: "2-4-8 Nipponbashi, Naniwa-ku", transport: "Subway Sakaisuji Line: Nippombashi Station (Exit 6), 2 min walk" },
            { name: "Capsule Ryokan Kyoto", zone: "Umeda", price: "$30-55/night", rating: "4.0★", features: ["Modern capsules", "Lounge", "Showers"], address: "1-10-15 Shibata, Kita-ku", transport: "JR Osaka Station (East Exit), 8 min walk | Subway: Higashi-Umeda Station" }
        ],
        moderate: [
            { name: "Hotel Monterey Grasmere Osaka", zone: "Namba", price: "$95-150/night", rating: "4.0★", features: ["English manor theme", "Breakfast", "Shopping access"], address: "2-2-9 Nanbanaka, Naniwa-ku", transport: "Subway Midosuji Line: Namba Station (Exit 13), 3 min walk | Nankai/Kintetsu Namba" },
            { name: "Daiwa Roynet Hotel Osaka-Kitahama", zone: "Kitahama", price: "$110-170/night", rating: "4.5★", features: ["Business hotel", "Spacious rooms", "Convenient"], address: "2-2-8 Imabashi, Chuo-ku", transport: "Subway Sakaisuji Line: Kitahama Station (Exit 19), 1 min walk" },
            { name: "Cross Hotel Osaka", zone: "Dotonbori", price: "$120-190/night", rating: "4.5★", features: ["Stylish design", "Rooftop bar", "Namba heart"], address: "2-5-15 Nishishinsaibashi, Chuo-ku", transport: "Subway Midosuji Line: Namba Station (Exit 25), 5 min walk" }
        ],
        luxury: [
            { name: "Conrad Osaka", zone: "Nakanoshima", price: "$350-650/night", rating: "5.0★", features: ["Modern luxury", "River views", "Spa"], address: "3-2-4 Nakanoshima, Kita-ku", transport: "Keihan Nakanoshima Line: Watanabebashi Station (Exit 2), 3 min walk" },
            { name: "The St. Regis Osaka", zone: "Honmachi", price: "$400-750/night", rating: "5.0★", features: ["Butler service", "Fine dining", "Central business"], address: "3-6-12 Honmachi, Chuo-ku", transport: "Subway Midosuji Line: Honmachi Station (Exit 1), direct connection" },
            { name: "InterContinental Osaka", zone: "Umeda", price: "$300-600/night", rating: "5.0★", features: ["Tower hotel", "City views", "Club lounge"], address: "3-60 Ofukacho, Kita-ku", transport: "JR Osaka Station (Sakurabashi Exit), 5 min walk | Subway: Higashi-Umeda" }
        ]
    },
    "Hokkaido": {
        budget: [
            { name: "Ten to Ten Sapporo Station", zone: "Sapporo Station", price: "$28-50/night", rating: "4.0★", features: ["Modern hostel", "Capsule rooms", "Near station"], address: "Kita 7-jo Nishi 1-chome, Kita-ku, Sapporo", transport: "JR Sapporo Station (North Exit), 5 min walk | Subway Namboku Line: Sapporo" },
            { name: "Sapporo House YH", zone: "Susukino", price: "$22-42/night", rating: "4.0★", features: ["Friendly hostel", "Kitchen", "Social"], address: "Minami 6-jo Nishi 6-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Susukino Station (Exit 3), 5 min walk" },
            { name: "Waya Hakodate", zone: "Hakodate", price: "$25-45/night", rating: "4.5★", features: ["Renovated house", "Breakfast included", "Cozy"], address: "8-3 Suehirocho, Hakodate", transport: "Tram: Jujigai Station, 5 min walk | 10 min from JR Hakodate" }
        ],
        moderate: [
            { name: "Hotel Mystays Sapporo Aspen", zone: "Odori", price: "$85-140/night", rating: "4.0★", features: ["Central location", "Large rooms", "Public bath"], address: "Minami 9-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Nakajima-koen Station (Exit 1), 5 min walk" },
            { name: "Mercure Sapporo", zone: "Susukino", price: "$100-160/night", rating: "4.0★", features: ["French style", "Nightlife area", "Breakfast"], address: "Minami 4-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Susukino Station (Exit 3), 2 min walk" },
            { name: "La Vista Hakodate Bay", zone: "Hakodate Bay", price: "$130-220/night", rating: "4.5★", features: ["Bay views", "Onsen", "Breakfast buffet"], address: "12-6 Toyokawacho, Hakodate", transport: "Tram: Jujigai Station, 2 min walk | JR Hakodate Station, 15 min walk" }
        ],
        luxury: [
            { name: "JR Tower Hotel Nikko Sapporo", zone: "Sapporo Station", price: "$250-450/night", rating: "5.0★", features: ["Above station", "City views", "Sky spa"], address: "Kita 5-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "JR Sapporo Station (direct connection) | Subway: Sapporo Station" },
            { name: "Sapporo Grand Hotel", zone: "Odori", price: "$200-380/night", rating: "5.0★", features: ["Historic luxury", "Multiple restaurants", "Central"], address: "Kita 1-jo Nishi 4-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Odori Station (Exit 9), 3 min walk" },
            { name: "Hakodate Yunokawa Onsen Heiseikan Kaiyotei", zone: "Yunokawa Onsen", price: "$350-650/night", rating: "5.0★", features: ["Ocean view onsen", "Kaiseki", "Traditional ryokan"], address: "3-1-17 Yunokawa-cho, Hakodate", transport: "Tram: Yunokawa Onsen Station, 5 min walk | 20 min from JR Hakodate" }
        ]
    },
    "Hiroshima": {
        budget: [
            { name: "Hiroshima Hana Hostel", zone: "Peace Memorial", price: "$20-40/night", rating: "4.0★", features: ["Near Peace Park", "Social vibe", "Clean"], address: "1-8 Dobashi-cho, Naka-ku, Hiroshima", transport: "Tram: Line 2, 6 to Dobashi, 2 min walk | 15 min from Hiroshima Station" },
            { name: "J-Hoppers Hiroshima", zone: "Central Hiroshima", price: "$25-45/night", rating: "4.5★", features: ["Friendly staff", "Kitchen", "Tours"], address: "1-24 Noboricho, Naka-ku, Hiroshima", transport: "Tram: Line 1, 2, 6 to Hatchobori, 5 min walk" },
            { name: "Capsule Hotel Cube Hiroshima", zone: "Hatchobori", price: "$28-50/night", rating: "4.0★", features: ["Modern capsules", "Sauna", "Lounge"], address: "7-7 Hatchobori, Naka-ku, Hiroshima", transport: "Tram: Line 1, 2, 6 to Hatchobori Station, 1 min walk" }
        ],
        moderate: [
            { name: "RIHGA Royal Hotel Hiroshima", zone: "Hiroshima Station", price: "$110-180/night", rating: "4.5★", features: ["Station connection", "City views", "Multiple restaurants"], address: "6-78 Motomachi, Naka-ku, Hiroshima", transport: "JR Hiroshima Station (South Exit), direct connection" },
            { name: "Mitsui Garden Hotel Hiroshima", zone: "Hatchobori", price: "$95-160/night", rating: "4.0★", features: ["Public bath", "Shopping street", "Breakfast"], address: "9-12 Nakamachi, Naka-ku, Hiroshima", transport: "Tram: Line 1, 2, 6 to Hatchobori Station, 3 min walk" },
            { name: "Iwaso Ryokan (Miyajima)", zone: "Miyajima Island", price: "$180-350/night", rating: "4.5★", features: ["Historic ryokan", "Kaiseki meals", "Nature setting"], address: "Miyajima-cho, Hatsukaichi, Hiroshima", transport: "Ferry to Miyajima, then 15 min walk or shuttle from pier" }
        ],
        luxury: [
            { name: "Sheraton Grand Hiroshima Hotel", zone: "Hiroshima Station", price: "$200-380/night", rating: "5.0★", features: ["Connected to station", "Club lounge", "Modern"], address: "12-1 Wakakusacho, Higashi-ku, Hiroshima", transport: "JR Hiroshima Station (Shinkansen Exit), direct connection" },
            { name: "Hotel Granvia Hiroshima", zone: "Hiroshima Station", price: "$180-340/night", rating: "4.5★", features: ["Above station", "Convenient", "Sky views"], address: "1-5 Matsubaracho, Minami-ku, Hiroshima", transport: "JR Hiroshima Station (direct access)" },
            { name: "Miyajima Grand Hotel Arimoto", zone: "Miyajima Island", price: "$400-800/night", rating: "5.0★", features: ["Beachfront", "Onsen", "Itsukushima views"], address: "364 Miyajima-cho, Hatsukaichi, Hiroshima", transport: "Ferry to Miyajima, then 15 min walk or free shuttle from pier" }
        ]
    },
    "Nara": {
        budget: [
            { name: "Guesthouse Nara Komachi", zone: "Naramachi", price: "$22-40/night", rating: "4.5★", features: ["Traditional house", "Kitchen", "Cultural area"], address: "29 Wakidocho, Nara", transport: "Kintetsu Nara Station (Exit 2), 15 min walk | JR Nara Station, 12 min walk" },
            { name: "Nara Backpackers", zone: "Central Nara", price: "$18-35/night", rating: "4.0★", features: ["Budget friendly", "Social lounge", "Near park"], address: "4 Kitamikadocho, Nara", transport: "Kintetsu Nara Station (Exit 1), 10 min walk | JR Nara Station, 20 min walk" },
            { name: "Guesthouse 3F", zone: "Naramachi", price: "$25-45/night", rating: "4.5★", features: ["Machiya style", "Cozy rooms", "Breakfast"], address: "15 Shikamachicho, Nara", transport: "Kintetsu Nara Station, 12 min walk | JR Nara Station, 8 min walk" }
        ],
        moderate: [
            { name: "Hotel Nikko Nara", zone: "JR Nara Station", price: "$100-170/night", rating: "4.5★", features: ["Above station", "City views", "Convenient"], address: "8-1 Sanjooji 1-chome, Nara", transport: "JR Nara Station (West Exit), direct connection" },
            { name: "Nara Hotel", zone: "Nara Park", price: "$150-280/night", rating: "4.5★", features: ["Historic building", "Classic elegance", "Park views"], address: "1096 Takabatakecho, Nara", transport: "Kintetsu Nara Station, 15 min uphill walk | City Loop Bus to Nara Hotel" },
            { name: "Daiwa Roynet Hotel Nara", zone: "Central Nara", price: "$85-145/night", rating: "4.0★", features: ["Modern business hotel", "Near shopping", "Clean"], address: "1-1 Higashimukikitamachi, Nara", transport: "Kintetsu Nara Station (Exit 6), 1 min walk | JR Nara Station, 12 min walk" }
        ],
        luxury: [
            { name: "JW Marriott Hotel Nara", zone: "Nara Park", price: "$350-650/night", rating: "5.0★", features: ["Modern luxury", "Spa", "Park location"], address: "1-1 Kasuganocho, Nara", transport: "Kintetsu Nara Station, 10 min walk | City Loop Bus to Kasuga Taisha-mae" },
            { name: "Ryokan Seikanso", zone: "Naramachi", price: "$250-500/night", rating: "5.0★", features: ["Traditional ryokan", "Kaiseki dining", "Private gardens"], address: "29 Higashikitsujicho, Nara", transport: "Kintetsu Nara Station, 10 min walk | JR Nara Station, 8 min walk" },
            { name: "Tsukihitei", zone: "Takabatake", price: "$400-800/night", rating: "5.0★", features: ["Exclusive ryokan", "Exquisite cuisine", "Tranquil setting"], address: "158 Kasuganocho, Nara", transport: "Kintetsu Nara Station, 15 min walk | Taxi: ¥1,200 from station" }
        ]
    },
    "Fukuoka": {
        budget: [
            { name: "With The Style Fukuoka", zone: "Hakata Station", price: "$25-50/night", rating: "4.5★", features: ["Design hostel", "Social area", "Near station"], address: "3-3-14 Hakataeki Higashi, Hakata-ku, Fukuoka", transport: "JR Hakata Station (Chikushi Exit), 3 min walk | Subway: Hakata Station" },
            { name: "Hakata Nakasu Washington Hotel Plaza", zone: "Nakasu", price: "$50-85/night", rating: "4.0★", features: ["Budget hotel", "Entertainment area", "River views"], address: "2-8-28 Nakasu, Hakata-ku, Fukuoka", transport: "Subway Kuko Line: Nakasu-Kawabata Station (Exit 5), 3 min walk" },
            { name: "Fukuoka Guesthouse HIVE", zone: "Tenjin", price: "$22-42/night", rating: "4.0★", features: ["Backpacker hostel", "Kitchen", "Friendly"], address: "1-4-29 Daimyo, Chuo-ku, Fukuoka", transport: "Subway Kuko Line: Tenjin Station (Exit 4), 7 min walk" }
        ],
        moderate: [
            { name: "Hotel Okura Fukuoka", zone: "Hakata Riverain", price: "$130-200/night", rating: "4.5★", features: ["Business hotel", "River location", "Multiple restaurants"], address: "1-3-3 Shimokawabata-machi, Hakata-ku, Fukuoka", transport: "Subway Kuko Line: Nakasu-Kawabata Station (Exit 6), 2 min walk" },
            { name: "Nishitetsu Hotel Croom Hakata", zone: "Hakata Station", price: "$95-160/night", rating: "4.0★", features: ["Modern design", "Station proximity", "Public bath"], address: "1-17-6 Hakataeki Higashi, Hakata-ku, Fukuoka", transport: "JR Hakata Station (Chikushi Exit), 5 min walk | Subway: Hakata Station" },
            { name: "Dukes Hotel Nakasu", zone: "Nakasu", price: "$110-180/night", rating: "4.5★", features: ["Stylish rooms", "Bar lounge", "Entertainment district"], address: "5-3-8 Nakasu, Hakata-ku, Fukuoka", transport: "Subway Kuko Line: Nakasu-Kawabata Station (Exit 1), 3 min walk" }
        ],
        luxury: [
            { name: "Grand Hyatt Fukuoka", zone: "Canal City", price: "$300-550/night", rating: "5.0★", features: ["Canal City location", "Luxury shopping", "Spa"], address: "1-2-82 Sumiyoshi, Hakata-ku, Fukuoka", transport: "Subway Kuko Line: Gion Station (Exit 5), 10 min walk | Taxi: ¥800 from Hakata" },
            { name: "Hilton Fukuoka Sea Hawk", zone: "Momochi Seaside", price: "$250-480/night", rating: "5.0★", features: ["Bay views", "Resort atmosphere", "Multiple pools"], address: "2-2-3 Jigyohama, Chuo-ku, Fukuoka", transport: "Subway Kuko Line to Tojinmachi, then bus | Taxi: ¥2,500 from Hakata Station" },
            { name: "The Luigans Spa & Resort", zone: "Uminonakamichi", price: "$350-700/night", rating: "5.0★", features: ["Beach resort", "Spa", "Ocean views"], address: "18-25 Saitozaki, Higashi-ku, Fukuoka", transport: "JR Kashii Line to Uminonakamichi Station, then shuttle | Taxi: ¥5,000 from Hakata" }
        ]
    },
    "Yokohama": {
        budget: [
            { name: "Hostel Zen", zone: "Yokohama Station", price: "$28-50/night", rating: "4.0★", features: ["Modern hostel", "Social lounge", "Near station"], address: "2-13-9 Tsuruyacho, Kanagawa-ku, Yokohama", transport: "JR Yokohama Station (East Exit), 5 min walk | Keikyu: Kanagawa Station" },
            { name: "Yokohama Hostel Village", zone: "Kannai", price: "$22-42/night", rating: "4.5★", features: ["Renovated building", "Kitchen", "Cultural area"], address: "5-65 Sumiyoshi-cho, Naka-ku, Yokohama", transport: "JR Negishi Line: Kannai Station (Exit 5), 5 min walk | Minato Mirai Line" },
            { name: "Capsule Inn Yokohama Sauna & Capsule", zone: "Yokohama Station", price: "$30-55/night", rating: "4.0★", features: ["Men only", "Sauna", "Massage chairs"], address: "2-7-1 Kitasaiwai, Nishi-ku, Yokohama", transport: "JR Yokohama Station (West Exit), 5 min walk" }
        ],
        moderate: [
            { name: "Hotel Edit Yokohama", zone: "Sakuragicho", price: "$95-160/night", rating: "4.5★", features: ["Design hotel", "Bay views", "Waterfront"], address: "6-78-1 Sumiyoshi-cho, Naka-ku, Yokohama", transport: "JR Negishi Line: Sakuragicho Station (Exit 5), 1 min walk" },
            { name: "Hotel New Grand", zone: "Yamashita Park", price: "$150-280/night", rating: "4.5★", features: ["Historic hotel", "Classic elegance", "Waterfront location"], address: "10 Yamashita-cho, Naka-ku, Yokohama", transport: "Minato Mirai Line: Motomachi-Chukagai Station (Exit 1), 3 min walk" },
            { name: "Navios Yokohama", zone: "Sakuragicho", price: "$110-180/night", rating: "4.0★", features: ["Nautical theme", "Bay views", "Public bath"], address: "2-1-1 Shinko, Naka-ku, Yokohama", transport: "JR Sakuragicho Station (East Exit), 10 min walk | Minato Mirai Line" }
        ],
        luxury: [
            { name: "InterContinental Yokohama Grand", zone: "Minato Mirai", price: "$280-520/night", rating: "5.0★", features: ["Waterfront luxury", "Bay views", "Fine dining"], address: "1-1-1 Minatomirai, Nishi-ku, Yokohama", transport: "Minato Mirai Line: Minatomirai Station (direct connection)" },
            { name: "The Yokohama Bay Hotel Tokyu", zone: "Minato Mirai", price: "$240-450/night", rating: "5.0★", features: ["Tower hotel", "Sky views", "Multiple restaurants"], address: "2-3-7 Minatomirai, Nishi-ku, Yokohama", transport: "Minato Mirai Line: Minatomirai Station (Exit 4), 1 min walk" },
            { name: "Royal Park Hotel Yokohama", zone: "Minato Mirai", price: "$300-580/night", rating: "5.0★", features: ["Landmark Tower", "Sky-high views", "Club lounge"], address: "2-2-1-3 Minatomirai, Nishi-ku, Yokohama", transport: "Minato Mirai Line: Minatomirai Station (direct connection to tower)" }
        ]
    },
    "Sapporo": {
        budget: [
            { name: "Ten to Ten Sapporo Station", zone: "Sapporo Station", price: "$28-50/night", rating: "4.0★", features: ["Modern hostel", "Capsule rooms", "Near station"], address: "Kita 7-jo Nishi 1-chome, Kita-ku, Sapporo", transport: "JR Sapporo Station (North Exit), 5 min walk | Subway Namboku Line: Sapporo" },
            { name: "Sapporo House YH", zone: "Susukino", price: "$22-42/night", rating: "4.0★", features: ["Friendly hostel", "Kitchen", "Social"], address: "Minami 6-jo Nishi 6-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Susukino Station (Exit 3), 5 min walk" },
            { name: "Capsule Hotel Cen", zone: "Susukino", price: "$30-55/night", rating: "4.0★", features: ["Men only", "Sauna", "Central nightlife"], address: "Minami 4-jo Nishi 5-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Susukino Station (Exit 2), 1 min walk" }
        ],
        moderate: [
            { name: "Hotel Mystays Sapporo Aspen", zone: "Odori", price: "$85-140/night", rating: "4.0★", features: ["Central location", "Large rooms", "Public bath"], address: "Minami 9-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Nakajima-koen Station (Exit 1), 5 min walk" },
            { name: "Mercure Sapporo", zone: "Susukino", price: "$100-160/night", rating: "4.0★", features: ["French style", "Nightlife area", "Breakfast"], address: "Minami 4-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Susukino Station (Exit 3), 2 min walk" },
            { name: "Cross Hotel Sapporo", zone: "Sapporo Station", price: "$120-190/night", rating: "4.5★", features: ["Modern design", "Connected to station", "Stylish"], address: "Kita 2-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "JR Sapporo Station (South Exit), 3 min walk | Subway: Sapporo Station" }
        ],
        luxury: [
            { name: "JR Tower Hotel Nikko Sapporo", zone: "Sapporo Station", price: "$250-450/night", rating: "5.0★", features: ["Above station", "City views", "Sky spa"], address: "Kita 5-jo Nishi 2-chome, Chuo-ku, Sapporo", transport: "JR Sapporo Station (direct connection) | Subway: Sapporo Station" },
            { name: "Sapporo Grand Hotel", zone: "Odori", price: "$200-380/night", rating: "5.0★", features: ["Historic luxury", "Multiple restaurants", "Central"], address: "Kita 1-jo Nishi 4-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Odori Station (Exit 9), 3 min walk" },
            { name: "Sapporo Park Hotel", zone: "Nakajima Park", price: "$180-340/night", rating: "5.0★", features: ["Park views", "Tranquil setting", "Quality service"], address: "Minami 10-jo Nishi 3-chome, Chuo-ku, Sapporo", transport: "Subway Namboku Line: Nakajima-koen Station (Exit 1), 3 min walk" }
        ]
    },
    "Kobe": {
        budget: [
            { name: "Kobe Sannomiya Union Hotel", zone: "Sannomiya", price: "$30-55/night", rating: "4.0★", features: ["Budget hotel", "Near station", "Basic amenities"], address: "1-1-1 Kumoi-dori, Chuo-ku, Kobe", transport: "JR/Hankyu/Hanshin Sannomiya Station (North Exit), 5 min walk" },
            { name: "Kobe Port Tower Hotel Nagomi", zone: "Harborland", price: "$35-60/night", rating: "4.0★", features: ["Port area", "Views", "Affordable"], address: "5-6-3 Hatobacho, Chuo-ku, Kobe", transport: "JR Kobe Station (South Exit), 10 min walk | City Loop Bus to Port Tower-mae" },
            { name: "Capsule Hotel & Sauna Wellbe", zone: "Sannomiya", price: "$28-50/night", rating: "4.0★", features: ["Men only", "Sauna", "Massage"], address: "1-20-1 Isogami-dori, Chuo-ku, Kobe", transport: "JR/Hankyu/Hanshin Sannomiya Station (South Exit), 5 min walk" }
        ],
        moderate: [
            { name: "Hotel Piena Kobe", zone: "Sannomiya", price: "$90-150/night", rating: "4.5★", features: ["Italian design", "Restaurant", "Convenient"], address: "2-11-5 Shimoyamate-dori, Chuo-ku, Kobe", transport: "JR/Hankyu/Hanshin Sannomiya Station (West Exit), 8 min walk" },
            { name: "Kobe Bay Sheraton Hotel & Towers", zone: "Rokko Island", price: "$130-220/night", rating: "4.5★", features: ["Resort hotel", "Multiple pools", "Bay views"], address: "5-1-32 Koyo-cho Naka, Higashinada-ku, Kobe", transport: "Rokko Liner from JR Sumiyoshi Station to Island Center (5 min), then 3 min walk" },
            { name: "Hotel La Suite Kobe Harborland", zone: "Harborland", price: "$200-380/night", rating: "4.5★", features: ["Ocean views", "Spa", "Romantic"], address: "7-2 Hatobacho, Chuo-ku, Kobe", transport: "JR Kobe Station (South Exit), 10 min walk | City Loop Bus to Harborland" }
        ],
        luxury: [
            { name: "Kobe Meriken Park Oriental Hotel", zone: "Meriken Park", price: "$220-420/night", rating: "5.0★", features: ["Waterfront", "Modern design", "Harbor views"], address: "5-6 Hatobacho, Chuo-ku, Kobe", transport: "JR Motomachi Station (South Exit), 15 min walk | City Loop Bus to Meriken Park" },
            { name: "Hotel Okura Kobe", zone: "Meriken Park", price: "$250-480/night", rating: "5.0★", features: ["Luxury waterfront", "Fine dining", "Bay cruiser views"], address: "2-1 Hatobacho, Chuo-ku, Kobe", transport: "JR Motomachi Station (South Exit), 10 min walk | City Loop Bus to Meriken Park" },
            { name: "ANAクラウンプラザホテル神戸", zone: "Shin-Kobe", price: "$200-380/night", rating: "5.0★", features: ["Mountain backdrop", "Shinkansen access", "City views"], address: "1-3-3 Kitano-cho, Chuo-ku, Kobe", transport: "JR/Subway Shin-Kobe Station (North Exit), 1 min walk" }
        ]
    },
    "Nagoya": {
        budget: [
            { name: "Guest House Wasabi Nagoya Ekimae", zone: "Nagoya Station", price: "$20-40/night", rating: "4.0★", features: ["Hostel", "Social area", "Near station"], address: "3-13-22 Meieki, Nakamura-ku, Nagoya", transport: "JR Nagoya Station (Taiko-dori Exit), 8 min walk | Subway: Kokusai Center" },
            { name: "Capsule Inn Nagoya", zone: "Sakae", price: "$28-50/night", rating: "4.0★", features: ["Men only", "Sauna", "Entertainment area"], address: "3-13-31 Nishiki, Naka-ku, Nagoya", transport: "Subway Higashiyama Line: Sakae Station (Exit 1), 5 min walk" },
            { name: "Guesthouse Lamp", zone: "Sakae", price: "$25-45/night", rating: "4.5★", features: ["Cozy atmosphere", "Kitchen", "Friendly"], address: "3-22-4 Osu, Naka-ku, Nagoya", transport: "Subway Tsurumai Line: Osu Kannon Station, 5 min walk" }
        ],
        moderate: [
            { name: "Nagoya Marriott Associa Hotel", zone: "Nagoya Station", price: "$150-260/night", rating: "4.5★", features: ["Above JR Tower", "City views", "Direct access"], address: "1-1-4 Meieki, Nakamura-ku, Nagoya (JR Central Towers)", transport: "JR Nagoya Station (direct connection) | Meitetsu/Kintetsu/Subway: Nagoya" },
            { name: "Hilton Nagoya", zone: "Sakae", price: "$130-220/night", rating: "4.5★", features: ["Central Sakae", "Shopping access", "Executive lounge"], address: "1-3-3 Sakae, Naka-ku, Nagoya", transport: "Subway Higashiyama/Meijo Line: Sakae Station (Exit 12), 2 min walk" },
            { name: "The Cypress Mercure Hotel Nagoya", zone: "Nagoya Station", price: "$95-160/night", rating: "4.0★", features: ["French style", "Near station", "Breakfast"], address: "2-43-6 Meieki, Nakamura-ku, Nagoya", transport: "JR Nagoya Station (Taiko-dori Exit), 6 min walk | Subway: Kokusai Center" }
        ],
        luxury: [
            { name: "The Westin Nagoya Castle", zone: "Nagoya Castle", price: "$200-380/night", rating: "5.0★", features: ["Castle views", "Luxury rooms", "Fine dining"], address: "3-19 Hinokuchi-cho, Nishi-ku, Nagoya", transport: "Subway Meijo Line: Sengen-cho Station (Exit 1), 12 min walk | Me-guru Bus" },
            { name: "Nagoya Kanko Hotel", zone: "Fushimi", price: "$180-340/night", rating: "5.0★", features: ["Historic luxury", "Traditional service", "Central"], address: "1-19-30 Nishiki, Naka-ku, Nagoya", transport: "Subway Higashiyama/Tsurumai Line: Fushimi Station (Exit 6), 5 min walk" },
            { name: "Nagoya Prince Hotel Sky Tower", zone: "Sasashima", price: "$160-300/night", rating: "4.5★", features: ["Sky tower", "Modern rooms", "Conference hotel"], address: "3-2-3 Sasashima-cho, Nakamura-ku, Nagoya", transport: "Aonami Line: Sasashima-raibu Station, 3 min walk | JR Nagoya Station, 10 min walk" }
        ]
    },
    "Kamakura": {
        budget: [
            { name: "Kamakura Guesthouse", zone: "Central Kamakura", price: "$25-45/night", rating: "4.5★", features: ["Traditional house", "Garden", "Cultural experience"], address: "2-7-8 Yukinoshita, Kamakura", transport: "JR Kamakura Station (East Exit), 10 min walk | Enoden: Kamakura Station" },
            { name: "WeBase Kamakura", zone: "Yuigahama", price: "$30-60/night", rating: "4.5★", features: ["Hostel/hotel hybrid", "Beach nearby", "Modern"], address: "4-10-7 Yuigahama, Kamakura", transport: "JR Kamakura Station (East Exit), 15 min walk | Enoden: Wadazuka Station, 5 min" },
            { name: "Kamakura Hostel Samurise", zone: "Hase", price: "$22-42/night", rating: "4.0★", features: ["Budget hostel", "Social vibe", "Near Great Buddha"], address: "3-12-11 Hase, Kamakura", transport: "Enoden Line: Hase Station, 5 min walk | JR Kamakura + Enoden: 10 min" }
        ],
        moderate: [
            { name: "Hotel Metropolitan Kamakura", zone: "Kamakura Station", price: "$110-190/night", rating: "4.0★", features: ["Above station", "Convenient", "Modern"], address: "1-8-1 Komachi, Kamakura", transport: "JR Kamakura Station (direct connection, East Exit)" },
            { name: "Kamakura Prince Hotel", zone: "Shichirigahama", price: "$150-280/night", rating: "4.5★", features: ["Ocean views", "Beach resort", "Multiple restaurants"], address: "1-2-18 Shichirigahama Higashi, Kamakura", transport: "Enoden Line: Shichirigahama Station, 8 min walk | JR Kamakura + Enoden: 15 min" },
            { name: "Kamakura Guest House", zone: "Yukinoshita", price: "$95-160/night", rating: "4.5★", features: ["Renovated villa", "Garden", "Private rooms"], address: "1-16-17 Yukinoshita, Kamakura", transport: "JR Kamakura Station (East Exit), 7 min walk" }
        ],
        luxury: [
            { name: "Kamakura Hotel", zone: "Zaimokuza Beach", price: "$200-400/night", rating: "5.0★", features: ["Beach resort", "Ocean views", "Fine dining"], address: "4-8-14 Zaimokuza, Kamakura", transport: "JR Kamakura Station (East Exit), 20 min walk or taxi ¥1,500 | Enoden: Wadazuka, 10 min" },
            { name: "Kamakura Park Hotel", zone: "Sakanoshita", price: "$180-350/night", rating: "4.5★", features: ["Hillside location", "Peaceful", "Garden views"], address: "33-6 Sakanoshita, Kamakura", transport: "JR Kamakura Station, taxi ¥1,200 (10 min) | Limited bus service" },
            { name: "Soraniwa Terrace", zone: "Yuigahama", price: "$250-500/night", rating: "5.0★", features: ["Boutique hotel", "Terrace rooms", "Beach proximity"], address: "3-1-6 Yuigahama, Kamakura", transport: "JR Kamakura Station (East Exit), 12 min walk | Enoden: Wadazuka Station, 3 min" }
        ]
    },
    "Nikko": {
        budget: [
            { name: "Nikko Guesthouse Sumica", zone: "Nikko Station", price: "$25-45/night", rating: "4.5★", features: ["Traditional guesthouse", "Friendly hosts", "Cultural"], address: "1541-2220 Tokorono, Nikko", transport: "JR/Tobu Nikko Station, 5 min walk" },
            { name: "Turtle Inn Nikko", zone: "Central Nikko", price: "$30-60/night", rating: "4.5★", features: ["Family-run", "Onsen", "Breakfast included"], address: "2-16 Takumi-cho, Nikko", transport: "Tobu Nikko Station, 10 min walk | JR Nikko Station, 12 min walk" },
            { name: "Nikko Park Lodge", zone: "Nikko Station", price: "$35-70/night", rating: "4.0★", features: ["Lodge atmosphere", "Common room", "Tours available"], address: "2825-3 Tokorono, Nikko", transport: "Tobu/JR Nikko Station, 8 min walk | Free pickup available" }
        ],
        moderate: [
            { name: "Nikko Kanaya Hotel", zone: "Shinkyo", price: "$180-350/night", rating: "4.5★", features: ["Historic hotel", "Classic elegance", "Famous cuisine"], address: "1300 Kamihatsuishi-machi, Nikko", transport: "Bus from Nikko Station to Shinkyo (10 min) | 30 min walk from station" },
            { name: "Hoshino Resorts KAI Nikko", zone: "Chugushi", price: "$250-500/night", rating: "5.0★", features: ["Lake Chuzenji", "Onsen ryokan", "Premium service"], address: "2482-1 Chugushi, Nikko", transport: "Bus from Nikko Station to Chuzenji Onsen (45 min) | Shuttle from bus terminal" },
            { name: "Nikko Senhime Monogatari", zone: "Kinugawa Onsen", price: "$150-300/night", rating: "4.5★", features: ["Onsen resort", "Buffet dining", "Entertainment"], address: "19-1 Kinugawa Onsen Takio, Nikko", transport: "Tobu Kinugawa Onsen Station, free shuttle (5 min) | 30 min from Nikko" }
        ],
        luxury: [
            { name: "The Ritz-Carlton Nikko", zone: "Chuzenjiko", price: "$600-1200/night", rating: "5.0★", features: ["Lake views", "Luxury onsen", "Fine dining"], address: "2482 Chugushi, Nikko", transport: "Bus from Nikko Station to Chuzenji Onsen (45 min), then shuttle" },
            { name: "Chuzenji Kanaya Hotel", zone: "Chuzenji Onsen", price: "$350-700/night", rating: "5.0★", features: ["Lake Chuzenji", "Historic elegance", "French-Japanese cuisine"], address: "2482 Chugushi, Nikko", transport: "Bus from Nikko Station to Chuzenji Onsen (45 min), 5 min walk from terminal" },
            { name: "Kinugawa Onsen Hotel", zone: "Kinugawa Onsen", price: "$300-600/night", rating: "5.0★", features: ["Premium onsen", "Kaiseki dining", "River views"], address: "1-1 Kinugawa Onsen Ohara, Nikko", transport: "Tobu Kinugawa Onsen Station, free shuttle (5 min) | 30 min from Nikko" }
        ]
    },
    "Hakone": {
        budget: [
            { name: "K's House Hakone", zone: "Hakone-Yumoto", price: "$30-60/night", rating: "4.5★", features: ["Hostel", "Onsen", "Social area"], address: "191 Yumoto, Hakone", transport: "Hakone Tozan Railway: Hakone-Yumoto Station, 3 min walk" },
            { name: "Emblem Flow Hakone", zone: "Sengokuhara", price: "$50-95/night", rating: "4.0★", features: ["Capsule hotel", "Art theme", "Unique"], address: "1320-179 Sengokuhara, Hakone", transport: "Bus from Hakone-Yumoto to Sengokuhara (35 min) | Taxi: ¥5,500 from Yumoto" },
            { name: "Hakone Tent", zone: "Sengokuhara", price: "$40-80/night", rating: "4.5★", features: ["Glamping", "Nature", "BBQ facilities"], address: "817-192 Sengokuhara, Hakone", transport: "Bus from Hakone-Yumoto to Sengokuhara (30 min), then 10 min walk" }
        ],
        moderate: [
            { name: "Hakone Kowakien Ten-yu", zone: "Kowakudani", price: "$250-500/night", rating: "4.5★", features: ["Onsen ryokan", "Buffet", "Indoor/outdoor baths"], address: "1297 Ninotaira, Hakone", transport: "Hakone Tozan Railway: Kowakudani Station, 15 min walk or free shuttle" },
            { name: "Hakone Ginyu", zone: "Gora", price: "$350-700/night", rating: "5.0★", features: ["Modern ryokan", "Private onsen", "Luxury rooms"], address: "100-1 Gora, Hakone", transport: "Hakone Tozan Railway to Gora Station, then cable car to Koen-Kami, 5 min walk" },
            { name: "Hakone Hotel Kowakien", zone: "Kowakudani", price: "$180-350/night", rating: "4.0★", features: ["Large resort", "Multiple baths", "Family friendly"], address: "1297 Ninotaira, Hakone", transport: "Hakone Tozan Railway: Kowakudani Station, 15 min walk or free shuttle" }
        ],
        luxury: [
            { name: "Hakone Gora Byakudan", zone: "Gora", price: "$600-1200/night", rating: "5.0★", features: ["Exclusive ryokan", "Private villas", "Kaiseki dining"], address: "1320-257 Gora, Hakone", transport: "Hakone Tozan Railway/Cable Car: Gora Station, 5 min walk or free shuttle" },
            { name: "Hakone Kowakien Yunessun", zone: "Kowakudani", price: "$200-400/night", rating: "4.5★", features: ["Water park resort", "Theme baths", "Entertainment"], address: "1297 Ninotaira, Hakone", transport: "Hakone Tozan Railway: Kowakudani Station, 20 min walk or free shuttle" },
            { name: "Hyatt Regency Hakone Resort and Spa", zone: "Gora", price: "$400-800/night", rating: "5.0★", features: ["Mountain views", "Luxury spa", "Fine dining"], address: "1320 Gora, Hakone", transport: "Hakone Tozan Railway/Cable Car: Gora Station, then shuttle (5 min)" }
        ]
    },
    "Paris": {
        budget: [
            { name: "Generator Paris", zone: "Montmartre", price: "$30-55/night", rating: "4.0★", features: ["Social hostel", "Rooftop bar", "Near Sacré-Cœur"], address: "9-11 Place du Colonel Fabien", transport: "Metro: Colonel Fabien, 2 min" },
            { name: "St Christopher's Inn", zone: "Gare du Nord", price: "$25-50/night", rating: "3.5★", features: ["Budget friendly", "Bar", "Central"], address: "159 Rue de Crimée", transport: "Metro: Laumière, 5 min" },
            { name: "Hotel Beaumarchais", zone: "Marais", price: "$70-95/night", rating: "4.0★", features: ["Boutique style", "Great location", "Breakfast"], address: "3 Rue Oberkampf", transport: "Metro: Filles du Calvaire, 3 min" }
        ],
        moderate: [
            { name: "Hotel Les Dames du Panthéon", zone: "Latin Quarter", price: "$120-180/night", rating: "4.5★", features: ["Historic building", "Panthéon views", "Charming"], address: "19 Place du Panthéon", transport: "RER: Luxembourg, 5 min" },
            { name: "Hotel Fabric", zone: "Oberkampf", price: "$140-200/night", rating: "4.5★", features: ["Industrial chic", "Trendy area", "Design hotel"], address: "31 Rue de la Folie Méricourt", transport: "Metro: Oberkampf, 2 min" },
            { name: "Hotel Monge", zone: "Latin Quarter", price: "$110-160/night", rating: "4.0★", features: ["Family rooms", "Near Notre Dame", "Cozy"], address: "55 Rue Monge", transport: "Metro: Place Monge, 1 min" }
        ],
        luxury: [
            { name: "Le Meurice", zone: "Louvre", price: "$700-1200/night", rating: "5.0★", features: ["Palace hotel", "Michelin dining", "Tuileries views"], address: "228 Rue de Rivoli", transport: "Metro: Tuileries, 2 min" },
            { name: "Shangri-La Paris", zone: "Trocadéro", price: "$800-1500/night", rating: "5.0★", features: ["Former palace", "Eiffel views", "Spa"], address: "10 Avenue d'Iéna", transport: "Metro: Iéna, 3 min" },
            { name: "Hotel Plaza Athénée", zone: "Champs-Élysées", price: "$900-1600/night", rating: "5.0★", features: ["Iconic luxury", "Dior Spa", "Haute cuisine"], address: "25 Avenue Montaigne", transport: "Metro: Alma-Marceau, 2 min" }
        ]
    },
    "Manchester": {
        budget: [
            { name: "Hatters Hostel", zone: "City Center", price: "£18-45/night", rating: "4.0★", features: ["Social hostel", "Bar", "Walking tours"], address: "50 Newton St, M1 2EA", transport: "Metrolink: Piccadilly Gardens 5 mins | Bus: All city buses", zone: "City Center" },
            { name: "YHA Manchester", zone: "Castlefield", price: "£20-50/night", rating: "4.0★", features: ["Canalside location", "Kitchen", "Lounge"], address: "Potato Wharf, M3 4NB", transport: "Metrolink: Deansgate-Castlefield 5 mins | Bus: Free Metroshuttle 3", zone: "Castlefield" },
            { name: "Travelodge Manchester Central", zone: "City Center", price: "£35-65/night", rating: "3.5★", features: ["Budget chain", "Central", "24hr reception"], address: "5 Dickinson St, M1 4LX", transport: "Metrolink: Piccadilly Gardens 2 mins | Walking to attractions", zone: "City Center" }
        ],
        moderate: [
            { name: "Motel One Manchester-Royal Exchange", zone: "City Center", price: "£70-120/night", rating: "4.5★", features: ["Modern design", "Bar", "Central"], address: "14 Cross St, M2 1AL", transport: "Metrolink: Exchange Square 1 min | Bus: All city buses", zone: "City Center" },
            { name: "Hotel Indigo Manchester", zone: "City Center", price: "£90-150/night", rating: "4.5★", features: ["Boutique hotel", "Restaurant", "Victorian building"], address: "Todd St, M3 3WR", transport: "Metrolink: Victoria 5 mins | Shudehill 3 mins", zone: "City Center" },
            { name: "The Lowry Hotel", zone: "Salford", price: "£150-280/night", rating: "5.0★", features: ["Riverside", "Spa", "Fine dining"], address: "50 Dearmans Pl, Chapel Wharf, M3 5LH", transport: "Metrolink: Exchange Quay 8 mins | Chapel Street 10 mins", zone: "Salford" }
        ],
        luxury: [
            { name: "The Edwardian Manchester", zone: "City Center", price: "£180-350/night", rating: "5.0★", features: ["5-star luxury", "Spa", "Central"], address: "Free Trade Hall, Peter St, M2 5GP", transport: "Metrolink: St Peter's Square 2 mins | Bus: Free Metroshuttle", zone: "City Center" },
            { name: "Stock Exchange Hotel", zone: "City Center", price: "£200-400/night", rating: "5.0★", features: ["Historic building", "Rooftop bar", "Restaurant"], address: "4 Norfolk St, M2 1DW", transport: "Metrolink: Exchange Square 1 min | City center location", zone: "City Center" },
            { name: "The Midland Hotel", zone: "City Center", price: "£160-320/night", rating: "5.0★", features: ["Edwardian grandeur", "Spa", "Historic"], address: "16 Peter St, M60 2DS", transport: "Metrolink: St Peter's Square 3 mins | Central Manchester", zone: "City Center" }
        ]
    },
    "Edinburgh": {
        budget: [
            { name: "Castle Rock Hostel", zone: "Old Town", price: "£18-45/night", rating: "4.0★", features: ["Castle views", "Bar", "Social"], address: "15 Johnston Terrace, EH1 2PW", transport: "Bus: 23, 27, 41, 42 to Royal Mile | 5 mins walk", zone: "Old Town" },
            { name: "Smart City Hostels Edinburgh", zone: "Old Town", price: "£20-50/night", rating: "4.0★", features: ["Modern hostel", "Cinema room", "Central"], address: "50 Blackfriars St, EH1 1NE", transport: "Bus: All Princes Street buses | 10 mins walk", zone: "Old Town" },
            { name: "Premier Inn Edinburgh City Centre", zone: "Lauriston", price: "£45-85/night", rating: "4.0★", features: ["Budget chain", "Restaurant", "Near Old Town"], address: "1 Morrison Link, EH3 8DN", transport: "Bus: 10, 11, 15, 16, 24 | 15 mins walk to Royal Mile", zone: "City Center" }
        ],
        moderate: [
            { name: "The Inn on the Mile", zone: "Royal Mile", price: "£100-180/night", rating: "4.5★", features: ["Central location", "Restaurant", "Views"], address: "82 High St, EH1 1LL", transport: "Bus: 35 stops on Royal Mile | Walking to all attractions", zone: "Old Town" },
            { name: "Hotel du Vin Edinburgh", zone: "New Town", price: "£130-220/night", rating: "4.5★", features: ["Boutique hotel", "French bistro", "Georgian building"], address: "11 Bristo Pl, EH1 1EZ", transport: "Bus: All Princes Street buses | 10 mins walk", zone: "Old Town" },
            { name: "Radisson Collection Edinburgh", zone: "Royal Mile", price: "£150-280/night", rating: "4.5★", features: ["Historic building", "Spa", "Central"], address: "1 George IV Bridge, EH1 1AD", transport: "Bus: 23, 27, 41, 42 | Royal Mile location", zone: "Old Town" }
        ],
        luxury: [
            { name: "The Balmoral Hotel", zone: "Princes Street", price: "£300-600/night", rating: "5.0★", features: ["Iconic hotel", "Michelin dining", "Spa"], address: "1 Princes St, EH2 2EQ", transport: "Above Waverley Station | All city transport links", zone: "New Town" },
            { name: "The Scotsman Hotel", zone: "Old Town", price: "£200-450/night", rating: "5.0★", features: ["Former newspaper HQ", "Boutique luxury", "Central"], address: "20 North Bridge, EH1 1TR", transport: "Bus: All Princes Street buses | Royal Mile adjacent", zone: "Old Town" },
            { name: "Waldorf Astoria Edinburgh", zone: "West End", price: "£350-700/night", rating: "5.0★", features: ["Former railway hotel", "Spa", "Fine dining"], address: "2 Rutland St, EH1 2AD", transport: "Bus: All Princes Street buses | 10 mins walk", zone: "West End" }
        ]
    },
    "Liverpool": {
        budget: [
            { name: "Selina Liverpool", zone: "City Center", price: "£20-50/night", rating: "4.0★", features: ["Social hostel", "CoWorking", "Bar"], address: "35 Seel St, L1 4AZ", transport: "Merseyrail: Lime Street 10 mins | Bus: All city buses", zone: "City Center" },
            { name: "Euro Hostel Liverpool", zone: "City Center", price: "£18-45/night", rating: "3.5★", features: ["Central location", "Bar", "Kitchen"], address: "54 Stanley St, L1 6AU", transport: "Merseyrail: James Street 5 mins | Walking distance to docks", zone: "City Center" },
            { name: "Travelodge Liverpool Central", zone: "City Center", price: "£35-70/night", rating: "3.5★", features: ["Budget chain", "Central", "Bar Café"], address: "21 Keel Wharf, L3 4FN", transport: "Bus: 1, 82A to waterfront | 10 mins walk to city", zone: "Waterfront" }
        ],
        moderate: [
            { name: "Titanic Hotel Liverpool", zone: "Stanley Dock", price: "£100-180/night", rating: "4.5★", features: ["Historic building", "Rum warehouse", "Unique rooms"], address: "Stanley Dock, Regent Rd, L3 0AN", transport: "Bus: 52A, 53 from city | 15 mins walk from center", zone: "Stanley Dock" },
            { name: "Hotel Indigo Liverpool", zone: "City Center", price: "£90-160/night", rating: "4.5★", features: ["Boutique hotel", "Waterfront", "Restaurant"], address: "10 Chapel St, L3 9AG", transport: "Bus: All city buses | Merseyrail: James Street 10 mins", zone: "City Center" },
            { name: "Malmaison Liverpool", zone: "Princes Dock", price: "£110-190/night", rating: "4.5★", features: ["Boutique chain", "Brasserie", "Waterfront"], address: "7 William Jessop Way, L3 1QZ", transport: "Bus: 1, 82A | 10 mins walk from city center", zone: "Waterfront" }
        ],
        luxury: [
            { name: "The Shankly Hotel", zone: "City Center", price: "£150-300/night", rating: "5.0★", features: ["Football theme", "Rooftop bar", "Museum"], address: "Millennium House, Victoria St, L1 6DQ", transport: "Merseyrail: Lime Street 5 mins | Central location", zone: "City Center" },
            { name: "Hope Street Hotel", zone: "Georgian Quarter", price: "£180-350/night", rating: "5.0★", features: ["Boutique luxury", "Art collection", "Restaurant"], address: "40 Hope St, L1 9DA", transport: "Bus: 86, 86A to Hope Street | Between cathedrals", zone: "Georgian Quarter" },
            { name: "Pullman Liverpool", zone: "Kings Dock", price: "£140-280/night", rating: "4.5★", features: ["Waterfront views", "Arena adjacent", "Modern"], address: "1 Kings Dock St, L3 4FP", transport: "Bus: 1, 82A | Waterfront location | Arena events", zone: "Waterfront" }
        ]
    },
    "Oxford": {
        budget: [
            { name: "YHA Oxford", zone: "City Center", price: "£20-55/night", rating: "4.0★", features: ["Victorian building", "Kitchen", "Garden"], address: "2a Botley Rd, OX2 0AB", transport: "Walk: 10 mins from center | Bus: All routes to Westgate", zone: "West Oxford" },
            { name: "Central Backpackers Oxford", zone: "City Center", price: "£18-50/night", rating: "3.5★", features: ["Social hostel", "Kitchen", "Central"], address: "13 Park End St, OX1 1HH", transport: "Walk: City center | Bus: All routes to train station", zone: "City Center" },
            { name: "Travelodge Oxford Peartree", zone: "Peartree", price: "£40-75/night", rating: "3.5★", features: ["Budget chain", "Park & Ride", "24hr reception"], address: "Oxford Business Park, Woodstock Rd, OX2 8JZ", transport: "Bus: 500, S5 to city 15 mins | Park & Ride nearby", zone: "North Oxford" }
        ],
        moderate: [
            { name: "Malmaison Oxford", zone: "City Center", price: "£120-200/night", rating: "4.5★", features: ["Former prison", "Unique rooms", "Brasserie"], address: "3 Oxford Castle, OX1 1AY", transport: "Walk: City center | Bus: All routes to Westgate", zone: "West Oxford" },
            { name: "Vanbrugh House Hotel", zone: "City Center", price: "£100-180/night", rating: "4.5★", features: ["Boutique hotel", "Garden", "Victorian"], address: "20 St Michael's St, OX1 2EB", transport: "Walk: City center | Bus: All routes | Near colleges", zone: "City Center" },
            { name: "Mercure Oxford Eastgate", zone: "City Center", price: "£130-220/night", rating: "4.0★", features: ["Historic building", "Courtyard", "Central"], address: "73 High St, OX1 4BE", transport: "Walk: City center | Bus: All routes to High St", zone: "City Center" }
        ],
        luxury: [
            { name: "Old Bank Hotel", zone: "High Street", price: "£200-400/night", rating: "5.0★", features: ["Former bank", "Quod restaurant", "Contemporary art"], address: "92-94 High St, OX1 4BJ", transport: "Walk: Central High St | Bus: All routes | Next to colleges", zone: "City Center" },
            { name: "The Randolph Hotel", zone: "City Center", price: "£250-500/night", rating: "5.0★", features: ["Victorian Gothic", "Spa", "Afternoon tea"], address: "Beaumont St, OX1 2LN", transport: "Walk: City center | Bus: All routes | Near Ashmolean", zone: "City Center" },
            { name: "Old Parsonage Hotel", zone: "City Center", price: "£220-450/night", rating: "5.0★", features: ["17th century", "Garden", "Library bar"], address: "1 Banbury Rd, OX2 6NN", transport: "Walk: 5 mins from center | Bus: All routes to St Giles'", zone: "North Oxford" }
        ]
    },
    "Cambridge": {
        budget: [
            { name: "YHA Cambridge", zone: "City Center", price: "£20-60/night", rating: "4.0★", features: ["Victorian villa", "Kitchen", "Lounge"], address: "97 Tenison Rd, CB1 2DN", transport: "Walk: 15 mins from center | Citi 1, 3 to train station", zone: "South Cambridge" },
            { name: "Cambridge Central Backpackers", zone: "City Center", price: "£18-50/night", rating: "3.5★", features: ["Social hostel", "Kitchen", "Tours"], address: "73 Norfolk St, CB1 2LD", transport: "Walk: 10 mins from center | Citi: All routes", zone: "City Center" },
            { name: "Travelodge Cambridge Central", zone: "City Center", price: "£45-85/night", rating: "3.5★", features: ["Budget chain", "Central", "Bar"], address: "Clifton Way, CB1 7GX", transport: "Walk: 15 mins from center | Citi 7 to city", zone: "South Cambridge" }
        ],
        moderate: [
            { name: "Hotel du Vin Cambridge", zone: "City Center", price: "£130-230/night", rating: "4.5★", features: ["Boutique hotel", "Bistro", "Wine cellar"], address: "15-19 Trumpington St, CB2 1QA", transport: "Walk: City center | Citi: All routes", zone: "City Center" },
            { name: "University Arms Hotel", zone: "Parker's Piece", price: "£150-280/night", rating: "4.5★", features: ["Historic hotel", "Spa", "Restaurant"], address: "Regent St, CB2 1AD", transport: "Walk: 10 mins from center | Citi: All routes", zone: "City Center" },
            { name: "Tamburlaine Hotel", zone: "City Center", price: "£120-220/night", rating: "4.5★", features: ["Modern design", "Rooftop terrace", "Central"], address: "16-18 Bridge St, CB2 1UF", transport: "Walk: City center | Citi: All routes to city center", zone: "City Center" }
        ],
        luxury: [
            { name: "Gonville Hotel", zone: "Parker's Piece", price: "£180-350/night", rating: "5.0★", features: ["Garden views", "Brasserie", "Near colleges"], address: "Gonville Pl, CB1 1LY", transport: "Walk: City center | Citi: All routes", zone: "City Center" },
            { name: "Varsity Hotel & Spa", zone: "City Center", price: "£220-450/night", rating: "5.0★", features: ["Rooftop terrace", "River views", "Spa"], address: "Thompson's Ln, CB5 8AQ", transport: "Walk: City center | Citi 1, 3 | Riverside location", zone: "City Center" },
            { name: "Doubletree by Hilton Cambridge", zone: "Belfry", price: "£200-400/night", rating: "4.5★", features: ["Gardens", "Spa", "Fine dining"], address: "Back Ln, Cambourne, CB23 6BW", transport: "Bus: 18 from city 30 mins | Countryside setting", zone: "Cambourne" }
        ]
    },
    "Bath": {
        budget: [
            { name: "YHA Bath", zone: "Bathwick", price: "£20-60/night", rating: "4.0★", features: ["Italian mansion", "Kitchen", "Views"], address: "Bathwick Hill, Bath BA2 6JZ", transport: "Walk: 20 mins uphill from center | Bus: U1, U18 to Bathwick Hill", zone: "Bathwick" },
            { name: "St Christopher's Inn Bath", zone: "City Center", price: "£18-55/night", rating: "3.5★", features: ["Social hostel", "Bar", "Central"], address: "9 Green St, Bath BA1 2JY", transport: "Walk: City center | Bus: All routes to Abbey", zone: "City Center" },
            { name: "Travelodge Bath Central", zone: "City Center", price: "£45-90/night", rating: "3.5★", features: ["Budget chain", "Central", "24hr reception"], address: "Rossiter Rd, Widcombe, BA2 4JP", transport: "Walk: 15 mins from center | Bus: 4, 5, 6 to city", zone: "Widcombe" }
        ],
        moderate: [
            { name: "The Gainsborough Bath Spa", zone: "City Center", price: "£150-300/night", rating: "4.5★", features: ["Thermal spa", "Restaurant", "Georgian"], address: "Beau St, Bath BA1 1QY", transport: "Walk: City center | Bus: All routes | Natural thermal waters", zone: "City Center" },
            { name: "The Royal Crescent Hotel", zone: "Royal Crescent", price: "£250-500/night", rating: "5.0★", features: ["Historic", "Spa", "Gardens"], address: "16 Royal Crescent, BA1 2LS", transport: "Walk: 15 mins from center | Bus: U1, U18 | Iconic location", zone: "Upper Town" },
            { name: "Queensberry Hotel", zone: "Upper Town", price: "£130-250/night", rating: "4.5★", features: ["Boutique hotel", "Restaurant", "Georgian"], address: "4-7 Russel St, BA1 2QF", transport: "Walk: 10 mins from center | Bus: U1, U18 to Assembly Rooms", zone: "Upper Town" }
        ],
        luxury: [
            { name: "The Bath Priory", zone: "Weston", price: "£350-700/night", rating: "5.0★", features: ["Gardens", "Michelin dining", "Spa"], address: "Weston Rd, Bath BA1 2XT", transport: "Taxi: 10 mins from center | Bus: 4, 5 to Weston | Countryside setting", zone: "Weston" },
            { name: "No.15 Great Pulteney", zone: "Bathwick", price: "£300-600/night", rating: "5.0★", features: ["Boutique hotel", "Georgian", "Fine dining"], address: "15 Great Pulteney St, BA2 4BS", transport: "Walk: 10 mins from center | Bus: All routes to Pulteney Bridge", zone: "Bathwick" },
            { name: "Homewood Hotel & Spa", zone: "Freshford", price: "£280-550/night", rating: "5.0★", features: ["Country house", "Spa", "Fine dining"], address: "Abbey Ln, Freshford, BA2 7TZ", transport: "Taxi: 15 mins from Bath | Train: Freshford station nearby | Rural escape", zone: "Freshford" }
        ]
    },
    "Rome": {
        budget: [
            { name: "The Yellow Hostel", zone: "Termini", price: "€18-55/night", rating: "4.0★", features: ["Social hostel", "Bar", "Tours"], address: "Via Palestro, 51, 00185", transport: "Metro: Castro Pretorio (Line B) 5 mins | Walk from Termini 10 mins", zone: "Esquilino" },
            { name: "Generator Rome", zone: "Ostiense", price: "€20-65/night", rating: "4.0★", features: ["Stylish hostel", "Rooftop bar", "Lounge"], address: "Via Principe Amedeo, 257, 00185", transport: "Metro: Termini (Lines A, B) 5 mins | Central location", zone: "Esquilino" },
            { name: "Hotel Dolomiti", zone: "Termini", price: "€40-90/night", rating: "3.5★", features: ["Budget hotel", "Breakfast", "Central"], address: "Via San Martino della Battaglia, 11, 00185", transport: "Metro: Termini 5 mins | Bus: Many routes | Walk to attractions", zone: "Esquilino" }
        ],
        moderate: [
            { name: "Hotel Artemide", zone: "Termini", price: "€120-220/night", rating: "4.5★", features: ["4-star comfort", "Rooftop terrace", "Spa"], address: "Via Nazionale, 22, 00184", transport: "Metro: Repubblica (Line A) 5 mins | Walk to attractions", zone: "Repubblica" },
            { name: "Hotel Raphael", zone: "Piazza Navona", price: "€180-350/night", rating: "4.5★", features: ["Ivy-covered", "Rooftop restaurant", "Antiques"], address: "Largo Febo, 2, 00186", transport: "Walk: Piazza Navona 1 min | Bus: 70, 81, 87 | Hidden gem", zone: "Centro Storico" },
            { name: "Hotel Forum", zone: "Colosseum", price: "€150-280/night", rating: "4.5★", features: ["Rooftop views", "Historic location", "Restaurant"], address: "Via Tor de' Conti, 25, 00184", transport: "Metro: Cavour (Line B) 5 mins | Walk to Colosseum", zone: "Ancient Rome" }
        ],
        luxury: [
            { name: "Hotel Hassler Roma", zone: "Spanish Steps", price: "€600-1200/night", rating: "5.0★", features: ["Iconic luxury", "Rooftop dining", "Spa"], address: "Piazza Trinità dei Monti, 6, 00187", transport: "Metro: Spagna (Line A) 5 mins | Top of Spanish Steps", zone: "Spagna" },
            { name: "Hotel de Russie", zone: "Piazza del Popolo", price: "€500-1000/night", rating: "5.0★", features: ["Secret garden", "Stravinskij Bar", "Spa"], address: "Via del Babuino, 9, 00187", transport: "Metro: Flaminio (Line A) 10 mins | Walk to center", zone: "Campo Marzio" },
            { name: "Palazzo Manfredi", zone: "Colosseum", price: "€450-900/night", rating: "5.0★", features: ["Colosseum views", "Michelin dining", "Boutique"], address: "Via Labicana, 125, 00184", transport: "Metro: Colosseo (Line B) 3 mins | Direct Colosseum views", zone: "Ancient Rome" }
        ]
    },
    "Venice": {
        budget: [
            { name: "Generator Venice", zone: "Giudecca", price: "€25-70/night", rating: "4.0★", features: ["Modern hostel", "Terrace", "Bar"], address: "Fondamenta Zitelle, 86, 30133", transport: "Vaporetto: Zitelle (Lines 2, 4.1) | Island location | Views", zone: "Giudecca" },
            { name: "Anda Venice Hostel", zone: "Cannaregio", price: "€20-60/night", rating: "4.0★", features: ["Social hostel", "Garden", "Kitchen"], address: "Calle dei Ormesini, 2862, 30121", transport: "Vaporetto: Guglie (Line 1) 10 mins | Walk from station", zone: "Cannaregio" },
            { name: "Hotel Al Piave", zone: "Castello", price: "€60-120/night", rating: "3.5★", features: ["Family-run", "Breakfast", "Quiet"], address: "Ruga Giuffa, 4838, 30122", transport: "Vaporetto: San Zaccaria (Lines 1, 2) 10 mins | Near San Marco", zone: "Castello" }
        ],
        moderate: [
            { name: "Hotel Ai Cavalieri di Venezia", zone: "Cannaregio", price: "€120-250/night", rating: "4.5★", features: ["Boutique hotel", "Garden courtyard", "Quiet location"], address: "Calle della Corona, 4196, 30121", transport: "Vaporetto: Ca' d'Oro (Line 1) 5 mins | Walk from Rialto", zone: "Cannaregio" },
            { name: "Ca' Sagredo Hotel", zone: "Rialto", price: "€200-400/night", rating: "4.5★", features: ["Grand Canal palace", "Frescoes", "Restaurant"], address: "Campo Santa Sofia, 4198/99, 30121", transport: "Vaporetto: Ca' d'Oro (Line 1) direct | Palace hotel", zone: "Cannaregio" },
            { name: "Hotel Danieli", zone: "San Marco", price: "€250-500/night", rating: "4.5★", features: ["Historic palace", "Rooftop terrace", "Lagoon views"], address: "Riva degli Schiavoni, 4196, 30122", transport: "Vaporetto: San Zaccaria (Lines 1, 2, 5.1, 5.2) | Iconic location", zone: "Castello" }
        ],
        luxury: [
            { name: "Aman Venice", zone: "Grand Canal", price: "€1000-2500/night", rating: "5.0★", features: ["16th-century palace", "Gardens", "Spa"], address: "Palazzo Papadopoli, Calle Tiepolo, 1364, 30125", transport: "Water taxi recommended | Vaporetto: Riva de Biasio (Line 1)", zone: "San Polo" },
            { name: "The Gritti Palace", zone: "Grand Canal", price: "€800-1800/night", rating: "5.0★", features: ["Historic luxury", "Canal views", "Michelin dining"], address: "Campo Santa Maria del Giglio, 2467, 30124", transport: "Vaporetto: Santa Maria del Giglio (Line 1) | Grand Canal", zone: "San Marco" },
            { name: "Belmond Hotel Cipriani", zone: "Giudecca", price: "€900-2000/night", rating: "5.0★", features: ["Private gardens", "Pool", "Boat transfers"], address: "Giudecca, 10, 30133 Venezia", transport: "Private boat from San Marco 5 mins | Secluded luxury", zone: "Giudecca" }
        ]
    },
    "Florence": {
        budget: [
            { name: "Plus Florence Hostel", zone: "Santa Maria Novella", price: "€20-60/night", rating: "4.0★", features: ["Pool", "Bar", "Garden"], address: "Via Santa Caterina d'Alessandria, 15, 50129", transport: "Walk: 15 mins from center | Bus: 20 from station", zone: "Rifredi" },
            { name: "Hostel Archi Rossi", zone: "Santa Maria Novella", price: "€18-55/night", rating: "4.0★", features: ["Social hostel", "Kitchen", "Central"], address: "Via Faenza, 94/r, 50123 Firenze", transport: "Walk: 5 mins from train station | Bus: Many routes", zone: "San Lorenzo" },
            { name: "Hotel Balcony", zone: "Duomo", price: "€60-130/night", rating: "3.5★", features: ["Budget hotel", "Breakfast", "Central"], address: "Via Guelfa, 41, 50129 Firenze", transport: "Walk: 10 mins from Duomo | Bus: C1 | Near San Lorenzo", zone: "San Lorenzo" }
        ],
        moderate: [
            { name: "Hotel Davanzati", zone: "Centro", price: "€120-220/night", rating: "4.5★", features: ["Medieval tower", "Breakfast terrace", "Central"], address: "Via Porta Rossa, 5, 50123", transport: "Walk: City center | Bus: C1, C2 | Near Piazza Repubblica", zone: "Centro Storico" },
            { name: "Hotel Brunelleschi", zone: "Duomo", price: "€180-350/night", rating: "4.5★", features: ["Historic tower", "Museum", "Duomo views"], address: "Piazza Santa Elisabetta, 3, 50122", transport: "Walk: 2 mins from Duomo | Bus: C1, C2 | Tower suites", zone: "Centro Storico" },
            { name: "Portrait Firenze", zone: "Arno", price: "€200-400/night", rating: "4.5★", features: ["Lungarno Collection", "River views", "Boutique"], address: "Lungarno degli Acciaiuoli, 4, 50123", transport: "Walk: City center | Bus: C3, D | Ponte Vecchio adjacent", zone: "Centro" }
        ],
        luxury: [
            { name: "Four Seasons Hotel Firenze", zone: "Giardino della Gherardesca", price: "€700-1500/night", rating: "5.0★", features: ["Palace & villa", "11-acre garden", "Spa"], address: "Borgo Pinti, 99, 50121 Firenze", transport: "Walk: 15 mins from Duomo | Taxi recommended | Private gardens", zone: "San Marco" },
            { name: "Hotel Savoy", zone: "Piazza della Repubblica", price: "€500-1000/night", rating: "5.0★", features: ["Central luxury", "Modern elegance", "Rooftop suite"], address: "Piazza della Repubblica, 7, 50123", transport: "Walk: City center | Bus: C1, C2 | Prime location", zone: "Centro Storico" },
            { name: "St. Regis Florence", zone: "Arno", price: "€600-1300/night", rating: "5.0★", features: ["Historic palace", "River views", "Michelin dining"], address: "Piazza Ognissanti, 1, 50123", transport: "Walk: City center | Bus: C3, D | Arno views", zone: "Centro" }
        ]
    },
    "London": {
        budget: [
            { name: "Wombat's City Hostel", zone: "Tower Hill", price: "$30-60/night", rating: "4.0★", features: ["Modern hostel", "Bar", "Near Tower Bridge"], address: "7 Dock St", transport: "Tube: Tower Hill, 5 min" },
            { name: "The Dictionary Hostel", zone: "Shoreditch", price: "$35-65/night", rating: "4.5★", features: ["Trendy area", "Social vibe", "Coffee bar"], address: "10 Kingsland Rd", transport: "Tube: Old Street, 10 min" },
            { name: "Premier Inn Kings Cross", zone: "Kings Cross", price: "$80-120/night", rating: "4.0★", features: ["Clean", "Breakfast", "Central"], address: "26-30 York Way", transport: "Tube: Kings Cross, 5 min" }
        ],
        moderate: [
            { name: "The Hoxton Shoreditch", zone: "Shoreditch", price: "$150-220/night", rating: "4.5★", features: ["Hip hotel", "Restaurant", "Design rooms"], address: "81 Great Eastern St", transport: "Tube: Old Street, 5 min" },
            { name: "Citizen M Tower of London", zone: "Tower Hill", price: "$130-190/night", rating: "4.5★", features: ["Modern", "Rooftop bar", "Tech-savvy"], address: "40 Trinity Square", transport: "Tube: Tower Hill, 2 min" },
            { name: "Zetter Hotel", zone: "Clerkenwell", price: "$140-200/night", rating: "4.5★", features: ["Boutique", "Stylish", "Rooftop studios"], address: "86-88 Clerkenwell Rd", transport: "Tube: Farringdon, 3 min" }
        ],
        luxury: [
            { name: "The Savoy", zone: "Strand", price: "$600-1100/night", rating: "5.0★", features: ["Iconic hotel", "Thames views", "Art Deco"], address: "Strand", transport: "Tube: Charing Cross, 5 min" },
            { name: "Claridge's", zone: "Mayfair", price: "$700-1300/night", rating: "5.0★", features: ["Art Deco elegance", "Afternoon tea", "Celebrity haven"], address: "Brook St", transport: "Tube: Bond Street, 3 min" },
            { name: "The Connaught", zone: "Mayfair", price: "$800-1400/night", rating: "5.0★", features: ["Refined luxury", "Michelin stars", "Spa"], address: "Carlos Place", transport: "Tube: Bond Street, 5 min" }
        ]
    },
    "Bali": {
        budget: [
            { name: "Puri Garden Hotel", zone: "Ubud", price: "$20-40/night", rating: "4.0★", features: ["Pool", "Rice field views", "Balinese style"], address: "Jl Hanoman", transport: "Taxi/scooter to center" },
            { name: "Kuta Central Park Hotel", zone: "Kuta", price: "$25-45/night", rating: "3.5★", features: ["Near beach", "Pool", "Budget friendly"], address: "Jl Bakung Sari", transport: "10 min walk to beach" },
            { name: "The Island Hotel", zone: "Seminyak", price: "$35-60/night", rating: "4.0★", features: ["Modern", "Pool", "Breakfast"], address: "Jl Sunset Road", transport: "Taxi to beach 5 min" }
        ],
        moderate: [
            { name: "Kamandalu Ubud", zone: "Ubud", price: "$120-180/night", rating: "4.5★", features: ["Hillside resort", "Infinity pool", "Spa"], address: "Jl Andong", transport: "Shuttle to center" },
            { name: "The Breezes Bali", zone: "Seminyak", price: "$100-150/night", rating: "4.5★", features: ["Beach resort", "Multiple pools", "Restaurants"], address: "Jl Pura Bagus Teruna", transport: "Beachfront" },
            { name: "Alaya Resort Ubud", zone: "Ubud", price: "$90-140/night", rating: "4.5★", features: ["Boutique resort", "Central", "Pool"], address: "Jl Hanoman", transport: "Walking distance center" }
        ],
        luxury: [
            { name: "Four Seasons Sayan", zone: "Ubud", price: "$600-1200/night", rating: "5.0★", features: ["Jungle setting", "Private villas", "World-class spa"], address: "Sayan, Ubud", transport: "Hotel transfer" },
            { name: "The Mulia", zone: "Nusa Dua", price: "$400-800/night", rating: "5.0★", features: ["Beachfront", "Multiple pools", "Michelin dining"], address: "Jl Raya Nusa Dua Selatan", transport: "Hotel transfer" },
            { name: "Bulgari Resort Bali", zone: "Uluwatu", price: "$800-1500/night", rating: "5.0★", features: ["Clifftop", "Private beach", "Italian luxury"], address: "Jl Goa Lempeh", transport: "Hotel transfer" }
        ]
    },
    "New York": {
        budget: [
            { name: "HI NYC Hostel", zone: "Upper West Side", price: "$50-85/night", rating: "4.0★", features: ["Near Central Park", "Social", "Clean"], address: "891 Amsterdam Ave", transport: "Subway: 103rd St, 2 min" },
            { name: "Pod 51", zone: "Midtown East", price: "$80-130/night", rating: "4.0★", features: ["Compact rooms", "Rooftop bar", "Central"], address: "230 E 51st St", transport: "Subway: 51st St, 3 min" },
            { name: "YOTEL New York", zone: "Midtown West", price: "$100-180/night", rating: "4.0★", features: ["Smart cabins", "Terrace", "Modern"], address: "570 10th Ave", transport: "Subway: 42nd St, 5 min" }
        ],
        moderate: [
            { name: "The Jane Hotel", zone: "West Village", price: "$150-250/night", rating: "4.5★", features: ["Historic", "Rooftop bar", "Unique rooms"], address: "113 Jane St", transport: "Subway: 14th St, 8 min" },
            { name: "Arlo SoHo", zone: "SoHo", price: "$180-300/night", rating: "4.5★", features: ["Boutique", "Rooftop", "Trendy area"], address: "231 Hudson St", transport: "Subway: Canal St, 3 min" },
            { name: "citizenM New York Times Square", zone: "Times Square", price: "$160-280/night", rating: "4.5★", features: ["Modern", "Rooftop bar", "Central"], address: "218 W 50th St", transport: "Subway: 50th St, 2 min" }
        ],
        luxury: [
            { name: "The Plaza", zone: "Central Park", price: "$700-1500/night", rating: "5.0★", features: ["Iconic hotel", "Park views", "Legendary service"], address: "768 5th Ave", transport: "Subway: 5th Ave, direct" },
            { name: "The St. Regis New York", zone: "Midtown", price: "$800-1600/night", rating: "5.0★", features: ["Beaux-Arts", "Butler service", "Elegance"], address: "2 E 55th St", transport: "Subway: 5th Ave, 2 min" },
            { name: "Four Seasons New York", zone: "Midtown", price: "$900-1700/night", rating: "5.0★", features: ["Modern luxury", "Spa", "Michelin dining"], address: "57 E 57th St", transport: "Subway: 57th St, 1 min" }
        ]
    },
    "Phuket": {
        budget: [
            { name: "Lub d Phuket Patong", zone: "Patong", price: "$15-35/night", rating: "4.0★", features: ["Social hostel", "Pool", "Near beach"], address: "89 Rat-U-Thit Rd", transport: "10 min walk to beach" },
            { name: "Slumber Party Hostel", zone: "Patong", price: "$12-28/night", rating: "4.0★", features: ["Party vibe", "Pool", "Bar"], address: "166 Phangmuang Sai Kor Rd", transport: "15 min walk to beach" },
            { name: "Azure Hotel", zone: "Kata Beach", price: "$35-60/night", rating: "4.0★", features: ["Pool", "Near beach", "Budget resort"], address: "150 Kata Rd", transport: "5 min walk to beach" }
        ],
        moderate: [
            { name: "Novotel Phuket Karon", zone: "Karon Beach", price: "$80-130/night", rating: "4.5★", features: ["Beach resort", "Multiple pools", "Family friendly"], address: "569 Patak Rd", transport: "Beachfront" },
            { name: "The Charm Resort Phuket", zone: "Patong", price: "$70-110/night", rating: "4.0★", features: ["Near beach", "Pool", "Restaurant"], address: "168 Thaveewong Rd", transport: "5 min walk to beach" },
            { name: "Avista Hideaway Resort", zone: "Patong", price: "$100-150/night", rating: "4.5★", features: ["Hillside", "Pool", "Spa"], address: "54/1 Sainamyen Rd", transport: "Shuttle to beach" }
        ],
        luxury: [
            { name: "Anantara Mai Khao", zone: "Mai Khao Beach", price: "$350-700/night", rating: "5.0★", features: ["Private villas", "Beachfront", "Spa sanctuary"], address: "888 Moo 3, Mai Khao", transport: "Hotel transfer" },
            { name: "Sri Panwa", zone: "Cape Panwa", price: "$400-800/night", rating: "5.0★", features: ["Cliff villas", "Infinity pools", "Private beach"], address: "88 Moo 8, Sakdidej Rd", transport: "Hotel transfer" },
            { name: "Trisara Resort", zone: "Nai Thon", price: "$600-1200/night", rating: "5.0★", features: ["Private pool villas", "Secluded", "Fine dining"], address: "60/1 Moo 6, Srisoonthorn Rd", transport: "Hotel transfer" }
        ]
    },
    "Pattaya": {
        budget: [
            { name: "Sawasdee Sea View Hotel", zone: "Central Pattaya", price: "฿600-900/night", rating: "3.5★", features: ["Sea view", "Central location", "Free WiFi"], address: "199/8 Beach Road, Pattaya 20150", transport: "Songthaew ฿10 | Walking to beach" },
            { name: "Flipper Lodge", zone: "Naklua", price: "฿500-800/night", rating: "3.5★", features: ["Pool", "Garden", "Quiet area"], address: "246/24 Naklua Rd Soi 12, Pattaya 20150", transport: "Songthaew ฿20 | Motorbike rental" },
            { name: "The Loft Boutique Hotel", zone: "Central Pattaya", price: "฿800-1,200/night", rating: "4.0★", features: ["Boutique design", "Rooftop pool", "Near Walking St"], address: "218/3 Soi 15 Beach Rd, Pattaya 20150", transport: "Walking to beach | Songthaew ฿10" }
        ],
        moderate: [
            { name: "Holiday Inn Pattaya", zone: "Beach Road", price: "฿2,500-4,000/night", rating: "4.5★", features: ["Beachfront", "Multiple pools", "Family friendly"], address: "463/68 Pattaya Beach Rd, Pattaya 20260", transport: "Beachfront | Songthaew stop nearby" },
            { name: "Centara Azure Hotel Pattaya", zone: "Na Jomtien", price: "฿2,200-3,500/night", rating: "4.0★", features: ["Pool", "Near beach", "Modern"], address: "325/501 Moo 12 Na Jomtien, Pattaya 20150", transport: "Hotel shuttle | Songthaew ฿30" },
            { name: "Amari Pattaya", zone: "Beach Road", price: "฿3,000-4,500/night", rating: "4.5★", features: ["Beachfront", "Infinity pool", "Spa"], address: "240 Beach Road, Pattaya 20260", transport: "Direct beach access | Songthaew ฿10" }
        ],
        luxury: [
            { name: "Hilton Pattaya", zone: "Central Pattaya", price: "฿5,000-9,000/night", rating: "5.0★", features: ["Sky pool", "Luxury", "Central"], address: "333/101 Moo 9 Beach Rd, Pattaya 20150", transport: "Shopping mall connected | Beach access" },
            { name: "InterContinental Pattaya Resort", zone: "Na Jomtien", price: "฿7,000-12,000/night", rating: "5.0★", features: ["Cliffside", "Private beach", "Villas"], address: "437 Phra Tamnak Rd, Pattaya 20150", transport: "Hotel shuttle | Private beach" },
            { name: "Cape Dara Resort", zone: "Phra Tamnak", price: "฿4,500-8,000/night", rating: "5.0★", features: ["Ocean views", "Infinity pools", "Spa"], address: "256 Phra Tamnak Rd, Pattaya 20150", transport: "Hotel car | Near viewpoint" }
        ]
    },
    "Krabi": {
        budget: [
            { name: "Pak-Up Hostel", zone: "Krabi Town", price: "฿300-600/night", rating: "4.0★", features: ["Social", "Tours desk", "Clean"], address: "80 Uttarakit Rd, Krabi 81000", transport: "Walking in town | Songthaew nearby" },
            { name: "Slumber Party Hostel", zone: "Ao Nang", price: "฿400-800/night", rating: "4.0★", features: ["Pool", "Near beach", "Social vibe"], address: "178 Moo 2 Ao Nang, Krabi 81180", transport: "Walking to beach 10 min | Songthaew ฿30" },
            { name: "Aonang Cliff Beach Resort", zone: "Ao Nang", price: "฿800-1,500/night", rating: "3.5★", features: ["Pool", "Near beach", "Family rooms"], address: "61 Moo 3 Ao Nang, Krabi 81180", transport: "Beach 5 min walk | Free shuttle" }
        ],
        moderate: [
            { name: "Deevana Plaza Krabi Aonang", zone: "Ao Nang", price: "฿2,000-3,500/night", rating: "4.0★", features: ["Pool", "Spa", "Central"], address: "649 Moo 2 Ao Nang, Krabi 81180", transport: "Beach 10 min walk | Free shuttle" },
            { name: "Centara Grand Beach Resort Krabi", zone: "Ao Nang", price: "฿3,500-5,500/night", rating: "4.5★", features: ["Beachfront", "Multiple pools", "Water park"], address: "396 Moo 2 Ao Nang, Krabi 81180", transport: "Beachfront | Hotel shuttle" },
            { name: "Red Ginger Chic Resort", zone: "Ao Nang", price: "฿2,500-4,000/night", rating: "4.5★", features: ["Boutique", "Pool", "Romantic"], address: "142/21 Moo 3 Ao Nang, Krabi 81180", transport: "Beach 10 min walk | Free tuk-tuk" }
        ],
        luxury: [
            { name: "Rayavadee Resort", zone: "Railay", price: "฿15,000-35,000/night", rating: "5.0★", features: ["Pavilions & villas", "Private beach", "Luxury spa"], address: "214 Moo 2 Railay Beach, Krabi 81000", transport: "Private boat transfer only" },
            { name: "Phulay Bay, a Ritz-Carlton Reserve", zone: "Nong Thale", price: "฿20,000-50,000/night", rating: "5.0★", features: ["Villas", "Private pools", "Butler service"], address: "111 Moo 3 Nong Thale, Krabi 81180", transport: "Hotel limousine | Private beach" },
            { name: "Centara Grand Krabi Resort & Villas", zone: "Ao Nang", price: "฿8,000-15,000/night", rating: "5.0★", features: ["Beachfront villas", "Multiple dining", "Spa"], address: "396/1 Ao Nang, Krabi 81180", transport: "Beachfront | Hotel shuttle" }
        ]
    },
    "Koh Samui": {
        budget: [
            { name: "Lub d Koh Samui", zone: "Chaweng", price: "฿400-900/night", rating: "4.0★", features: ["Social hostel", "Pool", "Beach nearby"], address: "124/367 Chaweng Beach Rd, Koh Samui 84320", transport: "Beach 5 min walk | Free shuttle" },
            { name: "Peace Resort Samui", zone: "Bo Phut", price: "฿800-1,500/night", rating: "3.5★", features: ["Beachfront", "Pool", "Bungalows"], address: "178 Moo 1 Bo Phut, Koh Samui 84320", transport: "Beachfront | Songthaew ฿50" },
            { name: "Nora Buri Villa", zone: "Lamai", price: "฿1,000-1,800/night", rating: "4.0★", features: ["Pool", "Garden", "Quiet"], address: "111/8 Moo 3 Lamai Beach, Koh Samui 84310", transport: "Beach 5 min walk | Motorbike rental" }
        ],
        moderate: [
            { name: "Centara Grand Beach Resort Samui", zone: "Chaweng", price: "฿3,500-6,000/night", rating: "4.5★", features: ["Beachfront", "Multiple pools", "Spa"], address: "38/2 Chaweng Beach, Koh Samui 84320", transport: "Direct beach access | Hotel shuttle" },
            { name: "Samui Resotel Beach Resort", zone: "Chaweng", price: "฿2,500-4,500/night", rating: "4.0★", features: ["Beach location", "Pool", "Family friendly"], address: "14/3 Chaweng Beach, Koh Samui 84320", transport: "Beachfront | Walking distance shops" },
            { name: "Anantara Lawana Koh Samui Resort", zone: "Chaweng", price: "฿4,000-7,000/night", rating: "4.5★", features: ["Boutique", "Spa", "Fine dining"], address: "92/1 Chaweng Beach Rd, Koh Samui 84320", transport: "Beachfront | Hotel car available" }
        ],
        luxury: [
            { name: "Four Seasons Resort Koh Samui", zone: "Laem Yai Bay", price: "฿15,000-40,000/night", rating: "5.0★", features: ["Private villas", "Infinity pools", "World-class spa"], address: "219 Moo 5 Angthong, Koh Samui 84140", transport: "Private transfer | Hillside location" },
            { name: "Six Senses Samui", zone: "Bophut", price: "฿20,000-60,000/night", rating: "5.0★", features: ["Pool villas", "Organic spa", "Sustainability"], address: "9/10 Moo 5 Baan Plai Laem, Koh Samui 84320", transport: "Private transfer | Beachfront" },
            { name: "Conrad Koh Samui", zone: "Taling Ngam", price: "฿12,000-35,000/night", rating: "5.0★", features: ["Ocean view villas", "Infinity pools", "Sunset views"], address: "49/8-9 Hillcrest Rd, Koh Samui 84140", transport: "Hotel limousine | Hilltop resort" }
        ]
    },
    "Ayutthaya": {
        budget: [
            { name: "Baan Are Gong Homestay", zone: "City Center", price: "฿500-900/night", rating: "4.0★", features: ["Local experience", "Bicycle rental", "Family run"], address: "10 Uthong Rd, Ayutthaya 13000", transport: "Walking to temples | Bicycle included" },
            { name: "Baan Tebpitak", zone: "Near Historic Park", price: "฿600-1,000/night", rating: "4.0★", features: ["Traditional Thai", "Garden", "Quiet"], address: "48/2 Uthong Rd, Ayutthaya 13000", transport: "Walking distance temples | Tuk-tuk ฿50" },
            { name: "The Cavalli Casa Resort", zone: "Riverside", price: "฿800-1,400/night", rating: "4.0★", features: ["River view", "Pool", "Italian theme"], address: "34/1 Moo 5 Rojana Rd, Ayutthaya 13000", transport: "Tuk-tuk ฿80 | Bicycle rental" }
        ],
        moderate: [
            { name: "Sala Ayutthaya", zone: "Riverside", price: "฿3,000-5,500/night", rating: "4.5★", features: ["Temple views", "Design hotel", "Pool"], address: "9/2 Uthong Rd, Ayutthaya 13000", transport: "Temple views | Bicycle tours" },
            { name: "Kantary Hotel Ayutthaya", zone: "City Center", price: "฿2,500-4,000/night", rating: "4.5★", features: ["Modern", "Pool", "Suites"], address: "168 Moo 5 Rojana Rd, Ayutthaya 13000", transport: "Tuk-tuk tours | Free shuttle" },
            { name: "Krungsri River Hotel", zone: "Riverside", price: "฿2,000-3,500/night", rating: "4.0★", features: ["River location", "Pool", "Good value"], address: "27/2 Moo 11 Rojana Rd, Ayutthaya 13000", transport: "River cruise pickup | Tuk-tuk ฿100" }
        ],
        luxury: [
            { name: "Iudia Heritage Hotel", zone: "Historic Park", price: "฿5,000-9,000/night", rating: "5.0★", features: ["Boutique luxury", "Colonial style", "Pool villas"], address: "14/1 Uthong Rd Soi 1, Ayutthaya 13000", transport: "Temple walking distance | Butler service" },
            { name: "The Escape Resort Ayutthaya", zone: "Riverside", price: "฿4,000-7,500/night", rating: "4.5★", features: ["Resort setting", "Pool", "Spa"], address: "45/1 Moo 1 Phra Nakhon Si Ayutthaya", transport: "Hotel boat | Temple transfers" },
            { name: "Classic Kameo Hotel Ayutthaya", zone: "City Center", price: "฿3,500-6,000/night", rating: "4.5★", features: ["Heritage design", "Rooftop pool", "Central"], address: "168 Moo 1 Rojana Rd, Ayutthaya 13000", transport: "Tuk-tuk tours arranged | Walking distance" }
        ]
    },
    "Jakarta": {
        budget: [
            { name: "Red Planet Jakarta Pasar Baru", zone: "Central Jakarta", price: "Rp 250,000-400,000/night", rating: "3.5★", features: ["Clean", "Central", "Budget friendly"], address: "Jl. Samanhudi No. 10, Jakarta 10710", transport: "TransJakarta 5 min walk | MRT nearby" },
            { name: "POP! Hotel Kemang", zone: "South Jakarta", price: "Rp 300,000-500,000/night", rating: "3.5★", features: ["Modern budget", "Trendy area", "Free WiFi"], address: "Jl. Kemang Raya No. 5A, Jakarta 12730", transport: "Grab/Gojek | Buses nearby" },
            { name: "Amaris Hotel Mangga Dua", zone: "North Jakarta", price: "Rp 350,000-550,000/night", rating: "3.5★", features: ["Shopping district", "Clean", "Good value"], address: "Jl. Gunung Sahari Raya, Jakarta 14420", transport: "TransJakarta Corridor 5 | Shopping area" }
        ],
        moderate: [
            { name: "Hotel Indonesia Kempinski", zone: "Thamrin", price: "Rp 2,000,000-3,500,000/night", rating: "5.0★", features: ["Iconic hotel", "Pool", "Central"], address: "Jl. MH Thamrin No. 1, Jakarta 10310", transport: "MRT Bundaran HI direct | Central location" },
            { name: "The Sultan Hotel Jakarta", zone: "Senayan", price: "Rp 1,500,000-2,800,000/night", rating: "4.5★", features: ["Modern luxury", "Pool", "Spa"], address: "Jl. Jend. Sudirman Kav. 69, Jakarta 12190", transport: "MRT ASEAN nearby | SCBD area" },
            { name: "Grand Hyatt Jakarta", zone: "Thamrin", price: "Rp 2,200,000-4,000,000/night", rating: "5.0★", features: ["Luxury", "Multiple pools", "Central"], address: "Jl. MH Thamrin Kav. 28-30, Jakarta 10350", transport: "MRT Bundaran HI | Shopping connected" }
        ],
        luxury: [
            { name: "The Ritz-Carlton Jakarta Pacific Place", zone: "SCBD", price: "Rp 3,500,000-7,000,000/night", rating: "5.0★", features: ["Ultimate luxury", "Club lounge", "Spa"], address: "Jl. Jend. Sudirman Kav. 52-53, Jakarta 12190", transport: "MRT ASEAN | Mall connected" },
            { name: "Raffles Jakarta", zone: "Kuningan", price: "Rp 4,000,000-8,000,000/night", rating: "5.0★", features: ["All-suite luxury", "Butler service", "Fine dining"], address: "Jl. Prof. Dr. Satrio Kav. 3-5, Jakarta 12940", transport: "SCBD area | Private car" },
            { name: "The Dharmawangsa Jakarta", zone: "Kebayoran Baru", price: "Rp 3,000,000-6,000,000/night", rating: "5.0★", features: ["Javanese luxury", "Garden setting", "Spa"], address: "Jl. Brawijaya Raya No. 26, Jakarta 12160", transport: "Upscale area | Hotel car" }
        ]
    },
    "Yogyakarta": {
        budget: [
            { name: "Hostel Mango", zone: "Malioboro", price: "Rp 100,000-250,000/night", rating: "4.0★", features: ["Social hostel", "Rooftop", "Central"], address: "Jl. Dagen No. 85, Yogyakarta 55271", transport: "Walking to Malioboro | Becak nearby" },
            { name: "The Cube Hotel", zone: "Prawirotaman", price: "Rp 200,000-400,000/night", rating: "4.0★", features: ["Boutique budget", "Pool", "Cafe"], address: "Jl. Prawirotaman II No. 629, Yogyakarta 55153", transport: "TransJogja | Becak ฿15,000" },
            { name: "Adhisthana Hotel", zone: "Malioboro", price: "Rp 300,000-500,000/night", rating: "4.0★", features: ["Javanese style", "Pool", "Central"], address: "Jl. P. Mangkubumi No. 52, Yogyakarta 55233", transport: "Walking to Malioboro 5 min | TransJogja" }
        ],
        moderate: [
            { name: "The Phoenix Hotel Yogyakarta", zone: "City Center", price: "Rp 800,000-1,500,000/night", rating: "4.5★", features: ["Heritage hotel", "Pool", "Historic"], address: "Jl. Jend. Sudirman No. 9, Yogyakarta 55233", transport: "Central location | Walking to Malioboro" },
            { name: "Melia Purosani Hotel", zone: "Malioboro", price: "Rp 700,000-1,300,000/night", rating: "4.0★", features: ["Colonial style", "Pool", "Central"], address: "Jl. Suryatmajan No. 31, Yogyakarta 55213", transport: "Malioboro 5 min walk | TransJogja" },
            { name: "Royal Ambarrukmo Yogyakarta", zone: "East Yogyakarta", price: "Rp 1,000,000-2,000,000/night", rating: "4.5★", features: ["Palace grounds", "Luxury", "Heritage"], address: "Jl. Laksda Adisucipto No. 81, Yogyakarta 55281", transport: "Airport nearby | Shopping mall connected" }
        ],
        luxury: [
            { name: "Hyatt Regency Yogyakarta", zone: "North Yogyakarta", price: "Rp 1,500,000-3,500,000/night", rating: "5.0★", features: ["Resort setting", "Golf course", "Luxury spa"], address: "Jl. Palagan Tentara Pelajar, Yogyakarta 55581", transport: "Hotel car | 20 min to city" },
            { name: "The Royal Surakarta Heritage", zone: "Surakarta", price: "Rp 2,000,000-4,000,000/night", rating: "5.0★", features: ["MGallery collection", "Heritage", "Luxury"], address: "Jl. Slamet Riyadi No. 44, Solo 57131", transport: "1 hour from Yogya | Hotel transfer" },
            { name: "Plataran Heritage Borobudur Hotel", zone: "Borobudur", price: "Rp 2,500,000-5,000,000/night", rating: "5.0★", features: ["Temple views", "Villas", "Ultimate luxury"], address: "Tanjungan, Borobudur, Magelang 56553", transport: "1 hour from Yogya | Borobudur access" }
        ]
    },
    "Lombok": {
        budget: [
            { name: "The Chillhouse Lombok Surf Hostel", zone: "Kuta", price: "Rp 150,000-350,000/night", rating: "4.0★", features: ["Surf vibe", "Pool", "Social"], address: "Jl. Pariwisata, Kuta, Lombok 83573", transport: "Walking to beach | Motorbike rental" },
            { name: "Rinjani Lodge", zone: "Senaru", price: "Rp 250,000-500,000/night", rating: "4.0★", features: ["Mountain view", "Trekking base", "Eco lodge"], address: "Senaru Village, North Lombok 83354", transport: "Trekking starting point | Private driver" },
            { name: "Pink Coco Gili Air", zone: "Gili Air", price: "Rp 400,000-800,000/night", rating: "4.0★", features: ["Beachfront", "Bungalows", "Island vibe"], address: "Gili Air Island, Lombok", transport: "Fast boat | Cidomo (horse cart)" }
        ],
        moderate: [
            { name: "Jeeva Klui Resort", zone: "Klui Beach", price: "Rp 1,000,000-2,000,000/night", rating: "4.5★", features: ["Beachfront villas", "Pool", "Spa"], address: "Jl. Raya Senggigi Km 8, West Lombok 83355", transport: "North of Senggigi | Hotel shuttle" },
            { name: "Sudamala Resort Senggigi", zone: "Senggigi", price: "Rp 1,200,000-2,500,000/night", rating: "4.5★", features: ["Boutique resort", "Ocean view", "Spa"], address: "Jl. Raya Senggigi KM 8, Lombok 83355", transport: "Beachfront | Taxi to airport 1 hour" },
            { name: "Kila Senggigi Beach Lombok", zone: "Senggigi", price: "Rp 1,500,000-2,800,000/night", rating: "4.5★", features: ["Beach resort", "Multiple pools", "Water sports"], address: "Jl. Raya Senggigi, West Lombok 83355", transport: "Beachfront | Hotel shuttle" }
        ],
        luxury: [
            { name: "The Oberoi Lombok", zone: "Medana Beach", price: "Rp 5,000,000-12,000,000/night", rating: "5.0★", features: ["Private villas", "Beach pavilions", "Ultimate luxury"], address: "Medana Beach, North Lombok 83352", transport: "Private transfer | Secluded beach" },
            { name: "Qunci Villas Hotel", zone: "Mangsit", price: "Rp 3,000,000-7,000,000/night", rating: "5.0★", features: ["Pool villas", "Beachfront", "Boutique luxury"], address: "Jl. Raya Senggigi KM 8, Lombok 83355", transport: "North Senggigi | Hotel car" },
            { name: "Katamaran Hotel & Resort", zone: "Senggigi", price: "Rp 2,500,000-5,500,000/night", rating: "4.5★", features: ["Hillside resort", "Infinity pools", "Sunset views"], address: "Jl. Pantai Senggigi, Lombok 83355", transport: "Overlooking bay | Hotel shuttle" }
        ]
    },
    "Komodo Island": {
        budget: [
            { name: "Green Hill Boutique Hotel", zone: "Labuan Bajo", price: "Rp 300,000-600,000/night", rating: "3.5★", features: ["Hill view", "Pool", "Tours desk"], address: "Jl. Soekarno Hatta, Labuan Bajo 86754", transport: "Town center | Walking distance harbor" },
            { name: "Gardenia Guesthouse Flores", zone: "Labuan Bajo", price: "Rp 250,000-500,000/night", rating: "4.0★", features: ["Family run", "Garden", "Budget friendly"], address: "Jl. Soekarno Hatta, Labuan Bajo 86754", transport: "Town center | Easy boat access" },
            { name: "Bayview Gardens Hotel", zone: "Labuan Bajo", price: "Rp 400,000-800,000/night", rating: "4.0★", features: ["Bay views", "Pool", "Restaurant"], address: "Jl. Pantai Pede, Labuan Bajo 86754", transport: "Harbor 10 min walk | Tours pickup" }
        ],
        moderate: [
            { name: "Sudamala Resort Komodo", zone: "Labuan Bajo", price: "Rp 1,500,000-3,000,000/night", rating: "4.5★", features: ["Beach resort", "Infinity pool", "Spa"], address: "Jl. Pantai Waecicu, Labuan Bajo 86754", transport: "Waecicu Beach | Boat tours" },
            { name: "Plataran Komodo Resort", zone: "Waecicu Beach", price: "Rp 2,000,000-4,000,000/night", rating: "4.5★", features: ["Beachfront villas", "Private beach", "Dive center"], address: "Waecicu Beach, Labuan Bajo 86754", transport: "Private beach | Boat transfer" },
            { name: "AYANA Komodo Resort", zone: "Waecicu Beach", price: "Rp 3,000,000-6,000,000/night", rating: "5.0★", features: ["Luxury resort", "Ocean suites", "Multiple pools"], address: "Waecicu Beach, Labuan Bajo 86754", transport: "Private transfer | Dive center" }
        ],
        luxury: [
            { name: "Le Pirate Beach Club", zone: "Private Island", price: "Rp 4,000,000-8,000,000/night", rating: "5.0★", features: ["Private island", "All-inclusive", "Exclusive"], address: "Private Island, Komodo 86754", transport: "Private boat transfer | All-inclusive" },
            { name: "Ayana Lako di'a", zone: "Private Island", price: "Rp 10,000,000-20,000,000/night", rating: "5.0★", features: ["Ultra luxury", "Private villas", "Butler"], address: "Bidadari Island, Labuan Bajo", transport: "Helicopter/boat transfer | Ultimate privacy" },
            { name: "Batu Karang Lembongan Resort", zone: "Nusa Lembongan", price: "Rp 5,000,000-12,000,000/night", rating: "5.0★", features: ["Cliff villas", "Infinity pools", "Luxury"], address: "Nusa Lembongan (alternate luxury base)", transport: "Private transfer | Liveaboard access" }
        ]
    },
    "Bandung": {
        budget: [
            { name: "The 1O1 Dago", zone: "Dago", price: "Rp 350,000-600,000/night", rating: "4.0★", features: ["Modern budget", "Pool", "Trendy area"], address: "Jl. Ir. H. Juanda No. 371, Bandung 40135", transport: "Dago area | Angkot nearby" },
            { name: "BATIQA Hotel Karawang", zone: "City Center", price: "Rp 400,000-700,000/night", rating: "4.0★", features: ["Business hotel", "Pool", "Central"], address: "Jl. Interchange Tol, Bandung 41361", transport: "City center | TransMetro" },
            { name: "Amaris Hotel Setiabudhi", zone: "Setiabudhi", price: "Rp 300,000-550,000/night", rating: "3.5★", features: ["Budget chain", "Clean", "Value"], address: "Jl. Dr. Setiabudhi No. 269, Bandung 40153", transport: "Setiabudhi area | Angkot access" }
        ],
        moderate: [
            { name: "The Trans Luxury Hotel", zone: "Dago Pakar", price: "Rp 1,500,000-3,000,000/night", rating: "5.0★", features: ["Mountain resort", "Cable car", "Luxury"], address: "Jl. Gatot Subroto No. 289, Bandung 40273", transport: "Resort area | Hotel shuttle" },
            { name: "Grand Mercure Bandung Setiabudi", zone: "Setiabudhi", price: "Rp 1,000,000-2,000,000/night", rating: "4.5★", features: ["Mountain view", "Pool", "Spa"], address: "Jl. Dr. Setiabudhi No. 269-275, Bandung 40154", transport: "Setiabudhi | Near FO" },
            { name: "Hilton Bandung", zone: "City Center", price: "Rp 1,200,000-2,500,000/night", rating: "4.5★", features: ["Central luxury", "Rooftop pool", "Mall connected"], address: "Jl. HOS Tjokroaminoto No. 41-43, Bandung 40181", transport: "City center | Walking to shops" }
        ],
        luxury: [
            { name: "Padma Hotel Bandung", zone: "Rancabentang", price: "Rp 2,000,000-4,500,000/night", rating: "5.0★", features: ["Mountain resort", "Tea plantation", "Golf"], address: "Jl. Rancabentang No. 56-58, Bandung 40191", transport: "Mountain location | Hotel transfer" },
            { name: "InterContinental Bandung Dago Pakar", zone: "Dago Pakar", price: "Rp 2,500,000-5,000,000/night", rating: "5.0★", features: ["Mountain luxury", "Villas", "Spa"], address: "Jl. Resor Dago Pakar Raya 2B, Bandung 40198", transport: "Mountain resort | Private car" },
            { name: "The Papandayan Hotel", zone: "City Center", price: "Rp 1,800,000-3,500,000/night", rating: "5.0★", features: ["Urban luxury", "Multiple pools", "Central"], address: "Jl. Gatot Subroto No. 83, Bandung 40262", transport: "Central location | Near attractions" }
        ]
    },
    "Dubai": {
        budget: [
            { name: "Rove Downtown Dubai", zone: "Downtown", price: "AED 250-400/night", rating: "4.0★", features: ["Modern budget", "Pool", "Central"], address: "Happiness St, Trade Centre 2, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall 10 min walk" },
            { name: "Ibis One Central", zone: "DIFC", price: "AED 280-450/night", rating: "3.5★", features: ["Budget chain", "Clean", "DIFC area"], address: "World Trade Centre, Financial Centre", transport: "Metro: World Trade Centre direct" },
            { name: "Premier Inn Dubai International Airport", zone: "Deira", price: "AED 200-350/night", rating: "4.0★", features: ["Budget friendly", "Airport shuttle", "Breakfast"], address: "Al Qusais, Deira", transport: "Free airport shuttle | Metro: Al Qusais 10 min" }
        ],
        moderate: [
            { name: "Rove Dubai Marina", zone: "Dubai Marina", price: "AED 400-700/night", rating: "4.0★", features: ["Marina views", "Pool", "Beach nearby"], address: "1 Ibn Battuta St, Dubai Marina", transport: "Metro: Dubai Marina | Tram: Marina Towers" },
            { name: "Hilton Dubai The Walk", zone: "JBR", price: "AED 600-1,000/night", rating: "4.5★", features: ["Beachfront", "Pool", "The Walk access"], address: "The Walk, Jumeirah Beach Residence", transport: "Tram: JBR 1 | Metro: DMCC + tram" },
            { name: "Jumeirah Creekside Hotel", zone: "Deira", price: "AED 500-900/night", rating: "4.5★", features: ["Creek views", "Pool", "Traditional area"], address: "Garhoud, Near Festival City", transport: "Metro: GGICO + taxi | Shuttle to malls" }
        ],
        luxury: [
            { name: "Burj Al Arab Jumeirah", zone: "Jumeirah", price: "AED 7,000-20,000/night", rating: "5.0★", features: ["7-star icon", "All suites", "Butler service"], address: "Jumeirah Beach Rd, Umm Suqeim 3", transport: "Private chauffeur | Most luxurious hotel in world" },
            { name: "Atlantis The Palm", zone: "Palm Jumeirah", price: "AED 2,000-5,000/night", rating: "5.0★", features: ["Palm views", "Aquaventure", "Multiple pools"], address: "Crescent Rd, Palm Jumeirah", transport: "Monorail: Atlantis Aquaventure | Hotel shuttle" },
            { name: "Armani Hotel Dubai", zone: "Downtown", price: "AED 2,500-6,000/night", rating: "5.0★", features: ["Burj Khalifa", "Armani design", "Ultra luxury"], address: "Burj Khalifa, Downtown Dubai", transport: "Metro: Burj Khalifa/Dubai Mall direct" }
        ]
    },
    "Hanoi": {
        budget: [
            { name: "Hanoi Old Quarter Hostel", zone: "Old Quarter", price: "$8-20/night", rating: "4.0★", features: ["Social", "Rooftop bar", "Central"], address: "44 Ma May St, Hoan Kiem", transport: "Walking distance Hoan Kiem Lake" },
            { name: "Little Charm Hanoi Hostel", zone: "Old Quarter", price: "$10-25/night", rating: "4.0★", features: ["Clean", "Friendly staff", "Tours desk"], address: "32 Hang Bac St, Hoan Kiem", transport: "In Old Quarter center" },
            { name: "Vietnam Backpacker Hostels Downtown", zone: "Old Quarter", price: "$7-18/night", rating: "4.0★", features: ["Party hostel", "Bar", "Social events"], address: "9 Ma May St, Hoan Kiem", transport: "Walking distance lake & night market" }
        ],
        moderate: [
            { name: "Hotel de l'Opera Hanoi", zone: "Hoan Kiem", price: "$80-150/night", rating: "5.0★", features: ["Colonial style", "Opera House views", "Luxury boutique"], address: "29 Trang Tien St, Hoan Kiem", transport: "Walking to Old Quarter & lake" },
            { name: "La Siesta Premium Hang Be", zone: "Old Quarter", price: "$60-110/night", rating: "4.5★", features: ["Boutique hotel", "Rooftop pool", "Central"], address: "94 Hang Be St, Hoan Kiem", transport: "In Old Quarter heart" },
            { name: "Peridot Grand Luxury Boutique Hotel", zone: "Old Quarter", price: "$70-130/night", rating: "4.5★", features: ["Modern luxury", "Rooftop bar", "Great service"], address: "12 Hang Be St, Hoan Kiem", transport: "Walking distance attractions" }
        ],
        luxury: [
            { name: "Sofitel Legend Metropole Hanoi", zone: "Hoan Kiem", price: "$200-500/night", rating: "5.0★", features: ["Historic luxury", "Colonial elegance", "Poolside dining"], address: "15 Ngo Quyen St, Hoan Kiem", transport: "Walking to Opera House & lake" },
            { name: "Capella Hanoi", zone: "Ba Dinh", price: "$300-700/night", rating: "5.0★", features: ["Ultra luxury", "Opera House setting", "Michelin dining"], address: "49 Hai Ba Trung St, Trang Tien", transport: "Central location | Hotel car" },
            { name: "InterContinental Hanoi Westlake", zone: "Tay Ho", price: "$150-350/night", rating: "5.0★", features: ["Lake views", "Overwater rooms", "Sunset Bar"], address: "1A Nghi Tam, Tay Ho", transport: "West Lake | Taxi 15 min to center" }
        ]
    },
    "Ho Chi Minh City": {
        budget: [
            { name: "The Common Room Project", zone: "District 1", price: "$10-25/night", rating: "4.5★", features: ["Design hostel", "Rooftop", "Social"], address: "239 De Tham St, District 1", transport: "Walking to Ben Thanh Market" },
            { name: "Saigon Backpackers - Downtown", zone: "District 1", price: "$8-20/night", rating: "4.0★", features: ["Party hostel", "Bar", "Tours"], address: "283/17 Pham Ngu Lao St, District 1", transport: "In backpacker area" },
            { name: "Vietnam Backpacker Hostels - The Hideout", zone: "District 1", price: "$9-22/night", rating: "4.0★", features: ["Quiet hostel", "Pool", "Social spaces"], address: "28 Tran Hung Dao St, District 1", transport: "Near Ben Thanh Market" }
        ],
        moderate: [
            { name: "Liberty Central Saigon Citypoint", zone: "District 1", price: "$60-110/night", rating: "4.5★", features: ["Rooftop pool", "Central", "Modern"], address: "59-61 Pasteur St, District 1", transport: "Walking to Notre-Dame & Opera House" },
            { name: "Hotel des Arts Saigon", zone: "District 1", price: "$80-150/night", rating: "5.0★", features: ["Boutique luxury", "Art deco", "Rooftop bar"], address: "76-78 Nguyen Thi Minh Khai St, District 1", transport: "Near Ben Thanh Market" },
            { name: "Majestic Saigon Hotel", zone: "District 1", price: "$100-180/night", rating: "5.0★", features: ["Colonial heritage", "River views", "Breeze Sky Bar"], address: "1 Dong Khoi St, District 1", transport: "Riverfront | Walking to attractions" }
        ],
        luxury: [
            { name: "Park Hyatt Saigon", zone: "District 1", price: "$250-600/night", rating: "5.0★", features: ["Colonial elegance", "Opera House square", "Michelin dining"], address: "2 Lam Son Square, District 1", transport: "Walking to Dong Khoi shopping" },
            { name: "The Reverie Saigon", zone: "District 1", price: "$300-800/night", rating: "5.0★", features: ["Opulent luxury", "Italian design", "Michelin restaurants"], address: "Times Square, 22-36 Nguyen Hue Blvd", transport: "On Nguyen Hue Walking Street" },
            { name: "Caravelle Saigon", zone: "District 1", price: "$180-400/night", rating: "5.0★", features: ["Historic luxury", "Saigon Saigon Bar", "Central"], address: "19 Lam Son Square, District 1", transport: "Opera House area | Walking to sites" }
        ]
    },
    "Hoi An": {
        budget: [
            { name: "Tribee Kinh Hostel", zone: "An Bang Beach", price: "$6-15/night", rating: "4.5★", features: ["Beach hostel", "Pool", "Social"], address: "An Bang Beach, Cam An", transport: "Bicycle to old town 15 min" },
            { name: "Hoi An Chic Hotel", zone: "Ancient Town", price: "$20-40/night", rating: "4.0★", features: ["Clean", "Pool", "Central"], address: "135 Cua Dai St, Cam Chau", transport: "Walking to old town" },
            { name: "Sunflower Hotel Hoi An", zone: "Ancient Town", price: "$25-50/night", rating: "4.0★", features: ["Budget comfort", "Pool", "Breakfast"], address: "186 Cua Dai St, Cam Chau", transport: "Bicycle to old town 5 min" }
        ],
        moderate: [
            { name: "Little Riverside Hoi An", zone: "Ancient Town", price: "$60-110/night", rating: "4.5★", features: ["Riverside", "Pool", "Charming"], address: "202/2 Cua Dai St, Cam Chau", transport: "Walking to old town 10 min" },
            { name: "Anantara Hoi An Resort", zone: "Ancient Town", price: "$150-300/night", rating: "5.0★", features: ["Riverside luxury", "Pool", "Spa"], address: "1 Pham Hong Thai St, Minh An", transport: "Riverside | Walking to old town" },
            { name: "Almanity Hoi An Wellness Resort", zone: "Cam Thanh", price: "$100-200/night", rating: "4.5★", features: ["Wellness focus", "Pool", "Spa"], address: "326 Ly Thuong Kiet St, Cam Chau", transport: "Shuttle to old town | Bicycle rental" }
        ],
        luxury: [
            { name: "Four Seasons Resort The Nam Hai", zone: "Ha My Beach", price: "$400-1,200/night", rating: "5.0★", features: ["Beach villas", "Private pools", "Ultra luxury"], address: "Block Ha My Dong B, Dien Duong, Dien Ban", transport: "15 min to Hoi An | Hotel transfers" },
            { name: "La Residence Hoi An", zone: "Cua Dai Beach", price: "$200-500/night", rating: "5.0★", features: ["Beachfront villas", "Pool", "Fine dining"], address: "78 Nguyen Dinh Chieu St, Cua Dai", transport: "Beach location | Shuttle to old town" },
            { name: "Ancient House Village Resort & Spa", zone: "Ancient Town", price: "$150-350/night", rating: "5.0★", features: ["Traditional villas", "Gardens", "Central"], address: "377 Cua Dai St, Cam Chau", transport: "Walking to old town 10 min" }
        ]
    },
    "Da Nang": {
        budget: [
            { name: "Ruby Hostel Danang", zone: "My An Beach", price: "$7-18/night", rating: "4.0★", features: ["Beach hostel", "Pool", "Social"], address: "K236/17 Vo Nguyen Giap St, Phuoc My", transport: "Beach 2 min walk | Bus 01 to center" },
            { name: "A25 Hotel My Khe", zone: "My Khe Beach", price: "$15-35/night", rating: "4.0★", features: ["Budget hotel", "Beach nearby", "Clean"], address: "88-90 Ho Nghinh St, Phuoc My", transport: "Beach 5 min walk | Grab to center" },
            { name: "Memory Hotel", zone: "City Center", price: "$20-45/night", rating: "4.0★", features: ["Central", "Clean", "Value"], address: "206 Bach Dang St, Hai Chau", transport: "Riverside | Walking to Dragon Bridge" }
        ],
        moderate: [
            { name: "Pullman Danang Beach Resort", zone: "My Khe Beach", price: "$100-200/night", rating: "5.0★", features: ["Beachfront", "Multiple pools", "Spa"], address: "Vo Nguyen Giap St, Phuoc My", transport: "Beachfront | 10 min to center" },
            { name: "Novotel Danang Premier Han River", zone: "Han River", price: "$80-160/night", rating: "4.5★", features: ["River views", "Sky36 Bar", "Central"], address: "36 Bach Dang St, Hai Chau", transport: "Riverfront | Walking to bridges" },
            { name: "Fusion Suites Danang Beach", zone: "My An Beach", price: "$90-180/night", rating: "4.5★", features: ["All-inclusive spa", "Suites", "Beach"], address: "Vo Nguyen Giap St, Phuoc My", transport: "Beachfront | Free daily spa" }
        ],
        luxury: [
            { name: "InterContinental Danang Sun Peninsula Resort", zone: "Son Tra Peninsula", price: "$300-1,000/night", rating: "5.0★", features: ["Cliff villas", "Private beaches", "Cable car"], address: "Bai Bac, Son Tra Peninsula", transport: "Peninsula location | Hotel transfers" },
            { name: "Hyatt Regency Danang Resort & Spa", zone: "Hoa Hai", price: "$200-500/night", rating: "5.0★", features: ["Beachfront resort", "Villas", "Multiple pools"], address: "5 Truong Sa St, Hoa Hai", transport: "Beach resort | 15 min to center" },
            { name: "Premier Village Danang Resort", zone: "Non Nuoc Beach", price: "$250-700/night", rating: "5.0★", features: ["Beach villas", "Private pools", "Luxury"], address: "99 Vo Nguyen Giap St, Ngu Hanh Son", transport: "Beach resort | Near Marble Mountains" }
        ]
    },
    "Halong Bay": {
        budget: [
            { name: "Halong Bay Budget Cruise (2D1N)", zone: "Halong Bay", price: "$80-150/night", rating: "3.5★", features: ["Basic cruise", "Shared cabin", "Meals included"], address: "Departs from Halong City or Tuan Chau", transport: "Hanoi pickup usually included" },
            { name: "Paradise Cruises (Budget tier)", zone: "Halong Bay", price: "$120-200/night", rating: "4.0★", features: ["Comfortable", "Activities", "Good food"], address: "Tuan Chau Marina, Halong City", transport: "Hanoi transfer available" },
            { name: "Indochina Sails (Budget)", zone: "Halong Bay", price: "$100-180/night", rating: "4.0★", features: ["Wooden junk", "Traditional style", "Kayaking"], address: "Halong International Cruise Port", transport: "Hanoi pickup included" }
        ],
        moderate: [
            { name: "Paradise Elegance Cruise", zone: "Halong Bay", price: "$250-400/night", rating: "4.5★", features: ["Elegant cabins", "Spa", "Fine dining"], address: "Tuan Chau Marina, Halong City", transport: "Hanoi limousine transfer" },
            { name: "Bhaya Classic Cruise", zone: "Halong Bay", price: "$200-350/night", rating: "4.5★", features: ["Authentic junk", "Sundeck", "Activities"], address: "Halong International Port", transport: "Hanoi transfer included" },
            { name: "Orchid Cruise", zone: "Halong Bay", price: "$180-320/night", rating: "4.5★", features: ["Modern comfort", "Balcony cabins", "Good service"], address: "Tuan Chau Marina", transport: "Hanoi pickup available" }
        ],
        luxury: [
            { name: "Paradise Grand Cruise", zone: "Halong Bay", price: "$500-1,200/night", rating: "5.0★", features: ["Ultimate luxury", "Butler service", "Michelin dining"], address: "Tuan Chau Marina, Halong City", transport: "Private limousine from Hanoi" },
            { name: "Heritage Line Ginger Cruise", zone: "Lan Ha Bay", price: "$400-900/night", rating: "5.0★", features: ["Colonial luxury", "Lan Ha Bay", "Spa"], address: "Got Ferry Terminal, Cat Ba", transport: "Hanoi transfer | Helicopter available" },
            { name: "Capella Cruise", zone: "Halong Bay", price: "$600-1,500/night", rating: "5.0★", features: ["Ultra luxury", "Private balconies", "Fine dining"], address: "Tuan Chau Marina", transport: "Private car from Hanoi | Seaplane option" }
        ]
    },
    "Hue": {
        budget: [
            { name: "Hue Backpackers' Hostel", zone: "Phu Hoi", price: "$7-18/night", rating: "4.0★", features: ["Social", "Rooftop bar", "Tours"], address: "10 Pham Ngu Lao St, Phu Hoi", transport: "Walking to Citadel" },
            { name: "Jade Hotel", zone: "Phu Hoi", price: "$15-35/night", rating: "4.0★", features: ["Budget hotel", "Clean", "Central"], address: "17 Nguyen Thai Hoc St, Phu Hoi", transport: "Walking to Imperial City" },
            { name: "Romance Hotel", zone: "Phu Hoi", price: "$20-45/night", rating: "4.0★", features: ["Value", "Pool", "Breakfast"], address: "16 Nguyen Thai Hoc St, Phu Hoi", transport: "Near Citadel entrance" }
        ],
        moderate: [
            { name: "Indochine Palace", zone: "Hue City", price: "$60-120/night", rating: "4.5★", features: ["Colonial style", "Pool", "Citadel views"], address: "105A Hung Vuong St, Phu Hoi", transport: "Walking to Perfume River" },
            { name: "Imperial Hotel Hue", zone: "Phu Hoi", price: "$70-140/night", rating: "4.5★", features: ["Rooftop pool", "Views", "Central"], address: "8 Hung Vuong St, Phu Hoi", transport: "Overlooking Citadel" },
            { name: "Eldora Hotel", zone: "Phu Hoi", price: "$50-100/night", rating: "4.5★", features: ["Modern", "Rooftop bar", "Good value"], address: "38 Le Loi St, Vinh Ninh", transport: "Riverside location" }
        ],
        luxury: [
            { name: "Azerai La Residence Hue", zone: "Phu Nuan", price: "$200-500/night", rating: "5.0★", features: ["Art deco luxury", "Riverside", "Colonial elegance"], address: "5 Le Loi St, Phu Nuan", transport: "Perfume River views | Central" },
            { name: "Pilgrimage Village", zone: "Thuan An", price: "$150-350/night", rating: "5.0★", features: ["Boutique resort", "Spa village", "Gardens"], address: "130 Minh Mang Rd, Thuan An", transport: "8km from city | Hotel shuttle" },
            { name: "Vedana Lagoon Resort & Spa", zone: "Phu Loc", price: "$180-400/night", rating: "5.0★", features: ["Overwater villas", "Lagoon views", "Spa"], address: "Zone 1, Phu Loc District", transport: "30km from Hue | Stunning location" }
        ]
    },
    "Chiang Mai": {
        budget: [
            { name: "Deejai Backpackers", zone: "Old City", price: "$8-20/night", rating: "4.0★", features: ["Social", "Pool", "Central"], address: "7/1 Moonmuang Rd", transport: "Walking distance temples" },
            { name: "Julie Guesthouse", zone: "Nimman", price: "$15-30/night", rating: "4.0★", features: ["Trendy area", "Clean", "Cafe"], address: "7 Nimmanhaemin Soi 5", transport: "Near cafes & shops" },
            { name: "Baan Hanibah", zone: "Old City", price: "$25-45/night", rating: "4.5★", features: ["Boutique", "Garden", "Peaceful"], address: "14 Singharat Rd", transport: "Walking distance center" }
        ],
        moderate: [
            { name: "BED Phrasingh", zone: "Old City", price: "$60-95/night", rating: "4.5★", features: ["Design hotel", "Pool", "Central location"], address: "32 Samlan Rd", transport: "Walking distance temples" },
            { name: "Rimping Village", zone: "Old City", price: "$70-110/night", rating: "4.5★", features: ["Traditional Lanna", "Pool", "Garden"], address: "14 Loikroh Rd", transport: "Near night bazaar" },
            { name: "Akyra Manor", zone: "Nimman", price: "$100-150/night", rating: "4.5★", features: ["Modern luxury", "Rooftop pool", "Trendy"], address: "22/2 Nimman Rd", transport: "In Nimman district" }
        ],
        luxury: [
            { name: "137 Pillars House", zone: "Riverside", price: "$300-600/night", rating: "5.0★", features: ["Colonial elegance", "Suites", "Spa"], address: "2 Nawatgate Rd Soi 1", transport: "Hotel car service" },
            { name: "Four Seasons Chiang Mai", zone: "Mae Rim", price: "$400-800/night", rating: "5.0★", features: ["Rice field resort", "Villas", "Spa retreat"], address: "Mae Rim-Samoeng Old Rd", transport: "Hotel transfer" },
            { name: "Dhara Dhevi", zone: "San Kamphaeng", price: "$350-700/night", rating: "5.0★", features: ["Lanna palace", "Pool villas", "Cultural resort"], address: "51/4 Sankampaeng Rd", transport: "Hotel transfer" }
        ]
    },
    "Seoul": {
        budget: [
            { name: "Kimchee Downtown Guesthouse", zone: "Jongno", price: "$20-40/night", rating: "4.0★", features: ["Social", "Rooftop", "Central"], address: "68 Supyo-ro, Jongno-gu", transport: "Line 1/2 City Hall Exit 5" },
            { name: "K-Guesthouse Dongdaemun", zone: "Jung-gu", price: "$25-45/night", rating: "4.0★", features: ["Clean", "Near market", "Breakfast"], address: "142 Nangye-ro, Jung-gu", transport: "Line 1/4 Dongdaemun Exit 8" },
            { name: "Zaza Backpackers Hongdae", zone: "Mapo", price: "$18-35/night", rating: "4.0★", features: ["Party hostel", "Bar", "Hongdae area"], address: "358-90 Seogyo-dong, Mapo-gu", transport: "Line 2 Hongdae Exit 9" }
        ],
        moderate: [
            { name: "Hotel Skypark Myeongdong", zone: "Jung-gu", price: "$80-130/night", rating: "4.5★", features: ["Shopping area", "Clean rooms", "Breakfast"], address: "17 Myeongdong 8-gil, Jung-gu", transport: "Line 4 Myeongdong Exit 6" },
            { name: "Novotel Ambassador Gangnam", zone: "Gangnam", price: "$110-180/night", rating: "4.5★", features: ["Business district", "Pool", "Modern"], address: "130 Bongeunsa-ro, Gangnam-gu", transport: "Line 2 Gangnam Exit 10" },
            { name: "Lotte City Hotel Mapo", zone: "Mapo", price: "$90-150/night", rating: "4.5★", features: ["Near Hongdae", "City views", "Restaurants"], address: "83 Tojeong-ro, Mapo-gu", transport: "Line 2 Hongdae Exit 1" }
        ],
        luxury: [
            { name: "Four Seasons Seoul", zone: "Jongno", price: "$400-800/night", rating: "5.0★", features: ["Palace views", "Michelin dining", "Spa"], address: "97 Saemunan-ro, Jongno-gu", transport: "Line 3 Gwanghwamun Exit 1" },
            { name: "Park Hyatt Seoul", zone: "Gangnam", price: "$350-700/night", rating: "5.0★", features: ["Modern luxury", "Rooftop bar", "Central Gangnam"], address: "606 Teheran-ro, Gangnam-gu", transport: "Line 2 Samseong Exit 5" },
            { name: "Signiel Seoul", zone: "Songpa", price: "$500-1200/night", rating: "5.0★", features: ["Lotte Tower", "Sky-high luxury", "Incredible views"], address: "300 Olympic-ro, Songpa-gu", transport: "Line 2/8 Jamsil Exit 1" }
        ]
    },
    "Busan": {
        budget: [
            { name: "Popcorn Hostel Haeundae", zone: "Haeundae", price: "$15-35/night", rating: "4.0★", features: ["Beach area", "Social", "Clean"], address: "19-10 Gunam-ro, Haeundae-gu", transport: "Line 2 Haeundae Exit 3" },
            { name: "Hostel Korea Busan", zone: "Jung-gu", price: "$18-38/night", rating: "4.0★", features: ["Near Jagalchi", "Breakfast", "Tours"], address: "14 Bupyeong-dong, Jung-gu", transport: "Line 1 Jagalchi Exit 7" },
            { name: "Gwangalli Guesthouse", zone: "Suyeong", price: "$20-40/night", rating: "4.0★", features: ["Beach view", "Rooftop", "Cozy"], address: "219 Gwanganhaebyeon-ro, Suyeong-gu", transport: "Line 2 Gwangan Exit 3" }
        ],
        moderate: [
            { name: "Paradise Hotel Busan", zone: "Haeundae", price: "$120-200/night", rating: "4.5★", features: ["Beachfront", "Casino", "Pool"], address: "296 Haeundaehaebyeon-ro, Haeundae-gu", transport: "Line 2 Haeundae Exit 5" },
            { name: "Lotte Hotel Busan", zone: "Busanjin", price: "$100-180/night", rating: "4.5★", features: ["City center", "Department store", "Business"], address: "772 Gaya-daero, Busanjin-gu", transport: "Line 1 Seomyeon Exit 1" },
            { name: "Brown-dot Hotel Gukje", zone: "Jung-gu", price: "$70-120/night", rating: "4.0★", features: ["Modern design", "Markets nearby", "Clean"], address: "28 Gudeok-ro, Jung-gu", transport: "Line 1 Nampo Exit 1" }
        ],
        luxury: [
            { name: "Park Hyatt Busan", zone: "Haeundae", price: "$300-600/night", rating: "5.0★", features: ["Marina views", "Infinity pool", "Fine dining"], address: "51 Marine city 1-ro, Haeundae-gu", transport: "Line 2 Centum City Exit 3" },
            { name: "The Westin Josun Busan", zone: "Haeundae", price: "$250-500/night", rating: "5.0★", features: ["Beachfront luxury", "Multiple restaurants", "Spa"], address: "67 Dongbaek-ro, Haeundae-gu", transport: "Line 2 Haeundae Exit 7" },
            { name: "Ananti Cove", zone: "Gijang", price: "$400-900/night", rating: "5.0★", features: ["Clifftop resort", "Ocean views", "Penthouse villas"], address: "268-31 Gijanghaean-ro, Gijang-gun", transport: "Hotel transfer from Haeundae" }
        ]
    },
    "Jeju Island": {
        budget: [
            { name: "Jeju Mr.egg Guesthouse", zone: "Jeju City", price: "$25-45/night", rating: "4.0★", features: ["Central", "Clean", "Helpful host"], address: "7 Gwandeok-ro 15-gil, Jeju-si", transport: "Near Dongmun Market" },
            { name: "Seogwipo Guesthouse", zone: "Seogwipo", price: "$20-40/night", rating: "4.0★", features: ["Near coast", "Kitchen", "Quiet"], address: "62 Taepyeong-ro 397beon-gil, Seogwipo", transport: "Bus 600 from Jeju City" },
            { name: "Udo Peanut Farm Guesthouse", zone: "Udo Island", price: "$30-50/night", rating: "4.5★", features: ["Island stay", "Unique", "Breakfast"], address: "Udo-myeon, Jeju-si", transport: "Ferry from Seongsan" }
        ],
        moderate: [
            { name: "Maison Glad Jeju", zone: "Jeju City", price: "$80-140/night", rating: "4.5★", features: ["Modern", "Central", "Parking"], address: "80 Noyeon-ro, Jeju-si", transport: "10 min from airport" },
            { name: "Hidden Cliff Hotel", zone: "Seogwipo", price: "$120-200/night", rating: "4.5★", features: ["Cliffside", "Infinity pool", "Ocean views"], address: "26 Ieodo-ro, Seogwipo", transport: "Rental car recommended" },
            { name: "Lotte Hotel Jeju", zone: "Seogwipo", price: "$150-250/night", rating: "4.5★", features: ["Resort", "Multiple pools", "Duty free"], address: "35 Jungmungwangwang-ro, Seogwipo", transport: "Bus 600 to Jungmun" }
        ],
        luxury: [
            { name: "Shilla Stay Jeju", zone: "Jeju City", price: "$180-350/night", rating: "5.0★", features: ["Brand hotel", "Business", "Duty free"], address: "45 Jungmungwangwang-ro, Seogwipo", transport: "15 min from airport" },
            { name: "The Shilla Jeju", zone: "Seogwipo", price: "$400-800/night", rating: "5.0★", features: ["Resort paradise", "Golf", "Multiple restaurants"], address: "75 Jungmungwangwang-ro, Seogwipo", transport: "Hotel transfer available" },
            { name: "Mercure Ambassador Jeju", zone: "Seogwipo", price: "$200-400/night", rating: "5.0★", features: ["Cliffside", "Casino", "Ocean views"], address: "486 Jungmungwangwang-ro, Seogwipo", transport: "Bus 600 to Jungmun area" }
        ]
    },
    "Beijing": {
        budget: [
            { name: "Leo Hostel", zone: "Dongcheng", price: "$15-35/night", rating: "4.0★", features: ["Social vibe", "Rooftop bar", "Near subway"], address: "52 Dazhalan Xijie, Xicheng District", transport: "Line 2 Qianmen Station Exit C" },
            { name: "Beijing Downtown Backpackers", zone: "Dongcheng", price: "$12-30/night", rating: "4.0★", features: ["Hutong location", "Kitchen", "Tours"], address: "85 Nanluoguxiang, Dongcheng District", transport: "Line 6/8 Nanluoguxiang Station Exit A" },
            { name: "City Walls Hostel", zone: "Dongcheng", price: "$18-40/night", rating: "4.5★", features: ["Clean", "Helpful staff", "Central"], address: "Donghuamen St, Dongcheng District", transport: "Line 1 Tiananmen East Station" }
        ],
        moderate: [
            { name: "Hotel Kapok", zone: "Dongcheng", price: "$80-140/night", rating: "4.5★", features: ["Boutique", "Wangfujing area", "Modern"], address: "16 Donghuamen St, Dongcheng District", transport: "Line 1 Wangfujing Station Exit A" },
            { name: "Novotel Beijing Peace", zone: "Dongcheng", price: "$90-160/night", rating: "4.0★", features: ["Central location", "Pool", "Business"], address: "3 Jinyu Hutong, Dongcheng District", transport: "Line 1 Wangfujing Station Exit B" },
            { name: "Grand Millennium Beijing", zone: "Chaoyang", price: "$100-180/night", rating: "4.5★", features: ["Near Fortune Plaza", "Pool", "Spa"], address: "7 East Third Ring Rd, Chaoyang District", transport: "Line 10 Hujialou Station Exit D" }
        ],
        luxury: [
            { name: "The Peninsula Beijing", zone: "Dongcheng", price: "$350-650/night", rating: "5.0★", features: ["Wangfujing location", "Luxury shopping", "Fine dining"], address: "8 Goldfish Ln, Dongcheng District", transport: "Line 1 Wangfujing Station Exit C" },
            { name: "China World Summit Wing", zone: "Chaoyang", price: "$400-750/night", rating: "5.0★", features: ["High floors", "City views", "Luxury service"], address: "1 Jianguomenwai Ave, Chaoyang District", transport: "Line 1/10 Guomao Station Exit B" },
            { name: "The Opposite House", zone: "Chaoyang", price: "$320-580/night", rating: "5.0★", features: ["Contemporary design", "Sanlitun location", "Rooftop pool"], address: "11 Sanlitun Rd, Chaoyang District", transport: "Line 10 Tuanjiehu Station Exit B" }
        ]
    },
    "Shanghai": {
        budget: [
            { name: "Mingtown Hiker Youth Hostel", zone: "Huangpu", price: "$12-28/night", rating: "4.0★", features: ["People's Square area", "Social", "Tours"], address: "450 Jiangxi Middle Rd, Huangpu District", transport: "Line 1/2/8 People's Square Station Exit 1" },
            { name: "Blue Mountain Bund Youth Hostel", zone: "Huangpu", price: "$15-32/night", rating: "4.0★", features: ["Near Bund", "Rooftop terrace", "Clean"], address: "555 Jiangyin Rd, Huangpu District", transport: "Line 9 Xiaonanmen Station Exit 2" },
            { name: "Hanting Express Shanghai Bund", zone: "Huangpu", price: "$25-45/night", rating: "3.5★", features: ["Budget chain", "Central", "Clean"], address: "99 Guangdong Rd, Huangpu District", transport: "Line 2/10 Nanjing East Rd Station Exit 6" }
        ],
        moderate: [
            { name: "Les Suites Orient Bund", zone: "Huangpu", price: "$110-190/night", rating: "4.5★", features: ["Bund views", "Spacious suites", "Central"], address: "1 Jinling E Rd, Huangpu District", transport: "Line 10 Yuyuan Garden Station Exit 3" },
            { name: "Novotel Shanghai Atlantis", zone: "Jing'an", price: "$90-150/night", rating: "4.0★", features: ["Jing'an Temple area", "Pool", "Metro access"], address: "728 Pudong Ave, Pudong District", transport: "Line 2/7 Jing'an Temple Station Exit 2" },
            { name: "Renaissance Shanghai Yu Garden", zone: "Huangpu", price: "$120-200/night", rating: "4.5★", features: ["Old town location", "Rooftop pool", "Modern"], address: "159 Henan South Rd, Huangpu District", transport: "Line 10 Yuyuan Garden Station Exit 1" }
        ],
        luxury: [
            { name: "The Peninsula Shanghai", zone: "Huangpu", price: "$450-850/night", rating: "5.0★", features: ["Bund location", "Art Deco", "Luxury shopping"], address: "32 Zhongshan Dong Yi Rd, Huangpu District", transport: "Line 2/10 Nanjing East Rd Station Exit 1" },
            { name: "Waldorf Astoria Shanghai", zone: "Huangpu", price: "$380-700/night", rating: "5.0★", features: ["Historic building", "Bund views", "Fine dining"], address: "2 Zhongshan Dong Yi Rd, Huangpu District", transport: "Line 2/10 Nanjing East Rd Station Exit 4" },
            { name: "The Ritz-Carlton Shanghai Pudong", zone: "Pudong", price: "$320-600/night", rating: "5.0★", features: ["IFC Mall", "City views", "Luxury spa"], address: "8 Century Ave, Pudong District", transport: "Line 2 Lujiazui Station Exit 6" }
        ]
    },
    "Hong Kong": {
        budget: [
            { name: "Yesinn Hostel Causeway Bay", zone: "Causeway Bay", price: "$20-45/night", rating: "4.0★", features: ["Central", "Clean capsules", "Social"], address: "25/F, Yue Kwong Bldg, Lockhart Rd", transport: "MTR Causeway Bay Station Exit E" },
            { name: "Mini Hotel Central", zone: "Central", price: "$35-70/night", rating: "4.0★", features: ["Compact rooms", "Good location", "Modern"], address: "38 Ice House St, Central", transport: "MTR Central Station Exit D1" },
            { name: "Hop Inn on Carnarvon", zone: "Tsim Sha Tsui", price: "$30-60/night", rating: "3.5★", features: ["Budget", "TST location", "Clean"], address: "7 Carnarvon Rd, Tsim Sha Tsui", transport: "MTR Tsim Sha Tsui Station Exit B1" }
        ],
        moderate: [
            { name: "Hotel ICON", zone: "Tsim Sha Tsui", price: "$150-280/night", rating: "4.5★", features: ["Harbour views", "Design hotel", "Pool"], address: "17 Science Museum Rd, Tsim Sha Tsui East", transport: "MTR East Tsim Sha Tsui Station Exit P2" },
            { name: "Dorsett Wanchai", zone: "Wan Chai", price: "$120-220/night", rating: "4.0★", features: ["Convention Centre area", "Modern", "Rooftop pool"], address: "387-397 Queen's Rd East, Wan Chai", transport: "MTR Wan Chai Station Exit A3" },
            { name: "Hyatt Centric Victoria Harbour", zone: "Tsim Sha Tsui", price: "$180-320/night", rating: "4.5★", features: ["Harbour views", "Rooftop bar", "Modern"], address: "1 North Point Estate Path, Tsim Sha Tsui", transport: "MTR East Tsim Sha Tsui Station Exit J" }
        ],
        luxury: [
            { name: "The Peninsula Hong Kong", zone: "Tsim Sha Tsui", price: "$550-1000/night", rating: "5.0★", features: ["Historic luxury", "Rooftop helipad", "Butler service"], address: "Salisbury Rd, Tsim Sha Tsui", transport: "MTR Tsim Sha Tsui Station Exit L6" },
            { name: "Mandarin Oriental Hong Kong", zone: "Central", price: "$480-900/night", rating: "5.0★", features: ["Central location", "Michelin dining", "Luxury spa"], address: "5 Connaught Rd Central", transport: "MTR Central Station Exit A" },
            { name: "The Ritz-Carlton Hong Kong", zone: "Tsim Sha Tsui", price: "$520-950/night", rating: "5.0★", features: ["Highest hotel", "Ozone bar", "Stunning views"], address: "1 Austin Rd West, Tsim Sha Tsui", transport: "MTR Kowloon Station Exit C1" }
        ]
    },
    "Xian": {
        budget: [
            { name: "Han Tang Inn", zone: "Yanta", price: "$15-30/night", rating: "4.0★", features: ["Near City Wall", "Traditional", "Tours"], address: "Near South Gate, Yanta District", transport: "Metro Line 2 Yongningmen Station Exit A" },
            { name: "Shuyuan Youth Hostel", zone: "Beilin", price: "$12-28/night", rating: "4.5★", features: ["Courtyard", "Social", "Central"], address: "Shuyuanmen, Beilin District", transport: "Metro Line 2 Yongningmen Station Exit C" },
            { name: "Xi'an Xiangzimen Youth Hostel", zone: "Lianhu", price: "$10-25/night", rating: "4.0★", features: ["Muslim Quarter", "Friendly", "Clean"], address: "Near Drum Tower, Lianhu District", transport: "Metro Line 2 Zhonglou Station Exit D" }
        ],
        moderate: [
            { name: "Grand Park Xi'an", zone: "Yanta", price: "$80-140/night", rating: "4.0★", features: ["Near Big Goose Pagoda", "Pool", "Modern"], address: "12 Huancheng S Rd, Yanta District", transport: "Metro Line 3/4 Dayan Pagoda Station Exit B" },
            { name: "Hilton Xi'an", zone: "Beilin", price: "$100-180/night", rating: "4.5★", features: ["City center", "Multiple restaurants", "Pool"], address: "199 Dongxin St, Beilin District", transport: "Metro Line 2 Yongningmen Station Exit D" },
            { name: "Wyndham Grand Xian South", zone: "Yanta", price: "$90-160/night", rating: "4.0★", features: ["South Gate area", "Modern", "Good value"], address: "168 Ci'en Rd, Yanta District", transport: "Metro Line 3/4 Dayan Pagoda Station Exit C" }
        ],
        luxury: [
            { name: "Sofitel Xian on Renmin Square", zone: "Lianhu", price: "$180-350/night", rating: "5.0★", features: ["Central square", "French luxury", "Spa"], address: "319 Dongxin St, Lianhu District", transport: "Metro Line 2 Zhonglou Station Exit A" },
            { name: "The Ritz-Carlton Xi'an", zone: "Beilin", price: "$250-500/night", rating: "5.0★", features: ["Near Drum Tower", "Luxury dining", "Spa"], address: "50 Keji Rd, Yanta District", transport: "Metro Line 2 Xiaozhai Station Exit A" },
            { name: "Grand Hyatt Xi'an", zone: "Yanta", price: "$200-420/night", rating: "5.0★", features: ["Modern luxury", "Rooftop bar", "Pool"], address: "12 Jinye Rd, Yanta District", transport: "Metro Line 2 Xiaozhai Station then taxi" }
        ]
    },
    "Chengdu": {
        budget: [
            { name: "Lazybones Hostel", zone: "Jinjiang", price: "$12-30/night", rating: "4.5★", features: ["Chunxi Rd area", "Social", "Tours"], address: "288 Wuhouci St, Jinjiang District", transport: "Metro Line 3 Chunxi Road Station Exit B" },
            { name: "Mix Hostel", zone: "Qingyang", price: "$10-25/night", rating: "4.0★", features: ["Kuanzhai Alley", "Bar", "Clean"], address: "Near Kuanzhai Alley, Qingyang District", transport: "Metro Line 4 Kuanzhai Alley Station Exit A" },
            { name: "The Lazy Panda Hostel", zone: "Wuhou", price: "$15-32/night", rating: "4.0★", features: ["Quiet", "Kitchen", "Garden"], address: "Near Wuhou Temple, Wuhou District", transport: "Metro Line 3 Gaoshengqiao Station Exit A" }
        ],
        moderate: [
            { name: "The Temple House", zone: "Qingyang", price: "$180-320/night", rating: "4.5★", features: ["Boutique", "Design hotel", "Courtyard"], address: "81 Bitieshi St, Qingyang District", transport: "Metro Line 4 Kuanzhai Alley Station Exit B" },
            { name: "Niccolo Chengdu", zone: "Jinjiang", price: "$140-260/night", rating: "4.5★", features: ["Modern luxury", "IFS area", "Rooftop bar"], address: "1 Shuijing Fang St, Jinjiang District", transport: "Metro Line 2/3 Chunxi Road Station Exit A" },
            { name: "Fraser Suites Chengdu", zone: "Jinjiang", price: "$100-180/night", rating: "4.0★", features: ["Serviced apartments", "Central", "Kitchen"], address: "49 Daxing St, Jinjiang District", transport: "Metro Line 3 Chunxi Road Station Exit C" }
        ],
        luxury: [
            { name: "The Ritz-Carlton Chengdu", zone: "Qingyang", price: "$250-500/night", rating: "5.0★", features: ["Tianfu Square", "Luxury spa", "Fine dining"], address: "8 Shuncheng Ave, Qingyang District", transport: "Metro Line 1/2 Tianfu Square Station Exit B" },
            { name: "Shangri-La Chengdu", zone: "Jinjiang", price: "$200-400/night", rating: "5.0★", features: ["River views", "Multiple restaurants", "Spa"], address: "9 Binjiang E Rd, Jinjiang District", transport: "Metro Line 2 Niuwangmiao Station Exit A" },
            { name: "Grand Hyatt Chengdu", zone: "Jinjiang", price: "$180-380/night", rating: "5.0★", features: ["IFS Mall", "Shopping access", "Modern luxury"], address: "5 Jiaozi Ave, Jinjiang District", transport: "Metro Line 2/3 Chunxi Road Station Exit D" }
        ]
    },
    "Guilin": {
        budget: [
            { name: "Wada Hostel", zone: "Xiufeng", price: "$12-28/night", rating: "4.0★", features: ["Backpacker favorite", "Tours", "Central"], address: "208 Zhongshan Middle Rd, Xiufeng District", transport: "Bus 2 to Zhongshan Rd" },
            { name: "Guilin Riverside Hostel", zone: "Xiangshan", price: "$15-30/night", rating: "4.0★", features: ["River views", "Social", "Clean"], address: "Near Li River, Xiangshan District", transport: "Bus 11 to Elephant Trunk Hill" },
            { name: "Yangshuo Village Inn", zone: "Yangshuo", price: "$10-25/night", rating: "4.5★", features: ["Countryside", "Quiet", "Helpful staff"], address: "Yangshuo County", transport: "Bus from Guilin Bus Station" }
        ],
        moderate: [
            { name: "Lijiang Waterfall Hotel", zone: "Xiangshan", price: "$90-160/night", rating: "4.5★", features: ["Waterfall facade", "River views", "Unique"], address: "1 Shanhu Beilu, Xiangshan District", transport: "Bus 2/23 to Lijiang Theater" },
            { name: "Shangri-La Guilin", zone: "Xiangshan", price: "$130-240/night", rating: "4.5★", features: ["Li River location", "Pool", "Mountain views"], address: "111 Huancheng N 2nd Rd, Xiangshan District", transport: "Bus 3 to Shangri-La" },
            { name: "Guilin Bravo Hotel", zone: "Xiufeng", price: "$80-140/night", rating: "4.0★", features: ["Central", "Modern", "Good service"], address: "14 Ronghu Beilu, Xiufeng District", transport: "Bus 1/22 to downtown" }
        ],
        luxury: [
            { name: "Banyan Tree Yangshuo", zone: "Yangshuo", price: "$350-650/night", rating: "5.0★", features: ["River resort", "Villas", "Spa sanctuary"], address: "Yangshuo County", transport: "Hotel transfer from Guilin" },
            { name: "Alila Yangshuo", zone: "Yangshuo", price: "$280-550/night", rating: "5.0★", features: ["Sugar mill conversion", "Design hotel", "Pool"], address: "Yangshuo County", transport: "Hotel transfer available" },
            { name: "Guilin Universal Hotel", zone: "Qixing", price: "$200-400/night", rating: "5.0★", features: ["Near Seven Star Park", "Business", "Spa"], address: "38 Huancheng N 3rd Rd, Qixing District", transport: "Bus 10/11 to Seven Star Park" }
        ]
    },
    "Hangzhou": {
        budget: [
            { name: "Mingtown Hiker Youth Hostel", zone: "Xihu", price: "$12-28/night", rating: "4.0★", features: ["Near West Lake", "Tours", "Social"], address: "101-6 Nanshan Rd, Xihu District", transport: "Bus Y3 to Leifeng Pagoda" },
            { name: "West Lake International Youth Hostel", zone: "Xihu", price: "$15-32/night", rating: "4.5★", features: ["Lake views", "Clean", "Central"], address: "35 Nanshan Rd, Xihu District", transport: "Metro Line 1 Longxiangqiao Station Exit D then bus" },
            { name: "Hanting Express West Lake", zone: "Shangcheng", price: "$25-45/night", rating: "3.5★", features: ["Budget chain", "Near Hefang St", "Clean"], address: "Hefang St, Shangcheng District", transport: "Metro Line 1 Dingan Rd Station Exit C" }
        ],
        moderate: [
            { name: "Hyatt Regency Hangzhou", zone: "Shangcheng", price: "$120-220/night", rating: "4.5★", features: ["CBD location", "Modern", "Rooftop pool"], address: "28 Hubin Rd, Shangcheng District", transport: "Metro Line 1 Longxiangqiao Station Exit A" },
            { name: "West Lake State Guest House", zone: "Xihu", price: "$140-260/night", rating: "4.5★", features: ["Historic", "Lake location", "Gardens"], address: "18 Yanggongdi, Xihu District", transport: "Bus 7/807 to Gong Beikou" },
            { name: "Landison Plaza Hotel", zone: "Shangcheng", price: "$90-160/night", rating: "4.0★", features: ["City center", "Shopping area", "Pool"], address: "333 Yan'an Rd, Shangcheng District", transport: "Metro Line 1 Wulin Square Station Exit A" }
        ],
        luxury: [
            { name: "Four Seasons Hotel Hangzhou", zone: "Xihu", price: "$380-700/night", rating: "5.0★", features: ["West Lake views", "Luxury spa", "Fine dining"], address: "5 Lingyin Rd, Xihu District", transport: "Taxi from Metro Line 2 Fengtan Rd Station" },
            { name: "Amanfayun", zone: "Xihu", price: "$600-1200/night", rating: "5.0★", features: ["Tea village resort", "Private villas", "Exclusive"], address: "22 Fayun Ln, Xihu District", transport: "Hotel transfer from city" },
            { name: "Banyan Tree Hangzhou", zone: "Xihu", price: "$320-600/night", rating: "5.0★", features: ["Lake views", "Spa sanctuary", "Luxury villas"], address: "2 Zijingang Rd, Xihu District", transport: "Taxi from Metro Line 1" }
        ]
    },
    "Shenzhen": {
        budget: [
            { name: "Shenzhen Nanshan Youth Hostel", zone: "Nanshan", price: "$12-28/night", rating: "4.0★", features: ["OCT area", "Social", "Clean"], address: "Nanshan District", transport: "Metro Line 1 OCT Station Exit B" },
            { name: "Orange Hotel Huaqiangbei", zone: "Futian", price: "$25-45/night", rating: "4.0★", features: ["Electronics market", "Modern", "Budget"], address: "Huaqiang N Rd, Futian District", transport: "Metro Line 2 Huaqiang Rd Station Exit A" },
            { name: "Citadines Shenzhen", zone: "Futian", price: "$35-65/night", rating: "4.0★", features: ["Serviced apt", "Kitchen", "Central"], address: "Futian District", transport: "Metro Line 3 Futian Station Exit C" }
        ],
        moderate: [
            { name: "Crowne Plaza Shenzhen", zone: "Nanshan", price: "$100-180/night", rating: "4.5★", features: ["OCT area", "Pool", "Convention"], address: "9028 Shennan Rd, Nanshan District", transport: "Metro Line 1/2 Window of the World Station Exit A" },
            { name: "Grand Hyatt Shenzhen", zone: "Luohu", price: "$130-240/night", rating: "4.5★", features: ["Kingkey 100", "City views", "Luxury"], address: "5016 Shennan E Rd, Luohu District", transport: "Metro Line 1/2 Grand Theatre Station Exit F" },
            { name: "Hyatt Regency Shenzhen Airport", zone: "Bao'an", price: "$110-200/night", rating: "4.5★", features: ["Airport hotel", "Modern", "Convenient"], address: "Bao'an District", transport: "Airport shuttle" }
        ],
        luxury: [
            { name: "The St. Regis Shenzhen", zone: "Futian", price: "$280-550/night", rating: "5.0★", features: ["Financial district", "Butler service", "Pool"], address: "5016 Shennan E Rd, Futian District", transport: "Metro Line 1 Shopping Park Station Exit A" },
            { name: "Four Seasons Hotel Shenzhen", zone: "Futian", price: "$320-600/night", rating: "5.0★", features: ["CBD location", "Luxury spa", "Fine dining"], address: "138 Fuhua San Rd, Futian District", transport: "Metro Line 1 Shopping Park Station Exit D" },
            { name: "Ritz-Carlton Shenzhen", zone: "Futian", price: "$250-500/night", rating: "5.0★", features: ["Luxury tower", "Rooftop bar", "Spa"], address: "116 Fuhua San Rd, Futian District", transport: "Metro Line 1/3 Shopping Park Station Exit C" }
        ]
    },
    "Guangzhou": {
        budget: [
            { name: "Guangzhou Riverside Youth Hostel", zone: "Yuexiu", price: "$12-28/night", rating: "4.0★", features: ["River views", "Social", "Tours"], address: "Yanjiang Rd, Yuexiu District", transport: "Metro Line 6 Beijing Rd Station Exit B" },
            { name: "Canton Hostel", zone: "Liwan", price: "$15-30/night", rating: "4.0★", features: ["Shamian Island", "Historic", "Clean"], address: "Shamian St, Liwan District", transport: "Metro Line 1 Huangsha Station Exit F" },
            { name: "Orange Hotel Guangzhou", zone: "Tianhe", price: "$25-45/night", rating: "3.5★", features: ["Budget chain", "CBD", "Modern"], address: "Tianhe District", transport: "Metro Line 3 Tianhe Coach Terminal Station" }
        ],
        moderate: [
            { name: "Grand Hyatt Guangzhou", zone: "Tianhe", price: "$140-260/night", rating: "4.5★", features: ["Pearl River views", "IFC Mall", "Pool"], address: "12 Zhujiang W Rd, Tianhe District", transport: "Metro Line 3/5 Zhujiang New Town Station Exit B1" },
            { name: "Sofitel Guangzhou Sunrich", zone: "Tianhe", price: "$110-200/night", rating: "4.5★", features: ["CBD location", "French luxury", "Spa"], address: "988 Tianhe Rd, Tianhe District", transport: "Metro Line 3 Tiyu Xilu Station Exit B" },
            { name: "The Westin Guangzhou", zone: "Yuexiu", price: "$130-240/night", rating: "4.5★", features: ["Downtown", "Pearl River views", "Pool"], address: "6 Linhe Middle Rd, Tianhe District", transport: "Metro Line 3 Linhexi Station Exit A" }
        ],
        luxury: [
            { name: "Four Seasons Hotel Guangzhou", zone: "Tianhe", price: "$350-650/night", rating: "5.0★", features: ["IFC Mall", "River views", "Luxury spa"], address: "5 Zhujiang W Rd, Tianhe District", transport: "Metro Line 3/5 Zhujiang New Town Station Exit A" },
            { name: "Mandarin Oriental Guangzhou", zone: "Tianhe", price: "$280-550/night", rating: "5.0★", features: ["Pearl River location", "Fine dining", "Spa"], address: "389 Tianhe Rd, Tianhe District", transport: "Metro Line 3 Tiyu Xilu Station Exit C" },
            { name: "The Ritz-Carlton Guangzhou", zone: "Tianhe", price: "$320-600/night", rating: "5.0★", features: ["Pearl River views", "Luxury service", "Rooftop bar"], address: "3 Xing'an Rd, Tianhe District", transport: "Metro Line 3/5 Zhujiang New Town Station Exit D" }
        ]
    },
    "Suzhou": {
        budget: [
            { name: "Mingtown Suzhou Youth Hostel", zone: "Gusu", price: "$12-28/night", rating: "4.0★", features: ["Near gardens", "Courtyard", "Tours"], address: "Pingjiang Rd area, Gusu District", transport: "Metro Line 1 Xiangmen Station Exit 5" },
            { name: "Suzhou Dongmen International Youth Hostel", zone: "Gusu", price: "$15-30/night", rating: "4.0★", features: ["Traditional", "Quiet", "Central"], address: "Gusu District", transport: "Metro Line 4 Beisita Station Exit 1" },
            { name: "Hanting Express Guanqian Street", zone: "Gusu", price: "$25-45/night", rating: "3.5★", features: ["Budget chain", "Shopping area", "Clean"], address: "Guanqian St, Gusu District", transport: "Metro Line 1 Leqiao Station Exit 2" }
        ],
        moderate: [
            { name: "Pan Pacific Suzhou", zone: "SIP", price: "$110-200/night", rating: "4.5★", features: ["Jinji Lake views", "Modern", "Pool"], address: "259 Xinggang St, Suzhou Industrial Park", transport: "Metro Line 1 Xinghai Square Station Exit 3" },
            { name: "Hyatt Regency Suzhou", zone: "SIP", price: "$120-220/night", rating: "4.5★", features: ["Lake views", "Convention", "Spa"], address: "88 Donghuan Rd, Suzhou Industrial Park", transport: "Metro Line 1 Donghuan Rd Station Exit 2" },
            { name: "Scholars Hotel Suzhou", zone: "Gusu", price: "$90-160/night", rating: "4.0★", features: ["Garden hotel", "Traditional", "Central"], address: "Near Humble Administrator's Garden", transport: "Metro Line 4 Beisita Station Exit 1" }
        ],
        luxury: [
            { name: "Shangri-La Suzhou", zone: "SIP", price: "$200-400/night", rating: "5.0★", features: ["Jinji Lake location", "Luxury spa", "Multiple restaurants"], address: "168 Ta Yuan Rd, Suzhou Industrial Park", transport: "Metro Line 1 Dongfang Zhimen Station Exit 1" },
            { name: "InterContinental Suzhou", zone: "SIP", price: "$180-350/night", rating: "5.0★", features: ["Lake views", "Modern luxury", "Pool"], address: "288 Xinggang St, Suzhou Industrial Park", transport: "Metro Line 1 Xinghai Square Station Exit 5" },
            { name: "Suzhou Marriott Hotel", zone: "SIP", price: "$160-320/night", rating: "5.0★", features: ["Business hotel", "Convention center", "Spa"], address: "181 Xinggang St, Suzhou Industrial Park", transport: "Metro Line 1 Xinghai Square Station Exit 2" }
        ]
    },
    "Nanjing": {
        budget: [
            { name: "Nanjing Cloudsky International Youth Hostel", zone: "Qinhuai", price: "$12-28/night", rating: "4.0★", features: ["Fuzimiao area", "Social", "Tours"], address: "Qinhuai District", transport: "Metro Line 3 Fuzimiao Station Exit 1" },
            { name: "Hanting Express Xinjiekou", zone: "Qinhuai", price: "$25-45/night", rating: "3.5★", features: ["Shopping area", "Central", "Budget"], address: "Xinjiekou, Qinhuai District", transport: "Metro Line 1/2 Xinjiekou Station Exit 12" },
            { name: "Orange Hotel Nanjing", zone: "Xuanwu", price: "$30-50/night", rating: "4.0★", features: ["Near station", "Modern", "Good value"], address: "Xuanwu District", transport: "Metro Line 1 Nanjing Station Exit 2" }
        ],
        moderate: [
            { name: "Fairmont Nanjing", zone: "Jianye", price: "$130-240/night", rating: "4.5★", features: ["Nanjing Eye views", "Modern", "Pool"], address: "333 Jiangdong Middle Rd, Jianye District", transport: "Metro Line 10 Lvbo Station Exit 2" },
            { name: "Jumeirah Nanjing", zone: "Xuanwu", price: "$140-260/night", rating: "4.5★", features: ["Luxury brand", "Xuanwu Lake views", "Spa"], address: "1 Zhongyang Rd, Xuanwu District", transport: "Metro Line 1 Gulou Station Exit 4A" },
            { name: "Grand Metropark Hotel Nanjing", zone: "Xuanwu", price: "$100-180/night", rating: "4.0★", features: ["Central", "Presidential Palace area", "Good service"], address: "319 Zhongshan E Rd, Xuanwu District", transport: "Metro Line 2/3 Daxinggong Station Exit 5" }
        ],
        luxury: [
            { name: "The Ritz-Carlton Nanjing", zone: "Gulou", price: "$250-500/night", rating: "5.0★", features: ["Zifeng Tower", "City views", "Luxury spa"], address: "1 Zhongyang Rd, Gulou District", transport: "Metro Line 1 Gulou Station Exit 4A" },
            { name: "InterContinental Nanjing", zone: "Gulou", price: "$200-400/night", rating: "5.0★", features: ["Drum Tower area", "Modern luxury", "Pool"], address: "1 Zhongshan Rd, Gulou District", transport: "Metro Line 1 Gulou Station Exit 1" },
            { name: "Jumeirah Nanjing", zone: "Xuanwu", price: "$220-450/night", rating: "5.0★", features: ["Lake views", "Luxury service", "Fine dining"], address: "1 Zhongyang Rd, Xuanwu District", transport: "Metro Line 1 Gulou Station Exit 4A" }
        ]
    },
    "Chongqing": {
        budget: [
            { name: "Chongqing Lazy Bones Hostel", zone: "Yuzhong", price: "$12-28/night", rating: "4.0★", features: ["Jiefangbei area", "Social", "Tours"], address: "Yuzhong District", transport: "Metro Line 2 Linjiangmen Station Exit 1B" },
            { name: "Hanting Express Jiefangbei", zone: "Yuzhong", price: "$25-45/night", rating: "3.5★", features: ["Central", "Budget chain", "Clean"], address: "Jiefangbei, Yuzhong District", transport: "Metro Line 2 Linjiangmen Station Exit 1A" },
            { name: "Chongqing Cloudland International Youth Hostel", zone: "Yuzhong", price: "$15-30/night", rating: "4.0★", features: ["River views", "Clean", "Helpful"], address: "Yuzhong District", transport: "Metro Line 1/6 Xiaoshizi Station Exit 5B" }
        ],
        moderate: [
            { name: "Hyatt Regency Chongqing", zone: "Yuzhong", price: "$110-200/night", rating: "4.5★", features: ["Jiefangbei location", "Modern", "Pool"], address: "2 Zhourong Rd, Yuzhong District", transport: "Metro Line 2 Linjiangmen Station Exit 2" },
            { name: "JW Marriott Chongqing", zone: "Yuzhong", price: "$130-240/night", rating: "4.5★", features: ["Luxury brand", "River views", "Spa"], address: "235 Minzu Rd, Yuzhong District", transport: "Metro Line 2 Linjiangmen Station Exit 3" },
            { name: "InterContinental Chongqing", zone: "Yuzhong", price: "$120-220/night", rating: "4.5★", features: ["Jiefangbei area", "Convention", "Pool"], address: "101 Minzu Rd, Yuzhong District", transport: "Metro Line 2 Linjiangmen Station Exit 1C" }
        ],
        luxury: [
            { name: "The Ritz-Carlton Chongqing", zone: "Jiangbei", price: "$200-400/night", rating: "5.0★", features: ["Jiangbeizui CBD", "River views", "Luxury spa"], address: "6 Qingyun Rd, Jiangbei District", transport: "Metro Line 6 Dabei Station Exit 2" },
            { name: "Shangri-La Chongqing", zone: "Yuzhong", price: "$180-350/night", rating: "5.0★", features: ["River location", "Multiple restaurants", "Pool"], address: "33 Xinhua Rd, Yuzhong District", transport: "Metro Line 1/6 Xiaoshizi Station Exit 8" },
            { name: "Sheraton Chongqing", zone: "Nan'an", price: "$150-300/night", rating: "5.0★", features: ["Nanshan area", "City views", "Convention"], address: "19 Nanshanlu, Nan'an District", transport: "Metro Line 6 Shangxin St Station then bus" }
        ]
    },
    "Kunming": {
        budget: [
            { name: "Cloudland International Youth Hostel", zone: "Wuhua", price: "$10-25/night", rating: "4.0★", features: ["Green Lake area", "Social", "Tours"], address: "Near Green Lake, Wuhua District", transport: "Bus 100 to Green Lake" },
            { name: "Camellia Youth Hostel", zone: "Wuhua", price: "$12-28/night", rating: "4.0★", features: ["Traditional courtyard", "Quiet", "Clean"], address: "Wenlin St, Wuhua District", transport: "Metro Line 2 Yuantong St Station Exit A" },
            { name: "Hanting Express Nanping", zone: "Wuhua", price: "$25-45/night", rating: "3.5★", features: ["Shopping area", "Budget", "Central"], address: "Nanping St, Wuhua District", transport: "Metro Line 1/2 Nanping St Station Exit B" }
        ],
        moderate: [
            { name: "Green Lake Hotel", zone: "Wuhua", price: "$100-180/night", rating: "4.0★", features: ["Lake views", "Garden setting", "Historic"], address: "6 Cuihu S Rd, Wuhua District", transport: "Bus 100 to Green Lake" },
            { name: "Crowne Plaza Kunming", zone: "Wuhua", price: "$110-200/night", rating: "4.5★", features: ["City center", "Modern", "Pool"], address: "498 Beijing Rd, Wuhua District", transport: "Metro Line 2 Yuantong St Station Exit C" },
            { name: "Grand Park Kunming", zone: "Panlong", price: "$90-160/night", rating: "4.0★", features: ["Business district", "Good value", "Spa"], address: "12 Qingnian Rd, Panlong District", transport: "Metro Line 1/2 Tangzixiang Station Exit D" }
        ],
        luxury: [
            { name: "InterContinental Kunming", zone: "Wuhua", price: "$150-300/night", rating: "5.0★", features: ["Green Lake proximity", "Luxury spa", "Fine dining"], address: "889 Beijing Rd, Wuhua District", transport: "Metro Line 2 Yuantong St Station Exit B" },
            { name: "Wyndham Grand Plaza Royale", zone: "Wuhua", price: "$130-260/night", rating: "5.0★", features: ["City center", "Modern luxury", "Convention"], address: "16 Dongfeng Dong Rd, Wuhua District", transport: "Metro Line 1/2 Tangzixiang Station Exit A" },
            { name: "Sofitel Kunming", zone: "Xishan", price: "$140-280/night", rating: "5.0★", features: ["Dianchi Lake area", "French luxury", "Pool"], address: "757 Dianchi Rd, Xishan District", transport: "Bus 73 to Dianchi area" }
        ]
    },
    "Lijiang": {
        budget: [
            { name: "Mama Naxi Guesthouse", zone: "Gucheng", price: "$15-35/night", rating: "4.5★", features: ["Old Town", "Family run", "Cultural"], address: "Lijiang Old Town, Gucheng District", transport: "Walk within Old Town" },
            { name: "Lijiang Zen Garden Hotel", zone: "Gucheng", price: "$18-38/night", rating: "4.0★", features: ["Courtyard", "Peaceful", "Traditional"], address: "Wuyi St, Lijiang Old Town", transport: "Walk within Old Town" },
            { name: "Lijiang Old Town Hostel", zone: "Gucheng", price: "$12-28/night", rating: "4.0★", features: ["Social", "Bar", "Tours"], address: "Xinyi St, Lijiang Old Town", transport: "Bus 2/13 to Old Town" }
        ],
        moderate: [
            { name: "Pullman Lijiang Resort", zone: "Gucheng", price: "$110-200/night", rating: "4.5★", features: ["Old Town views", "Modern", "Pool"], address: "147 Xianghe Rd, Gucheng District", transport: "Bus 11 to resort area" },
            { name: "InterContinental Lijiang", zone: "Gucheng", price: "$130-240/night", rating: "4.5★", features: ["Ancient town resort", "Spa", "Cultural"], address: "276 Xiangjiang Rd, Gucheng District", transport: "Bus 16 to resort" },
            { name: "Banyan Tree Lijiang", zone: "Gucheng", price: "$180-350/night", rating: "5.0★", features: ["Private villas", "Mountain views", "Spa"], address: "Yuerong Rd, Gucheng District", transport: "Hotel transfer from Old Town" }
        ],
        luxury: [
            { name: "Hyatt Regency Lijiang", zone: "Gucheng", price: "$200-400/night", rating: "5.0★", features: ["Jade Dragon views", "Luxury resort", "Multiple pools"], address: "23 Xiangjiang Rd, Gucheng District", transport: "Hotel shuttle from Old Town" },
            { name: "Banyan Tree Lijiang", zone: "Gucheng", price: "$280-550/night", rating: "5.0★", features: ["Private villas", "Spa sanctuary", "Mountain resort"], address: "Yuerong Rd, Gucheng District", transport: "Hotel private transfer" },
            { name: "Amandayan", zone: "Gucheng", price: "$800-1500/night", rating: "5.0★", features: ["Ultra luxury", "Old Town location", "Exclusive villas"], address: "Lijiang Old Town, Gucheng District", transport: "Hotel private transfer" }
        ]
    }
};

// DOM Elements
const itineraryContent = document.getElementById('itineraryContent');
const searchForm = document.getElementById('searchForm');
const newsletterForm = document.getElementById('newsletterForm');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const countrySelect = document.getElementById('country');
const citySelect = document.getElementById('city');
const addCityBtn = document.getElementById('addCityBtn');
const selectedCitiesDiv = document.getElementById('selectedCities');
const darkModeToggle = document.getElementById('darkModeToggle');
const languageSelector = document.getElementById('languageSelector');
const currencySelector = document.getElementById('currencySelector');

// Selected cities array
let selectedCities = [];

// Current settings
let currentLanguage = localStorage.getItem('language') || 'en';
let currentCurrency = localStorage.getItem('currency') || 'USD';
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Travel advisories and safety tips
const travelAdvisories = {
    "Indonesia": {
        avoid: ["Drinking tap water", "Unregistered taxis", "Unmarked food stalls in remote areas", "Swimming during monsoon season"],
        safety: ["Always negotiate taxi fare before riding", "Respect temple dress codes (covered shoulders/knees)", "Be cautious of volcanic activity alerts", "Keep valuables secure in crowded markets"],
        health: ["Vaccinations recommended: Hepatitis A, Typhoid", "Bring mosquito repellent for dengue prevention", "Travel insurance highly recommended"]
    },
    "Thailand": {
        avoid: ["Disrespecting the monarchy (illegal)", "Touching someone's head", "Pointing feet at people or Buddha images", "Unlicensed tour operators", "Jet ski rentals (common scam)"],
        safety: ["Beware of gem scams", "Don't accept drinks from strangers", "Dress modestly at temples", "Watch for pickpockets in crowded areas"],
        health: ["Avoid street food if you have sensitive stomach", "Stay hydrated in hot weather", "Dengue fever precautions recommended"]
    },
    "France": {
        avoid: ["Signing petitions from strangers (distraction scam)", "Unlicensed taxis at airports", "Wearing expensive jewelry on metro", "Leaving bags unattended"],
        safety: ["Watch for pickpockets on metro and tourist areas", "Be cautious around Gare du Nord at night", "Keep passport copy separate from original", "Avoid aggressive street vendors"],
        health: ["Tap water is safe to drink", "Emergency number: 112", "Pharmacies widely available"]
    },
    "Japan": {
        avoid: ["Talking loudly on trains", "Tipping (considered rude)", "Wearing shoes indoors", "Eating while walking", "Taking photos of geishas without permission"],
        safety: ["Very safe overall, but avoid Kabukicho late at night", "Don't leave belongings unattended (will be turned to police)", "Follow queue etiquette strictly"],
        health: ["Excellent healthcare system", "Tap water safe to drink", "Allergy info: Many places use peanut/sesame oil"]
    },
    "Greece": {
        avoid: ["Flushing toilet paper (use bins provided)", "Photographing military installations", "Bargaining in regular shops (only markets)", "Driving in Athens (chaotic traffic)"],
        safety: ["Beware of pickpockets in Athens metro", "Watch for overcharging in tourist restaurants", "Stay hydrated in summer heat", "Avoid swimming in rough seas"],
        health: ["Tap water generally safe in cities", "Bring sunscreen (strong UV)", "Pharmacies well-stocked"]
    },
    "United States": {
        avoid: ["Leaving valuables visible in car", "Walking alone late at night in unfamiliar areas", "Forgetting to tip (15-20% expected)", "Jaywalking (can be fined)"],
        safety: ["Be aware of surroundings in major cities", "Keep emergency numbers handy: 911", "Get travel insurance (healthcare expensive)", "Research neighborhood safety before booking"],
        health: ["Tap water safe to drink", "Medical costs very high without insurance", "Prescription needed for most medications"]
    },
    "United Arab Emirates": {
        avoid: ["Public displays of affection", "Drinking alcohol in public", "Photographing government buildings/people without permission", "Wearing revealing clothing", "Offensive gestures"],
        safety: ["Very safe, low crime rate", "Strict drug laws (even prescription)", "Respect Ramadan fasting hours", "Don't criticize royal family or religion"],
        health: ["Tap water safe to drink", "Excellent healthcare facilities", "Stay hydrated - extreme heat in summer"]
    },
    "Italy": {
        avoid: ["Cappuccino after 11 AM (tourist giveaway)", "Restaurants near major attractions (overpriced)", "Unlicensed taxis", "Touching museum artifacts"],
        safety: ["Pickpockets on public transport and tourist sites", "Beware of 'gladiator' photo scams in Rome", "Moped theft common - secure belongings", "Check restaurant bills for hidden charges"],
        health: ["Tap water safe (use public fountains)", "Pharmacies closed on Sundays", "Siesta hours: 1-4 PM - shops close"]
    },
    "Spain": {
        avoid: ["Eating dinner before 9 PM (restaurants may be closed)", "Leaving beach items unattended", "Aggressive timeshare promoters", "Ordering paella at night (lunch dish)"],
        safety: ["Watch for pickpockets in Barcelona metro", "Beware of fake police asking for ID/wallet", "Don't leave drinks unattended in clubs", "Avoid poorly lit areas at night"],
        health: ["Tap water safe to drink", "Siesta hours respected: 2-5 PM", "Sunscreen essential in summer"]
    },
    "United Kingdom": {
        avoid: ["Jumping queues (serious offense)", "Discussing politics/Brexit with locals", "Expecting American-style service", "Assuming all UK food is bland"],
        safety: ["Generally very safe", "Watch belongings on London Underground", "Stay left on escalators", "Be aware of bicycle lanes"],
        health: ["Tap water excellent quality", "NHS for emergencies only", "Pharmacies called 'chemists'"]
    },
    "Australia": {
        avoid: ["Swimming outside patrolled beaches", "Leaving car windows open (wildlife)", "Underestimating distances", "Touching wildlife"],
        safety: ["Dangerous wildlife - check before swimming/hiking", "Strong UV - sunscreen essential", "Stay between flags at beaches", "Crocodile warning signs - take seriously"],
        health: ["Tap water safe", "Medicare for visitors from reciprocal countries", "Skin cancer risk high - sun protection mandatory"]
    },
    "Mexico": {
        avoid: ["Drinking tap water", "Unlicensed taxis", "Flashing expensive items", "Walking alone late at night", "Certain neighborhoods in border cities"],
        safety: ["Use hotel safe for valuables", "Only use official airport taxis", "Be cautious with street food initially", "Avoid political demonstrations"],
        health: ["Drink only bottled water", "Traveler's insurance recommended", "Vaccinations: Hepatitis A, Typhoid"]
    },
    "Turkey": {
        avoid: ["Discussing politics/Cyprus", "Carpet sales scams", "Unauthorized tour guides", "Unlicensed exchange offices"],
        safety: ["Pickpockets in tourist areas", "Aggressive shopkeepers (be firm)", "Dress modestly at mosques", "Check political situation before travel"],
        health: ["Tap water not recommended - buy bottled", "Food generally safe in tourist areas", "Bring stomach medication just in case"]
    },
    "Egypt": {
        avoid: ["Drinking tap water", "Street food (for sensitive stomachs)", "Camel/horse rides without negotiating price first", "Photography near military/government"],
        safety: ["Persistent vendors - be firm but polite", "Women: dress conservatively", "Don't travel alone to remote areas", "Check travel advisories"],
        health: ["Only bottled water", "Sun protection essential", "Vaccinations recommended", "Common: traveler's stomach issues"]
    },
    "Morocco": {
        avoid: ["Fake tour guides", "Unmarked taxis", "Aggressive carpet sellers", "Public displays of affection"],
        safety: ["Women may face verbal harassment - ignore and keep walking", "Medina navigation - use GPS or guide", "Negotiate prices beforehand", "Don't accept 'free' tours"],
        health: ["Drink bottled water only", "Mint tea safe to drink", "Leather tanneries - strong smell, bring scarf"]
    },
    "Brazil": {
        avoid: ["Displaying expensive items", "Walking alone at night", "Favelas without authorized guide", "Unlicensed taxis"],
        safety: ["High crime in certain areas - research first", "Use ATMs inside banks/malls only", "Keep copies of documents separate", "Beach theft common - minimal valuables"],
        health: ["Tap water not recommended", "Zika virus precautions", "Vaccinations: Yellow fever for certain regions"]
    },
    "India": {
        avoid: ["Drinking tap water", "Ice in drinks", "Raw vegetables/unpeeled fruit", "Unlicensed rickshaws", "Accepting food from strangers on trains"],
        safety: ["Women: dress modestly, avoid isolated areas", "Persistent touts - be firm", "Only use pre-paid taxi services", "Beware of gem/carpet scams"],
        health: ["Major stomach upset risk - be very careful with food", "Vaccinations essential", "Malaria prevention in some regions"]
    },
    "China": {
        avoid: ["Discussing politics/Tibet/Taiwan", "VPN-less - many sites blocked", "Unofficial tour guides", "Street food if sensitive stomach"],
        safety: ["Generally safe, low violent crime", "Air quality issues in major cities", "Language barrier - have address in Chinese", "Some areas require permits"],
        health: ["Don't drink tap water", "Bring toilet paper (squat toilets common)", "Pollution masks recommended for sensitive individuals"]
    },
    "Vietnam": {
        avoid: ["Drinking tap water", "Crossing roads without caution", "Unlicensed taxis/motorbikes", "Disrespecting Ho Chi Minh"],
        safety: ["Motorbike theft common", "Watch bags in cafes", "Traffic chaotic - be very careful", "Bargain hard at markets"],
        health: ["Street food generally safe but start slowly", "Bottled water only", "Dengue fever prevention important"]
    },
    "Singapore": {
        avoid: ["Chewing gum (illegal to sell)", "Littering (heavy fines)", "Jaywalking", "Smoking except in designated areas", "Drugs (death penalty)"],
        safety: ["Extremely safe city", "Strict laws - follow all rules", "Very clean and organized", "Public drinking restricted after 10:30 PM"],
        health: ["Tap water safe to drink", "Excellent healthcare", "Very humid - stay hydrated"]
    },
    "Philippines": {
        avoid: ["Certain Mindanao regions (check advisories)", "Unlicensed taxis", "Drinking tap water", "Swimming in polluted Manila Bay"],
        safety: ["Pickpockets in crowded areas", "Typhoon season July-November", "Keep valuables secure", "Check weather before island hopping"],
        health: ["Bottled water only", "Dengue prevention important", "Travel insurance recommended"]
    },
    "South Korea": {
        avoid: ["DMZ without authorized tour", "Discussing North Korea casually", "Tipping (not customary)", "Wearing shoes indoors"],
        safety: ["Very safe overall", "Drink responsibly in Itaewon", "Follow local customs strictly", "Avoid political demonstrations"],
        health: ["Tap water safe", "Excellent healthcare", "Face masks common during flu season"]
    },
    "Peru": {
        avoid: ["Drinking tap water", "Coca tea if returning to strict drug-testing countries", "Unlicensed tour guides at Machu Picchu", "Lima beaches (polluted)"],
        safety: ["Altitude sickness at high elevations", "Pickpockets in tourist areas", "Use official taxi apps only", "Keep valuables hidden"],
        health: ["Altitude medication for Cusco/Machu Picchu", "Bottled water essential", "Yellow fever vaccine for jungle regions"]
    },
    "Argentina": {
        avoid: ["Exchanging money on street (scams)", "Drinking mate from shared straw (if germaphobic)", "Discussing Falklands/Malvinas politics"],
        safety: ["Pickpockets in Buenos Aires subte", "Avoid slums (villas) without guide", "Check meat temperature (food safety varies)", "Protests can disrupt traffic"],
        health: ["Tap water safe in major cities", "Late dining culture - restaurants open 9 PM+", "Excellent beef but rich - pace yourself"]
    },
    "South Africa": {
        avoid: ["Walking alone at night", "Displaying valuables", "Certain townships without guide", "Hitchhiking"],
        safety: ["High crime rate - stay vigilant", "Use secure accommodations", "Don't stop for hitchhikers", "Wildlife safety on safari - follow guide rules"],
        health: ["Tap water safe in cities", "Malaria prevention in Kruger area", "Sun protection essential"]
    },
    "New Zealand": {
        avoid: ["Underestimating driving times", "Swimming in unmarked areas", "Feeding wildlife", "Leaving food in car (kea birds)"],
        safety: ["Very safe country", "Nature hazards - follow warning signs", "Weather changes rapidly - prepare layers", "Sandflies - bring repellent"],
        health: ["Tap water safe", "UV very strong - sunscreen essential", "No dangerous wildlife/snakes"]
    },
    "Canada": {
        avoid: ["Underestimating winter cold", "Approaching wildlife", "Forgetting health insurance (expensive)", "Leaving food out (bears)"],
        safety: ["Very safe overall", "Wildlife encounters - make noise while hiking", "Winter driving conditions serious", "Remote areas - prepare adequately"],
        health: ["Tap water excellent", "Healthcare expensive for non-residents", "Winter clothing essential Nov-Mar"]
    }
};

// ==================== SEASON RECOMMENDATIONS ====================
const seasonRecommendations = {
    "Kuala Lumpur": { best: "May-Jul, Dec-Feb", avoid: "Mar-Apr, Nov (monsoon)", spring: "Hot, occasional rain", summer: "Drier months", fall: "Monsoon season", winter: "Cool, festive" },
    "Penang": { best: "Dec-Mar", avoid: "Aug-Oct (heavy rain)", spring: "Hot, dry", summer: "Rainy begins", fall: "Monsoon peak", winter: "Best weather" },
    "Langkawi": { best: "Nov-Apr", avoid: "May-Oct (southwest monsoon)", spring: "Beach season", summer: "Rainy starts", fall: "Heavy rain", winter: "Perfect weather" },
    "Malacca": { best: "Jun-Aug, Dec-Feb", avoid: "Nov (wettest)", spring: "Hot, humid", summer: "Dry season", fall: "Rainy season", winter: "Cool, dry" },
    "Kota Kinabalu": { best: "Mar-Sep", avoid: "Oct-Jan (monsoon)", spring: "Dry season", summer: "Perfect weather", fall: "Rain increases", winter: "Monsoon season" },
    "Johor Bahru": { best: "Mar-Aug", avoid: "Nov-Jan (monsoon)", spring: "Warm, dry", summer: "Beach season", fall: "Rain starts", winter: "Heavy rain" },
    "Ipoh": { best: "Dec-Feb, Jun-Jul", avoid: "Sep-Nov (wettest)", spring: "Hot, humid", summer: "Dry season", fall: "Rainy season", winter: "Cool, pleasant" },
    "Kuching": { best: "Jun-Aug, Feb-Mar", avoid: "Nov-Jan (monsoon)", spring: "Transitional", summer: "Dry season", fall: "Rain increases", winter: "Wet season" },
    "Sandakan": { best: "Mar-Jun, Sep", avoid: "Nov-Feb (monsoon)", spring: "Dry, wildlife active", summer: "Good weather", fall: "Transition", winter: "Heavy rain" },
    "Singapore": { best: "Feb-Apr", avoid: "Nov-Jan (monsoon)", spring: "Warm, less rain", summer: "Hot, humid", fall: "Rainy season", winter: "Cool, festive" },
    "Tokyo": { best: "Mar-May, Sep-Nov", avoid: "Jul-Aug (humid)", spring: "Cherry blossoms", summer: "Hot, humid", fall: "Fall foliage", winter: "Cold, clear" },
    "Kyoto": { best: "Mar-May, Oct-Nov", avoid: "Jul-Aug", spring: "Cherry blossoms peak", summer: "Very hot", fall: "Stunning autumn colors", winter: "Quiet temples" },
    "Paris": { best: "Apr-Jun, Sep-Oct", avoid: "Aug (crowded)", spring: "Perfect weather", summer: "Peak tourist", fall: "Beautiful parks", winter: "Christmas markets" },
    "London": { best: "May-Sep", avoid: "Nov-Feb (rainy)", spring: "Gardens bloom", summer: "Warm, long days", fall: "Colorful parks", winter: "Cold, rainy" },
    "Manchester": { best: "May-Sep", avoid: "Nov-Feb (rainy)", spring: "Football season", summer: "Festivals", fall: "Cultural events", winter: "Cold, wet" },
    "Edinburgh": { best: "May-Sep", avoid: "Nov-Feb (cold)", spring: "City awakens", summer: "Festival season", fall: "Beautiful colors", winter: "Hogmanay celebrations" },
    "Liverpool": { best: "May-Sep", avoid: "Nov-Feb (rainy)", spring: "Mild weather", summer: "Waterfront events", fall: "Cultural season", winter: "Cold, wet" },
    "Oxford": { best: "May-Sep", avoid: "Nov-Feb (rainy)", spring: "University life", summer: "Tourist season", fall: "Academic term", winter: "Quiet, cozy pubs" },
    "Cambridge": { best: "May-Sep", avoid: "Nov-Feb (cold)", spring: "Punting season", summer: "Garden blooms", fall: "Academic life", winter: "Winter lights" },
    "Bath": { best: "May-Sep", avoid: "Nov-Feb (rainy)", spring: "Gardens bloom", summer: "Festival season", fall: "Autumn colors", winter: "Christmas markets" },
    "Rome": { best: "Apr-Jun, Sep-Oct", avoid: "Jul-Aug (hot, crowded)", spring: "Perfect weather", summer: "Very hot", fall: "Pleasant temps", winter: "Mild, fewer crowds" },
    "Venice": { best: "Apr-Jun, Sep-Oct", avoid: "Jul-Aug, Nov (acqua alta)", spring: "Carnival, mild", summer: "Hot, crowded", fall: "Beautiful light", winter: "Foggy, flooding" },
    "Florence": { best: "Apr-Jun, Sep-Oct", avoid: "Jul-Aug (very hot)", spring: "Blooming gardens", summer: "Extremely hot", fall: "Harvest season", winter: "Quiet, cool" },
    "Bangkok": { best: "Nov-Feb", avoid: "Apr-May (hot)", spring: "Songkran festival", summer: "Very hot", fall: "Rainy season", winter: "Cool, dry" },
    "Seoul": { best: "Apr-Jun, Sep-Nov", avoid: "Jul-Aug", spring: "Cherry blossoms", summer: "Hot, rainy", fall: "Fall colors", winter: "Cold, ski season" },
    "Busan": { best: "Mar-May, Sep-Nov", avoid: "Jul-Aug", spring: "Mild weather", summer: "Beach season", fall: "Comfortable temps", winter: "Cool, less crowded" },
    "Beijing": { best: "Apr-May, Sep-Oct", avoid: "Jul-Aug", spring: "Clear skies", summer: "Hot, humid", fall: "Beautiful weather", winter: "Very cold" },
    "Shanghai": { best: "Mar-May, Sep-Nov", avoid: "Jul-Aug", spring: "Mild, pleasant", summer: "Hot, rainy", fall: "Comfortable", winter: "Cold, damp" },
    "Bali": { best: "Apr-Oct", avoid: "Dec-Mar (rainy)", spring: "Dry season starts", summer: "Perfect weather", fall: "Still dry", winter: "Rainy season" },
    "Dubai": { best: "Nov-Mar", avoid: "Jun-Aug (extreme heat)", spring: "Warm, nice", summer: "Extremely hot", fall: "Still hot", winter: "Perfect weather" },
    "Sydney": { best: "Sep-Nov, Mar-May", avoid: "Jan-Feb (hot)", spring: "Beautiful blooms", summer: "Beach season", fall: "Mild weather", winter: "Cool, sunny" },
    "London": { best: "May-Sep", avoid: "Nov-Feb (rainy)", spring: "Gardens bloom", summer: "Warm, long days", fall: "Colorful parks", winter: "Cold, rainy" },
    "New York": { best: "Apr-Jun, Sep-Nov", avoid: "Jan-Feb (cold)", spring: "Pleasant weather", summer: "Hot, humid", fall: "Fall foliage", winter: "Cold, snowy" }
};

// ==================== SIMILAR DESTINATIONS ====================
const similarDestinations = {
    "Singapore": ["Hong Kong", "Dubai", "Tokyo"],
    "Tokyo": ["Seoul", "Osaka", "Shanghai"],
    "Kyoto": ["Nara", "Kamakura", "Nikko"],
    "Paris": ["London", "Rome", "Barcelona"],
    "Bangkok": ["Chiang Mai", "Singapore", "Phuket"],
    "Seoul": ["Tokyo", "Busan", "Beijing"],
    "Busan": ["Jeju Island", "Fukuoka", "Seoul"],
    "Beijing": ["Xian", "Shanghai", "Seoul"],
    "Shanghai": ["Hong Kong", "Singapore", "Beijing"],
    "Hong Kong": ["Singapore", "Shanghai", "Tokyo"],
    "Bali": ["Phuket", "Singapore", "Chiang Mai"],
    "Dubai": ["Singapore", "Hong Kong", "Sydney"],
    "Sydney": ["Melbourne", "Singapore", "Auckland"],
    "London": ["Paris", "Amsterdam", "Edinburgh"],
    "New York": ["Los Angeles", "Chicago", "Boston"],
    "Rome": ["Paris", "Barcelona", "Athens"],
    "Barcelona": ["Madrid", "Rome", "Lisbon"]
};

// ==================== TRAVEL STYLE QUIZ ====================
const travelStyleQuiz = {
    questions: [
        {
            q: "What's your ideal vacation pace?",
            options: [
                { text: "Relaxed and leisurely", styles: ["beach", "luxury"] },
                { text: "Moderate with some activities", styles: ["cultural", "food"] },
                { text: "Action-packed adventure", styles: ["adventure", "nature"] },
                { text: "Mix of everything", styles: ["cultural", "adventure", "beach"] }
            ]
        },
        {
            q: "How do you prefer to spend your days?",
            options: [
                { text: "Beach, pool, spa relaxation", styles: ["beach", "luxury"] },
                { text: "Museums, historical sites, local culture", styles: ["cultural", "food"] },
                { text: "Hiking, water sports, extreme activities", styles: ["adventure", "nature"] },
                { text: "Shopping and fine dining", styles: ["luxury", "food"] }
            ]
        },
        {
            q: "What's your accommodation preference?",
            options: [
                { text: "5-star luxury resorts", styles: ["luxury", "beach"] },
                { text: "Boutique hotels with local charm", styles: ["cultural", "food"] },
                { text: "Eco-lodges and camping", styles: ["adventure", "nature"] },
                { text: "Central location, budget-friendly", styles: ["cultural", "adventure"] }
            ]
        },
        {
            q: "How important is nightlife to you?",
            options: [
                { text: "Very important - love clubbing", styles: ["beach", "luxury"] },
                { text: "Enjoy nice restaurants and bars", styles: ["food", "cultural"] },
                { text: "Prefer quiet evenings", styles: ["nature", "cultural"] },
                { text: "Depends on the mood", styles: ["adventure", "beach"] }
            ]
        },
        {
            q: "What's your budget per day (per person)?",
            options: [
                { text: "Under $50", styles: ["adventure", "cultural"] },
                { text: "$50-$150", styles: ["beach", "food"] },
                { text: "$150-$300", styles: ["cultural", "luxury"] },
                { text: "$300+", styles: ["luxury", "beach"] }
            ]
        }
    ]
};

const styleDestinations = {
    adventure: ["New Zealand", "Nepal", "Costa Rica", "Iceland", "Patagonia", "Hokkaido", "Chiang Mai"],
    luxury: ["Dubai", "Monaco", "Maldives", "Paris", "Tokyo", "Singapore", "Santorini"],
    cultural: ["Kyoto", "Rome", "Beijing", "Cairo", "Athens", "Jerusalem", "Cusco"],
    beach: ["Bali", "Phuket", "Maldives", "Caribbean", "Fiji", "Seychelles", "Cancun"],
    nature: ["Norway", "New Zealand", "Iceland", "Alaska", "Patagonia", "Tanzania", "Borneo"],
    food: ["Tokyo", "Bangkok", "Paris", "Barcelona", "Singapore", "Mexico City", "Istanbul"]
};

// ==================== BUDGET BREAKDOWN ====================
const budgetEstimates = {
    flights: {
        domestic: { min: 100, max: 300 },
        regional: { min: 200, max: 600 },
        international: { min: 500, max: 1500 }
    },
    hotels: {
        budget: { perNight: 30 },
        moderate: { perNight: 80 },
        luxury: { perNight: 200 }
    },
    food: {
        budget: { perDay: 15 },
        moderate: { perDay: 40 },
        luxury: { perDay: 100 }
    },
    activities: {
        perActivity: { min: 10, max: 150 }
    },
    transport: {
        perDay: { min: 10, max: 30 }
    }
};

// ==================== PACKING LISTS ====================
const packingLists = {
    essentials: ["Passport", "Travel documents", "Travel insurance", "Credit cards", "Cash", "Phone & charger", "Power adapter", "Medications", "First aid kit"],
    warm: ["T-shirts", "Shorts", "Sandals", "Swimwear", "Sunglasses", "Sunscreen", "Hat", "Light jacket"],
    cold: ["Warm jacket", "Sweaters", "Long pants", "Boots", "Gloves", "Scarf", "Thermal underwear", "Warm socks"],
    tropical: ["Light clothing", "Swimwear", "Flip flops", "Mosquito repellent", "Rain jacket", "Quick-dry towel"],
    adventure: ["Hiking boots", "Backpack", "Water bottle", "Headlamp", "Compass", "First aid kit", "Energy snacks"],
    beach: ["Swimwear", "Beach towel", "Snorkel gear", "Flip flops", "Beach bag", "Waterproof phone case"],
    business: ["Formal clothes", "Dress shoes", "Laptop", "Business cards", "Portfolio", "Iron"]
};

// ==================== TIMEZONE DATA ====================
const cityTimezones = {
    "Singapore": "Asia/Singapore",
    "Tokyo": "Asia/Tokyo",
    "Kyoto": "Asia/Tokyo",
    "Osaka": "Asia/Tokyo",
    "Seoul": "Asia/Seoul",
    "Busan": "Asia/Seoul",
    "Bangkok": "Asia/Bangkok",
    "Beijing": "Asia/Shanghai",
    "Shanghai": "Asia/Shanghai",
    "Hong Kong": "Asia/Hong_Kong",
    "Dubai": "Asia/Dubai",
    "Paris": "Europe/Paris",
    "London": "Europe/London",
    "Rome": "Europe/Rome",
    "Barcelona": "Europe/Madrid",
    "New York": "America/New_York",
    "Los Angeles": "America/Los_Angeles",
    "Sydney": "Australia/Sydney",
    "Bali": "Asia/Makassar"
};

// ==================== VISA REQUIREMENTS ====================
const visaRequirements = {
    "Japan": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "France", "Germany", "Italy", "Spain", "Netherlands", "Singapore", "South Korea", "Malaysia", "Thailand", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Philippines", "Vietnam", "Indonesia", "Pakistan", "Bangladesh", "Russia", "Nigeria", "Egypt"]
    },
    "Thailand": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "Brazil", "Argentina", "Chile", "South Africa", "UAE", "Qatar", "Kuwait"],
        visaOnArrival: ["China", "India", "Saudi Arabia", "Russia", "Taiwan"],
        eVisa: ["Ethiopia", "Uzbekistan"],
        visaRequired: ["Pakistan", "Bangladesh", "Nigeria", "Afghanistan"]
    },
    "Singapore": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "South Korea", "Malaysia", "Thailand", "Hong Kong", "UAE", "Brazil", "South Africa", "Mexico", "Argentina", "Chile", "Switzerland", "Norway", "Sweden"],
        visaOnArrival: [],
        eVisa: ["China", "India", "Russia", "Ukraine"],
        visaRequired: ["Pakistan", "Bangladesh", "Nigeria", "Afghanistan", "Iraq", "Syria"]
    },
    "USA": {
        visaFree: ["Canada", "Bermuda"],
        visaOnArrival: [],
        eVisa: ["USA", "UK", "Australia", "New Zealand", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Chile", "Taiwan", "Brunei - ESTA Required"],
        visaRequired: ["China", "India", "Russia", "Brazil", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Mexico", "Turkey"]
    },
    "UK": {
        visaFree: ["USA", "Canada", "Australia", "New Zealand", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico", "Israel", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Turkey"]
    },
    "France": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico", "Israel", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Turkey"]
    },
    "Germany": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico", "Israel", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Turkey"]
    },
    "Italy": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico", "Israel", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Turkey"]
    },
    "Spain": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico", "Israel", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Turkey"]
    },
    "Australia": {
        visaFree: ["New Zealand"],
        visaOnArrival: [],
        eVisa: ["USA", "Canada", "UK", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brunei", "Chile", "Norway", "Switzerland"],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Brazil", "Mexico", "Turkey"]
    },
    "Canada": {
        visaFree: ["USA"],
        visaOnArrival: [],
        eVisa: ["UK", "Australia", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "UAE", "Chile", "Mexico", "Brazil", "Switzerland", "Norway"],
        visaRequired: ["China", "India", "Russia", "Thailand", "Vietnam", "Philippines", "Indonesia", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Turkey"]
    },
    "China": {
        visaFree: ["Singapore", "Brunei", "Japan - 15 days", "San Marino"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["USA", "Canada", "UK", "Australia", "France", "Germany", "Italy", "Spain", "India", "Russia", "Thailand", "Malaysia", "Philippines", "Indonesia", "Vietnam", "South Korea", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "Brazil", "Mexico", "Argentina", "South Africa", "UAE", "Turkey"]
    },
    "India": {
        visaFree: ["Nepal", "Bhutan", "Maldives"],
        visaOnArrival: ["Myanmar", "Indonesia", "Thailand", "Cambodia", "Laos", "Maldives", "Seychelles"],
        eVisa: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Japan", "Singapore", "South Korea", "UAE", "China", "Russia", "Brazil", "Mexico", "South Africa"],
        visaRequired: ["Pakistan", "Afghanistan", "Iraq", "Syria"]
    },
    "UAE": {
        visaFree: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "Switzerland", "Norway", "Sweden", "Brazil", "Argentina", "Chile", "China", "Russia", "Ukraine"],
        visaOnArrival: ["India", "Pakistan", "Bangladesh", "Philippines", "Indonesia", "Thailand", "Vietnam", "Egypt", "South Africa", "Kenya"],
        eVisa: ["Nigeria", "Ethiopia", "Turkey"],
        visaRequired: ["Afghanistan", "Iraq", "Syria", "Somalia", "Yemen"]
    },
    "Malaysia": {
        visaFree: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Thailand", "Indonesia", "Philippines", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "South Africa", "Turkey", "New Zealand", "Norway", "Switzerland"],
        visaOnArrival: [],
        eVisa: ["China", "India", "Myanmar"],
        visaRequired: ["Pakistan", "Bangladesh", "Nigeria", "Afghanistan", "Iraq", "Syria", "Israel"]
    },
    "Indonesia": {
        visaFree: ["Malaysia", "Singapore", "Thailand", "Philippines", "Vietnam", "Brunei", "Chile", "Morocco", "Peru", "Ecuador"],
        visaOnArrival: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "South Korea", "China", "India", "Russia", "UAE", "Saudi Arabia", "Oman", "South Africa", "Brazil", "Argentina", "Mexico", "New Zealand", "Switzerland", "Norway"],
        eVisa: ["China", "India"],
        visaRequired: ["Pakistan", "Afghanistan", "Nigeria", "Iraq", "Israel"]
    },
    "South Korea": {
        visaFree: ["USA", "Canada", "UK", "Australia", "New Zealand", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "Malaysia", "Thailand", "Hong Kong", "UAE", "Brazil", "Argentina", "Chile", "Mexico", "Israel", "Turkey", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Philippines", "Indonesia", "Vietnam", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa"]
    },
    "Vietnam": {
        visaFree: ["Thailand", "Malaysia", "Singapore", "Indonesia", "Philippines", "Cambodia", "Laos", "Myanmar", "Brunei"],
        visaOnArrival: [],
        eVisa: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "South Korea", "China", "India", "Russia", "UAE", "Brazil", "Mexico", "Argentina", "South Africa", "New Zealand", "Switzerland", "Norway"],
        visaRequired: ["Pakistan", "Afghanistan", "Nigeria", "Iraq", "Syria"]
    },
    "Mexico": {
        visaFree: ["USA", "Canada", "UK", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Australia", "New Zealand", "Brazil", "Argentina", "Chile", "Switzerland", "Norway", "Israel"],
        visaOnArrival: [],
        eVisa: [],
        visaRequired: ["China", "India", "Russia", "Philippines", "Indonesia", "Vietnam", "Thailand", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa"]
    },
    "Brazil": {
        visaFree: ["Argentina", "Chile", "Colombia", "Peru", "Uruguay", "Paraguay", "Ecuador", "Bolivia", "Venezuela", "UK", "France", "Germany", "Italy", "Spain", "Portugal", "Japan", "South Korea", "Malaysia", "Singapore", "Hong Kong", "Israel", "South Africa", "Turkey", "Switzerland", "Norway"],
        visaOnArrival: [],
        eVisa: ["USA", "Canada", "Australia", "China", "India"],
        visaRequired: []
    },
    "Turkey": {
        visaFree: ["Germany", "France", "UK", "Italy", "Spain", "Netherlands", "Belgium", "Switzerland", "Norway", "Sweden", "Japan", "South Korea", "Singapore", "Malaysia", "Hong Kong", "Brazil", "Argentina", "Chile"],
        visaOnArrival: [],
        eVisa: ["USA", "Canada", "Australia", "China", "India", "Russia", "South Africa", "UAE", "Kuwait", "Oman", "Bahrain"],
        visaRequired: ["Pakistan", "Bangladesh", "Afghanistan", "Iraq", "Syria"]
    },
    "Egypt": {
        visaFree: [],
        visaOnArrival: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Malaysia", "UAE", "Brazil", "Russia", "Ukraine", "New Zealand", "Switzerland", "Norway"],
        eVisa: ["USA", "UK", "Canada", "Australia", "France", "Germany", "Italy", "Spain", "Japan", "South Korea", "China", "India", "Russia"],
        visaRequired: ["Israel", "Pakistan", "Afghanistan", "Iraq", "Syria"]
    },
    "South Africa": {
        visaFree: ["UK", "Germany", "France", "Italy", "Spain", "Netherlands", "Ireland", "Portugal", "Brazil", "Argentina", "Chile", "Ecuador", "Israel", "Botswana", "Namibia", "Lesotho", "Eswatini", "Hong Kong", "Singapore", "Malaysia", "Tanzania", "Kenya"],
        visaOnArrival: ["Zimbabwe", "Mozambique"],
        eVisa: [],
        visaRequired: ["USA", "Canada", "Australia", "Japan", "China", "India", "Russia", "UAE", "Nigeria", "Egypt", "Pakistan", "Bangladesh"]
    },
    "New Zealand": {
        visaFree: ["Australia"],
        visaOnArrival: [],
        eVisa: ["USA", "UK", "Canada", "France", "Germany", "Italy", "Spain", "Netherlands", "Japan", "Singapore", "South Korea", "Malaysia", "Hong Kong", "UAE", "Brazil", "Chile", "Norway", "Switzerland"],
        visaRequired: ["China", "India", "Russia", "Thailand", "Philippines", "Indonesia", "Vietnam", "Pakistan", "Bangladesh", "Nigeria", "Egypt", "South Africa", "Mexico", "Turkey"]
    }
};

// ==================== ROUTE OPTIMIZER ====================
function calculateDistance(city1, city2) {
    const coords1 = cityCoordinates[city1];
    const coords2 = cityCoordinates[city2];
    
    if (!coords1 || !coords2) return 0;
    
    // Haversine formula for distance calculation
    const R = 6371; // Earth's radius in km
    const lat1 = coords1[0] * Math.PI / 180;
    const lat2 = coords2[0] * Math.PI / 180;
    const dLat = (coords2[0] - coords1[0]) * Math.PI / 180;
    const dLon = (coords2[1] - coords1[1]) * Math.PI / 180;
    
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1) * Math.cos(lat2) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    
    return Math.round(R * c);
}

function optimizeRoute(cities) {
    if (cities.length <= 2) return cities;
    
    // Simple nearest neighbor algorithm
    const optimized = [cities[0]];
    const remaining = cities.slice(1);
    
    while (remaining.length > 0) {
        const current = optimized[optimized.length - 1];
        let nearest = 0;
        let minDistance = Infinity;
        
        remaining.forEach((city, index) => {
            const distance = calculateDistance(current, city);
            if (distance < minDistance) {
                minDistance = distance;
                nearest = index;
            }
        });
        
        optimized.push(remaining[nearest]);
        remaining.splice(nearest, 1);
    }
    
    return optimized;
}

function generateRouteOptimizationHTML(originalCities, optimizedCities) {
    if (originalCities.length <= 2) {
        return `
            <div class="route-optimization">
                <h4>🗺️ Route Optimization</h4>
                <p>Your route is already optimal for ${originalCities.length} cities!</p>
            </div>
        `;
    }
    
    const totalDistance = optimizedCities.reduce((sum, city, index) => {
        if (index === 0) return 0;
        return sum + calculateDistance(optimizedCities[index - 1], city);
    }, 0);
    
    const originalDistance = originalCities.reduce((sum, city, index) => {
        if (index === 0) return 0;
        return sum + calculateDistance(originalCities[index - 1], city);
    }, 0);
    
    const saved = originalDistance - totalDistance;
    const routeChanged = JSON.stringify(originalCities) !== JSON.stringify(optimizedCities);
    
    return `
        <div class="route-optimization ${routeChanged ? 'optimized' : ''}">
            <h4>🗺️ AI Route Optimization</h4>
            ${routeChanged ? `
                <div class="optimization-message">
                    <span class="optimization-icon">✨</span>
                    <p><strong>We've optimized your route!</strong> Save ${saved} km by visiting cities in this order:</p>
                </div>
                <div class="route-comparison">
                    <div class="route-column">
                        <h5>Your Order:</h5>
                        <ol class="route-list">
                            ${originalCities.map((city, i) => `
                                <li>${city}${i < originalCities.length - 1 ? ` → ${calculateDistance(originalCities[i], originalCities[i + 1])} km` : ''}</li>
                            `).join('')}
                        </ol>
                        <p class="total-distance">Total: ${originalDistance} km</p>
                    </div>
                    <div class="route-column optimal">
                        <h5>Optimized Order: ⭐</h5>
                        <ol class="route-list">
                            ${optimizedCities.map((city, i) => `
                                <li>${city}${i < optimizedCities.length - 1 ? ` → ${calculateDistance(optimizedCities[i], optimizedCities[i + 1])} km` : ''}</li>
                            `).join('')}
                        </ol>
                        <p class="total-distance optimal">Total: ${totalDistance} km 🎯</p>
                    </div>
                </div>
            ` : `
                <p class="optimization-success">✅ Your route is already optimal! Total distance: ${totalDistance} km</p>
            `}
        </div>
    `;
}

function generateSeasonRecommendations(cities) {
    const recommendations = cities
        .filter(city => seasonRecommendations[city])
        .map(city => {
            const season = seasonRecommendations[city];
            return `
                <div class="season-card">
                    <h5>📍 ${city}</h5>
                    <div class="season-details">
                        <div class="season-item best">
                            <span class="season-label">🌟 Best Time:</span>
                            <span class="season-value">${season.best}</span>
                        </div>
                        <div class="season-item avoid">
                            <span class="season-label">⚠️ Avoid:</span>
                            <span class="season-value">${season.avoid}</span>
                        </div>
                        <div class="season-grid">
                            <div class="season-quarter">
                                <strong>🌸 Spring:</strong> ${season.spring}
                            </div>
                            <div class="season-quarter">
                                <strong>☀️ Summer:</strong> ${season.summer}
                            </div>
                            <div class="season-quarter">
                                <strong>🍂 Fall:</strong> ${season.fall}
                            </div>
                            <div class="season-quarter">
                                <strong>❄️ Winter:</strong> ${season.winter}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    
    if (!recommendations) return '';
    
    return `
        <div class="season-recommendations">
            <h4>🌍 Best Time to Visit</h4>
            <p class="section-description">Plan your trip during the optimal season for the best experience!</p>
            <div class="season-cards">
                ${recommendations}
            </div>
        </div>
    `;
}

function generateSimilarDestinations(cities) {
    const allSimilar = new Set();
    cities.forEach(city => {
        if (similarDestinations[city]) {
            similarDestinations[city].forEach(dest => {
                if (!cities.includes(dest)) {
                    allSimilar.add(dest);
                }
            });
        }
    });
    
    if (allSimilar.size === 0) return '';
    
    const similarList = Array.from(allSimilar).slice(0, 6);
    
    return `
        <div class="similar-destinations">
            <h4>✈️ You Might Also Like</h4>
            <p class="section-description">Based on your selection, consider these similar destinations:</p>
            <div class="similar-grid">
                ${similarList.map(dest => {
                    const coords = cityCoordinates[dest];
                    return `
                        <div class="similar-card" onclick="addSimilarDestination('${dest}')">
                            <div class="similar-icon">🌆</div>
                            <h5>${dest}</h5>
                            ${coords ? `<p class="similar-reason">Popular alternative destination</p>` : ''}
                            <button class="similar-add-btn">+ Add to Trip</button>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function addSimilarDestination(city) {
    if (!selectedCities.includes(city)) {
        showNotification(`Adding ${city} to your trip! Please regenerate itinerary.`, 'info');
        // Note: This would require finding the country first
        // For now, just show a notification
    } else {
        showNotification(`${city} is already in your itinerary!`, 'info');
    }
}

// Populate Country Dropdown
function populateCountries() {
    if (!countrySelect) {
        console.error('Country select element not found!');
        return;
    }
    const countries = Object.keys(countriesAndCities).sort();
    console.log('Populating countries:', countries.length, 'countries found');
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countrySelect.appendChild(option);
    });
    console.log('Countries populated successfully');
}

// Handle Country Selection
countrySelect.addEventListener('change', (e) => {
    const selectedCountry = e.target.value;
    citySelect.innerHTML = '<option value="">Select City</option>';
    selectedCities = []; // Reset selected cities when country changes
    updateSelectedCitiesDisplay();
    
    if (selectedCountry) {
        // Special handling for Singapore - auto-select
        if (selectedCountry === 'Singapore') {
            selectedCities = ['Singapore'];
            updateSelectedCitiesDisplay();
            citySelect.disabled = true;
            addCityBtn.disabled = true;
            showNotification('Singapore automatically added as destination', 'success');
        } else {
            citySelect.disabled = false;
            addCityBtn.disabled = false;
            const cities = countriesAndCities[selectedCountry];
            cities.forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                citySelect.appendChild(option);
            });
        }
    } else {
        citySelect.disabled = true;
        addCityBtn.disabled = true;
    }
});

// Add City Button Handler
addCityBtn.addEventListener('click', () => {
    const selectedCity = citySelect.value;
    if (selectedCity && !selectedCities.includes(selectedCity)) {
        selectedCities.push(selectedCity);
        updateSelectedCitiesDisplay();
        citySelect.value = ''; // Reset dropdown
    } else if (selectedCities.includes(selectedCity)) {
        showNotification('City already added!', 'info');
    }
});

// Update Selected Cities Display
function updateSelectedCitiesDisplay() {
    if (selectedCities.length === 0) {
        selectedCitiesDiv.innerHTML = '';
        return;
    }
    
    selectedCitiesDiv.innerHTML = selectedCities.map((city, index) => `
        <div class="city-chip">
            <span class="city-chip-number">${index + 1}</span>
            <span>${city}</span>
            <button class="city-chip-remove" data-index="${index}" type="button">×</button>
        </div>
    `).join('');
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.city-chip-remove').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            removeCity(index);
        });
    });
}

// Remove City
function removeCity(index) {
    selectedCities.splice(index, 1);
    updateSelectedCitiesDisplay();
}

// Generate AI Itinerary
function generateItinerary(country, cities, checkIn, checkOut, guests) {
    return new Promise((resolve) => {
        const days = calculateDays(checkIn, checkOut);
        
        // Automatically optimize route for multi-city trips
        const originalCities = [...cities];
        const optimizedCities = cities.length > 2 ? optimizeRoute(cities) : cities;
        
        // Show loading state
        itineraryContent.innerHTML = `
            <div class="itinerary-loading">
                <div class="loading-spinner"></div>
                <h3>AI is generating your personalized itinerary...</h3>
                <p>Optimizing route and analyzing best attractions in ${optimizedCities.join(', ')}, ${country}</p>
            </div>
        `;

        // Scroll to itinerary section
        document.getElementById('itinerary').scrollIntoView({ behavior: 'smooth' });

        // Simulate AI generation delay
        setTimeout(async () => {
            const itinerary = createMultiCityItinerary(country, optimizedCities, days, guests);
            
            // Show notification if route was optimized
            if (cities.length > 2 && JSON.stringify(originalCities) !== JSON.stringify(optimizedCities)) {
                const totalDistance = optimizedCities.reduce((sum, city, index) => {
                    if (index === 0) return 0;
                    return sum + calculateDistance(optimizedCities[index - 1], city);
                }, 0);
                const originalDistance = originalCities.reduce((sum, city, index) => {
                    if (index === 0) return 0;
                    return sum + calculateDistance(originalCities[index - 1], city);
                }, 0);
                const saved = Math.round(originalDistance - totalDistance);
                showNotification(`✨ Route optimized! Saving you ${saved} km of travel`, 'success');
            }
            
            // Store current itinerary for saving/sharing
            currentItinerary = {
                country,
                cities: optimizedCities,
                originalCities: originalCities,
                checkIn,
                checkOut,
                guests,
                budget: document.getElementById('budget').value,
                itinerary
            };
            
            await displayItinerary(itinerary, country, optimizedCities, checkIn, checkOut, guests, originalCities);
            resolve();
        }, 2000);
    });
}

// Calculate number of days
function calculateDays(checkIn, checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
}

// Create Multi-City Itinerary with Geographical Optimization
function createMultiCityItinerary(country, cities, totalDays, guests) {
    const itinerary = [];
    const daysPerCity = Math.ceil(totalDays / cities.length);
    let currentDay = 1;
    
    cities.forEach((city, cityIndex) => {
        const activities = cityActivities[city] || genericActivities;
        
        const cityDays = (cityIndex === cities.length - 1) 
            ? totalDays - currentDay + 1 
            : Math.min(daysPerCity, totalDays - currentDay + 1);
        
        // Optimize activities by grouping nearby attractions
        const optimizedDays = optimizeActivitiesByZone(activities, cityDays);
        
        for (let i = 0; i < cityDays; i++) {
            const dayPlan = optimizedDays[i];
            itinerary.push({
                day: currentDay++,
                city: city,
                morning: dayPlan.morning,
                afternoon: dayPlan.afternoon,
                evening: dayPlan.evening
            });
        }
    });
    
    return itinerary;
}

// Optimize activities by geographical zone to minimize travel time
function optimizeActivitiesByZone(cityData, daysNeeded) {
    const optimizedDays = [];
    const activities = {
        morning: [...cityData.morning],
        afternoon: [...cityData.afternoon],
        evening: [...cityData.evening]
    };
    
    // Group activities by zone
    const zoneGroups = {};
    
    ['morning', 'afternoon', 'evening'].forEach(timeSlot => {
        activities[timeSlot].forEach(activity => {
            const zone = activity.zone || 'General';
            if (!zoneGroups[zone]) {
                zoneGroups[zone] = { morning: [], afternoon: [], evening: [] };
            }
            zoneGroups[zone][timeSlot].push(activity);
        });
    });
    
    // Create daily plans with activities from the same zone
    const zones = Object.keys(zoneGroups);
    const usedActivities = { morning: new Set(), afternoon: new Set(), evening: new Set() };
    
    for (let i = 0; i < daysNeeded; i++) {
        let morning, afternoon, evening;
        
        // Try to find a zone with activities for all three time slots
        let bestZone = null;
        for (const zone of zones) {
            const zoneData = zoneGroups[zone];
            const hasUnusedMorning = zoneData.morning.some(a => !usedActivities.morning.has(a.activity));
            const hasUnusedAfternoon = zoneData.afternoon.some(a => !usedActivities.afternoon.has(a.activity));
            const hasUnusedEvening = zoneData.evening.some(a => !usedActivities.evening.has(a.activity));
            
            if (hasUnusedMorning && hasUnusedAfternoon && hasUnusedEvening) {
                bestZone = zone;
                break;
            }
        }
        
        if (bestZone) {
            // Get activities from the same zone
            morning = getUnusedActivity(zoneGroups[bestZone].morning, usedActivities.morning);
            afternoon = getUnusedActivity(zoneGroups[bestZone].afternoon, usedActivities.afternoon);
            evening = getUnusedActivity(zoneGroups[bestZone].evening, usedActivities.evening);
        }
        
        // Fallback to any unused activities
        if (!morning) morning = getUnusedActivity(activities.morning, usedActivities.morning) || activities.morning[i % activities.morning.length];
        if (!afternoon) afternoon = getUnusedActivity(activities.afternoon, usedActivities.afternoon) || activities.afternoon[i % activities.afternoon.length];
        if (!evening) evening = getUnusedActivity(activities.evening, usedActivities.evening) || activities.evening[i % activities.evening.length];
        
        optimizedDays.push({ morning, afternoon, evening });
    }
    
    return optimizedDays;
}

// Get unused activity from a list
function getUnusedActivity(activityList, usedSet) {
    if (!activityList || activityList.length === 0) return null;
    
    for (let activity of activityList) {
        const key = activity.activity;
        if (!usedSet.has(key)) {
            usedSet.add(key);
            return activity;
        }
    }
    return null;
}

// Generate places checkboxes from itinerary
function generatePlacesCheckboxes(itinerary, country, cities) {
    const allPlaces = new Set();
    
    // Extract all unique activities from the itinerary
    itinerary.forEach(day => {
        if (day.morning && day.morning.activity) allPlaces.add(day.morning.activity);
        if (day.afternoon && day.afternoon.activity) allPlaces.add(day.afternoon.activity);
        if (day.evening && day.evening.activity) allPlaces.add(day.evening.activity);
    });
    
    // Convert to array and generate checkboxes
    const placesArray = Array.from(allPlaces);
    
    return placesArray.map((place, index) => `
        <div class="place-checkbox-item">
            <input type="checkbox" id="place-${index}" class="place-checkbox" value="${place}" checked data-place="${place}">
            <label for="place-${index}">
                <span class="checkbox-custom"></span>
                <span class="place-name">${place}</span>
            </label>
        </div>
    `).join('');
}

// Generate places checkboxes from itinerary
function generatePlacesCheckboxes(itinerary, country, cities) {
    const allPlaces = new Set();
    
    // Extract all unique activities from the itinerary
    itinerary.forEach(day => {
        if (day.morning && day.morning.activity) allPlaces.add(day.morning.activity);
        if (day.afternoon && day.afternoon.activity) allPlaces.add(day.afternoon.activity);
        if (day.evening && day.evening.activity) allPlaces.add(day.evening.activity);
    });
    
    // Convert to array and generate checkboxes
    const placesArray = Array.from(allPlaces);
    
    return placesArray.map((place, index) => `
        <div class="place-checkbox-item">
            <input type="checkbox" id="place-${index}" class="place-checkbox" value="${place}" checked data-place="${place}">
            <label for="place-${index}">
                <span class="checkbox-custom"></span>
                <span class="place-name">${place}</span>
            </label>
        </div>
    `).join('');
}

// Display Itinerary
async function displayItinerary(itinerary, country, cities, checkIn, checkOut, guests, originalCities = null) {
    const days = itinerary.length;
    const citiesList = cities.join(' → ');
    const advisory = travelAdvisories[country] || null;
    
    // Fetch weather for each city
    const weatherData = {};
    for (const city of cities) {
        weatherData[city] = await fetchWeatherForItinerary(city);
    }
    
    const itineraryHTML = `
        <div class="itinerary-result">
            <div class="itinerary-header">
                <h3>🎉 Your Personalized ${days}-Day Itinerary</h3>
                <div class="itinerary-details">
                    <span class="detail-item">📍 ${citiesList}, ${country}</span>
                    <span class="detail-item">📅 ${formatDate(checkIn)} - ${formatDate(checkOut)}</span>
                    <span class="detail-item">👥 ${guests} ${guests === '1' ? 'Guest' : 'Guests'}</span>
                </div>
            </div>
            
            ${cities.map(city => weatherData[city] ? createWeatherWidget(city, weatherData[city]) : '').join('')}
            
            ${originalCities && originalCities.length > 2 ? generateRouteOptimizationHTML(originalCities, cities) : ''}
            
            ${generateSeasonRecommendations(cities)}
            
            ${generateSimilarDestinations(cities)}
            
            <div class="optimization-note">
                <span class="note-icon">🎯</span>
                <p><strong>Smart Route Optimization:</strong> Activities are grouped by nearby locations to minimize travel time. Look for days with zone badges for fully optimized routes in the same area!</p>
            </div>
            
            ${advisory ? `
            <div class="travel-advisory">
                <h4>⚠️ Important Travel Advisory for ${country}</h4>
                <div class="advisory-grid">
                    <div class="advisory-section avoid">
                        <h5>🚫 Things to Avoid</h5>
                        <ul>
                            ${advisory.avoid.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="advisory-section safety">
                        <h5>🛡️ Safety Tips</h5>
                        <ul>
                            ${advisory.safety.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="advisory-section health">
                        <h5>💊 Health & Wellness</h5>
                        <ul>
                            ${advisory.health.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
            ` : ''}
            
            ${(() => {
                const budget = document.getElementById('budget').value;
                const hotelRecs = recommendHotels(cities, budget);
                
                if (hotelRecs.length === 0) return '';
                
                return `
                <div class="hotel-recommendations">
                    <h4>🏨 Recommended Hotels for Your Trip</h4>
                    <p class="hotel-intro">Based on your ${budget} budget, here are convenient options near your planned activities:</p>
                    <div class="hotels-grid">
                        ${hotelRecs.map(cityRec => `
                            <div class="city-hotels">
                                <h5 class="hotel-city-name">📍 ${cityRec.city}</h5>
                                ${cityRec.hotels.map((hotel, hotelIndex) => `
                                    <div class="hotel-card" data-city="${cityRec.city}" data-hotel-index="${hotelIndex}">
                                        <div class="hotel-selection">
                                            <input type="radio" name="hotel-${cityRec.city}" id="hotel-${cityRec.city}-${hotelIndex}" class="hotel-radio" data-hotel='${JSON.stringify(hotel)}' data-city="${cityRec.city}">
                                            <label for="hotel-${cityRec.city}-${hotelIndex}" class="hotel-select-label">Select this hotel</label>
                                        </div>
                                        <div class="hotel-header">
                                            <h6 class="hotel-name">${hotel.name}</h6>
                                            <span class="hotel-rating">${hotel.rating}</span>
                                        </div>
                                        <div class="hotel-info">
                                            <span class="hotel-zone">📍 ${hotel.zone}</span>
                                            <span class="hotel-price">${hotel.price}</span>
                                        </div>
                                        <div class="hotel-features">
                                            ${hotel.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                                        </div>
                                        <div class="hotel-location">
                                            <p class="hotel-address">📫 ${hotel.address}</p>
                                            <p class="hotel-transport">🚇 ${hotel.transport}</p>
                                        </div>
                                        <button class="hotel-book-btn" onclick="event.stopPropagation(); showBookingModal('${hotel.name}', '${cityRec.city}', 'hotel')">
                                            💰 Compare Prices
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        `).join('')}
                    </div>
                    <div class="hotel-selection-actions">
                        <button class="btn-primary" onclick="confirmHotelSelection()">✓ Confirm Hotel Selection & Update Routes</button>
                    </div>
                </div>
                `;
            })()}
            
            <div class="itinerary-days">
                ${itinerary.map(day => {
                    // Detect if activities are in the same zone for optimized routing
                    const zones = [day.morning.zone, day.afternoon.zone, day.evening.zone].filter(z => z);
                    const uniqueZones = [...new Set(zones)];
                    const isOptimized = uniqueZones.length === 1 && uniqueZones[0];
                    
                    // Calculate hotel-based transport
                    const morningTransport = calculateTransportFromHotel(day.city, day.morning.zone, day.morning.address);
                    const afternoonTransport = calculateTransportFromHotel(day.city, day.afternoon.zone, day.afternoon.address);
                    const eveningTransport = calculateTransportFromHotel(day.city, day.evening.zone, day.evening.address);
                    
                    return `
                    <div class="day-card ${isOptimized ? 'optimized-route' : ''}">
                        <div class="day-header">
                            <h4>Day ${day.day} - ${day.city}</h4>
                            ${isOptimized ? `<span class="zone-badge">📍 ${uniqueZones[0]} Zone - Optimized Route</span>` : ''}
                            ${selectedHotels[day.city] ? `<div class="hotel-info-badge">🏨 Staying at: ${selectedHotels[day.city].name}</div>` : ''}
                        </div>
                        <div class="day-activities">
                            <div class="activity-item">
                                <div class="activity-time-section">
                                    <span class="activity-time">☀️ Morning</span>
                                    <span class="activity-schedule">${day.morning.time}</span>
                                </div>
                                <div class="activity-details">
                                    <p class="activity-name">${day.morning.activity}</p>
                                    <p class="activity-hours">⏰ ${day.morning.hours}</p>
                                    ${day.morning.address ? `<p class="activity-address">📍 ${day.morning.address}</p>` : ''}
                                    ${day.morning.transport ? `<p class="activity-transport">🚇 ${day.morning.transport}</p>` : ''}
                                    ${morningTransport ? `<p class="hotel-transport">🏨➜ ${morningTransport.method} (${morningTransport.duration}) - ${morningTransport.cost}</p>` : ''}
                                </div>
                            </div>
                            <div class="activity-item">
                                <div class="activity-time-section">
                                    <span class="activity-time">🌤️ Afternoon</span>
                                    <span class="activity-schedule">${day.afternoon.time}</span>
                                </div>
                                <div class="activity-details">
                                    <p class="activity-name">${day.afternoon.activity}</p>
                                    <p class="activity-hours">⏰ ${day.afternoon.hours}</p>
                                    ${day.afternoon.address ? `<p class="activity-address">📍 ${day.afternoon.address}</p>` : ''}
                                    ${day.afternoon.transport ? `<p class="activity-transport">🚇 ${day.afternoon.transport}</p>` : ''}
                                    ${afternoonTransport ? `<p class="hotel-transport">🏨➜ ${afternoonTransport.method} (${afternoonTransport.duration}) - ${afternoonTransport.cost}</p>` : ''}
                                </div>
                            </div>
                            <div class="activity-item">
                                <div class="activity-time-section">
                                    <span class="activity-time">🌙 Evening</span>
                                    <span class="activity-schedule">${day.evening.time}</span>
                                </div>
                                <div class="activity-details">
                                    <p class="activity-name">${day.evening.activity}</p>
                                    <p class="activity-hours">⏰ ${day.evening.hours}</p>
                                    ${day.evening.address ? `<p class="activity-address">📍 ${day.evening.address}</p>` : ''}
                                    ${day.evening.transport ? `<p class="activity-transport">🚇 ${day.evening.transport}</p>` : ''}
                                    ${eveningTransport ? `<p class="hotel-transport">🏨➜ ${eveningTransport.method} (${eveningTransport.duration}) - ${eveningTransport.cost}</p>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                    `;
                }).join('')}
            </div>
            
            <div class="itinerary-actions">
                <button class="btn-primary" onclick="showSaveModal()">💾 Save Trip</button>
                <button class="btn-primary" onclick="showBudgetBreakdown()">💰 Budget Breakdown</button>
                <button class="btn-secondary" onclick="downloadItinerary()">📥 Download PDF</button>
                <button class="btn-secondary" onclick="shareItinerary()">📤 Share</button>
                <button class="btn-secondary" onclick="showPackingList()">🎒 Packing List</button>
                <button class="btn-secondary" onclick="showDepartureChecklist()">✈️ Checklist</button>
                <button class="btn-secondary" onclick="showTimezoneConverter()">🌍 Time Zones</button>
                <button class="btn-secondary" onclick="showVisaChecker()">🛂 Visa Info</button>
                <button class="btn-secondary" onclick="showCurrencyConverter()">💱 Currency</button>
                <button class="btn-secondary" onclick="showTravelInsurance()">🛡️ Insurance</button>
                <button class="btn-secondary" onclick="showEmergencyContacts()">🚨 SOS</button>
                <button class="btn-secondary" onclick="showPhrasebook()">📚 Phrases</button>
                <button class="btn-secondary" onclick="showSimRecommendations()">📱 SIM/eSIM</button>
                <button class="btn-secondary" onclick="regenerateItinerary()">🔄 Regenerate</button>
            </div>
            
            <div class="place-selection-section">
                <div class="place-selection-header">
                    <h4>✨ Customize Your Itinerary</h4>
                    <p>Select or deselect places of interest to regenerate your personalized itinerary</p>
                </div>
                <div class="places-grid" id="placesGrid">
                    ${generatePlacesCheckboxes(itinerary, country, cities)}
                </div>
                <div class="selection-actions">
                    <button class="btn-secondary" onclick="selectAllPlaces()">✅ Select All</button>
                    <button class="btn-secondary" onclick="deselectAllPlaces()">❌ Deselect All</button>
                    <button class="btn-primary" onclick="regenerateWithSelectedPlaces()">🔄 Regenerate with Selected Places</button>
                </div>
            </div>
        </div>
    `;
    
    itineraryContent.innerHTML = itineraryHTML;
    
    // Add offline download and reminder buttons
    addOfflineButton();
    
    // Show view toggle and enable map view
    showViewToggle();
    
    // Initialize map for primary city
    if (cities.length > 0) {
        initializeMap(cities[0], country);
        plotActivitiesOnMap(itinerary, cities[0]);
    }
    
    // Display weather widget for first city
    if (cities.length > 0) {
        displayWeatherWidget(cities[0], country);
    }
    
    // Add flight booking button
    setTimeout(() => {
        addFlightBookingButton();
    }, 100);
    
    showNotification('Your itinerary is ready! 🎉', 'success');
}

// Recommend hotels based on budget and cities
// Store selected hotels
let selectedHotels = {};

function recommendHotels(cities, budget) {
    const recommendations = [];
    
    cities.forEach(city => {
        if (hotelRecommendations[city]) {
            const cityHotels = hotelRecommendations[city][budget];
            if (cityHotels && cityHotels.length > 0) {
                // Show all available hotels for the city (no limit)
                recommendations.push({
                    city: city,
                    hotels: cityHotels
                });
            }
        }
    });
    
    return recommendations;
}

// Confirm hotel selection and update itinerary
function confirmHotelSelection() {
    const selectedRadios = document.querySelectorAll('.hotel-radio:checked');
    
    if (selectedRadios.length === 0) {
        showNotification('Please select at least one hotel', 'error');
        return;
    }
    
    // Store selected hotels by city
    selectedHotels = {};
    selectedRadios.forEach(radio => {
        const city = radio.dataset.city;
        try {
            const hotelData = JSON.parse(radio.dataset.hotel);
            selectedHotels[city] = hotelData;
        } catch (error) {
            console.error('Error parsing hotel data for', city, error);
        }
    });
    
    // Regenerate itinerary with hotel-based transportation
    const country = countrySelect.value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;
    
    if (selectedCities.length > 0) {
        generateItinerary(country, selectedCities, checkIn, checkOut, guests);
        showNotification('Itinerary updated with hotel-based transportation! 🎉', 'success');
    }
}

// Calculate transport from hotel to activity
function calculateTransportFromHotel(city, activityZone, activityAddress) {
    const hotel = selectedHotels[city];
    
    if (!hotel) {
        return null; // No hotel selected for this city
    }
    
    // If activity is in same zone as hotel
    if (hotel.zone === activityZone) {
        return {
            method: "Walking/Short ride",
            duration: "5-15 mins",
            details: `From ${hotel.name} (${hotel.zone}) - Same area`,
            cost: "Minimal"
        };
    }
    
    // Different zones - suggest transport
    // For Singapore, use MRT
    if (city === "Singapore") {
        return {
            method: "MRT",
            duration: "20-35 mins",
            details: `From ${hotel.name} (${hotel.zone}) to ${activityZone}`,
            cost: "$1.50-$2.50"
        };
    }
    
    // For Bangkok, use BTS/MRT
    if (city === "Bangkok") {
        return {
            method: "BTS/MRT",
            duration: "25-40 mins",
            details: `From ${hotel.name} (${hotel.zone}) to activity location`,
            cost: "฿15-45"
        };
    }
    
    // For Tokyo, use train/metro
    if (city === "Tokyo") {
        return {
            method: "Train/Metro",
            duration: "20-40 mins",
            details: `From ${hotel.name} (${hotel.zone}) to activity area`,
            cost: "¥200-400"
        };
    }
    
    // For Paris, use Metro
    if (city === "Paris") {
        return {
            method: "Metro",
            duration: "20-35 mins",
            details: `From ${hotel.name} (${hotel.zone}) to activity location`,
            cost: "€1.90"
        };
    }
    
    // For London, use Tube
    if (city === "London") {
        return {
            method: "Underground (Tube)",
            duration: "25-40 mins",
            details: `From ${hotel.name} (${hotel.zone}) to activity area`,
            cost: "£2.50-£3.40"
        };
    }
    
    // Generic transport for other cities
    return {
        method: "Taxi/Public transport",
        duration: "20-40 mins",
        details: `From ${hotel.name} to activity location`,
        cost: "Varies"
    };
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Itinerary Actions
function downloadItinerary() {
    const itineraryElement = document.querySelector('.itinerary-result');
    
    if (!itineraryElement) {
        showNotification('No itinerary to download', 'error');
        return;
    }
    
    showNotification('Generating PDF...', 'info');
    
    // Use html2canvas and jsPDF
    html2canvas(itineraryElement, {
        scale: 2,
        useCORS: true,
        logging: false
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF.jsPDF('p', 'mm', 'a4');
        
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;
        
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        const country = countrySelect.value || 'Travel';
        pdf.save(`${country}-Itinerary-${new Date().toISOString().split('T')[0]}.pdf`);
        showNotification('PDF downloaded successfully! 📥', 'success');
    }).catch(error => {
        console.error('PDF generation error:', error);
        showNotification('Failed to generate PDF', 'error');
    });
}

function shareItinerary() {
    const country = countrySelect.value;
    const cities = selectedCities.join(', ');
    const shareText = `Check out my ${country} travel itinerary: ${cities}! 🌍✈️`;
    const shareUrl = generateShareableLink();
    
    // Try Web Share API first (mobile)
    if (navigator.share) {
        navigator.share({
            title: 'My Travel Itinerary',
            text: shareText,
            url: shareUrl
        })
        .then(() => showNotification('Shared successfully! 🎉', 'success'))
        .catch(error => {
            if (error.name !== 'AbortError') {
                fallbackShare(shareText, shareUrl);
            }
        });
    } else {
        fallbackShare(shareText, shareUrl);
    }
}

function fallbackShare(text, url) {
    // Copy to clipboard
    const shareContent = `${text}\n${url}`;
    navigator.clipboard.writeText(shareContent)
        .then(() => {
            showNotification('Link copied to clipboard! 📋', 'success');
            // Show social share modal
            showSocialShareModal(text, url);
        })
        .catch(() => showNotification('Share link: ' + url, 'info'));
}

function showSocialShareModal(text, url) {
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(url);
    
    const modal = document.createElement('div');
    modal.className = 'share-modal';
    modal.innerHTML = `
        <div class="share-modal-content">
            <h3>Share Your Itinerary</h3>
            <div class="share-buttons">
                <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" class="share-btn facebook">
                    <span>📘</span> Facebook
                </a>
                <a href="https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}" target="_blank" class="share-btn twitter">
                    <span>🐦</span> Twitter
                </a>
                <a href="https://wa.me/?text=${encodedText}%20${encodedUrl}" target="_blank" class="share-btn whatsapp">
                    <span>💬</span> WhatsApp
                </a>
                <a href="mailto:?subject=My Travel Itinerary&body=${encodedText}%20${encodedUrl}" class="share-btn email">
                    <span>📧</span> Email
                </a>
            </div>
            <button class="btn-secondary" onclick="this.closest('.share-modal').remove()">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function regenerateItinerary() {
    const country = countrySelect.value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;
    
    if (selectedCities.length > 0) {
        generateItinerary(country, selectedCities, checkIn, checkOut, guests);
    }
}

// Weather Widget
async function fetchWeather(city, country) {
    const API_KEY = '8a2d8f7e0e6d4c5b9c1a2b3c4d5e6f7g'; // Free API key placeholder
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city},${country}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            // Fallback to mock data if API fails
            return generateMockWeather(city);
        }
        
        const data = await response.json();
        return processWeatherData(data);
    } catch (error) {
        console.log('Using mock weather data');
        return generateMockWeather(city);
    }
}

function generateMockWeather(city) {
    const temps = [22, 24, 26, 25, 23, 27, 28];
    const conditions = ['Sunny', 'Partly Cloudy', 'Sunny', 'Cloudy', 'Sunny', 'Clear', 'Sunny'];
    const icons = ['☀️', '⛅', '☀️', '☁️', '☀️', '🌤️', '☀️'];
    
    return {
        city: city,
        forecast: temps.slice(0, 5).map((temp, i) => ({
            date: new Date(Date.now() + i * 86400000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
            temp: temp,
            condition: conditions[i],
            icon: icons[i]
        }))
    };
}

function processWeatherData(data) {
    if (!data || !data.list || !data.city) {
        return null;
    }
    
    const dailyData = {};
    
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000).toDateString();
        if (!dailyData[date]) {
            dailyData[date] = {
                temps: [],
                conditions: item.weather[0].main,
                icon: getWeatherIcon(item.weather[0].main)
            };
        }
        dailyData[date].temps.push(item.main.temp);
    });
    
    const forecast = Object.entries(dailyData).slice(0, 5).map(([date, info]) => ({
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        temp: Math.round(info.temps.reduce((a, b) => a + b) / info.temps.length),
        condition: info.conditions,
        icon: info.icon
    }));
    
    return { city: data.city.name, forecast };
}

function getWeatherIcon(condition) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️'
    };
    return icons[condition] || '🌤️';
}

function displayWeatherWidget(city, country) {
    fetchWeather(city, country).then(weather => {
        if (!weather || !weather.forecast || !weather.city) {
            console.warn('Weather data not available for', city);
            return;
        }
        const weatherHTML = `
            <div class="weather-widget">
                <h4>🌤️ Weather Forecast for ${weather.city}</h4>
                <div class="weather-days">
                    ${weather.forecast.map(day => `
                        <div class="weather-day">
                            <div class="weather-date">${day.date}</div>
                            <div class="weather-icon">${day.icon}</div>
                            <div class="weather-temp">${day.temp}°C</div>
                            <div class="weather-condition">${day.condition}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        // Insert after optimization note
        const optimizationNote = document.querySelector('.optimization-note');
        if (optimizationNote) {
            optimizationNote.insertAdjacentHTML('afterend', weatherHTML);
        }
    });
}

// Packing List Generator
function generatePackingList(country, cities, days, checkIn) {
    const season = getSeasonFromDate(checkIn, country);
    const climate = getClimateType(country);
    
    const essentials = [
        'Passport & visa documents',
        'Travel insurance papers',
        'Phone & charger',
        'Power adapter',
        'Medications',
        'Credit cards & cash',
        'Itinerary printout'
    ];
    
    const clothing = getClothingList(climate, season, days);
    const toiletries = ['Toothbrush & paste', 'Shampoo', 'Soap', 'Deodorant', 'Sunscreen', 'Moisturizer'];
    const accessories = getAccessoriesList(climate, season);
    
    return {
        essentials,
        clothing,
        toiletries,
        accessories
    };
}

function getSeasonFromDate(dateStr, country) {
    const month = new Date(dateStr).getMonth();
    const isNorthern = !['Australia', 'New Zealand', 'South Africa', 'Argentina', 'Chile', 'Brazil'].includes(country);
    
    if (isNorthern) {
        if (month >= 2 && month <= 4) return 'spring';
        if (month >= 5 && month <= 7) return 'summer';
        if (month >= 8 && month <= 10) return 'autumn';
        return 'winter';
    } else {
        if (month >= 2 && month <= 4) return 'autumn';
        if (month >= 5 && month <= 7) return 'winter';
        if (month >= 8 && month <= 10) return 'spring';
        return 'summer';
    }
}

function getClimateType(country) {
    const tropical = ['Thailand', 'Singapore', 'Malaysia', 'Indonesia', 'Philippines', 'Maldives', 'Sri Lanka', 'Vietnam'];
    const cold = ['Iceland', 'Norway', 'Sweden', 'Finland', 'Canada'];
    const desert = ['United Arab Emirates', 'Egypt', 'Morocco'];
    
    if (tropical.includes(country)) return 'tropical';
    if (cold.includes(country)) return 'cold';
    if (desert.includes(country)) return 'desert';
    return 'temperate';
}

function getClothingList(climate, season, days) {
    const base = [
        `${Math.ceil(days / 2)} t-shirts`,
        `${Math.ceil(days / 3)} pants/shorts`,
        `${days} underwear & socks`,
        '1 jacket/sweater',
        'Comfortable walking shoes',
        'Sleepwear'
    ];
    
    if (climate === 'tropical' || season === 'summer') {
        base.push('Swimsuit', 'Sandals', 'Light dresses/shorts', 'Hat');
    }
    
    if (climate === 'cold' || season === 'winter') {
        base.push('Heavy coat', 'Gloves', 'Scarf', 'Warm boots', 'Thermal underwear');
    }
    
    return base;
}

function getAccessoriesList(climate, season) {
    const base = ['Sunglasses', 'Day backpack', 'Reusable water bottle', 'Camera'];
    
    if (climate === 'tropical' || season === 'summer') {
        base.push('Insect repellent', 'Beach towel');
    }
    
    if (climate === 'cold' || season === 'winter') {
        base.push('Hand warmers', 'Lip balm');
    }
    
    return base;
}

function showPackingList() {
    const country = countrySelect.value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    
    if (!country || !checkIn || selectedCities.length === 0) {
        showNotification('Please generate an itinerary first', 'error');
        return;
    }
    
    const days = calculateDays(checkIn, checkOut);
    const packingList = generatePackingList(country, selectedCities, days, checkIn);
    
    const modal = document.createElement('div');
    modal.className = 'packing-modal';
    modal.innerHTML = `
        <div class="packing-modal-content">
            <h3>🎒 Smart Packing List</h3>
            <p class="packing-subtitle">For your ${days}-day trip to ${country}</p>
            
            <div class="packing-sections">
                <div class="packing-section">
                    <h4>📋 Essentials</h4>
                    <ul>
                        ${packingList.essentials.map(item => `
                            <li>
                                <input type="checkbox" id="ess-${item.replace(/\s/g, '')}">
                                <label for="ess-${item.replace(/\s/g, '')}">${item}</label>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="packing-section">
                    <h4>👕 Clothing</h4>
                    <ul>
                        ${packingList.clothing.map(item => `
                            <li>
                                <input type="checkbox" id="cloth-${item.replace(/\s/g, '')}">
                                <label for="cloth-${item.replace(/\s/g, '')}">${item}</label>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="packing-section">
                    <h4>🧴 Toiletries</h4>
                    <ul>
                        ${packingList.toiletries.map(item => `
                            <li>
                                <input type="checkbox" id="toil-${item.replace(/\s/g, '')}">
                                <label for="toil-${item.replace(/\s/g, '')}">${item}</label>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="packing-section">
                    <h4>🕶️ Accessories</h4>
                    <ul>
                        ${packingList.accessories.map(item => `
                            <li>
                                <input type="checkbox" id="acc-${item.replace(/\s/g, '')}">
                                <label for="acc-${item.replace(/\s/g, '')}">${item}</label>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="packing-actions">
                <button class="btn-primary" onclick="printPackingList()">🖨️ Print List</button>
                <button class="btn-secondary" onclick="this.closest('.packing-modal').remove()">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function printPackingList() {
    window.print();
}

// Currency Converter
const currencyRates = {
    'Singapore': { code: 'SGD', rate: 1.35, symbol: 'S$' },
    'Thailand': { code: 'THB', rate: 35.5, symbol: '฿' },
    'Japan': { code: 'JPY', rate: 150, symbol: '¥' },
    'United Kingdom': { code: 'GBP', rate: 0.79, symbol: '£' },
    'France': { code: 'EUR', rate: 0.92, symbol: '€' },
    'United States': { code: 'USD', rate: 1, symbol: '$' },
    'Indonesia': { code: 'IDR', rate: 15700, symbol: 'Rp' },
    'Malaysia': { code: 'MYR', rate: 4.7, symbol: 'RM' },
    'Australia': { code: 'AUD', rate: 1.55, symbol: 'A$' },
    'China': { code: 'CNY', rate: 7.2, symbol: '¥' },
    'South Korea': { code: 'KRW', rate: 1320, symbol: '₩' },
    'India': { code: 'INR', rate: 83, symbol: '₹' }
};

function showCurrencyConverter() {
    const country = countrySelect.value;
    const currency = currencyRates[country] || { code: 'USD', rate: 1, symbol: '$' };
    
    const modal = document.createElement('div');
    modal.className = 'currency-modal';
    modal.innerHTML = `
        <div class="currency-modal-content">
            <h3>💱 Currency Converter</h3>
            <p class="currency-info">1 USD = ${currency.rate} ${currency.code}</p>
            
            <div class="converter-input">
                <label>Amount in USD</label>
                <input type="number" id="usd-amount" value="100" min="0" step="10">
            </div>
            
            <div class="converter-result">
                <div class="result-display">
                    <span class="result-value" id="converted-amount">${(100 * currency.rate).toFixed(2)}</span>
                    <span class="result-currency">${currency.symbol} ${currency.code}</span>
                </div>
            </div>
            
            <div class="quick-amounts">
                <button class="quick-btn" onclick="convertQuick(50, ${currency.rate}, '${currency.symbol}', '${currency.code}')">$50</button>
                <button class="quick-btn" onclick="convertQuick(100, ${currency.rate}, '${currency.symbol}', '${currency.code}')">$100</button>
                <button class="quick-btn" onclick="convertQuick(500, ${currency.rate}, '${currency.symbol}', '${currency.code}')">$500</button>
                <button class="quick-btn" onclick="convertQuick(1000, ${currency.rate}, '${currency.symbol}', '${currency.code}')">$1000</button>
            </div>
            
            <button class="btn-secondary" onclick="this.closest('.currency-modal').remove()">Close</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Live conversion
    const input = modal.querySelector('#usd-amount');
    input.addEventListener('input', (e) => {
        const amount = parseFloat(e.target.value) || 0;
        const converted = (amount * currency.rate).toFixed(2);
        modal.querySelector('#converted-amount').textContent = converted;
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function convertQuick(amount, rate, symbol, code) {
    const usdInput = document.getElementById('usd-amount');
    const resultDisplay = document.getElementById('converted-amount');
    
    usdInput.value = amount;
    const converted = (amount * rate).toFixed(2);
    resultDisplay.textContent = converted;
}

// Select all places
function selectAllPlaces() {
    const checkboxes = document.querySelectorAll('.place-checkbox');
    checkboxes.forEach(checkbox => checkbox.checked = true);
    showNotification('All places selected', 'success');
}

// Deselect all places
function deselectAllPlaces() {
    const checkboxes = document.querySelectorAll('.place-checkbox');
    checkboxes.forEach(checkbox => checkbox.checked = false);
    showNotification('All places deselected', 'info');
}

// Regenerate itinerary with selected places
function regenerateWithSelectedPlaces() {
    const checkboxes = document.querySelectorAll('.place-checkbox:checked');
    const selectedPlaces = Array.from(checkboxes).map(cb => cb.value);
    
    if (selectedPlaces.length === 0) {
        showNotification('Please select at least one place of interest', 'error');
        return;
    }
    
    showNotification(`Regenerating itinerary with ${selectedPlaces.length} selected places...`, 'info');
    
    // Get current form values
    const country = countrySelect.value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;
    
    // Calculate days
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    
    // Generate new itinerary with selected places
    const newItinerary = generateCustomItinerary(selectedCities, days, selectedPlaces);
    
    // Display the new itinerary
    setTimeout(() => {
        displayItinerary(newItinerary, country, selectedCities, checkIn, checkOut, guests);
        document.querySelector('.itinerary').scrollIntoView({ behavior: 'smooth' });
        showNotification('Itinerary regenerated successfully!', 'success');
    }, 1000);
}

// Generate custom itinerary based on selected places
function generateCustomItinerary(cities, days, selectedPlaces) {
    const itinerary = [];
    const daysPerCity = Math.ceil(days / cities.length);
    let currentDay = 1;
    
    cities.forEach(city => {
        const cityData = cityActivities[city];
        const daysInCity = Math.min(daysPerCity, days - currentDay + 1);
        
        if (!cityData) {
            // Generic itinerary for cities without specific data
            for (let i = 0; i < daysInCity && currentDay <= days; i++) {
                itinerary.push({
                    day: currentDay,
                    city: city,
                    morning: { activity: `Morning exploration in ${city}`, time: "9:00 AM - 12:00 PM", hours: "Full morning" },
                    afternoon: { activity: `Afternoon activities in ${city}`, time: "1:00 PM - 5:00 PM", hours: "Full afternoon" },
                    evening: { activity: `Evening entertainment in ${city}`, time: "6:00 PM - 10:00 PM", hours: "Evening hours" }
                });
                currentDay++;
            }
            return;
        }
        
        // Filter activities to only include selected places
        const availableMorning = cityData.morning.filter(act => selectedPlaces.includes(act.activity));
        const availableAfternoon = cityData.afternoon.filter(act => selectedPlaces.includes(act.activity));
        const availableEvening = cityData.evening.filter(act => selectedPlaces.includes(act.activity));
        
        // If no selected places for this city, use all activities
        const morningPool = availableMorning.length > 0 ? availableMorning : cityData.morning;
        const afternoonPool = availableAfternoon.length > 0 ? availableAfternoon : cityData.afternoon;
        const eveningPool = availableEvening.length > 0 ? availableEvening : cityData.evening;
        
        // Shuffle the arrays
        shuffleArray(morningPool);
        shuffleArray(afternoonPool);
        shuffleArray(eveningPool);
        
        for (let i = 0; i < daysInCity && currentDay <= days; i++) {
            itinerary.push({
                day: currentDay,
                city: city,
                morning: morningPool[i % morningPool.length],
                afternoon: afternoonPool[i % afternoonPool.length],
                evening: eveningPool[i % eveningPool.length]
            });
            currentDay++;
        }
    });
    
    return itinerary;
}

// Search Form Handler
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (selectedCities.length === 0) {
        showNotification('Please add at least one city!', 'error');
        return;
    }
    
    const formData = {
        country: countrySelect.value,
        cities: selectedCities,
        checkIn: document.getElementById('checkIn').value,
        checkOut: document.getElementById('checkOut').value,
        guests: document.getElementById('guests').value
    };
    
    console.log('Search parameters:', formData);
    
    showNotification('Generating your personalized itinerary...', 'info');
    generateItinerary(formData.country, formData.cities, formData.checkIn, formData.checkOut, formData.guests)
        .then(() => {
            // Update prices after itinerary is displayed
            setTimeout(() => updateAllPrices(), 500);
        });
});

// Newsletter Form Handler
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    console.log('Newsletter subscription:', email);
    
    showNotification('Thank you for subscribing! Check your email for exclusive deals.', 'success');
    e.target.reset();
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? '' : 'flex';
    mobileMenuBtn.setAttribute('aria-expanded', (!isOpen).toString());
});

// Notification System
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add notification and loading animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .loading-spinner {
        border: 4px solid #f3f3f3;
        border-top: 4px solid var(--primary-color);
        border-radius: 50%;
        width: 50px;
        height: 50px;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    }
`;
document.head.appendChild(style);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        // Guard against invalid selectors like "#" or empty href
        if (!href || href === '#') {
            // Scroll to top for bare "#" links
            window.scrollTo({ top: 0, behavior: 'smooth' });
            // Collapse mobile nav if open
            const navLinks = document.querySelector('.nav-links');
            if (navLinks && window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
            return;
        }

        let target = null;
        try {
            target = document.querySelector(href);
        } catch (err) {
            // Invalid selector — do nothing
            console.warn('Invalid selector for smooth scroll:', href, err);
            return;
        }

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            const navLinks = document.querySelector('.nav-links');
            if (navLinks && window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Set minimum date for check-in and check-out
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkIn').setAttribute('min', today);
document.getElementById('checkOut').setAttribute('min', today);

// Update checkout min date when check-in changes
document.getElementById('checkIn').addEventListener('change', (e) => {
    const checkInDate = e.target.value;
    document.getElementById('checkOut').setAttribute('min', checkInDate);
});

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: var(--primary-color);
    color: white;
    border: none;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
`;
scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== SAVE & LOAD ITINERARIES =====

// Storage key for saved itineraries
const STORAGE_KEY = 'windsurf_saved_itineraries';

// Current itinerary state
let currentItinerary = null;

// Save itinerary to localStorage
function saveItinerary(name) {
    if (!currentItinerary) {
        alert('No itinerary to save. Please generate an itinerary first.');
        return;
    }

    const savedItineraries = getSavedItineraries();
    const itinerary = {
        id: Date.now(),
        name: name || `Trip to ${currentItinerary.country}`,
        savedDate: new Date().toISOString(),
        data: currentItinerary
    };

    savedItineraries.push(itinerary);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItineraries));
    
    alert(`✅ Itinerary "${itinerary.name}" saved successfully!`);
    displaySavedItineraries();
    closeSaveModal();
}

// Get all saved itineraries
function getSavedItineraries() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
}

// Load a saved itinerary
function loadItinerary(id) {
    const savedItineraries = getSavedItineraries();
    const itinerary = savedItineraries.find(item => item.id === id);
    
    if (!itinerary) {
        alert('Itinerary not found.');
        return;
    }

    currentItinerary = itinerary.data;
    
    // Restore form values
    document.getElementById('country').value = itinerary.data.country;
    populateCities(itinerary.data.country, itinerary.data.cities);
    document.getElementById('checkIn').value = itinerary.data.checkIn;
    document.getElementById('checkOut').value = itinerary.data.checkOut;
    document.getElementById('guests').value = itinerary.data.guests;
    document.getElementById('budget').value = itinerary.data.budget;
    
    // Display the itinerary
    displayItinerary(itinerary.data);
    
    // Scroll to itinerary
    document.getElementById('itinerary').scrollIntoView({ behavior: 'smooth' });
    
    alert(`📋 Loaded "${itinerary.name}"`);
}

// Delete a saved itinerary
function deleteItinerary(id) {
    if (!confirm('Are you sure you want to delete this itinerary?')) {
        return;
    }

    let savedItineraries = getSavedItineraries();
    savedItineraries = savedItineraries.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItineraries));
    
    displaySavedItineraries();
    alert('🗑️ Itinerary deleted successfully.');
}

// Display all saved itineraries
function displaySavedItineraries() {
    const savedList = document.getElementById('savedItinerariesList');
    if (!savedList) return;

    const savedItineraries = getSavedItineraries();
    
    if (savedItineraries.length === 0) {
        savedList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <h3>No saved itineraries yet</h3>
                <p>Generate an itinerary and click "Save Trip" to save it for later.</p>
            </div>
        `;
        return;
    }

    savedList.innerHTML = savedItineraries.map(item => {
        const date = new Date(item.savedDate);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        
        return `
            <div class="saved-itinerary-card">
                <div class="saved-itinerary-header">
                    <h3>${item.name}</h3>
                    <span class="saved-date">💾 ${formattedDate}</span>
                </div>
                <div class="saved-itinerary-details">
                    <span>📍 ${item.data.cities.join(', ')}</span>
                    <span>📅 ${item.data.checkIn} to ${item.data.checkOut}</span>
                    <span>👥 ${item.data.guests} guests</span>
                    <span>💰 ${item.data.budget}</span>
                </div>
                <div class="saved-itinerary-actions">
                    <button class="btn-load" onclick="loadItinerary(${item.id})">
                        📂 Load Trip
                    </button>
                    <button class="btn-share-saved" onclick="shareItinerary()">
                        📤 Share
                    </button>
                    <button class="btn-delete" onclick="deleteItinerary(${item.id})">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Show save modal
function showSaveModal() {
    if (!currentItinerary) {
        alert('No itinerary to save. Please generate an itinerary first.');
        return;
    }

    const modal = document.getElementById('saveModal');
    if (modal) {
        modal.style.display = 'flex';
        document.getElementById('itineraryName').focus();
    }
}

// Close save modal
function closeSaveModal() {
    const modal = document.getElementById('saveModal');
    if (modal) {
        modal.style.display = 'none';
        document.getElementById('itineraryName').value = '';
    }
}

// Handle save form submission
function handleSaveSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('itineraryName').value.trim();
    if (name) {
        saveItinerary(name);
    } else {
        alert('Please enter a name for your itinerary.');
    }
}

// Generate shareable link
function generateShareableLink() {
    if (!currentItinerary) return window.location.href;
    
    const itineraryData = btoa(JSON.stringify(currentItinerary));
    return `${window.location.origin}${window.location.pathname}?trip=${itineraryData}`;
}

// Load itinerary from URL
function loadItineraryFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const tripData = urlParams.get('trip');
    
    if (tripData) {
        try {
            const itinerary = JSON.parse(atob(tripData));
            currentItinerary = itinerary;
            
            // Restore form values
            document.getElementById('country').value = itinerary.country;
            populateCities(itinerary.country, itinerary.cities);
            document.getElementById('checkIn').value = itinerary.checkIn;
            document.getElementById('checkOut').value = itinerary.checkOut;
            document.getElementById('guests').value = itinerary.guests;
            document.getElementById('budget').value = itinerary.budget;
            
            // Display the itinerary
            setTimeout(() => {
                displayItinerary(itinerary);
                document.getElementById('itinerary').scrollIntoView({ behavior: 'smooth' });
            }, 500);
            
            // Clean URL
            window.history.replaceState({}, document.title, window.location.pathname);
        } catch (error) {
            console.error('Error loading shared itinerary:', error);
        }
    }
}

// ===== INTERACTIVE MAP FUNCTIONALITY =====

let itineraryMap = null;
let mapMarkers = [];
let currentView = 'list'; // 'list' or 'map'

// Initialize map
function initializeMap(city, country) {
    const coords = cityCoordinates[city] || [0, 0];
    
    if (itineraryMap) {
        itineraryMap.remove();
    }
    
    itineraryMap = L.map('itineraryMap').setView(coords, 12);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(itineraryMap);
    
    return itineraryMap;
}

// Add markers to map for activities
function plotActivitiesOnMap(itinerary, city) {
    if (!itineraryMap) {
        initializeMap(city, currentItinerary.country);
    }
    
    mapMarkers.forEach(marker => itineraryMap.removeLayer(marker));
    mapMarkers = [];
    
    const coords = cityCoordinates[city] || [0, 0];
    const baseLatitude = coords[0];
    const baseLongitude = coords[1];
    
    itinerary.forEach((day, dayIndex) => {
        ['morning', 'afternoon', 'evening'].forEach((timeSlot, timeIndex) => {
            const activity = day[timeSlot];
            const offset = (dayIndex * 3 + timeIndex) * 0.01;
            const markerCoords = [baseLatitude + offset, baseLongitude + offset * 0.5];
            
            const iconColor = timeSlot === 'morning' ? '🌅' : timeSlot === 'afternoon' ? '☀️' : '🌙';
            
            const customIcon = L.divIcon({
                className: 'custom-marker',
                html: `<div style="font-size: 24px;">${iconColor}</div>`,
                iconSize: [30, 30]
            });
            
            const marker = L.marker(markerCoords, { icon: customIcon }).addTo(itineraryMap);
            
            const popupContent = `
                <div class="map-popup">
                    <h4>Day ${day.day} - ${timeSlot.charAt(0).toUpperCase() + timeSlot.slice(1)}</h4>
                    <p><strong>${activity.activity}</strong></p>
                    <p>⏰ ${activity.time}</p>
                    <p>🕐 ${activity.hours}</p>
                    ${activity.address ? `<p>📍 ${activity.address}</p>` : ''}
                    <button class="btn-book-map" onclick="showBookingModal('${activity.activity}', '${city}', 'activity')">
                        💰 Book Now
                    </button>
                </div>
            `;
            
            marker.bindPopup(popupContent);
            mapMarkers.push(marker);
        });
    });
    
    // Add hotel marker if available
    if (selectedHotels[city]) {
        const hotel = selectedHotels[city];
        const hotelCoords = [baseLatitude + 0.02, baseLongitude - 0.02];
        
        const hotelIcon = L.divIcon({
            className: 'custom-marker',
            html: '<div style="font-size: 24px;">🏨</div>',
            iconSize: [30, 30]
        });
        
        const hotelMarker = L.marker(hotelCoords, { icon: hotelIcon }).addTo(itineraryMap);
        
        const hotelPopup = `
            <div class="map-popup">
                <h4>🏨 Your Hotel</h4>
                <p><strong>${hotel.name}</strong></p>
                <p>⭐ ${hotel.rating} Rating</p>
                <p>💰 ${hotel.tier}</p>
                <button class="btn-book-map" onclick="showBookingModal('${hotel.name}', '${city}', 'hotel')">
                    💰 Book Hotel
                </button>
            </div>
        `;
        
        hotelMarker.bindPopup(hotelPopup);
        mapMarkers.push(hotelMarker);
    }
    
    setTimeout(() => {
        itineraryMap.invalidateSize();
    }, 100);
}

// Switch between list and map view
function switchToListView() {
    currentView = 'list';
    document.getElementById('itineraryContent').style.display = 'block';
    document.getElementById('mapViewContainer').style.display = 'none';
    document.getElementById('listViewBtn').classList.add('active');
    document.getElementById('mapViewBtn').classList.remove('active');
}

function switchToMapView() {
    currentView = 'map';
    document.getElementById('itineraryContent').style.display = 'none';
    document.getElementById('mapViewContainer').style.display = 'block';
    document.getElementById('listViewBtn').classList.remove('active');
    document.getElementById('mapViewBtn').classList.add('active');
    
    if (currentItinerary && currentItinerary.itinerary) {
        const primaryCity = currentItinerary.cities[0];
        if (!itineraryMap) {
            initializeMap(primaryCity, currentItinerary.country);
        }
        plotActivitiesOnMap(currentItinerary.itinerary, primaryCity);
    }
}

// Show view toggle when itinerary is generated
function showViewToggle() {
    document.getElementById('viewToggle').style.display = 'flex';
}

// ===== PRICE COMPARISON & BOOKING =====

function showBookingModal(itemName, city, type) {
    const modal = document.getElementById('priceModal');
    const title = document.getElementById('priceModalTitle');
    const content = document.getElementById('priceModalContent');
    
    if (type === 'hotel') {
        title.textContent = `🏨 Book Hotel: ${itemName}`;
        content.innerHTML = generateBookingLinks(bookingPlatforms.hotels, city, itemName);
    } else if (type === 'activity') {
        title.textContent = `🎫 Book Activity: ${itemName}`;
        content.innerHTML = generateBookingLinks(bookingPlatforms.activities, city, itemName);
    } else if (type === 'flight') {
        title.textContent = `✈️ Find Flights to ${city}`;
        content.innerHTML = generateBookingLinks(bookingPlatforms.flights, city, itemName);
    }
    
    modal.style.display = 'flex';
}

function closePriceModal() {
    document.getElementById('priceModal').style.display = 'none';
}

function generateBookingLinks(platforms, city, itemName) {
    return `
        <div class="booking-platforms">
            ${platforms.map(platform => {
                const url = platform.urlTemplate
                    .replace('{city}', encodeURIComponent(city))
                    .replace('{activity}', encodeURIComponent(itemName));
                
                return `
                    <a href="${url}" target="_blank" rel="noopener noreferrer" class="booking-platform-card">
                        <div class="platform-icon" style="background: ${platform.color}">
                            ${platform.icon}
                        </div>
                        <div class="platform-info">
                            <h4>${platform.name}</h4>
                            <p>${platform.description}</p>
                        </div>
                        <div class="platform-action">
                            <span class="arrow">→</span>
                        </div>
                    </a>
                `;
            }).join('')}
        </div>
        <div class="booking-disclaimer">
            <p>💡 <strong>Price Comparison Tip:</strong> Check multiple platforms to find the best deal! Prices may vary based on dates and availability.</p>
        </div>
    `;
}

// Add booking button to hotels in recommendations
function addBookingButtonToHotels() {
    const hotelCards = document.querySelectorAll('.hotel-card');
    hotelCards.forEach(card => {
        const hotelName = card.querySelector('h4').textContent;
        const city = card.dataset.city || currentItinerary?.cities[0];
        
        if (!card.querySelector('.hotel-book-btn')) {
            const bookBtn = document.createElement('button');
            bookBtn.className = 'hotel-book-btn';
            bookBtn.innerHTML = '💰 Compare Prices';
            bookBtn.onclick = (e) => {
                e.stopPropagation();
                showBookingModal(hotelName, city, 'hotel');
            };
            card.appendChild(bookBtn);
        }
    });
}

// Add flight booking button to itinerary
function addFlightBookingButton() {
    if (!currentItinerary) return;
    
    const itineraryHeader = document.querySelector('.itinerary-header');
    if (itineraryHeader && !document.getElementById('flightBookBtn')) {
        const flightBtn = document.createElement('button');
        flightBtn.id = 'flightBookBtn';
        flightBtn.className = 'btn-secondary flight-book-btn';
        flightBtn.innerHTML = '✈️ Find Flights';
        flightBtn.onclick = () => showBookingModal('', currentItinerary.cities[0], 'flight');
        
        const itineraryDetails = itineraryHeader.querySelector('.itinerary-details');
        if (itineraryDetails) {
            itineraryDetails.appendChild(flightBtn);
        }
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const priceModal = document.getElementById('priceModal');
    if (event.target === priceModal) {
        closePriceModal();
    }
};

// ==================== DARK MODE ====================
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    const sunIcon = darkModeToggle.querySelector('.sun-icon');
    const moonIcon = darkModeToggle.querySelector('.moon-icon');
    
    if (isDarkMode) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
}

// Initialize dark mode
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    const sunIcon = darkModeToggle.querySelector('.sun-icon');
    const moonIcon = darkModeToggle.querySelector('.moon-icon');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
}

darkModeToggle.addEventListener('click', toggleDarkMode);

// ==================== TRANSLATIONS ====================
const translations = {
    en: {
        home: "Home",
        myTrips: "My Trips",
        aiItinerary: "AI Itinerary",
        about: "About",
        contact: "Contact",
        title: "Discover Your Next Adventure",
        subtitle: "Explore breathtaking destinations with Windsurf Travel",
        country: "Country",
        selectCountry: "Select Country",
        city: "City",
        selectCity: "Select City",
        addCity: "Add City",
        generateItinerary: "Generate Itinerary",
        morning: "Morning",
        afternoon: "Afternoon",
        evening: "Evening",
        hotels: "Hotels",
        budget: "Budget",
        moderate: "Moderate",
        luxury: "Luxury"
    },
    es: {
        home: "Inicio",
        myTrips: "Mis Viajes",
        aiItinerary: "Itinerario IA",
        about: "Acerca de",
        contact: "Contacto",
        title: "Descubre Tu Próxima Aventura",
        subtitle: "Explora destinos impresionantes con Windsurf Travel",
        country: "País",
        selectCountry: "Seleccionar País",
        city: "Ciudad",
        selectCity: "Seleccionar Ciudad",
        addCity: "Añadir Ciudad",
        generateItinerary: "Generar Itinerario",
        morning: "Mañana",
        afternoon: "Tarde",
        evening: "Noche",
        hotels: "Hoteles",
        budget: "Económico",
        moderate: "Moderado",
        luxury: "Lujo"
    },
    fr: {
        home: "Accueil",
        myTrips: "Mes Voyages",
        aiItinerary: "Itinéraire IA",
        about: "À propos",
        contact: "Contact",
        title: "Découvrez Votre Prochaine Aventure",
        subtitle: "Explorez des destinations époustouflantes avec Windsurf Travel",
        country: "Pays",
        selectCountry: "Sélectionner le Pays",
        city: "Ville",
        selectCity: "Sélectionner la Ville",
        addCity: "Ajouter une Ville",
        generateItinerary: "Générer l'Itinéraire",
        morning: "Matin",
        afternoon: "Après-midi",
        evening: "Soir",
        hotels: "Hôtels",
        budget: "Économique",
        moderate: "Modéré",
        luxury: "Luxe"
    },
    zh: {
        home: "首页",
        myTrips: "我的行程",
        aiItinerary: "AI行程",
        about: "关于",
        contact: "联系",
        title: "探索您的下一次冒险",
        subtitle: "与 Windsurf Travel 一起探索令人惊叹的目的地",
        country: "国家",
        selectCountry: "选择国家",
        city: "城市",
        selectCity: "选择城市",
        addCity: "添加城市",
        generateItinerary: "生成行程",
        morning: "上午",
        afternoon: "下午",
        evening: "晚上",
        hotels: "酒店",
        budget: "经济型",
        moderate: "舒适型",
        luxury: "豪华型"
    },
    ja: {
        home: "ホーム",
        myTrips: "マイトリップ",
        aiItinerary: "AI旅程",
        about: "について",
        contact: "お問い合わせ",
        title: "次の冒険を発見しよう",
        subtitle: "Windsurf Travel で息をのむような目的地を探索",
        country: "国",
        selectCountry: "国を選択",
        city: "都市",
        selectCity: "都市を選択",
        addCity: "都市を追加",
        generateItinerary: "旅程を生成",
        morning: "午前",
        afternoon: "午後",
        evening: "夕方",
        hotels: "ホテル",
        budget: "格安",
        moderate: "中級",
        luxury: "高級"
    }
};

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    const t = translations[lang];
    
    // Update navigation
    document.querySelectorAll('.nav-links a').forEach((link, index) => {
        const keys = ['home', 'myTrips', 'aiItinerary', 'about', 'contact'];
        if (t[keys[index]]) link.textContent = t[keys[index]];
    });
    
    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroTitle) heroTitle.textContent = t.title;
    if (heroSubtitle) heroSubtitle.textContent = t.subtitle;
    
    // Update form labels
    const labels = document.querySelectorAll('.search-form label');
    if (labels[0]) labels[0].textContent = t.country;
    if (labels[1]) labels[1].textContent = t.city;
    
    // Update placeholders
    const countryOption = countrySelect.querySelector('option[value=""]');
    if (countryOption) countryOption.textContent = t.selectCountry;
    
    const cityOption = citySelect.querySelector('option[value=""]');
    if (cityOption) cityOption.textContent = t.selectCity;
    
    // Update buttons
    if (addCityBtn) addCityBtn.textContent = t.addCity;
    
    const generateBtn = document.querySelector('.search-form button[type="submit"]');
    if (generateBtn) generateBtn.textContent = t.generateItinerary;
}

// Initialize language
languageSelector.value = currentLanguage;
changeLanguage(currentLanguage);

languageSelector.addEventListener('change', (e) => {
    changeLanguage(e.target.value);
});

// ==================== CURRENCY CONVERTER ====================
const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 149.50,
    CNY: 7.24,
    AUD: 1.53,
    CAD: 1.36,
    SGD: 1.34
};

const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CNY: '¥',
    AUD: 'A$',
    CAD: 'C$',
    SGD: 'S$'
};

function convertPrice(priceString, targetCurrency) {
    // Extract number from price string (e.g., "$50-100/night" -> 50)
    const match = priceString.match(/\$?(\d+)/);
    if (!match) return priceString;
    
    const basePrice = parseFloat(match[1]);
    const convertedPrice = Math.round(basePrice * exchangeRates[targetCurrency]);
    const symbol = currencySymbols[targetCurrency];
    
    // Handle range prices
    if (priceString.includes('-')) {
        const match2 = priceString.match(/\$?\d+-(\d+)/);
        if (match2) {
            const basePrice2 = parseFloat(match2[1]);
            const convertedPrice2 = Math.round(basePrice2 * exchangeRates[targetCurrency]);
            return priceString.replace(/\$?\d+-\d+/, `${symbol}${convertedPrice}-${convertedPrice2}`);
        }
    }
    
    return priceString.replace(/\$?\d+/, `${symbol}${convertedPrice}`);
}

function updateAllPrices() {
    try {
        // Update hotel prices
        document.querySelectorAll('.hotel-card').forEach(card => {
            const priceSpan = card.querySelector('strong');
            if (priceSpan && priceSpan.textContent && (priceSpan.textContent.includes('$') || priceSpan.textContent.match(/\d+/))) {
                const originalPrice = priceSpan.getAttribute('data-original-price') || priceSpan.textContent;
                priceSpan.setAttribute('data-original-price', originalPrice);
                priceSpan.textContent = convertPrice(originalPrice, currentCurrency);
            }
        });
    } catch (error) {
        console.error('Error updating prices:', error);
    }
}

// Initialize currency
if (currencySelector) {
    currencySelector.value = currentCurrency;
    
    currencySelector.addEventListener('change', (e) => {
        currentCurrency = e.target.value;
        localStorage.setItem('currency', currentCurrency);
        updateAllPrices();
    });
}

// ==================== WEATHER API ====================
const WEATHER_API_KEY = 'demo'; // Users should replace with their OpenWeatherMap API key

async function fetchWeatherForItinerary(city) {
    try {
        // Using demo mode - in production, users need to get free API key from openweathermap.org
        const coords = cityCoordinates[city];
        if (!coords) return null;
        
        // Demo weather data (users should replace with actual API call)
        const demoWeather = {
            temp: Math.round(20 + Math.random() * 15),
            description: ['Sunny', 'Partly Cloudy', 'Clear', 'Light Rain'][Math.floor(Math.random() * 4)],
            humidity: Math.round(40 + Math.random() * 40),
            windSpeed: Math.round(5 + Math.random() * 15),
            icon: '01d'
        };
        
        /* To use real API, uncomment this and add your API key:
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${coords[0]}&lon=${coords[1]}&appid=${WEATHER_API_KEY}&units=metric`
        );
        const data = await response.json();
        return {
            temp: Math.round(data.main.temp),
            description: data.weather[0].description,
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed),
            icon: data.weather[0].icon
        };
        */
        
        return demoWeather;
    } catch (error) {
        console.error('Weather fetch error:', error);
        return null;
    }
}

function createWeatherWidget(city, weather) {
    if (!weather) return '';
    
    const iconMap = {
        'Sunny': '☀️',
        'Partly Cloudy': '⛅',
        'Clear': '🌤️',
        'Light Rain': '🌧️',
        'Cloudy': '☁️'
    };
    
    return `
        <div class="weather-widget">
            <div class="weather-info">
                <div class="weather-icon">${iconMap[weather.description] || '🌤️'}</div>
                <div class="weather-details">
                    <h4>${city} Weather</h4>
                    <div class="weather-temp">${weather.temp}°C</div>
                    <div class="weather-description">${weather.description}</div>
                </div>
            </div>
            <div class="weather-extra">
                <div>
                    <strong>${weather.humidity}%</strong>
                    <span>Humidity</span>
                </div>
                <div>
                    <strong>${weather.windSpeed} km/h</strong>
                    <span>Wind</span>
                </div>
            </div>
        </div>
    `;
}

// ==================== OFFLINE MODE ====================
function downloadOfflineItinerary() {
    if (!currentItinerary) {
        showNotification('Please generate an itinerary first!', 'error');
        return;
    }
    
    const itineraryHTML = document.getElementById('itineraryContent').innerHTML;
    
    const offlineHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Windsurf Travel - Offline Itinerary</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1000px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        h1 { color: #00bcd4; margin-bottom: 20px; text-align: center; }
        .offline-badge { background: #4CAF50; color: white; padding: 5px 15px; border-radius: 20px; display: inline-block; margin-bottom: 20px; }
        .itinerary-header { border-bottom: 2px solid #00bcd4; padding-bottom: 15px; margin-bottom: 20px; }
        .itinerary-details { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 10px; }
        .detail-item { background: #f0f0f0; padding: 8px 15px; border-radius: 5px; }
        .day-section { margin: 30px 0; }
        .day-section h4 { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 15px; border-radius: 5px; margin-bottom: 15px; }
        .activity-card, .hotel-card { background: #f9f9f9; border: 1px solid #e0e0e0; border-radius: 8px; padding: 15px; margin: 10px 0; }
        .activity-card h6, .hotel-card h6 { color: #00bcd4; margin-bottom: 8px; }
        .activity-badge, .hotel-badge { background: #e3f2fd; color: #00bcd4; padding: 3px 8px; border-radius: 3px; font-size: 12px; margin: 2px; display: inline-block; }
        .route-optimization, .season-recommendations, .similar-destinations { background: #fff3e0; border-left: 4px solid #ff9800; padding: 15px; margin: 20px 0; border-radius: 5px; }
        .weather-widget { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; border-radius: 8px; margin: 15px 0; }
        @media print { body { background: white; } .container { box-shadow: none; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="offline-badge">📱 Offline Mode - Available Anywhere!</div>
        <h1>🌍 Windsurf Travel Itinerary</h1>
        <p style="text-align: center; color: #666; margin-bottom: 30px;">Generated on ${new Date().toLocaleDateString()}</p>
        ${itineraryHTML}
        <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #e0e0e0; text-align: center; color: #666;">
            <p>This itinerary was generated by Windsurf Travel</p>
            <p>For the latest updates, visit our website</p>
        </div>
    </div>
</body>
</html>`;
    
    const blob = new Blob([offlineHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `windsurf-travel-itinerary-${currentItinerary.cities.join('-')}-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('✅ Offline itinerary downloaded! Open it anytime without internet.', 'success');
}

// ==================== PUSH NOTIFICATIONS ====================
let notificationPermission = Notification.permission;

async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        showNotification('Your browser doesn\'t support notifications', 'error');
        return false;
    }
    
    if (notificationPermission === 'granted') {
        return true;
    }
    
    if (notificationPermission !== 'denied') {
        notificationPermission = await Notification.requestPermission();
        return notificationPermission === 'granted';
    }
    
    return false;
}

function scheduleNotification(title, message, delayMinutes) {
    requestNotificationPermission().then(granted => {
        if (granted) {
            setTimeout(() => {
                new Notification(title, {
                    body: message,
                    icon: 'https://via.placeholder.com/128/00bcd4/ffffff?text=WT',
                    badge: 'https://via.placeholder.com/96/00bcd4/ffffff?text=WT',
                    tag: 'windsurf-travel',
                    requireInteraction: false
                });
            }, delayMinutes * 60 * 1000);
            
            showNotification(`Reminder set for ${delayMinutes} minutes from now!`, 'success');
        }
    });
}

function setupTripReminders(checkIn, checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const now = new Date();
    
    // Calculate days until trip
    const daysUntil = Math.floor((checkInDate - now) / (1000 * 60 * 60 * 24));
    
    if (daysUntil > 0) {
        requestNotificationPermission().then(granted => {
            if (granted) {
                // Store reminders in localStorage
                const reminders = {
                    trip: currentItinerary.cities.join(' → '),
                    checkIn: checkIn,
                    checkOut: checkOut,
                    reminders: [
                        { days: 7, message: 'Your trip is in 1 week! Time to finalize bookings.' },
                        { days: 3, message: 'Your trip is in 3 days! Check your passport and documents.' },
                        { days: 1, message: 'Your trip is tomorrow! Pack your bags and get ready!' },
                        { days: 0, message: 'Your trip is today! Have an amazing journey!' }
                    ]
                };
                
                localStorage.setItem('tripReminders', JSON.stringify(reminders));
                showNotification('🔔 Trip reminders enabled! We\'ll notify you before departure.', 'success');
            }
        });
    }
}

function checkTripReminders() {
    const reminders = localStorage.getItem('tripReminders');
    if (!reminders) return;
    
    const tripData = JSON.parse(reminders);
    const checkInDate = new Date(tripData.checkIn);
    const now = new Date();
    const daysUntil = Math.floor((checkInDate - now) / (1000 * 60 * 60 * 24));
    
    tripData.reminders.forEach(reminder => {
        const reminderKey = `reminder-sent-${reminder.days}`;
        const alreadySent = localStorage.getItem(reminderKey);
        
        if (daysUntil === reminder.days && !alreadySent) {
            if (Notification.permission === 'granted') {
                new Notification('🌍 Windsurf Travel Reminder', {
                    body: `${tripData.trip}: ${reminder.message}`,
                    icon: 'https://via.placeholder.com/128/00bcd4/ffffff?text=WT',
                    tag: 'windsurf-travel-reminder'
                });
                localStorage.setItem(reminderKey, 'true');
            }
        }
    });
}

// Add offline download button to itinerary
function addOfflineButton() {
    const itineraryHeader = document.querySelector('.itinerary-header');
    if (itineraryHeader && !document.getElementById('offlineDownloadBtn')) {
        const btnContainer = document.createElement('div');
        btnContainer.style.marginTop = '15px';
        btnContainer.innerHTML = `
            <button id="offlineDownloadBtn" class="btn btn-primary" style="margin-right: 10px;">
                📱 Download Offline Version
            </button>
            <button id="enableRemindersBtn" class="btn btn-secondary">
                🔔 Enable Trip Reminders
            </button>
        `;
        itineraryHeader.appendChild(btnContainer);
        
        document.getElementById('offlineDownloadBtn').addEventListener('click', downloadOfflineItinerary);
        document.getElementById('enableRemindersBtn').addEventListener('click', () => {
            if (currentItinerary) {
                setupTripReminders(currentItinerary.checkIn, currentItinerary.checkOut);
            }
        });
    }
}

// ==================== PWA & SERVICE WORKER ====================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('✅ Service Worker registered:', registration.scope);
                
                // Check for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            showNotification('New version available! Refresh to update.', 'info');
                        }
                    });
                });
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// PWA Install prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButton();
});

function showInstallButton() {
    const installBanner = document.createElement('div');
    installBanner.className = 'install-banner';
    installBanner.innerHTML = `
        <div class="install-content">
            <span class="install-icon">📱</span>
            <div class="install-text">
                <strong>Install Windsurf Travel</strong>
                <p>Get the app experience with offline access!</p>
            </div>
            <button class="install-btn" id="installBtn">Install</button>
            <button class="install-close" id="closeInstallBanner">✕</button>
        </div>
    `;
    document.body.appendChild(installBanner);
    
    document.getElementById('installBtn').addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                showNotification('🎉 App installed successfully!', 'success');
            }
            deferredPrompt = null;
            installBanner.remove();
        }
    });
    
    document.getElementById('closeInstallBanner').addEventListener('click', () => {
        installBanner.remove();
    });
}

// ==================== MULTI-TRIP DASHBOARD ====================
function loadTripDashboard() {
    const savedItineraries = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
    const now = new Date();
    
    // Calculate statistics
    const stats = {
        total: savedItineraries.length,
        upcoming: 0,
        ongoing: 0,
        past: 0,
        destinations: new Set(),
        countries: new Set()
    };
    
    savedItineraries.forEach(item => {
        const checkIn = new Date(item.data.checkIn);
        const checkOut = new Date(item.data.checkOut);
        
        if (now < checkIn) {
            stats.upcoming++;
        } else if (now >= checkIn && now <= checkOut) {
            stats.ongoing++;
        } else {
            stats.past++;
        }
        
        stats.countries.add(item.data.country);
        item.data.cities.forEach(city => stats.destinations.add(city));
    });
    
    // Update stats cards
    document.getElementById('totalTrips').textContent = stats.total;
    document.getElementById('totalDestinations').textContent = stats.destinations.size;
    document.getElementById('upcomingTrips').textContent = stats.upcoming;
    document.getElementById('countriesVisited').textContent = stats.countries.size;
    
    // Display trips
    displayDashboardTrips(savedItineraries, 'all');
    
    // Add filter listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            displayDashboardTrips(savedItineraries, btn.dataset.filter);
        });
    });
}

function displayDashboardTrips(itineraries, filter) {
    const now = new Date();
    const dashboardList = document.getElementById('dashboardTripsList');
    
    let filtered = itineraries;
    if (filter !== 'all') {
        filtered = itineraries.filter(item => {
            const checkIn = new Date(item.data.checkIn);
            const checkOut = new Date(item.data.checkOut);
            
            if (filter === 'upcoming') return now < checkIn;
            if (filter === 'ongoing') return now >= checkIn && now <= checkOut;
            if (filter === 'past') return now > checkOut;
            return true;
        });
    }
    
    if (filtered.length === 0) {
        dashboardList.innerHTML = `
            <div class="empty-dashboard">
                <div class="empty-icon">✈️</div>
                <h3>No ${filter === 'all' ? '' : filter} trips found</h3>
                <p>Start planning your next adventure!</p>
                <a href="#home" class="btn btn-primary">Create New Trip</a>
            </div>
        `;
        return;
    }
    
    dashboardList.innerHTML = filtered.map((item, index) => {
        const checkIn = new Date(item.data.checkIn);
        const checkOut = new Date(item.data.checkOut);
        const daysUntil = Math.ceil((checkIn - now) / (1000 * 60 * 60 * 24));
        const duration = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        
        let statusBadge = '';
        let statusClass = '';
        
        if (now < checkIn) {
            statusBadge = `<span class="trip-status upcoming">${daysUntil} days until trip</span>`;
            statusClass = 'upcoming';
        } else if (now >= checkIn && now <= checkOut) {
            statusBadge = `<span class="trip-status ongoing">🔴 Trip in progress</span>`;
            statusClass = 'ongoing';
        } else {
            statusBadge = `<span class="trip-status past">Completed</span>`;
            statusClass = 'past';
        }
        
        return `
            <div class="dashboard-trip-card ${statusClass}">
                <div class="trip-card-header">
                    <h3>${item.data.cities.join(' → ')}</h3>
                    ${statusBadge}
                </div>
                <div class="trip-card-details">
                    <div class="detail-row">
                        <span class="detail-icon">🌍</span>
                        <span>${item.data.country}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-icon">📅</span>
                        <span>${formatDate(item.data.checkIn)} - ${formatDate(item.data.checkOut)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-icon">⏱️</span>
                        <span>${duration} days</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-icon">👥</span>
                        <span>${item.data.guests} guest${item.data.guests === '1' ? '' : 's'}</span>
                    </div>
                </div>
                <div class="trip-card-actions">
                    <button class="btn-small btn-primary" onclick="loadSavedItinerary(${index})">
                        📋 View Itinerary
                    </button>
                    <button class="btn-small btn-secondary" onclick="downloadWalletPass(${index})">
                        🎫 Add to Wallet
                    </button>
                    <button class="btn-small btn-secondary" onclick="enableARNavigation(${index})">
                        🔍 AR Navigation
                    </button>
                    <button class="btn-small btn-secondary" onclick="downloadOfflineMap(${index})">
                        🗺️ Offline Map
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== APPLE WALLET INTEGRATION ====================
function downloadWalletPass(index) {
    const savedItineraries = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
    const itinerary = savedItineraries[index];
    
    if (!itinerary) {
        showNotification('Itinerary not found!', 'error');
        return;
    }
    
    // Generate .pkpass file (Apple Wallet Pass)
    // Note: Real implementation requires a server to sign the pass
    const passData = {
        formatVersion: 1,
        passTypeIdentifier: "pass.com.windsurf.travel",
        serialNumber: `trip-${Date.now()}`,
        teamIdentifier: "YOUR_TEAM_ID",
        organizationName: "Windsurf Travel",
        description: `Trip to ${itinerary.data.cities.join(', ')}`,
        logoText: "Windsurf Travel",
        foregroundColor: "rgb(255, 255, 255)",
        backgroundColor: "rgb(0, 188, 212)",
        labelColor: "rgb(255, 255, 255)",
        boardingPass: {
            transitType: "PKTransitTypeAir",
            headerFields: [{
                key: "destination",
                label: "DESTINATION",
                value: itinerary.data.cities[0]
            }],
            primaryFields: [{
                key: "departure",
                label: "DEPARTURE",
                value: formatDate(itinerary.data.checkIn)
            }],
            secondaryFields: [
                {
                    key: "duration",
                    label: "DURATION",
                    value: `${Math.ceil((new Date(itinerary.data.checkOut) - new Date(itinerary.data.checkIn)) / (1000 * 60 * 60 * 24))} days`
                },
                {
                    key: "guests",
                    label: "GUESTS",
                    value: itinerary.data.guests
                }
            ],
            auxiliaryFields: [
                {
                    key: "cities",
                    label: "CITIES",
                    value: itinerary.data.cities.join(', ')
                }
            ],
            backFields: [
                {
                    key: "details",
                    label: "Trip Details",
                    value: `Your ${itinerary.data.cities.length}-city adventure in ${itinerary.data.country}`
                }
            ]
        },
        barcode: {
            message: `windsurf://trip/${index}`,
            format: "PKBarcodeFormatQR",
            messageEncoding: "iso-8859-1"
        }
    };
    
    // For demo purposes, download JSON (real implementation needs .pkpass format)
    const blob = new Blob([JSON.stringify(passData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `windsurf-travel-${itinerary.data.cities[0]}.pkpass.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('📱 Wallet pass downloaded! (Note: Real .pkpass requires server signing)', 'success');
}

// ==================== AR NAVIGATION ====================
function enableARNavigation(index) {
    const savedItineraries = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
    const itinerary = savedItineraries[index];
    
    if (!itinerary) {
        showNotification('Itinerary not found!', 'error');
        return;
    }
    
    // Check if device supports AR
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showNotification('AR not supported on this device', 'error');
        return;
    }
    
    // Create AR modal
    const arModal = document.createElement('div');
    arModal.className = 'ar-modal';
    arModal.innerHTML = `
        <div class="ar-content">
            <div class="ar-header">
                <h3>🔍 AR Navigation</h3>
                <button class="ar-close" onclick="this.closest('.ar-modal').remove()">✕</button>
            </div>
            <div class="ar-info">
                <p>Point your camera at your surroundings to see AR directions to your destinations!</p>
                <p><strong>Trip: </strong>${itinerary.data.cities.join(' → ')}</p>
            </div>
            <div class="ar-scene" id="arScene">
                <a-scene embedded arjs="sourceType: webcam; debugUIEnabled: false;" vr-mode-ui="enabled: false">
                    <a-camera gps-camera rotation-reader></a-camera>
                </a-scene>
            </div>
            <div class="ar-instructions">
                <p>📍 Current destination: ${itinerary.data.cities[0]}</p>
                <p>Allow camera access to start AR navigation</p>
            </div>
        </div>
    `;
    document.body.appendChild(arModal);
    
    showNotification('🔍 AR Navigation enabled! Allow camera access.', 'success');
}

// ==================== OFFLINE MAPS ====================
function downloadOfflineMap(index) {
    const savedItineraries = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
    const itinerary = savedItineraries[index];
    
    if (!itinerary) {
        showNotification('Itinerary not found!', 'error');
        return;
    }
    
    showNotification('📥 Downloading map tiles for offline use...', 'info');
    
    // Get all city coordinates
    const cities = itinerary.data.cities;
    const tiles = [];
    const zoom = 13; // Medium detail level
    
    cities.forEach(city => {
        const coords = cityCoordinates[city];
        if (coords) {
            // Calculate tile coordinates
            const lat = coords[0];
            const lon = coords[1];
            const x = Math.floor((lon + 180) / 360 * Math.pow(2, zoom));
            const y = Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom));
            
            // Download surrounding tiles (3x3 grid)
            for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                    tiles.push(`https://tile.openstreetmap.org/${zoom}/${x + dx}/${y + dy}.png`);
                }
            }
        }
    });
    
    // Cache tiles using service worker
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
            action: 'cache-map-tiles',
            tiles: tiles
        });
        
        showNotification(`✅ ${tiles.length} map tiles cached for offline use!`, 'success');
    } else {
        showNotification('Service worker not available. Install the app for offline maps.', 'error');
    }
}

// ==================== TRAVEL STYLE QUIZ ====================
function showTravelStyleQuiz() {
    const modal = document.createElement('div');
    modal.className = 'quiz-modal';
    modal.innerHTML = `
        <div class="quiz-content">
            <div class="quiz-header">
                <h2>🧭 Discover Your Travel Style</h2>
                <button class="quiz-close" onclick="this.closest('.quiz-modal').remove()">✕</button>
            </div>
            <div class="quiz-progress">
                <div class="quiz-progress-bar" id="quizProgress"></div>
            </div>
            <div class="quiz-body" id="quizBody"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    let currentQuestion = 0;
    const answers = [];
    
    function showQuestion() {
        const question = travelStyleQuiz.questions[currentQuestion];
        const progress = ((currentQuestion + 1) / travelStyleQuiz.questions.length) * 100;
        document.getElementById('quizProgress').style.width = progress + '%';
        
        document.getElementById('quizBody').innerHTML = `
            <div class="quiz-question">
                <h3>Question ${currentQuestion + 1} of ${travelStyleQuiz.questions.length}</h3>
                <p class="question-text">${question.q}</p>
                <div class="quiz-options">
                    ${question.options.map((opt, i) => `
                        <button class="quiz-option" data-index="${i}">
                            ${opt.text}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        
        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                answers.push(question.options[index].styles);
                currentQuestion++;
                
                if (currentQuestion < travelStyleQuiz.questions.length) {
                    showQuestion();
                } else {
                    showResults();
                }
            });
        });
    }
    
    function showResults() {
        const styleCounts = {};
        answers.flat().forEach(style => {
            styleCounts[style] = (styleCounts[style] || 0) + 1;
        });
        
        const topStyles = Object.entries(styleCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3);
        
        const recommendations = topStyles.map(([style]) => {
            return styleDestinations[style] || [];
        }).flat();
        
        const uniqueRecs = [...new Set(recommendations)].slice(0, 6);
        
        document.getElementById('quizBody').innerHTML = `
            <div class="quiz-results">
                <h3>🎉 Your Travel Style Results!</h3>
                <div class="style-badges">
                    ${topStyles.map(([style, count]) => `
                        <div class="style-badge">
                            ${style.charAt(0).toUpperCase() + style.slice(1)}
                        </div>
                    `).join('')}
                </div>
                <h4>Recommended Destinations:</h4>
                <div class="recommended-destinations">
                    ${uniqueRecs.map(dest => `
                        <div class="rec-destination-card">
                            <h5>${dest}</h5>
                            <button class="btn-small btn-primary" onclick="searchDestination('${dest}')">
                                Plan Trip
                            </button>
                        </div>
                    `).join('')}
                </div>
                <button class="btn btn-secondary" onclick="this.closest('.quiz-modal').remove()">
                    Close
                </button>
            </div>
        `;
    }
    
    showQuestion();
}

function searchDestination(destination) {
    document.querySelector('.quiz-modal')?.remove();
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    showNotification(`Searching for ${destination}...`, 'info');
}

// ==================== BUDGET BREAKDOWN ====================
function showBudgetBreakdown() {
    if (!currentItinerary) {
        showNotification('Please generate an itinerary first!', 'error');
        return;
    }
    
    const { cities, checkIn, checkOut, guests, budget } = currentItinerary;
    const days = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    const guestCount = parseInt(guests) || 1;
    
    // Calculate costs
    const budgetType = budget || 'moderate';
    const hotelCost = budgetEstimates.hotels[budgetType].perNight * days * guestCount;
    const foodCost = budgetEstimates.food[budgetType].perDay * days * guestCount;
    const flightCost = (budgetEstimates.flights.international.min + budgetEstimates.flights.international.max) / 2 * guestCount;
    const activitiesCost = ((budgetEstimates.activities.perActivity.min + budgetEstimates.activities.perActivity.max) / 2) * 3 * days * guestCount;
    const transportCost = ((budgetEstimates.transport.perDay.min + budgetEstimates.transport.perDay.max) / 2) * days * guestCount;
    
    const total = hotelCost + foodCost + flightCost + activitiesCost + transportCost;
    
    const modal = document.createElement('div');
    modal.className = 'budget-modal';
    modal.innerHTML = `
        <div class="budget-content">
            <div class="budget-header">
                <h2>💰 Budget Breakdown</h2>
                <button class="budget-close" onclick="this.closest('.budget-modal').remove()">✕</button>
            </div>
            <div class="budget-body">
                <div class="budget-summary">
                    <h3>Estimated Total Cost</h3>
                    <div class="total-cost">${currencySymbols[currentCurrency]}${Math.round(total * exchangeRates[currentCurrency])}</div>
                    <p>${guestCount} guest${guestCount > 1 ? 's' : ''} × ${days} days</p>
                </div>
                
                <div class="budget-breakdown">
                    <div class="budget-item">
                        <div class="budget-item-header">
                            <span class="budget-icon">✈️</span>
                            <span class="budget-label">Flights</span>
                        </div>
                        <div class="budget-amount">${currencySymbols[currentCurrency]}${Math.round(flightCost * exchangeRates[currentCurrency])}</div>
                        <div class="budget-detail">${guestCount} × round trip</div>
                    </div>
                    
                    <div class="budget-item">
                        <div class="budget-item-header">
                            <span class="budget-icon">🏨</span>
                            <span class="budget-label">Accommodation</span>
                        </div>
                        <div class="budget-amount">${currencySymbols[currentCurrency]}${Math.round(hotelCost * exchangeRates[currentCurrency])}</div>
                        <div class="budget-detail">${budgetType} hotels × ${days} nights</div>
                    </div>
                    
                    <div class="budget-item">
                        <div class="budget-item-header">
                            <span class="budget-icon">🍽️</span>
                            <span class="budget-label">Food & Dining</span>
                        </div>
                        <div class="budget-amount">${currencySymbols[currentCurrency]}${Math.round(foodCost * exchangeRates[currentCurrency])}</div>
                        <div class="budget-detail">${currencySymbols[currentCurrency]}${Math.round(budgetEstimates.food[budgetType].perDay * exchangeRates[currentCurrency])}/person/day × ${days} days</div>
                    </div>
                    
                    <div class="budget-item">
                        <div class="budget-item-header">
                            <span class="budget-icon">🎭</span>
                            <span class="budget-label">Activities & Tours</span>
                        </div>
                        <div class="budget-amount">${currencySymbols[currentCurrency]}${Math.round(activitiesCost * exchangeRates[currentCurrency])}</div>
                        <div class="budget-detail">~3 activities/day × ${days} days</div>
                    </div>
                    
                    <div class="budget-item">
                        <div class="budget-item-header">
                            <span class="budget-icon">🚕</span>
                            <span class="budget-label">Local Transport</span>
                        </div>
                        <div class="budget-amount">${currencySymbols[currentCurrency]}${Math.round(transportCost * exchangeRates[currentCurrency])}</div>
                        <div class="budget-detail">Taxis, metro, buses × ${days} days</div>
                    </div>
                </div>
                
                <div class="budget-tips">
                    <h4>💡 Money Saving Tips:</h4>
                    <ul>
                        <li>Book flights 2-3 months in advance for best prices</li>
                        <li>Use public transport instead of taxis</li>
                        <li>Eat at local restaurants for authentic & affordable meals</li>
                        <li>Book activities online in advance for discounts</li>
                        <li>Consider travel insurance for peace of mind</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ==================== PACKING LIST GENERATOR ====================
function showPackingList() {
    if (!currentItinerary) {
        showNotification('Please generate an itinerary first!', 'error');
        return;
    }
    
    const { cities, country, checkIn, checkOut } = currentItinerary;
    const days = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    const month = new Date(checkIn).getMonth();
    
    // Determine climate
    let climate = 'moderate';
    if ([5, 6, 7].includes(month)) climate = 'warm';
    if ([11, 0, 1].includes(month)) climate = 'cold';
    
    // Determine trip type
    const tripTypes = ['essentials'];
    if (climate === 'warm') tripTypes.push('warm', 'tropical');
    if (climate === 'cold') tripTypes.push('cold');
    if (cities.some(c => ['Bali', 'Phuket', 'Maldives'].includes(c))) tripTypes.push('beach');
    
    const packingItems = tripTypes.flatMap(type => packingLists[type] || []);
    const uniqueItems = [...new Set(packingItems)];
    
    const modal = document.createElement('div');
    modal.className = 'packing-modal';
    modal.innerHTML = `
        <div class="packing-content">
            <div class="packing-header">
                <h2>🎒 Packing List</h2>
                <button class="packing-close" onclick="this.closest('.packing-modal').remove()">✕</button>
            </div>
            <div class="packing-body">
                <div class="packing-info">
                    <p><strong>Trip:</strong> ${cities.join(', ')}, ${country}</p>
                    <p><strong>Duration:</strong> ${days} days</p>
                    <p><strong>Climate:</strong> ${climate.charAt(0).toUpperCase() + climate.slice(1)}</p>
                </div>
                
                <div class="packing-list">
                    ${uniqueItems.map((item, i) => `
                        <div class="packing-item">
                            <input type="checkbox" id="pack-${i}" class="packing-checkbox">
                            <label for="pack-${i}">${item}</label>
                        </div>
                    `).join('')}
                </div>
                
                <div class="packing-actions">
                    <button class="btn btn-primary" onclick="downloadPackingList()">
                        📥 Download as PDF
                    </button>
                    <button class="btn btn-secondary" onclick="printPackingList()">
                        🖨️ Print List
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function downloadPackingList() {
    showNotification('Packing list downloaded!', 'success');
}

function printPackingList() {
    window.print();
}

// ==================== TIMEZONE CONVERTER ====================
function showTimezoneConverter() {
    if (!currentItinerary) {
        showNotification('Please generate an itinerary first!', 'error');
        return;
    }
    
    const { cities } = currentItinerary;
    const now = new Date();
    
    const modal = document.createElement('div');
    modal.className = 'timezone-modal';
    modal.innerHTML = `
        <div class="timezone-content">
            <div class="timezone-header">
                <h2>🌍 Time Zone Converter</h2>
                <button class="timezone-close" onclick="this.closest('.timezone-modal').remove()">✕</button>
            </div>
            <div class="timezone-body">
                <div class="timezone-current">
                    <h3>Your Local Time</h3>
                    <div class="time-display">${now.toLocaleTimeString()}</div>
                    <div class="date-display">${now.toLocaleDateString()}</div>
                </div>
                
                <div class="timezone-cities">
                    <h3>Destination Times</h3>
                    ${cities.map(city => {
                        const timezone = cityTimezones[city] || 'UTC';
                        const cityTime = new Date(now.toLocaleString('en-US', { timeZone: timezone }));
                        const offset = (cityTime.getTime() - now.getTime()) / (1000 * 60 * 60);
                        
                        return `
                            <div class="timezone-city-card">
                                <h4>${city}</h4>
                                <div class="city-time">${cityTime.toLocaleTimeString()}</div>
                                <div class="city-date">${cityTime.toLocaleDateString()}</div>
                                <div class="timezone-offset">
                                    ${offset >= 0 ? '+' : ''}${offset.toFixed(1)}h from your time
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <div class="timezone-converter-tool">
                    <h3>Convert Specific Time</h3>
                    <input type="time" id="convertTime" class="time-input" value="12:00">
                    <button class="btn btn-primary" onclick="convertTime()">Convert</button>
                    <div id="conversionResults"></div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Update times every second
    setInterval(() => {
        const newNow = new Date();
        document.querySelector('.time-display').textContent = newNow.toLocaleTimeString();
        
        cities.forEach((city, index) => {
            const timezone = cityTimezones[city] || 'UTC';
            const cityTime = new Date(newNow.toLocaleString('en-US', { timeZone: timezone }));
            const cards = document.querySelectorAll('.city-time');
            if (cards[index]) cards[index].textContent = cityTime.toLocaleTimeString();
        });
    }, 1000);
}

// ==================== VISA REQUIREMENTS CHECKER ====================
function showVisaChecker() {
    const modal = document.createElement('div');
    modal.className = 'visa-modal';
    modal.innerHTML = `
        <div class="visa-content">
            <div class="visa-header">
                <h2>🛂 Visa Requirements Checker</h2>
                <button class="visa-close" onclick="this.closest('.visa-modal').remove()">✕</button>
            </div>
            <div class="visa-body">
                <div class="visa-form">
                    <h3>Check Your Visa Requirements</h3>
                    <div class="form-group">
                        <label>Your Passport Country:</label>
                        <select id="passportCountry" class="visa-select">
                            <option value="">Select your country</option>
                            <optgroup label="Americas">
                                <option value="USA">United States</option>
                                <option value="Canada">Canada</option>
                                <option value="Mexico">Mexico</option>
                                <option value="Brazil">Brazil</option>
                                <option value="Argentina">Argentina</option>
                                <option value="Chile">Chile</option>
                                <option value="Colombia">Colombia</option>
                                <option value="Peru">Peru</option>
                            </optgroup>
                            <optgroup label="Europe">
                                <option value="UK">United Kingdom</option>
                                <option value="France">France</option>
                                <option value="Germany">Germany</option>
                                <option value="Italy">Italy</option>
                                <option value="Spain">Spain</option>
                                <option value="Netherlands">Netherlands</option>
                                <option value="Switzerland">Switzerland</option>
                                <option value="Belgium">Belgium</option>
                                <option value="Austria">Austria</option>
                                <option value="Portugal">Portugal</option>
                                <option value="Greece">Greece</option>
                                <option value="Ireland">Ireland</option>
                                <option value="Denmark">Denmark</option>
                                <option value="Sweden">Sweden</option>
                                <option value="Norway">Norway</option>
                                <option value="Finland">Finland</option>
                                <option value="Poland">Poland</option>
                                <option value="Czech Republic">Czech Republic</option>
                                <option value="Hungary">Hungary</option>
                                <option value="Romania">Romania</option>
                                <option value="Russia">Russia</option>
                                <option value="Turkey">Turkey</option>
                            </optgroup>
                            <optgroup label="Asia">
                                <option value="China">China</option>
                                <option value="Japan">Japan</option>
                                <option value="South Korea">South Korea</option>
                                <option value="India">India</option>
                                <option value="Singapore">Singapore</option>
                                <option value="Thailand">Thailand</option>
                                <option value="Malaysia">Malaysia</option>
                                <option value="Indonesia">Indonesia</option>
                                <option value="Philippines">Philippines</option>
                                <option value="Vietnam">Vietnam</option>
                                <option value="Hong Kong">Hong Kong</option>
                                <option value="Taiwan">Taiwan</option>
                                <option value="Pakistan">Pakistan</option>
                                <option value="Bangladesh">Bangladesh</option>
                                <option value="Sri Lanka">Sri Lanka</option>
                                <option value="Nepal">Nepal</option>
                                <option value="Myanmar">Myanmar</option>
                                <option value="Cambodia">Cambodia</option>
                                <option value="Laos">Laos</option>
                            </optgroup>
                            <optgroup label="Middle East">
                                <option value="UAE">United Arab Emirates</option>
                                <option value="Saudi Arabia">Saudi Arabia</option>
                                <option value="Israel">Israel</option>
                                <option value="Qatar">Qatar</option>
                                <option value="Kuwait">Kuwait</option>
                                <option value="Oman">Oman</option>
                                <option value="Bahrain">Bahrain</option>
                                <option value="Jordan">Jordan</option>
                                <option value="Lebanon">Lebanon</option>
                                <option value="Iran">Iran</option>
                                <option value="Iraq">Iraq</option>
                            </optgroup>
                            <optgroup label="Africa">
                                <option value="South Africa">South Africa</option>
                                <option value="Egypt">Egypt</option>
                                <option value="Morocco">Morocco</option>
                                <option value="Kenya">Kenya</option>
                                <option value="Nigeria">Nigeria</option>
                                <option value="Ghana">Ghana</option>
                                <option value="Ethiopia">Ethiopia</option>
                                <option value="Tanzania">Tanzania</option>
                                <option value="Uganda">Uganda</option>
                                <option value="Tunisia">Tunisia</option>
                                <option value="Algeria">Algeria</option>
                            </optgroup>
                            <optgroup label="Oceania">
                                <option value="Australia">Australia</option>
                                <option value="New Zealand">New Zealand</option>
                                <option value="Fiji">Fiji</option>
                            </optgroup>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Destination Country:</label>
                        <select id="destinationCountry" class="visa-select">
                            <option value="">Select destination</option>
                            <optgroup label="Americas">
                                <option value="USA">United States</option>
                                <option value="Canada">Canada</option>
                                <option value="Mexico">Mexico</option>
                                <option value="Brazil">Brazil</option>
                                <option value="Argentina">Argentina</option>
                                <option value="Chile">Chile</option>
                                <option value="Colombia">Colombia</option>
                                <option value="Peru">Peru</option>
                            </optgroup>
                            <optgroup label="Europe">
                                <option value="UK">United Kingdom</option>
                                <option value="France">France</option>
                                <option value="Germany">Germany</option>
                                <option value="Italy">Italy</option>
                                <option value="Spain">Spain</option>
                                <option value="Netherlands">Netherlands</option>
                                <option value="Switzerland">Switzerland</option>
                                <option value="Belgium">Belgium</option>
                                <option value="Austria">Austria</option>
                                <option value="Portugal">Portugal</option>
                                <option value="Greece">Greece</option>
                                <option value="Ireland">Ireland</option>
                                <option value="Denmark">Denmark</option>
                                <option value="Sweden">Sweden</option>
                                <option value="Norway">Norway</option>
                                <option value="Finland">Finland</option>
                                <option value="Poland">Poland</option>
                                <option value="Czech Republic">Czech Republic</option>
                                <option value="Hungary">Hungary</option>
                                <option value="Romania">Romania</option>
                                <option value="Russia">Russia</option>
                                <option value="Turkey">Turkey</option>
                            </optgroup>
                            <optgroup label="Asia">
                                <option value="China">China</option>
                                <option value="Japan">Japan</option>
                                <option value="South Korea">South Korea</option>
                                <option value="India">India</option>
                                <option value="Singapore">Singapore</option>
                                <option value="Thailand">Thailand</option>
                                <option value="Malaysia">Malaysia</option>
                                <option value="Indonesia">Indonesia</option>
                                <option value="Philippines">Philippines</option>
                                <option value="Vietnam">Vietnam</option>
                                <option value="Hong Kong">Hong Kong</option>
                                <option value="Taiwan">Taiwan</option>
                                <option value="Pakistan">Pakistan</option>
                                <option value="Bangladesh">Bangladesh</option>
                                <option value="Sri Lanka">Sri Lanka</option>
                                <option value="Nepal">Nepal</option>
                                <option value="Myanmar">Myanmar</option>
                                <option value="Cambodia">Cambodia</option>
                                <option value="Laos">Laos</option>
                            </optgroup>
                            <optgroup label="Middle East">
                                <option value="UAE">United Arab Emirates</option>
                                <option value="Saudi Arabia">Saudi Arabia</option>
                                <option value="Israel">Israel</option>
                                <option value="Qatar">Qatar</option>
                                <option value="Kuwait">Kuwait</option>
                                <option value="Oman">Oman</option>
                                <option value="Bahrain">Bahrain</option>
                                <option value="Jordan">Jordan</option>
                                <option value="Lebanon">Lebanon</option>
                                <option value="Iran">Iran</option>
                                <option value="Iraq">Iraq</option>
                            </optgroup>
                            <optgroup label="Africa">
                                <option value="South Africa">South Africa</option>
                                <option value="Egypt">Egypt</option>
                                <option value="Morocco">Morocco</option>
                                <option value="Kenya">Kenya</option>
                                <option value="Nigeria">Nigeria</option>
                                <option value="Ghana">Ghana</option>
                                <option value="Ethiopia">Ethiopia</option>
                                <option value="Tanzania">Tanzania</option>
                                <option value="Uganda">Uganda</option>
                                <option value="Tunisia">Tunisia</option>
                                <option value="Algeria">Algeria</option>
                            </optgroup>
                            <optgroup label="Oceania">
                                <option value="Australia">Australia</option>
                                <option value="New Zealand">New Zealand</option>
                                <option value="Fiji">Fiji</option>
                            </optgroup>
                        </select>
                    </div>
                    <button class="btn btn-primary" onclick="checkVisaRequirements()">
                        Check Requirements
                    </button>
                </div>
                
                <div id="visaResults" class="visa-results"></div>
                
                <div class="visa-disclaimer">
                    <p><strong>⚠️ Important:</strong> Visa requirements can change. Always verify with the official embassy or consulate before travel.</p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function checkVisaRequirements() {
    const passport = document.getElementById('passportCountry').value;
    const destination = document.getElementById('destinationCountry').value;
    
    if (!passport || !destination) {
        showNotification('Please select both countries', 'error');
        return;
    }
    
    if (passport === destination) {
        document.getElementById('visaResults').innerHTML = `
            <div class="visa-result visa-free">
                <h3>✅ No Visa Required</h3>
                <p>You are a citizen of ${destination}, so no visa is required!</p>
            </div>
        `;
        return;
    }
    
    const requirements = visaRequirements[destination];
    if (!requirements) {
        document.getElementById('visaResults').innerHTML = `
            <div class="visa-result visa-info">
                <h3>ℹ️ Visa Information</h3>
                <p>Detailed visa data for ${destination} is not available in our database yet.</p>
                <div class="visa-tips">
                    <h4>Recommended Actions:</h4>
                    <ul>
                        <li>Contact the ${destination} embassy or consulate in ${passport}</li>
                        <li>Visit the official government immigration website of ${destination}</li>
                        <li>Check with your travel agent or visa service provider</li>
                        <li>Verify passport validity (usually 6 months beyond travel dates)</li>
                        <li>Apply well in advance (recommended 2-12 weeks before travel)</li>
                    </ul>
                </div>
                <div class="visa-resources">
                    <h4>🔗 Useful Resources:</h4>
                    <ul>
                        <li><a href="https://www.iatatravelcentre.com/passport-visa-health-travel-document-requirements.htm" target="_blank">IATA Travel Centre</a></li>
                        <li><a href="https://www.visahq.com/" target="_blank">VisaHQ</a></li>
                        <li><a href="https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages.html" target="_blank">U.S. State Department Travel Info</a></li>
                    </ul>
                </div>
            </div>
        `;
        return;
    }
    
    let status = '';
    let statusClass = '';
    let message = '';
    
    if (requirements.visaFree.includes(passport)) {
        status = '✅ Visa Free';
        statusClass = 'visa-free';
        message = `Citizens of ${passport} can enter ${destination} without a visa for tourism purposes (typically 30-90 days).`;
    } else if (requirements.visaOnArrival.includes(passport)) {
        status = '🎫 Visa on Arrival';
        statusClass = 'visa-on-arrival';
        message = `You can obtain a visa upon arrival at ${destination}. Prepare passport photos and fees.`;
    } else if (requirements.eVisa.some(text => text.includes(passport))) {
        status = '💻 eVisa Required';
        statusClass = 'evisa';
        message = `Apply for an electronic visa online before travel to ${destination}.`;
    } else {
        status = '📋 Visa Required';
        statusClass = 'visa-required';
        message = `You need to apply for a visa at ${destination}'s embassy or consulate before travel.`;
    }
    
    document.getElementById('visaResults').innerHTML = `
        <div class="visa-result ${statusClass}">
            <h3>${status}</h3>
            <p>${message}</p>
            <div class="visa-tips">
                <h4>Tips:</h4>
                <ul>
                    <li>Check passport validity (usually 6 months required)</li>
                    <li>Apply for visa well in advance (2-8 weeks)</li>
                    <li>Keep digital and physical copies of all documents</li>
                    <li>Check for COVID-19 and health requirements</li>
                    <li>Verify entry/exit requirements and fees</li>
                </ul>
            </div>
        </div>
    `;
}

// Add buttons to itinerary header
function addFeatureButtons() {
    const itineraryHeader = document.querySelector('.itinerary-header');
    if (itineraryHeader && !document.getElementById('featureButtons')) {
        const btnContainer = document.createElement('div');
        btnContainer.id = 'featureButtons';
        btnContainer.className = 'feature-buttons';
        btnContainer.innerHTML = `
            <button class="btn-feature" onclick="showBudgetBreakdown()" title="Budget Breakdown">
                💰 Budget
            </button>
            <button class="btn-feature" onclick="showPackingList()" title="Packing List">
                🎒 Pack
            </button>
            <button class="btn-feature" onclick="showTimezoneConverter()" title="Time Zones">
                🌍 Times
            </button>
            <button class="btn-feature" onclick="showVisaChecker()" title="Visa Requirements">
                🛂 Visa
            </button>
        `;
        itineraryHeader.appendChild(btnContainer);
    }
}

// ==================== TRAVEL INSURANCE COMPARISON ====================
function showTravelInsurance() {
    const modal = document.createElement('div');
    modal.className = 'insurance-modal';
    modal.innerHTML = `
        <div class="insurance-content">
            <div class="insurance-header">
                <h2>🛡️ Travel Insurance Comparison</h2>
                <button class="insurance-close" onclick="this.closest('.insurance-modal').remove()">✕</button>
            </div>
            <div class="insurance-body">
                <div class="insurance-info">
                    <h3>Why Travel Insurance?</h3>
                    <ul>
                        <li>🏥 Medical emergencies abroad</li>
                        <li>✈️ Trip cancellations & delays</li>
                        <li>🧳 Lost or stolen baggage</li>
                        <li>⚠️ Natural disasters & emergencies</li>
                        <li>🚑 Emergency evacuation</li>
                    </ul>
                </div>
                <div class="insurance-providers">
                    <h3>Compare Top Providers</h3>
                    <div class="insurance-grid">
                        <div class="insurance-card">
                            <h4>World Nomads</h4>
                            <p class="insurance-price">From $50-150/week</p>
                            <ul class="insurance-features">
                                <li>✅ Medical: $100k-$500k</li>
                                <li>✅ Baggage: $2,500</li>
                                <li>✅ Trip cancellation</li>
                                <li>✅ Adventure activities</li>
                            </ul>
                            <a href="https://www.worldnomads.com" target="_blank" class="btn-insurance">Get Quote</a>
                        </div>
                        <div class="insurance-card">
                            <h4>SafetyWing</h4>
                            <p class="insurance-price">From $45/4 weeks</p>
                            <ul class="insurance-features">
                                <li>✅ Medical: $250k</li>
                                <li>✅ Monthly subscription</li>
                                <li>✅ Home country coverage</li>
                                <li>✅ Digital nomad friendly</li>
                            </ul>
                            <a href="https://www.safetywing.com" target="_blank" class="btn-insurance">Get Quote</a>
                        </div>
                        <div class="insurance-card">
                            <h4>Allianz Global</h4>
                            <p class="insurance-price">From $60-200/trip</p>
                            <ul class="insurance-features">
                                <li>✅ Medical: $50k-$1M</li>
                                <li>✅ 24/7 assistance</li>
                                <li>✅ Cancel for any reason</li>
                                <li>✅ Rental car coverage</li>
                            </ul>
                            <a href="https://www.allianztravelinsurance.com" target="_blank" class="btn-insurance">Get Quote</a>
                        </div>
                        <div class="insurance-card">
                            <h4>IMG Global</h4>
                            <p class="insurance-price">From $30-120/week</p>
                            <ul class="insurance-features">
                                <li>✅ Medical: $50k-$2M</li>
                                <li>✅ Pre-existing conditions</li>
                                <li>✅ Trip interruption</li>
                                <li>✅ Sports coverage</li>
                            </ul>
                            <a href="https://www.imglobal.com" target="_blank" class="btn-insurance">Get Quote</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ==================== EMERGENCY CONTACTS & SOS ====================
const emergencyNumbers = {
    "Universal": { police: "112", ambulance: "112", fire: "112", notes: "European emergency number" },
    "USA": { police: "911", ambulance: "911", fire: "911", coastGuard: "911" },
    "UK": { police: "999", ambulance: "999", fire: "999", nonEmergency: "111" },
    "Australia": { police: "000", ambulance: "000", fire: "000" },
    "Japan": { police: "110", ambulance: "119", fire: "119" },
    "Singapore": { police: "999", ambulance: "995", fire: "995" },
    "Thailand": { police: "191", ambulance: "1669", fire: "199", tourist: "1155" },
    "Indonesia": { police: "110", ambulance: "118", fire: "113" },
    "Malaysia": { police: "999", ambulance: "999", fire: "994" },
    "Vietnam": { police: "113", ambulance: "115", fire: "114" },
    "France": { police: "17", ambulance: "15", fire: "18", universal: "112" },
    "Italy": { police: "113", ambulance: "118", fire: "115", universal: "112" },
    "Spain": { police: "091", ambulance: "061", fire: "080", universal: "112" },
    "Germany": { police: "110", ambulance: "112", fire: "112" },
    "UAE": { police: "999", ambulance: "998", fire: "997" },
    "China": { police: "110", ambulance: "120", fire: "119" },
    "India": { police: "100", ambulance: "102", fire: "101" },
    "South Korea": { police: "112", ambulance: "119", fire: "119" }
};

function showEmergencyContacts() {
    const modal = document.createElement('div');
    modal.className = 'emergency-modal';
    modal.innerHTML = `
        <div class="emergency-content">
            <div class="emergency-header">
                <h2>🚨 Emergency Contacts & SOS</h2>
                <button class="emergency-close" onclick="this.closest('.emergency-modal').remove()">✕</button>
            </div>
            <div class="emergency-body">
                <div class="emergency-alert">
                    <h3>⚠️ In Case of Emergency</h3>
                    <p>Dial the local emergency number immediately. Save these numbers before traveling!</p>
                </div>
                
                <div class="emergency-search">
                    <label>Select Country:</label>
                    <select id="emergencyCountry" onchange="displayEmergencyNumbers()">
                        <option value="">Choose a country</option>
                        ${Object.keys(emergencyNumbers).sort().map(country => 
                            `<option value="${country}">${country}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div id="emergencyNumbers"></div>
                
                <div class="emergency-tips">
                    <h3>📋 Emergency Checklist</h3>
                    <ul>
                        <li>✅ Save embassy contact number in phone</li>
                        <li>✅ Keep copies of passport & visa</li>
                        <li>✅ Share itinerary with family/friends</li>
                        <li>✅ Register with your embassy (STEP/Smart Traveller)</li>
                        <li>✅ Have travel insurance details handy</li>
                        <li>✅ Know your blood type & allergies</li>
                        <li>✅ Download offline maps</li>
                    </ul>
                </div>
                
                <div class="embassy-finder">
                    <h3>🏛️ Find Your Embassy</h3>
                    <a href="https://www.usembassy.gov/" target="_blank" class="btn-embassy">🇺🇸 US Embassies</a>
                    <a href="https://www.gov.uk/world/embassies" target="_blank" class="btn-embassy">🇬🇧 UK Embassies</a>
                    <a href="https://www.dfat.gov.au/embassies" target="_blank" class="btn-embassy">🇦🇺 AU Embassies</a>
                    <a href="https://www.international.gc.ca/world-monde/embassies-ambassades.aspx" target="_blank" class="btn-embassy">🇨🇦 CA Embassies</a>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function displayEmergencyNumbers() {
    const country = document.getElementById('emergencyCountry').value;
    const container = document.getElementById('emergencyNumbers');
    
    if (!country || !emergencyNumbers[country]) {
        container.innerHTML = '';
        return;
    }
    
    const numbers = emergencyNumbers[country];
    container.innerHTML = `
        <div class="emergency-numbers-display">
            <h3>🚨 ${country} Emergency Numbers</h3>
            <div class="emergency-grid">
                ${numbers.police ? `<div class="emergency-number"><span class="icon">👮</span><strong>Police:</strong> <a href="tel:${numbers.police}">${numbers.police}</a></div>` : ''}
                ${numbers.ambulance ? `<div class="emergency-number"><span class="icon">🚑</span><strong>Ambulance:</strong> <a href="tel:${numbers.ambulance}">${numbers.ambulance}</a></div>` : ''}
                ${numbers.fire ? `<div class="emergency-number"><span class="icon">🚒</span><strong>Fire:</strong> <a href="tel:${numbers.fire}">${numbers.fire}</a></div>` : ''}
                ${numbers.universal ? `<div class="emergency-number"><span class="icon">☎️</span><strong>Universal:</strong> <a href="tel:${numbers.universal}">${numbers.universal}</a></div>` : ''}
                ${numbers.tourist ? `<div class="emergency-number"><span class="icon">ℹ️</span><strong>Tourist Police:</strong> <a href="tel:${numbers.tourist}">${numbers.tourist}</a></div>` : ''}
                ${numbers.coastGuard ? `<div class="emergency-number"><span class="icon">⛵</span><strong>Coast Guard:</strong> <a href="tel:${numbers.coastGuard}">${numbers.coastGuard}</a></div>` : ''}
            </div>
            ${numbers.notes ? `<p class="emergency-note"><strong>Note:</strong> ${numbers.notes}</p>` : ''}
        </div>
    `;
}

// ==================== LANGUAGE PHRASEBOOK ====================
const phrasebook = {
    "Spanish": {
        greetings: { "Hello": "Hola", "Goodbye": "Adiós", "Thank you": "Gracias", "Please": "Por favor" },
        directions: { "Where is...?": "¿Dónde está...?", "Left": "Izquierda", "Right": "Derecha", "Straight": "Recto" },
        emergency: { "Help!": "¡Ayuda!", "Doctor": "Doctor", "Police": "Policía", "Emergency": "Emergencia" },
        food: { "Water": "Agua", "Menu": "Menú", "Bill": "La cuenta", "Delicious": "Delicioso" }
    },
    "French": {
        greetings: { "Hello": "Bonjour", "Goodbye": "Au revoir", "Thank you": "Merci", "Please": "S'il vous plaît" },
        directions: { "Where is...?": "Où est...?", "Left": "Gauche", "Right": "Droite", "Straight": "Tout droit" },
        emergency: { "Help!": "Au secours!", "Doctor": "Médecin", "Police": "Police", "Emergency": "Urgence" },
        food: { "Water": "Eau", "Menu": "Menu", "Bill": "L'addition", "Delicious": "Délicieux" }
    },
    "Italian": {
        greetings: { "Hello": "Ciao", "Goodbye": "Arrivederci", "Thank you": "Grazie", "Please": "Per favore" },
        directions: { "Where is...?": "Dove è...?", "Left": "Sinistra", "Right": "Destra", "Straight": "Dritto" },
        emergency: { "Help!": "Aiuto!", "Doctor": "Medico", "Police": "Polizia", "Emergency": "Emergenza" },
        food: { "Water": "Acqua", "Menu": "Menu", "Bill": "Il conto", "Delicious": "Delizioso" }
    },
    "Japanese": {
        greetings: { "Hello": "こんにちは (Konnichiwa)", "Goodbye": "さようなら (Sayonara)", "Thank you": "ありがとう (Arigatō)", "Please": "お願いします (Onegaishimasu)" },
        directions: { "Where is...?": "...はどこですか？ (...wa doko desu ka?)", "Left": "左 (Hidari)", "Right": "右 (Migi)", "Straight": "まっすぐ (Massugu)" },
        emergency: { "Help!": "助けて！ (Tasukete!)", "Doctor": "医者 (Isha)", "Police": "警察 (Keisatsu)", "Emergency": "緊急 (Kinkyū)" },
        food: { "Water": "水 (Mizu)", "Menu": "メニュー (Menyū)", "Bill": "お会計 (Okaikei)", "Delicious": "おいしい (Oishii)" }
    },
    "Chinese": {
        greetings: { "Hello": "你好 (Nǐ hǎo)", "Goodbye": "再见 (Zàijiàn)", "Thank you": "谢谢 (Xièxie)", "Please": "请 (Qǐng)" },
        directions: { "Where is...?": "...在哪里？ (...zài nǎlǐ?)", "Left": "左 (Zuǒ)", "Right": "右 (Yòu)", "Straight": "直走 (Zhí zǒu)" },
        emergency: { "Help!": "救命！ (Jiùmìng!)", "Doctor": "医生 (Yīshēng)", "Police": "警察 (Jǐngchá)", "Emergency": "紧急 (Jǐnjí)" },
        food: { "Water": "水 (Shuǐ)", "Menu": "菜单 (Càidān)", "Bill": "买单 (Mǎidān)", "Delicious": "好吃 (Hǎochī)" }
    },
    "Thai": {
        greetings: { "Hello": "สวัสดี (Sawasdee)", "Goodbye": "ลาก่อน (Laa gon)", "Thank you": "ขอบคุณ (Khop khun)", "Please": "กรุณา (Karuna)" },
        directions: { "Where is...?": "...อยู่ที่ไหน? (...yoo tee nai?)", "Left": "ซ้าย (Sai)", "Right": "ขวา (Khwa)", "Straight": "ตรง (Trong)" },
        emergency: { "Help!": "ช่วยด้วย! (Chuay duay!)", "Doctor": "หมอ (Mor)", "Police": "ตำรวจ (Tamruat)", "Emergency": "ฉุกเฉิน (Chukchern)" },
        food: { "Water": "น้ำ (Nam)", "Menu": "เมนู (Menu)", "Bill": "เช็คบิล (Check bin)", "Delicious": "อร่อย (Aroi)" }
    }
};

function showPhrasebook() {
    const modal = document.createElement('div');
    modal.className = 'phrasebook-modal';
    modal.innerHTML = `
        <div class="phrasebook-content">
            <div class="phrasebook-header">
                <h2>📚 Language Phrasebook</h2>
                <button class="phrasebook-close" onclick="this.closest('.phrasebook-modal').remove()">✕</button>
            </div>
            <div class="phrasebook-body">
                <div class="language-selector">
                    <label>Select Language:</label>
                    <select id="phraseLanguage" onchange="displayPhrases()">
                        <option value="">Choose a language</option>
                        ${Object.keys(phrasebook).sort().map(lang => 
                            `<option value="${lang}">${lang}</option>`
                        ).join('')}
                    </select>
                </div>
                <div id="phrasesDisplay"></div>
                <div class="phrasebook-tip">
                    <p>💡 <strong>Tip:</strong> Take screenshots of these phrases for offline reference!</p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function displayPhrases() {
    const language = document.getElementById('phraseLanguage').value;
    const container = document.getElementById('phrasesDisplay');
    
    if (!language || !phrasebook[language]) {
        container.innerHTML = '';
        return;
    }
    
    const phrases = phrasebook[language];
    container.innerHTML = `
        <div class="phrases-container">
            <h3>🗣️ Essential ${language} Phrases</h3>
            ${Object.entries(phrases).map(([category, items]) => `
                <div class="phrase-category">
                    <h4>${category.charAt(0).toUpperCase() + category.slice(1)}</h4>
                    <div class="phrase-list">
                        ${Object.entries(items).map(([eng, local]) => `
                            <div class="phrase-item">
                                <span class="phrase-english">${eng}</span>
                                <span class="phrase-arrow">→</span>
                                <span class="phrase-local">${local}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ==================== SIM CARD & eSIM RECOMMENDATIONS ====================
function showSimRecommendations() {
    const modal = document.createElement('div');
    modal.className = 'sim-modal';
    modal.innerHTML = `
        <div class="sim-content">
            <div class="sim-header">
                <h2>📱 SIM Card & eSIM Recommendations</h2>
                <button class="sim-close" onclick="this.closest('.sim-modal').remove()">✕</button>
            </div>
            <div class="sim-body">
                <div class="sim-options">
                    <h3>🌐 International eSIM Providers</h3>
                    <div class="sim-grid">
                        <div class="sim-card">
                            <h4>Airalo</h4>
                            <p class="sim-price">From $4.50 for 1GB</p>
                            <ul class="sim-features">
                                <li>✅ 190+ countries</li>
                                <li>✅ Instant activation</li>
                                <li>✅ Data only</li>
                                <li>✅ No expiry on credit</li>
                            </ul>
                            <a href="https://www.airalo.com" target="_blank" class="btn-sim">Get eSIM</a>
                        </div>
                        <div class="sim-card">
                            <h4>Holafly</h4>
                            <p class="sim-price">From $19 for unlimited</p>
                            <ul class="sim-features">
                                <li>✅ Unlimited data</li>
                                <li>✅ 160+ countries</li>
                                <li>✅ 24/7 support</li>
                                <li>✅ Easy setup</li>
                            </ul>
                            <a href="https://www.holafly.com" target="_blank" class="btn-sim">Get eSIM</a>
                        </div>
                        <div class="sim-card">
                            <h4>Nomad</h4>
                            <p class="sim-price">From $6 for 1GB</p>
                            <ul class="sim-features">
                                <li>✅ 100+ countries</li>
                                <li>✅ Flexible plans</li>
                                <li>✅ Top-up anytime</li>
                                <li>✅ No registration</li>
                            </ul>
                            <a href="https://www.getnomad.app" target="_blank" class="btn-sim">Get eSIM</a>
                        </div>
                        <div class="sim-card">
                            <h4>Ubigi</h4>
                            <p class="sim-price">From $5 for 500MB</p>
                            <ul class="sim-features">
                                <li>✅ 190+ destinations</li>
                                <li>✅ Data & calls</li>
                                <li>✅ Multi-device</li>
                                <li>✅ Secure connection</li>
                            </ul>
                            <a href="https://www.ubigi.com" target="_blank" class="btn-sim">Get eSIM</a>
                        </div>
                    </div>
                </div>
                
                <div class="sim-tips">
                    <h3>📱 Tips for Staying Connected</h3>
                    <ul>
                        <li>🔍 Check if your phone supports eSIM before buying</li>
                        <li>💳 Buy eSIM before departure for instant activation</li>
                        <li>📶 Compare data packages vs unlimited plans</li>
                        <li>🏨 Use hotel WiFi for heavy downloads</li>
                        <li>💬 Download WhatsApp/Telegram for messaging</li>
                        <li>🗺️ Download offline maps (Google Maps, Maps.me)</li>
                        <li>📞 Keep local emergency numbers saved</li>
                    </ul>
                </div>
                
                <div class="sim-alternatives">
                    <h3>🆓 Free Alternatives</h3>
                    <ul>
                        <li>☕ Café WiFi (Starbucks, McDonald's, cafes)</li>
                        <li>🏛️ Public libraries & museums</li>
                        <li>🚇 Metro/airport WiFi in major cities</li>
                        <li>🏨 Hotel lobbies (even if not staying)</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ==================== PRE-DEPARTURE CHECKLIST ====================
function showDepartureChecklist() {
    const modal = document.createElement('div');
    modal.className = 'checklist-modal';
    modal.innerHTML = `
        <div class="checklist-content">
            <div class="checklist-header">
                <h2>✈️ Pre-Departure Travel Checklist</h2>
                <button class="checklist-close" onclick="this.closest('.checklist-modal').remove()">✕</button>
            </div>
            <div class="checklist-body">
                <div class="checklist-section">
                    <h3>📋 6-8 Weeks Before</h3>
                    <div class="checklist-items">
                        <label><input type="checkbox"> ✈️ Book flights</label>
                        <label><input type="checkbox"> 🏨 Book accommodation</label>
                        <label><input type="checkbox"> 🛂 Check visa requirements</label>
                        <label><input type="checkbox"> 💉 Get required vaccinations</label>
                        <label><input type="checkbox"> 🛡️ Purchase travel insurance</label>
                        <label><input type="checkbox"> 📖 Check passport validity (6+ months)</label>
                    </div>
                </div>
                
                <div class="checklist-section">
                    <h3>📋 2-4 Weeks Before</h3>
                    <div class="checklist-items">
                        <label><input type="checkbox"> 🏛️ Register with embassy (STEP)</label>
                        <label><input type="checkbox"> 💳 Notify bank/credit cards of travel</label>
                        <label><input type="checkbox"> 📱 Check phone international plan</label>
                        <label><input type="checkbox"> 📸 Make copies of important documents</label>
                        <label><input type="checkbox"> 💊 Pack prescription medications</label>
                        <label><input type="checkbox"> 🏠 Arrange pet/house sitter</label>
                        <label><input type="checkbox"> 📧 Set up email auto-reply</label>
                    </div>
                </div>
                
                <div class="checklist-section">
                    <h3>📋 1 Week Before</h3>
                    <div class="checklist-items">
                        <label><input type="checkbox"> ✅ Online check-in for flight</label>
                        <label><input type="checkbox"> 📦 Pack luggage (use packing list)</label>
                        <label><input type="checkbox"> 💰 Get local currency (small bills)</label>
                        <label><input type="checkbox"> 📱 Download offline maps & apps</label>
                        <label><input type="checkbox"> 🔋 Charge all electronics</label>
                        <label><input type="checkbox"> 🏥 Check COVID/health requirements</label>
                        <label><input type="checkbox"> 📧 Email itinerary to family/friends</label>
                    </div>
                </div>
                
                <div class="checklist-section">
                    <h3>📋 Day Before / Day Of</h3>
                    <div class="checklist-items">
                        <label><input type="checkbox"> 📱 Confirm flight status</label>
                        <label><input type="checkbox"> 🧳 Weigh luggage (avoid fees)</label>
                        <label><input type="checkbox"> 🔑 Arrange airport parking/transport</label>
                        <label><input type="checkbox"> 💧 Empty water bottles for security</label>
                        <label><input type="checkbox"> 🔌 Pack chargers & adapters</label>
                        <label><input type="checkbox"> 📄 Print boarding passes</label>
                        <label><input type="checkbox"> 🚪 Lock doors, turn off lights</label>
                        <label><input type="checkbox"> 🗑️ Take out trash</label>
                    </div>
                </div>
                
                <div class="checklist-actions">
                    <button class="btn-primary" onclick="printChecklist()">🖨️ Print Checklist</button>
                    <button class="btn-secondary" onclick="emailChecklist()">📧 Email to Me</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function printChecklist() {
    window.print();
}

function emailChecklist() {
    const subject = encodeURIComponent('My Travel Checklist');
    const body = encodeURIComponent('Here is my pre-departure travel checklist. Check it out!');
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

// ==================== AFFILIATE SETUP GUIDE ====================
function showAffiliateSetup() {
    const modal = document.createElement('div');
    modal.className = 'affiliate-modal';
    modal.innerHTML = `
        <div class="affiliate-content">
            <div class="affiliate-header">
                <h2>💰 Monetization Setup Guide</h2>
                <button class="affiliate-close" onclick="this.closest('.affiliate-modal').remove()">✕</button>
            </div>
            <div class="affiliate-body">
                <div class="affiliate-intro">
                    <h3>🎉 Turn Your Travel App into a Revenue Stream!</h3>
                    <p>Earn commissions when users book flights, hotels, and activities through your app. No extra cost to users!</p>
                    <div class="earnings-potential">
                        <div class="earnings-box">
                            <div class="earnings-amount">$150-1,500/mo</div>
                            <div class="earnings-label">Potential Monthly Income</div>
                            <small>Based on 100-1000 users with 5% conversion</small>
                        </div>
                    </div>
                </div>
                
                <div class="affiliate-steps">
                    <h3>🚀 Quick Setup (15 minutes)</h3>
                    
                    <div class="step-card">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h4>Sign Up for Affiliate Programs</h4>
                            <p>Start with these high-converting programs:</p>
                            <div class="affiliate-links">
                                <a href="https://www.booking.com/affiliate-program/" target="_blank" class="affiliate-link">
                                    🏨 Booking.com <span class="commission">~4% commission</span>
                                </a>
                                <a href="https://www.skyscanner.net/affiliates" target="_blank" class="affiliate-link">
                                    ✈️ Skyscanner <span class="commission">$0.10-0.50/click</span>
                                </a>
                                <a href="https://www.viator.com/affiliate-program" target="_blank" class="affiliate-link">
                                    🎭 Viator <span class="commission">8-12% commission</span>
                                </a>
                                <a href="https://www.agoda.com/affiliates" target="_blank" class="affiliate-link">
                                    🏠 Agoda <span class="commission">Up to 7%</span>
                                </a>
                            </div>
                            <p class="step-note">💡 Approval usually takes 1-5 days</p>
                        </div>
                    </div>
                    
                    <div class="step-card">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h4>Get Your Affiliate IDs</h4>
                            <p>After approval, you'll receive unique tracking IDs:</p>
                            <ul>
                                <li>Booking.com: <code>aid=1234567</code></li>
                                <li>Skyscanner: <code>associateid=ABC123</code></li>
                                <li>Viator: <code>pid=P123456</code></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="step-card">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h4>Update Your Code</h4>
                            <p>Open <code>script.js</code> and replace the placeholder IDs:</p>
                            <div class="code-example">
                                <pre>// Find this in script.js (around line 100)
const bookingPlatforms = {
  hotels: [
    {
      name: "Booking.com",
      urlTemplate: "https://www.booking.com/...&aid=<strong>YOUR_ID_HERE</strong>"
    }
  ]
}</pre>
                            </div>
                            <p class="step-note">⚠️ Replace <strong>YOUR_AFFILIATE_ID</strong> with your actual IDs</p>
                        </div>
                    </div>
                    
                    <div class="step-card">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h4>Add Disclosure (Legal Requirement)</h4>
                            <p>Add this to your footer or About page:</p>
                            <div class="disclosure-box">
                                "Windsurf Travel participates in affiliate programs. We may earn a commission when you book through our links, at no extra cost to you."
                            </div>
                        </div>
                    </div>
                    
                    <div class="step-card">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h4>Test & Track</h4>
                            <p>Verify everything works:</p>
                            <ul>
                                <li>✅ Click booking buttons in your app</li>
                                <li>✅ Check URLs contain your affiliate IDs</li>
                                <li>✅ Monitor affiliate dashboards for clicks</li>
                                <li>✅ Track conversions & earnings</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="affiliate-tips">
                    <h3>💡 Pro Tips for Higher Earnings</h3>
                    <div class="tips-grid">
                        <div class="tip-box">
                            <div class="tip-icon">🎯</div>
                            <h4>Quality Traffic</h4>
                            <p>Users with complete itineraries convert 3x better than casual browsers</p>
                        </div>
                        <div class="tip-box">
                            <div class="tip-icon">📱</div>
                            <h4>Mobile First</h4>
                            <p>70% of travel bookings happen on mobile - ensure buttons are thumb-friendly</p>
                        </div>
                        <div class="tip-box">
                            <div class="tip-icon">⏰</div>
                            <h4>Timing Matters</h4>
                            <p>Show booking options right after budget breakdown for best results</p>
                        </div>
                        <div class="tip-box">
                            <div class="tip-icon">🔥</div>
                            <h4>Create Urgency</h4>
                            <p>Add "Limited availability" or "Price may increase" to boost conversions</p>
                        </div>
                    </div>
                </div>
                
                <div class="affiliate-resources">
                    <h3>📚 Additional Resources</h3>
                    <p>Full monetization guide with earnings examples:</p>
                    <a href="./MONETIZATION_GUIDE.md" target="_blank" class="btn-resource">
                        📄 Read Complete Guide
                    </a>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ===== STRIPE PAYMENT INTEGRATION =====

// Backend base URL: when developing locally, point to the backend on port 3000
const BACKEND_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:3000' : '';

// Initialize Stripe by fetching publishable key from backend `/config` endpoint.
let stripe = null;
async function loadBackendConfig() {
    try {
        const res = await fetch(`${BACKEND_BASE}/config`);
        if (!res.ok) throw new Error('Failed to fetch /config');
        const cfg = await res.json();

        if (cfg.stripePublishableKey && typeof Stripe !== 'undefined') {
            stripe = Stripe(cfg.stripePublishableKey);
            console.log('✅ Stripe.js initialized with publishable key from /config');
        } else if (!cfg.stripePublishableKey) {
            console.warn('No Stripe publishable key provided by backend /config');
        }
    } catch (err) {
        console.warn('Could not load backend config:', err);
    }
}
// Load config right away
loadBackendConfig();

// Premium Plans Configuration
const premiumPlans = {
    basic: {
        name: 'Travel Pro',
        price: 9.99,
        interval: 'month',
        priceId: 'price_1SWcAiDrXgGff5p9lKKXyjVf',
        features: [
            '✅ Unlimited itinerary generations',
            '✅ Ad-free experience',
            '✅ Priority customer support',
            '✅ Advanced budget calculator',
            '✅ Offline access to saved trips',
            '✅ Export to multiple formats'
        ],
        popular: false
    },
    pro: {
        name: 'Travel Elite',
        price: 19.99,
        interval: 'month',
        priceId: 'price_1SWcAjDrXgGff5p9ZQZkkWYR',
        features: [
            '✅ Everything in Travel Pro',
            '✅ AI-powered personalized recommendations',
            '✅ Real-time flight & hotel price alerts',
            '✅ Exclusive deals & discounts',
            '✅ Concierge service',
            '✅ Travel insurance recommendations',
            '✅ Multi-language itineraries',
            '✅ Shareable trip links'
        ],
        popular: true
    },
    enterprise: {
        name: 'Travel Agency',
        price: 99.99,
        interval: 'month',
        priceId: 'price_1SWcAkDrXgGff5p9LfI4dDFk',
        features: [
            '✅ Everything in Travel Elite',
            '✅ White-label solution',
            '✅ API access',
            '✅ Custom branding',
            '✅ Team collaboration tools',
            '✅ Dedicated account manager',
            '✅ Advanced analytics',
            '✅ Unlimited team members'
        ],
        popular: false
    }
};

// One-time Services Configuration
const services = {
    customItinerary: {
        name: 'Custom Itinerary Planning',
        price: 49.99,
        description: 'Get a fully customized travel itinerary designed by our expert travel planners',
        features: [
            '📝 Personalized day-by-day itinerary',
            '🏨 Hand-picked accommodations',
            '🍽️ Restaurant recommendations',
            '🎯 Activities tailored to your interests',
            '💬 Direct consultation with travel expert',
            '📞 24/7 support during your trip'
        ]
    },
    consultation: {
        name: 'Travel Consultation (1 Hour)',
        price: 29.99,
        description: 'One-on-one video consultation with a travel expert',
        features: [
            '👥 60-minute video call',
            '🗺️ Destination recommendations',
            '💰 Budget optimization tips',
            '📋 Personalized travel tips',
            '📄 Follow-up summary document'
        ]
    },
    premiumSupport: {
        name: 'Premium Trip Support',
        price: 79.99,
        description: '24/7 concierge support throughout your entire trip',
        features: [
            '📞 24/7 phone & chat support',
            '🚨 Emergency assistance',
            '🔄 Real-time rebooking help',
            '🏥 Medical referrals',
            '🗣️ Translation services',
            '⏰ 30-day coverage'
        ]
    }
};

// Show Stripe Pricing Modal
function showStripePricing() {
    const existingModal = document.getElementById('stripePricingModal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.id = 'stripePricingModal';
    modal.className = 'stripe-modal';
    modal.innerHTML = `
        <div class="stripe-content">
            <div class="stripe-header">
                <h2>💎 Premium Plans & Services</h2>
                <button class="close-modal" onclick="this.closest('.stripe-modal').remove()">&times;</button>
            </div>
            <div class="pricing-body">
                <div class="pricing-tabs-wrapper">
                    <div class="pricing-tabs">
                        <button class="pricing-tab active" data-tab="subscriptions">Monthly Plans</button>
                        <button class="pricing-tab" data-tab="services">One-Time Services</button>
                    </div>
                </div>

                <!-- Subscription Plans -->
                <div id="subscriptionsTab" class="pricing-tab-content active">
                    <div class="pricing-layout">
                        <div class="plans-column">
                            <div class="plans-intro">
                                <h3>Choose the plan that fits your travel goals</h3>
                                <p>Unlock advanced itinerary features, concierge support, and powerful tools designed for frequent travelers and agencies.</p>
                            </div>
                            <div class="pricing-grid">
                                ${Object.entries(premiumPlans).map(([key, plan]) => `
                                    <div class="pricing-card ${plan.popular ? 'popular' : ''}">
                                        ${plan.popular ? '<div class="popular-badge">Most Popular</div>' : ''}
                                        <h3>${plan.name}</h3>
                                        <div class="price">
                                            <span class="currency">$</span>
                                            <span class="amount">${plan.price}</span>
                                            <span class="interval">/${plan.interval}</span>
                                        </div>
                                        <ul class="features-list">
                                            ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
                                        </ul>
                                        <button class="btn-subscribe" onclick="initiateStripeCheckout('${plan.priceId}', 'subscription', '${plan.name}')">
                                            Subscribe Now
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <aside class="pricing-side-panel">
                            <div class="side-panel-card highlight">
                                <h4>Everything in Premium includes</h4>
                                <ul class="side-panel-list">
                                    <li>Unlimited multi-destination itineraries</li>
                                    <li>Live price tracking & smart rebooking alerts</li>
                                    <li>Priority concierge with 24/7 response time</li>
                                    <li>Exclusive partner perks & negotiated rates</li>
                                </ul>
                            </div>
                            <div class="side-panel-card guarantee">
                                <h4>30-day risk-free</h4>
                                <p>Cancel anytime in one click from your dashboard. We’ll refund your first month if Windsurf Premium isn’t a match.</p>
                                <div class="guarantee-badge">Money-back guarantee</div>
                            </div>
                            <div class="side-panel-card support">
                                <h4>Need a hand?</h4>
                                <p>Email <a href="mailto:support@windsurftravel.com">support@windsurftravel.com</a> or chat with our team 24/7.</p>
                            </div>
                        </aside>
                    </div>
                </div>

                <!-- One-Time Services -->
                <div id="servicesTab" class="pricing-tab-content">
                    <div class="pricing-layout">
                        <div class="plans-column">
                            <div class="plans-intro">
                                <h3>Expert services on demand</h3>
                                <p>Hire our travel specialists for deep-dive planning, concierge support, or a one-off consultation before your trip.</p>
                            </div>
                            <div class="services-grid">
                                ${Object.entries(services).map(([key, service]) => `
                                    <div class="service-card">
                                        <h3>${service.name}</h3>
                                        <p class="service-description">${service.description}</p>
                                        <div class="service-price">$${service.price}</div>
                                        <ul class="service-features">
                                            ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                                        </ul>
                                        <button class="btn-purchase" onclick="initiateStripePayment('${key}', ${service.price}, '${service.name}')">
                                            Book This Service
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <aside class="pricing-side-panel">
                            <div class="side-panel-card highlight">
                                <h4>Perfect for</h4>
                                <ul class="side-panel-list">
                                    <li>Couples planning honeymoons or milestones</li>
                                    <li>Remote workers testing new cities</li>
                                    <li>Agencies balancing seasonal demand</li>
                                    <li>Families wanting every detail handled</li>
                                </ul>
                            </div>
                            <div class="side-panel-card steps">
                                <h4>How it works</h4>
                                <ol class="side-panel-steps">
                                    <li>Choose the service that fits your needs</li>
                                    <li>We pair you with a specialist within 2 hours</li>
                                    <li>Receive deliverables in 48 hours or faster</li>
                                </ol>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>

            <div class="pricing-footer">
                <div class="pricing-footer-inner">
                    <div class="footer-security">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                        <span>Payments secured by Stripe • PCI DSS Level 1</span>
                    </div>
                    <div class="footer-metrics">
                        <span>Trusted by 10,000+ travelers</span>
                        <span>4.9 ★ average satisfaction</span>
                    </div>
                    <button class="footer-secondary" onclick="showStripeSetupGuide(); return false;">
                        Developer setup checklist
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Tab switching
    const tabs = modal.querySelectorAll('.pricing-tab');
    const tabContents = modal.querySelectorAll('.pricing-tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));
            
            tab.classList.add('active');
            const tabName = tab.dataset.tab;
            document.getElementById(`${tabName}Tab`).classList.add('active');
        });
    });
}

// Initiate Stripe Checkout for Subscriptions
async function initiateStripeCheckout(priceId, type, planName) {
    if (!stripe) {
        alert('⚠️ Stripe is not configured. Please add your Stripe publishable key to activate payments.');
        showStripeSetupGuide();
        return;
    }

    try {
        // In production, you would call your backend to create a checkout session
        // Example backend endpoint: POST /create-checkout-session
        const response = await fetch(`${BACKEND_BASE}/api/create-checkout-session`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                priceId: priceId,
                type: type,
                planName: planName
            })
        });

        const session = await response.json();

        // Redirect to Stripe Checkout
        const result = await stripe.redirectToCheckout({
            sessionId: session.id
        });

        if (result.error) {
            alert(result.error.message);
        }
    } catch (error) {
        console.error('Payment error:', error);
        alert('⚠️ Payment system not yet configured. Please set up your backend endpoint first.');
        showStripeSetupGuide();
    }
}

// Initiate One-Time Payment
async function initiateStripePayment(serviceKey, amount, serviceName) {
    if (!stripe) {
        alert('⚠️ Stripe is not configured. Please add your Stripe publishable key to activate payments.');
        showStripeSetupGuide();
        return;
    }

    try {
        // In production, call your backend to create a payment intent
        const response = await fetch(`${BACKEND_BASE}/api/create-payment-intent`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: Math.round(amount * 100), // Convert to cents
                serviceName: serviceName,
                serviceKey: serviceKey
            })
        });

        const { clientSecret } = await response.json();

        // Show payment form
        showStripePaymentForm(clientSecret, serviceName, amount);
    } catch (error) {
        console.error('Payment error:', error);
        alert('⚠️ Payment system not yet configured. Please set up your backend endpoint first.');
        showStripeSetupGuide();
    }
}

// Show Stripe Payment Form
function showStripePaymentForm(clientSecret, serviceName, amount) {
    const existingModal = document.getElementById('stripePaymentModal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.id = 'stripePaymentModal';
    modal.className = 'stripe-modal';
    modal.innerHTML = `
        <div class="stripe-content payment-form-content">
            <div class="stripe-header">
                <h2>💳 Complete Payment</h2>
                <button class="close-modal" onclick="this.closest('.stripe-modal').remove()">&times;</button>
            </div>
            
            <div class="payment-summary">
                <h3>${serviceName}</h3>
                <div class="payment-amount">$${amount.toFixed(2)}</div>
            </div>
            
            <form id="payment-form">
                <div id="payment-element"></div>
                <button type="submit" id="submit-button" class="btn-pay">
                    Pay Now
                </button>
                <div id="payment-message" class="payment-message"></div>
            </form>
            
            <div class="payment-security">
                <div class="security-badge">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <span>256-bit SSL encrypted payment</span>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Initialize Stripe Elements
    const elements = stripe.elements({ clientSecret });
    const paymentElement = elements.create('payment');
    paymentElement.mount('#payment-element');

    // Handle form submission
    const form = document.getElementById('payment-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitButton = document.getElementById('submit-button');
        submitButton.disabled = true;
        submitButton.textContent = 'Processing...';

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: `${window.location.origin}/payment-success.html`,
            },
        });

        if (error) {
            document.getElementById('payment-message').textContent = error.message;
            submitButton.disabled = false;
            submitButton.textContent = 'Pay Now';
        }
    });
}

// Show Stripe Setup Guide
function showStripeSetupGuide() {
    const existingModal = document.getElementById('stripeSetupModal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.id = 'stripeSetupModal';
    modal.className = 'stripe-modal';
    modal.innerHTML = `
        <div class="stripe-content setup-guide-content">
            <div class="stripe-header">
                <h2>🔧 Stripe Payment Setup Guide</h2>
                <button class="close-modal" onclick="this.closest('.stripe-modal').remove()">&times;</button>
            </div>
            
            <div class="setup-steps">
                <div class="step-card">
                    <div class="step-header">
                        <div class="step-number">1</div>
                        <h3>Create Stripe Account</h3>
                    </div>
                    <p>Sign up for a Stripe account to accept payments:</p>
                    <a href="https://dashboard.stripe.com/register" target="_blank" class="affiliate-link">
                        🔗 Sign up for Stripe
                    </a>
                    <p class="step-note">⏱️ Takes 5 minutes • Free to start • No monthly fees</p>
                </div>
                
                <div class="step-card">
                    <div class="step-header">
                        <div class="step-number">2</div>
                        <h3>Get Your API Keys</h3>
                    </div>
                    <p>After creating your account:</p>
                    <ol>
                        <li>Go to <a href="https://dashboard.stripe.com/test/apikeys" target="_blank">Stripe Dashboard → API Keys</a></li>
                        <li>Copy your <strong>Publishable Key</strong> (starts with <code>pk_test_</code> or <code>pk_live_</code>)</li>
                        <li>Copy your <strong>Secret Key</strong> (starts with <code>sk_test_</code> or <code>sk_live_</code>)</li>
                    </ol>
                </div>
                
                <div class="step-card">
                    <div class="step-header">
                        <div class="step-number">3</div>
                        <h3>Create Products & Prices</h3>
                    </div>
                    <p>Set up your subscription plans and services:</p>
                    <ol>
                        <li>Go to <a href="https://dashboard.stripe.com/test/products" target="_blank">Stripe Dashboard → Products</a></li>
                        <li>Click <strong>+ Add product</strong></li>
                        <li>Create products for: Travel Pro ($9.99/mo), Travel Elite ($19.99/mo), Travel Agency ($99.99/mo)</li>
                        <li>Copy each <strong>Price ID</strong> (starts with <code>price_</code>)</li>
                    </ol>
                </div>
                
                <div class="step-card">
                    <div class="step-header">
                        <div class="step-number">4</div>
                        <h3>Update Frontend Code</h3>
                    </div>
                    <p>Replace placeholders in <code>script.js</code>:</p>
                    <div class="code-example">
// Line ~8552: Add your Publishable Key
stripe = Stripe('pk_test_YOUR_KEY'); // Replace with actual key

// Lines ~8559-8568: Add your Price IDs
priceId: 'price_ABC123', // Replace for each plan
                    </div>
                </div>
                
                <div class="step-card">
                    <div class="step-header">
                        <div class="step-number">5</div>
                        <h3>Set Up Backend</h3>
                    </div>
                    <p>Create server endpoints to handle payments securely:</p>
                    <div class="code-example">
// Example Node.js backend (app.js)
const stripe = require('stripe')('sk_test_YOUR_SECRET_KEY');

app.post('/api/create-checkout-session', async (req, res) => {
    const session = await stripe.checkout.sessions.create({
        line_items: [{
            price: req.body.priceId,
            quantity: 1,
        }],
        mode: 'subscription',
        success_url: 'https://yoursite.com/success',
        cancel_url: 'https://yoursite.com/cancel',
    });
    res.json({ id: session.id });
});
                    </div>
                    <p><strong>Backend options:</strong></p>
                    <ul>
                        <li>Node.js + Express</li>
                        <li>Python + Flask</li>
                        <li>PHP</li>
                        <li>Serverless (AWS Lambda, Netlify Functions, Vercel)</li>
                    </ul>
                </div>
                
                <div class="step-card">
                    <div class="step-header">
                        <div class="step-number">6</div>
                        <h3>Test & Go Live</h3>
                    </div>
                    <p>Test with Stripe's test cards:</p>
                    <ul>
                        <li><code>4242 4242 4242 4242</code> - Success</li>
                        <li><code>4000 0000 0000 9995</code> - Declined</li>
                        <li>Use any future date for expiry, any 3 digits for CVC</li>
                    </ul>
                    <p>When ready to accept real payments:</p>
                    <ol>
                        <li>Complete Stripe account verification</li>
                        <li>Switch from test keys to live keys</li>
                        <li>Enable payment methods in Stripe Dashboard</li>
                    </ol>
                </div>
            </div>
            
            <div class="pro-tips">
                <h3>💡 Pro Tips</h3>
                <div class="tip-item">
                    <div class="tip-icon">📊</div>
                    <div class="tip-content">
                        <strong>Enable Analytics:</strong> Track payment performance in Stripe Dashboard
                    </div>
                </div>
                <div class="tip-item">
                    <div class="tip-icon">🔔</div>
                    <div class="tip-content">
                        <strong>Set Up Webhooks:</strong> Get notified of successful payments, failed charges, and subscription changes
                    </div>
                </div>
                <div class="tip-item">
                    <div class="tip-icon">💰</div>
                    <div class="tip-content">
                        <strong>Pricing Strategy:</strong> Stripe fees are 2.9% + $0.30 per transaction. Factor this into your pricing
                    </div>
                </div>
                <div class="tip-item">
                    <div class="tip-icon">🌍</div>
                    <div class="tip-content">
                        <strong>Global Payments:</strong> Enable multiple currencies and payment methods in Stripe settings
                    </div>
                </div>
            </div>
            
            <div class="stripe-resources">
                <h3>📚 Helpful Resources</h3>
                <div class="resource-links">
                    <a href="https://stripe.com/docs" target="_blank" class="resource-link">
                        📖 Stripe Documentation
                    </a>
                    <a href="https://stripe.com/docs/checkout/quickstart" target="_blank" class="resource-link">
                        🚀 Checkout Quickstart
                    </a>
                    <a href="https://stripe.com/docs/testing" target="_blank" class="resource-link">
                        🧪 Testing Guide
                    </a>
                    <a href="https://stripe.com/docs/webhooks" target="_blank" class="resource-link">
                        🔔 Webhooks Guide
                    </a>
                </div>
            </div>
            
            <div class="earnings-estimate">
                <h3>💵 Revenue Estimates</h3>
                <div class="estimate-grid">
                    <div class="estimate-card">
                        <div class="estimate-users">100 subscribers</div>
                        <div class="estimate-revenue">$1,000-2,000/month</div>
                        <div class="estimate-note">Mix of plans</div>
                    </div>
                    <div class="estimate-card">
                        <div class="estimate-users">500 subscribers</div>
                        <div class="estimate-revenue">$5,000-10,000/month</div>
                        <div class="estimate-note">Growing user base</div>
                    </div>
                    <div class="estimate-card">
                        <div class="estimate-users">1,000 subscribers</div>
                        <div class="estimate-revenue">$10,000-20,000/month</div>
                        <div class="estimate-note">Established platform</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    populateCountries();
    displaySavedItineraries();
    loadItineraryFromURL();
    loadTripDashboard();
    checkTripReminders(); // Check for pending reminders
    
    // Add travel style quiz button to hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && !document.getElementById('quizButton')) {
        const quizBtn = document.createElement('button');
        quizBtn.id = 'quizButton';
        quizBtn.className = 'btn btn-quiz';
        quizBtn.textContent = '🧭 Take Travel Style Quiz';
        quizBtn.onclick = showTravelStyleQuiz;
        heroContent.appendChild(quizBtn);
    }
    
    // Check reminders every hour
    setInterval(checkTripReminders, 60 * 60 * 1000);
    
    console.log('Windsurf Travel application initialized successfully!');
});

