const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Wireless Noise-Canceling Headphones",
    shortName: "headphones",
    price: 149.99,
    originalPrice: 199.99,
    discount: 25,
    category: "electronics",
    brand: "SoundMax",
    model: "SM-NC500",
    inStock: true,
    stockCount: 45,
    rating: 4.7,
    reviewCount: 1289,
    description: "Premium over-ear headphones with 30hr battery life and active noise cancellation",
    longDescription: "Experience audio like never before with the SoundMax SM-NC500. These premium wireless headphones feature industry-leading active noise cancellation technology that blocks out 98% of ambient noise. Perfect for commuting, working, or just enjoying your favorite music in peace.",
    features: [
      "Active Noise Cancellation (ANC) with 3 levels",
      "30-hour battery life (20 hours with ANC on)",
      "Quick charge: 10 min = 3 hours playback",
      "Bluetooth 5.2 with multipoint connection",
      "Built-in microphone for calls",
      "Foldable design with carrying case",
      "Touch controls on ear cups",
      "Voice assistant compatible (Siri, Google, Alexa)"
    ],
    specs: {
      "Driver Size": "40mm dynamic drivers",
      "Frequency Response": "20Hz - 20kHz",
      "Impedance": "32 ohms",
      "Bluetooth Version": "5.2",
      "Bluetooth Range": "33 feet (10m)",
      "Battery Life": "30 hours (ANC off) / 20 hours (ANC on)",
      "Charging Time": "2 hours",
      "Weight": "250g",
      "Colors Available": "Matte Black, Silver, Midnight Blue"
    },
    whatsInBox: [
      "SM-NC500 Headphones",
      "USB-C charging cable",
      "3.5mm audio cable",
      "Hard shell carrying case",
      "Airplane adapter",
      "User manual"
    ],
    warranty: "2 years manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "MusicLover92", rating: 5, comment: "Best headphones I've ever owned. The noise cancellation is incredible!" },
      { user: "CommutePro", rating: 5, comment: "Perfect for my daily train commute. Battery lasts all week." },
      { user: "AudioPhile", rating: 4, comment: "Great sound quality for the price. ANC could be slightly better." }
    ]
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    shortName: "watch",
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    category: "electronics",
    brand: "FitTech",
    model: "FT-Pro X",
    inStock: true,
    stockCount: 78,
    rating: 4.8,
    reviewCount: 2156,
    description: "Track your health with heart rate monitoring, GPS, and 7-day battery",
    longDescription: "The FitTech Pro X is your ultimate health companion. Track over 100 workout types, monitor your heart rate 24/7, analyze your sleep patterns, and stay connected with smart notifications. Water-resistant up to 50 meters.",
    features: [
      "24/7 heart rate monitoring",
      "Built-in GPS with route tracking",
      "Blood oxygen (SpO2) monitoring",
      "Sleep tracking with sleep score",
      "100+ workout modes",
      "Water resistant to 50 meters",
      "Smart notifications (calls, texts, apps)",
      "Music storage (500+ songs)",
      "Contactless payments",
      "Women's health tracking"
    ],
    specs: {
      "Display": "1.4 inch AMOLED, 454x454 resolution",
      "Battery Life": "7 days typical use / 12 hours GPS mode",
      "Water Resistance": "5 ATM (50 meters)",
      "Sensors": "Heart rate, SpO2, accelerometer, gyroscope, barometer, compass",
      "GPS": "Built-in GPS + GLONASS",
      "Connectivity": "Bluetooth 5.0, WiFi",
      "Storage": "8GB internal storage",
      "Compatibility": "iOS 12+ / Android 8+",
      "Weight": "48g (without strap)",
      "Colors Available": "Black, Rose Gold, Silver, Forest Green"
    },
    whatsInBox: [
      "FitTech Pro X Watch",
      "Magnetic charging cable",
      "Extra silicone strap",
      "Quick start guide",
      "Warranty card"
    ],
    warranty: "1 year manufacturer warranty + 1 year extended (register online)",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "FitnessFreak", rating: 5, comment: "Tracks everything! Love the sleep analysis feature." },
      { user: "MarathonRunner", rating: 5, comment: "GPS accuracy is spot on. Battery easily lasts a week." },
      { user: "TechMom", rating: 4, comment: "Great for keeping track of my workouts!" }
    ]
  },
  {
    id: 3,
    name: "Portable Bluetooth Speaker",
    shortName: "speaker",
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    category: "electronics",
    brand: "BassBox",
    model: "BB-360",
    inStock: true,
    stockCount: 120,
    rating: 4.5,
    reviewCount: 876,
    description: "Waterproof speaker with 360 degree sound and 12hr playtime",
    longDescription: "Take the party anywhere with the BassBox BB-360. This rugged, waterproof speaker delivers powerful 360-degree sound that fills any space. Whether you're at the beach, by the pool, or camping, the BB-360 keeps the music playing.",
    features: [
      "360 degree immersive sound",
      "IP67 waterproof and dustproof",
      "12-hour battery life",
      "TWS pairing (connect 2 speakers)",
      "Built-in microphone for calls",
      "USB-C fast charging",
      "Floats in water",
      "Rugged, drop-resistant design",
      "LED light ring with 5 modes"
    ],
    specs: {
      "Speaker Output": "20W (2x10W drivers)",
      "Frequency Response": "60Hz - 20kHz",
      "Bluetooth Version": "5.1",
      "Bluetooth Range": "100 feet (30m)",
      "Battery Life": "12 hours at 50% volume",
      "Charging Time": "3 hours",
      "Water Resistance": "IP67",
      "Dimensions": "7.5 x 3.5 inches",
      "Weight": "680g",
      "Colors Available": "Black, Blue, Red, Camo Green"
    },
    whatsInBox: [
      "BB-360 Speaker",
      "USB-C charging cable",
      "Carabiner clip",
      "User manual",
      "Warranty card"
    ],
    warranty: "1 year manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "BeachBum", rating: 5, comment: "Survived a drop in the pool! Sound is amazing." },
      { user: "CampingKing", rating: 4, comment: "Great for camping trips. Battery lasts the whole weekend." },
      { user: "PartyHost", rating: 5, comment: "Paired two together for stereo sound. Game changer!" }
    ]
  },
  {
    id: 4,
    name: "4K Webcam Pro",
    shortName: "webcam",
    price: 89.99,
    originalPrice: 119.99,
    discount: 25,
    category: "electronics",
    brand: "ClearView",
    model: "CV-4K Pro",
    inStock: true,
    stockCount: 56,
    rating: 4.6,
    reviewCount: 543,
    description: "Ultra HD webcam with autofocus and built-in ring light",
    longDescription: "Look your best on every video call with the ClearView 4K Pro. Featuring true 4K resolution, advanced autofocus, and a built-in adjustable ring light. Perfect for streamers, remote workers, and content creators.",
    features: [
      "True 4K Ultra HD at 30fps",
      "1080p at 60fps option",
      "Built-in ring light (3 brightness levels)",
      "Advanced autofocus (0.5 second)",
      "Dual noise-canceling microphones",
      "Auto low-light correction",
      "Privacy cover included",
      "Universal mount",
      "Wide 90 degree field of view",
      "Background blur software included"
    ],
    specs: {
      "Video Resolution": "4K at 30fps / 1080p at 60fps",
      "Sensor": "8MP Sony CMOS sensor",
      "Field of View": "90 degree wide angle",
      "Focus": "Auto + manual focus",
      "Microphone": "Dual omnidirectional, noise-canceling",
      "Ring Light": "LED with warm/neutral/cool settings",
      "Connection": "USB 3.0",
      "Cable Length": "6.5 feet",
      "Compatibility": "Windows 10/11, macOS 10.14+",
      "Weight": "180g"
    },
    whatsInBox: [
      "CV-4K Pro Webcam",
      "USB 3.0 cable",
      "Privacy cover",
      "Mini tripod",
      "Quick start guide",
      "Software download card"
    ],
    warranty: "2 years manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "RemoteWorker", rating: 5, comment: "My Zoom calls have never looked better!" },
      { user: "TwitchStreamer", rating: 5, comment: "Crystal clear quality. Viewers noticed the upgrade." },
      { user: "YouTuber2023", rating: 4, comment: "Great webcam for the price." }
    ]
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    shortName: "keyboard",
    price: 129.99,
    originalPrice: 159.99,
    discount: 19,
    category: "gaming",
    brand: "KeyStrike",
    model: "KS-RGB Pro",
    inStock: true,
    stockCount: 89,
    rating: 4.8,
    reviewCount: 1567,
    description: "RGB backlit keyboard with Cherry MX switches and programmable keys",
    longDescription: "Dominate every game with the KeyStrike RGB Pro. Featuring genuine Cherry MX switches for precise, responsive keystrokes and per-key RGB lighting with 16.8 million colors. Fully programmable with macro support and durable aluminum frame.",
    features: [
      "Genuine Cherry MX switches (Red/Blue/Brown)",
      "Per-key RGB backlighting (16.8M colors)",
      "Full N-key rollover (NKRO)",
      "Dedicated macro keys (6 programmable)",
      "On-the-fly macro recording",
      "USB passthrough port",
      "Magnetic wrist rest included",
      "Aircraft-grade aluminum frame",
      "Dedicated media controls + volume wheel",
      "Onboard memory (5 profiles)"
    ],
    specs: {
      "Switch Type": "Cherry MX (Red, Blue, or Brown)",
      "Key Rollover": "Full N-key rollover",
      "Polling Rate": "1000Hz (1ms response)",
      "Backlighting": "Per-key RGB, 16.8 million colors",
      "Macro Keys": "6 dedicated + all keys programmable",
      "Media Controls": "Volume wheel + 4 media keys",
      "Wrist Rest": "Magnetic, memory foam padded",
      "Frame Material": "Aircraft-grade aluminum",
      "Cable": "Braided, 6ft, USB-A with passthrough",
      "Dimensions": "17.5 x 6.5 x 1.5 inches",
      "Weight": "1.2kg",
      "Compatibility": "Windows 7/10/11, macOS, Linux"
    },
    whatsInBox: [
      "KS-RGB Pro Keyboard",
      "Magnetic wrist rest",
      "Key puller tool",
      "Extra keycaps (WASD + Arrow)",
      "Braided USB cable",
      "Quick start guide"
    ],
    warranty: "3 years manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "ProGamer99", rating: 5, comment: "Cherry MX Reds are butter smooth. Endgame keyboard!" },
      { user: "TypeWriter", rating: 5, comment: "Use it for gaming AND work. Build quality is insane." },
      { user: "RGBFanatic", rating: 5, comment: "The lighting effects are mesmerizing!" }
    ]
  },
  {
    id: 6,
    name: "Gaming Mouse - Ultra Lightweight",
    shortName: "mouse",
    price: 69.99,
    originalPrice: 89.99,
    discount: 22,
    category: "gaming",
    brand: "SwiftClick",
    model: "SC-Ultralight",
    inStock: true,
    stockCount: 134,
    rating: 4.7,
    reviewCount: 892,
    description: "58g ultralight gaming mouse with 25K DPI sensor and RGB",
    longDescription: "Gain the competitive edge with the SwiftClick Ultralight. Weighing just 58 grams with a honeycomb shell design, this mouse offers effortless control and lightning-fast response times. The 25,000 DPI optical sensor ensures pixel-perfect accuracy.",
    features: [
      "Ultralight 58g honeycomb design",
      "25,000 DPI optical sensor",
      "1000Hz polling rate",
      "6 programmable buttons",
      "On-board DPI switching (5 levels)",
      "RGB underglow lighting",
      "Flexible paracord-style cable",
      "100% PTFE mouse feet",
      "Split-trigger mechanical switches",
      "80 million click durability"
    ],
    specs: {
      "Sensor": "PixArt PAW3395 Optical",
      "DPI Range": "100 - 25,000 DPI",
      "Polling Rate": "1000Hz",
      "IPS": "650 IPS tracking speed",
      "Acceleration": "50G",
      "Switches": "Optical mechanical (80M clicks)",
      "Buttons": "6 programmable",
      "Weight": "58g (without cable)",
      "Cable": "1.8m flexible paracord",
      "Mouse Feet": "100% PTFE",
      "Dimensions": "125 x 66 x 38mm",
      "Grip Style": "Claw / Fingertip",
      "Compatibility": "Windows, macOS, Linux"
    },
    whatsInBox: [
      "SC-Ultralight Mouse",
      "Extra set of PTFE feet",
      "Grip tape sheets",
      "User manual"
    ],
    warranty: "2 years manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "FPSChamp", rating: 5, comment: "So light I forget I'm holding it. Aim improved noticeably." },
      { user: "ValorantPro", rating: 5, comment: "Best mouse I've used. The sensor is flawless." },
      { user: "CasualGamer", rating: 4, comment: "Great mouse, honeycomb design takes getting used to." }
    ]
  },
  {
    id: 7,
    name: "RGB Gaming Mousepad XL",
    shortName: "mousepad",
    price: 34.99,
    originalPrice: 44.99,
    discount: 22,
    category: "gaming",
    brand: "GlidePro",
    model: "GP-RGB XL",
    inStock: true,
    stockCount: 200,
    rating: 4.4,
    reviewCount: 445,
    description: "Extra-large RGB mousepad with smooth cloth surface and USB hub",
    longDescription: "Elevate your gaming setup with the GlidePro RGB XL mousepad. This extra-large pad covers your entire desk, providing a smooth, consistent surface for both your mouse and keyboard. Features stunning RGB edge lighting with 12 modes.",
    features: [
      "Extra-large size (35 x 15.7 inches)",
      "Smooth micro-textured cloth surface",
      "RGB edge lighting (12 modes)",
      "Built-in 2-port USB hub",
      "Non-slip rubber base",
      "Waterproof surface coating",
      "Stitched edges for durability",
      "4mm thickness for comfort",
      "Software-controlled lighting sync"
    ],
    specs: {
      "Dimensions": "35 x 15.7 x 0.16 inches (900 x 400 x 4mm)",
      "Surface": "Micro-textured cloth",
      "Base": "Non-slip rubber",
      "Lighting": "RGB LED edge (12 modes)",
      "USB Hub": "2x USB-A 2.0 ports",
      "Cable Length": "6ft braided",
      "Waterproof": "Yes (surface only)",
      "Weight": "520g"
    },
    whatsInBox: [
      "GP-RGB XL Mousepad",
      "USB-A cable (6ft)",
      "Quick start guide"
    ],
    warranty: "1 year manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "SetupBuilder", rating: 5, comment: "Completes my RGB setup perfectly. USB hub is handy!" },
      { user: "MousepadSnob", rating: 4, comment: "Good glide, nice lighting. Wish it had more USB ports." },
      { user: "DeskWarrior", rating: 5, comment: "Covers my whole desk. No more mousepad shifting!" }
    ]
  },
  {
    id: 8,
    name: "Gaming Headset 7.1 Surround",
    shortName: "gaming headset",
    price: 89.99,
    originalPrice: 109.99,
    discount: 18,
    category: "gaming",
    brand: "SoundStrike",
    model: "SS-7.1 Pro",
    inStock: true,
    stockCount: 67,
    rating: 4.6,
    reviewCount: 1123,
    description: "Virtual 7.1 surround sound gaming headset with detachable mic",
    longDescription: "Immerse yourself in the game with the SoundStrike 7.1 Pro. Featuring virtual 7.1 surround sound, you'll hear every footstep, gunshot, and explosion with pinpoint accuracy. Detachable noise-canceling boom mic for crystal-clear communication.",
    features: [
      "Virtual 7.1 surround sound",
      "50mm neodymium drivers",
      "Detachable noise-canceling mic",
      "Memory foam ear cushions",
      "RGB lighting on ear cups",
      "In-line audio controls",
      "Cross-platform compatible",
      "Lightweight aluminum frame",
      "Breathable leatherette + mesh hybrid"
    ],
    specs: {
      "Drivers": "50mm neodymium",
      "Frequency Response": "20Hz - 20kHz",
      "Impedance": "32 ohms",
      "Surround Sound": "Virtual 7.1 (USB mode)",
      "Microphone": "Detachable boom, noise-canceling",
      "Mic Frequency": "100Hz - 10kHz",
      "Connection": "USB + 3.5mm combo",
      "Cable Length": "7ft braided",
      "Weight": "320g",
      "Compatibility": "PC, PS4/PS5, Xbox, Switch, Mobile"
    },
    whatsInBox: [
      "SS-7.1 Pro Headset",
      "Detachable microphone",
      "USB sound card adapter",
      "3.5mm audio cable",
      "Y-splitter cable",
      "Carry pouch"
    ],
    warranty: "2 years manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "WarzonePro", rating: 5, comment: "The surround sound is insane. I can hear enemies from any direction!" },
      { user: "StreamerLife", rating: 5, comment: "Mic quality is excellent for streaming." },
      { user: "ComfortKing", rating: 4, comment: "Super comfortable for long sessions." }
    ]
  },
  {
    id: 9,
    name: "Ergonomic Office Chair",
    shortName: "chair",
    price: 349.99,
    originalPrice: 449.99,
    discount: 22,
    category: "furniture",
    brand: "PosturePro",
    model: "PP-Ergo Elite",
    inStock: true,
    stockCount: 23,
    rating: 4.9,
    reviewCount: 678,
    description: "Lumbar support, adjustable armrests, and breathable mesh back",
    longDescription: "Work in comfort all day with the PosturePro Ergo Elite. Engineered by orthopedic specialists, this chair features advanced lumbar support that adapts to your spine, 4D adjustable armrests, and a breathable mesh back that keeps you cool.",
    features: [
      "Adaptive lumbar support system",
      "4D adjustable armrests",
      "Breathable mesh back",
      "Seat depth adjustment",
      "Adjustable headrest",
      "Tilt lock (4 positions)",
      "Seat height adjustment",
      "Heavy-duty aluminum base",
      "Smooth-rolling casters",
      "350 lb weight capacity",
      "BIFMA certified"
    ],
    specs: {
      "Seat Height": "17 - 21 inches adjustable",
      "Seat Width": "20.5 inches",
      "Seat Depth": "17 - 19 inches adjustable",
      "Back Height": "24 inches",
      "Armrest": "4D (height, width, depth, angle)",
      "Tilt Range": "90 - 120 degrees",
      "Base": "Heavy-duty aluminum, 5-star",
      "Casters": "3 inch smooth-rolling, floor-safe",
      "Weight Capacity": "350 lbs",
      "Chair Weight": "45 lbs",
      "Certification": "BIFMA certified",
      "Colors Available": "Black, Gray, White/Black"
    },
    whatsInBox: [
      "Chair components (easy assembly)",
      "Assembly tools included",
      "Instruction manual",
      "Lumbar pillow (bonus)"
    ],
    warranty: "5 years manufacturer warranty (frame), 2 years (parts)",
    returnPolicy: "30-day hassle-free returns (free return shipping)",
    reviews: [
      { user: "WFHWarrior", rating: 5, comment: "My back pain is GONE after switching to this chair!" },
      { user: "Developer10x", rating: 5, comment: "12-hour coding sessions are comfortable now." },
      { user: "OfficeManager", rating: 5, comment: "Bought 20 for our office. Everyone loves them." }
    ]
  },
  {
    id: 10,
    name: "Electric Standing Desk",
    shortName: "desk",
    price: 449.99,
    originalPrice: 549.99,
    discount: 18,
    category: "furniture",
    brand: "LiftDesk",
    model: "LD-Electric Pro",
    inStock: true,
    stockCount: 34,
    rating: 4.8,
    reviewCount: 445,
    description: "Height adjustable standing desk with memory presets and cable management",
    longDescription: "Transform your workspace with the LiftDesk Electric Pro. This premium standing desk features a powerful dual-motor system for smooth, quiet height adjustment. 4 programmable memory presets and anti-collision technology.",
    features: [
      "Electric dual-motor lift system",
      "4 programmable height presets",
      "Height range: 28 to 48 inches",
      "Anti-collision safety system",
      "LED height display",
      "Built-in cable management tray",
      "Child lock feature",
      "Premium desktop surface",
      "Whisper-quiet operation (under 45dB)",
      "355 lb lifting capacity"
    ],
    specs: {
      "Desktop Size": "60 x 30 x 1 inches",
      "Height Range": "28 - 48 inches",
      "Lift Speed": "1.5 inches per second",
      "Lift Capacity": "355 lbs",
      "Motor": "Dual motor system",
      "Noise Level": "Under 45dB",
      "Presets": "4 programmable",
      "Frame Material": "Industrial steel",
      "Desktop Material": "Premium MDF with laminate",
      "Certifications": "UL certified, FCC compliant",
      "Desktop Colors": "Black, White, Walnut, Oak",
      "Frame Colors": "Black, White, Gray"
    },
    whatsInBox: [
      "Desktop surface (pre-drilled)",
      "Frame with dual motors",
      "Control panel with LED display",
      "Cable management tray",
      "All hardware and tools",
      "Detailed assembly instructions"
    ],
    warranty: "10 years frame warranty, 5 years motor/electronics",
    returnPolicy: "30-day hassle-free returns (free return shipping)",
    reviews: [
      { user: "StandingDeskConvert", rating: 5, comment: "So smooth and quiet! Love switching between sitting and standing." },
      { user: "HomeOfficeHero", rating: 5, comment: "The presets are perfect. One button to the exact height." },
      { user: "Minimalist2023", rating: 4, comment: "Great desk, cable management is a nice touch." }
    ]
  },
  {
    id: 11,
    name: "Monitor Arm - Dual Screen",
    shortName: "monitor arm",
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    category: "furniture",
    brand: "FlexMount",
    model: "FM-Dual Pro",
    inStock: true,
    stockCount: 89,
    rating: 4.7,
    reviewCount: 567,
    description: "Dual monitor arm with full motion and cable management",
    longDescription: "Maximize your desk space and improve ergonomics with the FlexMount Dual Pro monitor arm. Supports two monitors up to 32 inches each, with full articulation for perfect positioning. Features integrated cable management.",
    features: [
      "Holds 2 monitors (up to 32 inches each)",
      "Full motion articulation",
      "Gas spring technology",
      "VESA compatible (75x75, 100x100)",
      "360 degree rotation per monitor",
      "+90/-45 degree tilt adjustment",
      "180 degree swivel",
      "Integrated cable management",
      "C-clamp or grommet mounting",
      "20 lb capacity per arm"
    ],
    specs: {
      "Monitor Size": "17 - 32 inches per arm",
      "Weight Capacity": "20 lbs (9kg) per arm",
      "VESA Compatibility": "75x75mm, 100x100mm",
      "Tilt": "+90 / -45 degrees",
      "Swivel": "180 degrees",
      "Rotation": "360 degrees",
      "Height Adjustment": "15 inch range",
      "Arm Reach": "25 inches per arm",
      "Mounting Options": "C-clamp (up to 4 inches) or grommet",
      "Material": "Aluminum alloy + steel",
      "Cable Management": "Integrated clips",
      "Colors": "Black, Silver, White"
    },
    whatsInBox: [
      "Dual arm assembly",
      "C-clamp mount",
      "Grommet mount",
      "All VESA hardware",
      "Cable management clips",
      "Allen keys and tools",
      "Installation guide"
    ],
    warranty: "10 years warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "DualMonitorLife", rating: 5, comment: "So much more desk space! Holds my 27 inch monitors perfectly." },
      { user: "ErgonomicsFirst", rating: 5, comment: "Finally got my monitors at the perfect height." },
      { user: "CleanDeskFan", rating: 4, comment: "Great product. Cable management could be slightly better." }
    ]
  },
  {
    id: 12,
    name: "Desk Organizer with Wireless Charger",
    shortName: "organizer",
    price: 49.99,
    originalPrice: 64.99,
    discount: 23,
    category: "furniture",
    brand: "DeskMate",
    model: "DM-Charge Station",
    inStock: true,
    stockCount: 156,
    rating: 4.5,
    reviewCount: 334,
    description: "Premium desk organizer with built-in 15W wireless charger",
    longDescription: "Keep your desk tidy and your devices charged with the DeskMate Charge Station. This premium organizer features a built-in 15W wireless charger, multiple compartments for office supplies, a phone/tablet stand, and sleek bamboo + aluminum design.",
    features: [
      "Built-in 15W wireless charger",
      "Compatible with all Qi devices",
      "Pen/pencil holder (12 capacity)",
      "Business card slot",
      "Phone/tablet stand",
      "Memo pad compartment",
      "Key/coin tray",
      "Premium bamboo + aluminum",
      "LED charging indicator",
      "Non-slip base"
    ],
    specs: {
      "Wireless Charging": "15W max (10W for Samsung, 7.5W for iPhone)",
      "Charging Compatibility": "All Qi-enabled devices",
      "Dimensions": "10 x 6 x 4 inches",
      "Material": "Natural bamboo + brushed aluminum",
      "Pen Capacity": "12 pens/pencils",
      "Phone Stand Angle": "60 degrees (adjustable)",
      "Cable": "USB-C input (cable included)",
      "Weight": "1.2 lbs"
    },
    whatsInBox: [
      "DM-Charge Station Organizer",
      "USB-C cable (4ft)",
      "18W USB-C power adapter",
      "Quick start guide"
    ],
    warranty: "2 years manufacturer warranty",
    returnPolicy: "30-day hassle-free returns",
    reviews: [
      { user: "OrganizedPro", rating: 5, comment: "Love this! Keeps everything in place and charges my phone." },
      { user: "MinimalDesk", rating: 4, comment: "Great build quality, looks premium." },
      { user: "WorkFromHome", rating: 5, comment: "Perfect addition to my home office. Bamboo looks beautiful." }
    ]
  }
];


/*
 * Helper functions
 */

function findProducts(message) {
  var lowerMsg = message.toLowerCase();
  var results = [];
  
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var nameWords = p.name.toLowerCase().split(' ');
    var matched = false;
    
    if (lowerMsg.indexOf(p.shortName.toLowerCase()) !== -1) {
      matched = true;
    }
    
    if (!matched) {
      for (var j = 0; j < nameWords.length; j++) {
        if (nameWords[j].length > 3 && lowerMsg.indexOf(nameWords[j]) !== -1) {
          matched = true;
          break;
        }
      }
    }
    
    if (matched) {
      results.push(p);
    }
  }
  
  return results;
}

function findByCategory(category) {
  var results = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].category.toLowerCase() === category.toLowerCase()) {
      results.push(products[i]);
    }
  }
  return results;
}

function formatPrice(product) {
  var priceStr = '$' + product.price.toFixed(2);
  if (product.discount > 0) {
    priceStr += ' (was $' + product.originalPrice.toFixed(2) + ' - ' + product.discount + '% off)';
  }
  return priceStr;
}

function getCategories() {
  var cats = [];
  for (var i = 0; i < products.length; i++) {
    if (cats.indexOf(products[i].category) === -1) {
      cats.push(products[i].category);
    }
  }
  return cats;
}


function buildWelcomeMessage() {
  var msg = 'Welcome to Verba Tech Store!\n\n';
  msg += 'Here is what we have on sale today:\n\n';
  
  var categories = getCategories();
  
  for (var c = 0; c < categories.length; c++) {
    var cat = categories[c];
    msg += cat.toUpperCase() + '\n';
    
    var catProducts = findByCategory(cat);
    for (var i = 0; i < catProducts.length; i++) {
      var p = catProducts[i];
      msg += '  - ' + p.name + ' - ' + formatPrice(p);
      if (p.stockCount < 30) {
        msg += ' (Low stock)';
      }
      msg += '\n';
    }
    msg += '\n';
  }
  
  msg += 'You can ask me about:\n';
  msg += '  - Product information (specs and details)\n';
  msg += '  - Prices\n';
  msg += '  - Categories (electronics, gaming, furniture)\n';
  msg += '  - Reviews\n';
  msg += '  - Shipping and returns\n';
  
  return msg;
}

function buildProductSpecs(product) {
  var msg = product.name + ' - Specifications\n\n';
  msg += 'Brand: ' + product.brand + '\n';
  msg += 'Model: ' + product.model + '\n\n';
  msg += 'Technical Specifications:\n';
  
  var specKeys = Object.keys(product.specs);
  for (var i = 0; i < specKeys.length; i++) {
    var key = specKeys[i];
    msg += '  - ' + key + ': ' + product.specs[key] + '\n';
  }
  
  msg += '\nKey Features:\n';
  for (var j = 0; j < product.features.length; j++) {
    msg += '  - ' + product.features[j] + '\n';
  }
  
  msg += '\nPrice: ' + formatPrice(product) + '\n';
  msg += 'In Stock: ' + product.stockCount + ' units\n';
  msg += 'Rating: ' + product.rating + '/5 (' + product.reviewCount + ' reviews)\n';
  
  return msg;
}

function buildProductDetails(product) {
  var msg = product.name + '\n';
  msg += 'By ' + product.brand + ' | Model: ' + product.model + '\n\n';
  msg += 'Price: ' + formatPrice(product) + '\n';
  msg += 'Rating: ' + product.rating + '/5 (' + product.reviewCount + ' reviews)\n';
  msg += 'Availability: ' + (product.inStock ? 'In Stock (' + product.stockCount + ' left)' : 'Out of Stock') + '\n\n';
  msg += 'Description:\n' + product.longDescription + '\n\n';
  
  msg += 'Key Features:\n';
  for (var i = 0; i < product.features.length; i++) {
    msg += '  - ' + product.features[i] + '\n';
  }
  
  msg += '\nWhat\'s in the Box:\n';
  for (var j = 0; j < product.whatsInBox.length; j++) {
    msg += '  - ' + product.whatsInBox[j] + '\n';
  }
  
  msg += '\nWarranty: ' + product.warranty + '\n';
  msg += 'Returns: ' + product.returnPolicy + '\n\n';
  
  msg += 'Customer Reviews:\n';
  for (var k = 0; k < product.reviews.length; k++) {
    var rev = product.reviews[k];
    msg += '  ' + rev.rating + '/5 - "' + rev.comment + '" - ' + rev.user + '\n';
  }
  
  return msg;
}

function buildCategoryList(category) {
  var catProducts = findByCategory(category);
  var msg = category.toUpperCase() + ' (' + catProducts.length + ' products)\n\n';
  
  for (var i = 0; i < catProducts.length; i++) {
    var p = catProducts[i];
    msg += p.name + '\n';
    msg += '  Price: ' + formatPrice(p) + '\n';
    msg += '  Rating: ' + p.rating + '/5 (' + p.reviewCount + ' reviews)\n';
    msg += '  ' + p.description + '\n';
    msg += '  Stock: ' + p.stockCount + ' available\n\n';
  }
  
  msg += 'Say "product information [name]" to see full specs.';
  return msg;
}

function buildAllCategories() {
  var msg = 'Our Categories:\n\n';
  var categories = getCategories();
  
  for (var c = 0; c < categories.length; c++) {
    var cat = categories[c];
    msg += cat.toUpperCase() + '\n';
    
    var catProducts = findByCategory(cat);
    for (var i = 0; i < catProducts.length; i++) {
      msg += '  - ' + catProducts[i].name + ' - ' + formatPrice(catProducts[i]) + '\n';
    }
    msg += '\n';
  }
  
  msg += 'Say "show me [category]" to browse a specific category.';
  return msg;
}

function buildAllPrices() {
  var msg = 'All Product Prices:\n\n';
  var categories = getCategories();
  
  for (var c = 0; c < categories.length; c++) {
    var cat = categories[c];
    msg += cat.toUpperCase() + '\n';
    
    var catProducts = findByCategory(cat);
    for (var i = 0; i < catProducts.length; i++) {
      msg += '  - ' + catProducts[i].name + ': ' + formatPrice(catProducts[i]) + '\n';
    }
    msg += '\n';
  }
  
  return msg;
}


function generateResponse(message) {
  var lowerMsg = message.toLowerCase().trim();
  
  if (/^(hi|hello|hey|howdy|greetings|start|menu|products|catalog|shop)/.test(lowerMsg) || 
      lowerMsg.indexOf('what do you have') !== -1 || 
      lowerMsg.indexOf('what do you sell') !== -1) {
    return buildWelcomeMessage();
  }
  
  if (lowerMsg.indexOf('product info') !== -1 || 
      lowerMsg.indexOf('product information') !== -1 || 
      lowerMsg.indexOf('specifications') !== -1 || 
      lowerMsg.indexOf('specs') !== -1) {
    
    var specsProducts = findProducts(message);
    
    if (specsProducts.length === 1) {
      return buildProductSpecs(specsProducts[0]);
    }
    
    if (specsProducts.length > 1) {
      var msg = 'Which product do you want specifications for?\n\n';
      for (var i = 0; i < specsProducts.length; i++) {
        msg += (i + 1) + '. ' + specsProducts[i].name + '\n';
      }
      msg += '\nSay "product information [product name]"';
      return msg;
    }
    
    var listMsg = 'Which product do you want specifications for?\n\n';
    var cats = getCategories();
    for (var c = 0; c < cats.length; c++) {
      listMsg += cats[c].toUpperCase() + '\n';
      var catProds = findByCategory(cats[c]);
      for (var j = 0; j < catProds.length; j++) {
        listMsg += '  - ' + catProds[j].name + '\n';
      }
      listMsg += '\n';
    }
    listMsg += 'Say "product information [product name]" to see specs.';
    return listMsg;
  }
  
  if (lowerMsg.indexOf('tell me about') !== -1 || 
      lowerMsg.indexOf('details') !== -1 || 
      lowerMsg.indexOf('more info') !== -1 ||
      lowerMsg.indexOf('information about') !== -1 ||
      lowerMsg.indexOf('describe') !== -1) {
    
    var detailProducts = findProducts(message);
    
    if (detailProducts.length === 1) {
      return buildProductDetails(detailProducts[0]);
    }
    
    if (detailProducts.length > 1) {
      var dMsg = 'I found multiple products. Which one?\n\n';
      for (var d = 0; d < detailProducts.length; d++) {
        dMsg += (d + 1) + '. ' + detailProducts[d].name + ' - ' + formatPrice(detailProducts[d]) + '\n';
      }
      return dMsg;
    }
    
    return 'I couldn\'t find that product. Say "menu" to see our catalog.';
  }
  
  if (lowerMsg.indexOf('price') !== -1 || 
      lowerMsg.indexOf('cost') !== -1 || 
      lowerMsg.indexOf('how much') !== -1 ||
      lowerMsg.indexOf('pricing') !== -1) {
    
    var priceProducts = findProducts(message);
    
    if (priceProducts.length === 1) {
      var p = priceProducts[0];
      var priceMsg = p.name + '\n\n';
      priceMsg += 'Current Price: $' + p.price.toFixed(2) + '\n';
      if (p.discount > 0) {
        priceMsg += 'Original Price: $' + p.originalPrice.toFixed(2) + '\n';
        priceMsg += 'You Save: $' + (p.originalPrice - p.price).toFixed(2) + ' (' + p.discount + '% off)\n';
      }
      priceMsg += '\nRating: ' + p.rating + '/5 from ' + p.reviewCount + ' reviews\n';
      priceMsg += 'Stock: ' + p.stockCount + ' units available\n';
      priceMsg += '\nSay "product information ' + p.shortName + '" for full specs.';
      return priceMsg;
    }
    
    if (priceProducts.length > 1) {
      var multiPrice = 'Prices for those items:\n\n';
      for (var mp = 0; mp < priceProducts.length; mp++) {
        multiPrice += '  - ' + priceProducts[mp].name + ': ' + formatPrice(priceProducts[mp]) + '\n';
      }
      return multiPrice;
    }
    
    return buildAllPrices();
  }
  
  if (lowerMsg.indexOf('electronics') !== -1) {
    return buildCategoryList('electronics');
  }
  
  if (lowerMsg.indexOf('gaming') !== -1 || lowerMsg.indexOf('game') !== -1) {
    return buildCategoryList('gaming');
  }
  
  if (lowerMsg.indexOf('furniture') !== -1 || lowerMsg.indexOf('office') !== -1) {
    return buildCategoryList('furniture');
  }
  
  if (lowerMsg.indexOf('category') !== -1 || lowerMsg.indexOf('categories') !== -1 || lowerMsg.indexOf('browse') !== -1) {
    return buildAllCategories();
  }
  
  if (lowerMsg.indexOf('cheap') !== -1 || 
      lowerMsg.indexOf('budget') !== -1 || 
      lowerMsg.indexOf('affordable') !== -1 ||
      lowerMsg.indexOf('lowest') !== -1) {
    
    var sorted = products.slice().sort(function(a, b) { return a.price - b.price; });
    var cheapMsg = 'Most Affordable Options:\n\n';
    
    for (var ch = 0; ch < Math.min(5, sorted.length); ch++) {
      var cp = sorted[ch];
      cheapMsg += (ch + 1) + '. ' + cp.name + '\n';
      cheapMsg += '   ' + formatPrice(cp) + '\n';
      cheapMsg += '   ' + cp.description + '\n\n';
    }
    
    return cheapMsg;
  }
  
  if (lowerMsg.indexOf('best') !== -1 || 
      lowerMsg.indexOf('top') !== -1 || 
      lowerMsg.indexOf('recommended') !== -1 ||
      lowerMsg.indexOf('popular') !== -1 ||
      lowerMsg.indexOf('highest rated') !== -1) {
    
    var topRated = products.slice().sort(function(a, b) { return b.rating - a.rating; });
    var topMsg = 'Top Rated Products:\n\n';
    
    for (var tr = 0; tr < Math.min(5, topRated.length); tr++) {
      var tp = topRated[tr];
      topMsg += (tr + 1) + '. ' + tp.name + '\n';
      topMsg += '   Rating: ' + tp.rating + '/5 (' + tp.reviewCount + ' reviews)\n';
      topMsg += '   ' + formatPrice(tp) + '\n';
      topMsg += '   "' + tp.reviews[0].comment + '"\n\n';
    }
    
    return topMsg;
  }
  
  if (lowerMsg.indexOf('review') !== -1 || lowerMsg.indexOf('rating') !== -1) {
    var reviewProducts = findProducts(message);
    
    if (reviewProducts.length >= 1) {
      var rp = reviewProducts[0];
      var revMsg = 'Reviews for ' + rp.name + '\n\n';
      revMsg += 'Overall Rating: ' + rp.rating + '/5 (' + rp.reviewCount + ' reviews)\n\n';
      revMsg += 'Recent Reviews:\n\n';
      
      for (var rv = 0; rv < rp.reviews.length; rv++) {
        var review = rp.reviews[rv];
        revMsg += review.rating + '/5 stars\n';
        revMsg += '"' + review.comment + '"\n';
        revMsg += '- ' + review.user + '\n\n';
      }
      return revMsg;
    }
    
    var allRevMsg = 'Highest rated products:\n\n';
    var byRating = products.slice().sort(function(a, b) { return b.rating - a.rating; }).slice(0, 5);
    for (var ar = 0; ar < byRating.length; ar++) {
      allRevMsg += byRating[ar].rating + '/5 - ' + byRating[ar].name + ' (' + byRating[ar].reviewCount + ' reviews)\n';
    }
    allRevMsg += '\nAsk about a specific product to see its reviews.';
    return allRevMsg;
  }
  
  if (lowerMsg.indexOf('stock') !== -1 || lowerMsg.indexOf('available') !== -1 || lowerMsg.indexOf('availability') !== -1) {
    var stockProducts = findProducts(message);
    
    if (stockProducts.length >= 1) {
      var sp = stockProducts[0];
      var stockMsg = 'Stock Status: ' + sp.name + '\n\n';
      if (sp.inStock) {
        stockMsg += 'In Stock - ' + sp.stockCount + ' units available\n';
        if (sp.stockCount < 30) {
          stockMsg += 'Low stock - order soon!\n';
        }
      } else {
        stockMsg += 'Out of Stock\n';
        stockMsg += 'Expected restock: 1-2 weeks\n';
      }
      stockMsg += '\nShips within 1-2 business days.';
      return stockMsg;
    }
    
    var lowStockMsg = 'Stock Levels:\n\nLow Stock Items:\n';
    for (var ls = 0; ls < products.length; ls++) {
      if (products[ls].stockCount < 50) {
        lowStockMsg += '  - ' + products[ls].name + ': ' + products[ls].stockCount + ' left\n';
      }
    }
    lowStockMsg += '\nAll other items are well-stocked.';
    return lowStockMsg;
  }
  
  if (lowerMsg.indexOf('compare') !== -1 || lowerMsg.indexOf(' vs ') !== -1 || lowerMsg.indexOf('versus') !== -1) {
    var compareProducts = findProducts(message);
    
    if (compareProducts.length >= 2) {
      var compMsg = 'Product Comparison:\n\n';
      for (var cmp = 0; cmp < 2; cmp++) {
        var cp2 = compareProducts[cmp];
        compMsg += cp2.name + '\n';
        compMsg += '  Price: $' + cp2.price.toFixed(2) + '\n';
        compMsg += '  Rating: ' + cp2.rating + '/5 (' + cp2.reviewCount + ' reviews)\n';
        compMsg += '  Stock: ' + cp2.stockCount + ' available\n';
        compMsg += '  Top Feature: ' + cp2.features[0] + '\n\n';
      }
      return compMsg;
    }
    
    return 'To compare products, mention two items. Example: "compare keyboard vs mouse"';
  }
  
  if (lowerMsg.indexOf('buy') !== -1 || 
      lowerMsg.indexOf('order') !== -1 || 
      lowerMsg.indexOf('purchase') !== -1 ||
      lowerMsg.indexOf('add to cart') !== -1) {
    
    var buyProducts = findProducts(message);
    
    if (buyProducts.length >= 1) {
      var bp = buyProducts[0];
      var buyMsg = 'Order: ' + bp.name + '\n\n';
      buyMsg += 'Total: $' + bp.price.toFixed(2);
      if (bp.discount > 0) {
        buyMsg += ' (You save $' + (bp.originalPrice - bp.price).toFixed(2) + ')';
      }
      buyMsg += '\n\nIn stock and ready to ship!\n\n';
      buyMsg += 'What you\'ll receive:\n';
      for (var bx = 0; bx < bp.whatsInBox.length; bx++) {
        buyMsg += '  - ' + bp.whatsInBox[bx] + '\n';
      }
      buyMsg += '\nShipping: FREE 2-day shipping\n';
      buyMsg += 'Warranty: ' + bp.warranty + '\n\n';
      buyMsg += 'To complete your order:\n';
      buyMsg += '  Call: 1-800-VERBA-TECH\n';
      buyMsg += '  Visit: www.verbatech.com/checkout';
      return buyMsg;
    }
    
    return 'Which product would you like to order? Say "buy [product name]" or type "menu" to see options.';
  }
  
  if (lowerMsg.indexOf('warranty') !== -1 || lowerMsg.indexOf('return') !== -1 || lowerMsg.indexOf('refund') !== -1) {
    var warrantyProducts = findProducts(message);
    
    if (warrantyProducts.length >= 1) {
      var wp = warrantyProducts[0];
      var warMsg = 'Warranty & Returns: ' + wp.name + '\n\n';
      warMsg += 'Warranty: ' + wp.warranty + '\n';
      warMsg += 'Return Policy: ' + wp.returnPolicy + '\n\n';
      warMsg += 'Our Promise:\n';
      warMsg += '  - Free returns within 30 days\n';
      warMsg += '  - Full refund, no questions asked\n';
      warMsg += '  - Free return shipping label provided';
      return warMsg;
    }
    
    var genWarranty = 'Warranty & Return Policy\n\n';
    genWarranty += 'Warranties:\n';
    genWarranty += '  - Electronics: 1-2 years\n';
    genWarranty += '  - Gaming Gear: 2-3 years\n';
    genWarranty += '  - Furniture: 5-10 years\n\n';
    genWarranty += 'Returns:\n';
    genWarranty += '  - 30-day hassle-free returns\n';
    genWarranty += '  - Free return shipping\n';
    genWarranty += '  - Full refund or exchange';
    return genWarranty;
  }
  
  if (lowerMsg.indexOf('shipping') !== -1 || lowerMsg.indexOf('delivery') !== -1 || lowerMsg.indexOf('deliver') !== -1) {
    var shipMsg = 'Shipping Information\n\n';
    shipMsg += 'Shipping Options:\n';
    shipMsg += '  - Standard: 5-7 business days (FREE)\n';
    shipMsg += '  - Express: 2-3 business days ($9.99)\n';
    shipMsg += '  - Next Day: 1 business day ($19.99)\n\n';
    shipMsg += 'FREE 2-Day Shipping on orders over $100\n\n';
    shipMsg += 'We Ship To:\n';
    shipMsg += '  - All 50 US states\n';
    shipMsg += '  - Canada ($15 flat rate)\n';
    shipMsg += '  - International (rates vary)';
    return shipMsg;
  }
  
  if (lowerMsg.indexOf('deal') !== -1 || lowerMsg.indexOf('sale') !== -1 || lowerMsg.indexOf('discount') !== -1) {
    var byDiscount = products.slice().sort(function(a, b) { return b.discount - a.discount; }).slice(0, 5);
    var dealMsg = 'Today\'s Best Deals:\n\n';
    
    for (var dl = 0; dl < byDiscount.length; dl++) {
      var dp = byDiscount[dl];
      dealMsg += (dl + 1) + '. ' + dp.name + '\n';
      dealMsg += '   Was: $' + dp.originalPrice.toFixed(2) + ' Now: $' + dp.price.toFixed(2) + '\n';
      dealMsg += '   Save $' + (dp.originalPrice - dp.price).toFixed(2) + ' (' + dp.discount + '% off)\n\n';
    }
    
    dealMsg += 'Use code WELCOME10 for an extra 10% off your first order!';
    return dealMsg;
  }
  
  var directMatch = findProducts(message);
  if (directMatch.length === 1) {
    return buildProductDetails(directMatch[0]);
  }
  if (directMatch.length > 1) {
    var matchMsg = 'I found these products:\n\n';
    for (var dm = 0; dm < directMatch.length; dm++) {
      matchMsg += (dm + 1) + '. ' + directMatch[dm].name + '\n';
      matchMsg += '   ' + formatPrice(directMatch[dm]) + '\n';
      matchMsg += '   ' + directMatch[dm].description + '\n\n';
    }
    matchMsg += 'Which one would you like to know more about?';
    return matchMsg;
  }
  
  if (lowerMsg.indexOf('help') !== -1 || lowerMsg.indexOf('support') !== -1) {
    var helpMsg = 'I can help you with:\n\n';
    helpMsg += 'Product Info:\n';
    helpMsg += '  - "product information [product]" - see specs\n';
    helpMsg += '  - "price of [product]" - see pricing\n';
    helpMsg += '  - "reviews for [product]" - see customer feedback\n\n';
    helpMsg += 'Browse:\n';
    helpMsg += '  - "menu" - see all products\n';
    helpMsg += '  - "show me electronics/gaming/furniture"\n';
    helpMsg += '  - "cheapest" or "best rated"\n\n';
    helpMsg += 'Shopping:\n';
    helpMsg += '  - "buy [product]" - order info\n';
    helpMsg += '  - "compare X vs Y" - compare products\n';
    helpMsg += '  - "shipping" or "warranty" - policies';
    return helpMsg;
  }
  
  if (lowerMsg.indexOf('how are you') !== -1) {
    return 'I\'m doing well, thanks for asking! How can I help you today? Say "menu" to see our products.';
  }
  
  if (lowerMsg.indexOf('thank') !== -1) {
    return 'You\'re welcome! Is there anything else I can help you with?';
  }
  
  if (lowerMsg.indexOf('bye') !== -1 || lowerMsg.indexOf('goodbye') !== -1) {
    return 'Thanks for visiting Verba Tech Store! Come back anytime.\n\nNeed help? Call 1-800-VERBA-TECH';
  }
  
  if (lowerMsg.indexOf('contact') !== -1 || lowerMsg.indexOf('phone') !== -1 || lowerMsg.indexOf('email') !== -1) {
    var contactMsg = 'Contact Us:\n\n';
    contactMsg += 'Customer Support:\n';
    contactMsg += '  Email: support@verbatech.com\n';
    contactMsg += '  Phone: 1-800-VERBA-TECH\n';
    contactMsg += '  Hours: Mon-Fri 9AM-9PM EST\n\n';
    contactMsg += 'Or just ask me - I can help with most questions!';
    return contactMsg;
  }
  
  var defaultMsg = 'I\'m not sure I understood that. Try asking about:\n\n';
  defaultMsg += '  - "menu" - see all products\n';
  defaultMsg += '  - "product information [product]" - see specs\n';
  defaultMsg += '  - "price of [product]" - see pricing\n';
  defaultMsg += '  - "show me electronics/gaming/furniture" - browse categories\n';
  defaultMsg += '  - "help" - see all options';
  return defaultMsg;
}


function getTypingDelay() {
  return Math.floor(Math.random() * 1000) + 400;
}

app.get('/api/welcome', function(req, res) {
  res.json({
    id: 'welcome',
    message: buildWelcomeMessage(),
    timestamp: new Date().toISOString()
  });
});

app.post('/api/chat', function(req, res) {
  var message = req.body.message;
  
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }
  
  setTimeout(function() {
    res.json({
      id: Date.now().toString(),
      message: generateResponse(message),
      timestamp: new Date().toISOString()
    });
  }, getTypingDelay());
});

app.get('/api/products', function(req, res) {
  res.json({ products: products });
});

app.get('/api/products/:id', function(req, res) {
  var id = parseInt(req.params.id);
  var product = null;
  
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      product = products[i];
      break;
    }
  }
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.get('/api/categories', function(req, res) {
  res.json({ categories: getCategories() });
});

app.get('/api/health', function(req, res) {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, function() {
  console.log('Server running on http://localhost:' + PORT);
  console.log('Chat endpoint: http://localhost:' + PORT + '/api/chat');
  console.log('Products: http://localhost:' + PORT + '/api/products');
});
