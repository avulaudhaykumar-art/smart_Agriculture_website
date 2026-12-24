// Sample data. Later the backend (Java + DBMS) will supply this.
// past = last 3 seasons of [avg temp °C, rain mm]
const DISTRICTS = {
  Hyderabad:{past:[[28,780],[29,850],[28,920]], factor:1.04},
  Warangal:{past:[[29,900],[28,1050],[29,980]], factor:1.00},
  Nizamabad:{past:[[28,950],[29,1000],[28,1100]], factor:1.02},
  Guntur:{past:[[30,820],[29,880],[30,860]], factor:0.99},
  Nashik:{past:[[26,650],[27,700],[26,720]], factor:1.03},
  Ludhiana:{past:[[24,600],[25,680],[24,640]], factor:0.98}
};
// Illustrative market multipliers only; these are not current mandi prices.
const MARKET_PLACES = [
  {name:"Bowenpally, Hyderabad",factor:1.04},
  {name:"Warangal APMC",factor:1.00},
  {name:"Nizamabad APMC",factor:1.02},
  {name:"Karimnagar APMC",factor:1.01},
  {name:"Khammam APMC",factor:1.00},
  {name:"Guntur Mirchi Yard",factor:1.03},
  {name:"Vijayawada APMC",factor:1.01},
  {name:"Kurnool APMC",factor:0.99},
  {name:"Anantapur APMC",factor:0.98},
  {name:"Nashik APMC",factor:1.05},
  {name:"Lasalgaon Onion Market",factor:1.06},
  {name:"Pune Market Yard",factor:1.04},
  {name:"Nagpur APMC",factor:1.02},
  {name:"Indore Mandi",factor:1.03},
  {name:"Ludhiana Mandi",factor:1.01},
  {name:"Jaipur Muhana Mandi",factor:1.00},
  {name:"Azadpur Mandi, Delhi",factor:1.07},
  {name:"Kota Mandi",factor:0.99}
];
// temp and rain = ideal values, demand = 0 to 100, price = base ₹/quintal
const CROPS = [
  {name:"Paddy",temp:28,rain:1200,demand:80,price:2350},
  {name:"Maize",temp:27,rain:700,demand:75,price:2200},
  {name:"Cotton",temp:29,rain:800,demand:78,price:7400},
  {name:"Red gram",temp:28,rain:650,demand:88,price:7800},
  {name:"Groundnut",temp:28,rain:600,demand:72,price:6600},
  {name:"Wheat",temp:21,rain:500,demand:82,price:2500},
  {name:"Turmeric",temp:27,rain:1100,demand:70,price:12500},
  {name:"Soybean",temp:26,rain:750,demand:79,price:4600},
  {name:"Chickpea (Bengal gram)",temp:22,rain:450,demand:82,price:5600},
  {name:"Green gram (Moong)",temp:28,rain:550,demand:76,price:8000},
  {name:"Black gram (Urad)",temp:28,rain:700,demand:77,price:7200},
  {name:"Sorghum (Jowar)",temp:27,rain:550,demand:70,price:3200},
  {name:"Pearl millet (Bajra)",temp:29,rain:450,demand:73,price:2600},
  {name:"Barley",temp:20,rain:450,demand:67,price:2300},
  {name:"Mustard",temp:20,rain:450,demand:75,price:5700},
  {name:"Sunflower seed",temp:26,rain:600,demand:68,price:6500},
  {name:"Sesame",temp:28,rain:500,demand:70,price:11500},
  {name:"Onion",temp:24,rain:650,demand:85,price:2200},
  {name:"Potato",temp:20,rain:600,demand:84,price:1800},
  {name:"Tomato",temp:24,rain:700,demand:86,price:2000},
  {name:"Chilli",temp:27,rain:800,demand:80,price:12000}
];
const ITEMS = [
  {name:"Tractor",brand:"Mahindra",brands:["Mahindra","Swaraj","John Deere","Sonalika","Massey Ferguson","TAFE","Kubota"],specialization:"Utility tractors for ploughing, haulage and everyday field work; compare horsepower and implements.",image:"https://upload.wikimedia.org/wikipedia/commons/b/bb/Tractor_John_Deere_6320_with_front_and_rear_mower_cutting_grass.jpg",imageAlt:"John Deere tractor working in a field",photoCredit:"Petar Milošević · CC BY-SA 4.0",photoUrl:"https://commons.wikimedia.org/wiki/File:Tractor_John_Deere_6320_with_front_and_rear_mower_cutting_grass.jpg",rent:900,unit:"hour",buy:650000},
  {name:"Rotavator",brand:"Shaktiman",brands:["Shaktiman","Fieldking","Mahindra","Sonalika","Dasmesh"],specialization:"Tractor-mounted soil implement for seedbed preparation and residue mixing; check tractor compatibility.",image:"https://upload.wikimedia.org/wikipedia/commons/3/33/Kuhn_EL201_-_rotavator_at_Bernard_Saunders_WD_2008_-_IMG_4072.jpg",imageAlt:"Rotavator agricultural soil implement",photoCredit:"BulldozerD11 · CC BY-SA 3.0",photoUrl:"https://commons.wikimedia.org/wiki/File:Kuhn_EL201_-_rotavator_at_Bernard_Saunders_WD_2008_-_IMG_4072.jpg",rent:700,unit:"hour",buy:120000},
  {name:"Harvester",brand:"John Deere",brands:["John Deere","CLAAS","New Holland","Kubota","Mahindra"],specialization:"Combine harvesting for grain crops; confirm crop, header and field compatibility.",image:"https://upload.wikimedia.org/wikipedia/commons/1/16/Combine_harvester_harvesting_paddy_in_an_agricultural_field_in_Raichur%2C_Karnataka%2C_India.jpg",imageAlt:"Combine harvester harvesting paddy in Karnataka, India",photoCredit:"Nanditha Gogate, WELL Labs · CC BY-SA 4.0",photoUrl:"https://commons.wikimedia.org/wiki/File:Combine_harvester_harvesting_paddy_in_an_agricultural_field_in_Raichur,_Karnataka,_India.jpg",rent:2500,unit:"hour",buy:2200000},
  {name:"Sprayer",brand:"KisanKraft",brands:["KisanKraft","ASPEE","Neptune","STIHL","Jacto"],specialization:"Portable spraying for crop-protection or nutrient solutions; choose capacity and type for your plot.",image:"https://upload.wikimedia.org/wikipedia/commons/8/89/Knapsack_sprayer.jpg",imageAlt:"Agricultural knapsack sprayer",photoCredit:"Safapalanadan94 · CC BY-SA 4.0",photoUrl:"https://commons.wikimedia.org/wiki/File:Knapsack_sprayer.jpg",rent:300,unit:"day",buy:4500},
  {name:"Urea (45 kg bag)",brand:"IFFCO",brands:["IFFCO","KRIBHCO","National Fertilizers Limited (NFL)","Rashtriya Chemicals and Fertilizers (RCF)","Chambal Fertilisers"],specialization:"Nitrogen fertilizer; check the bag label and follow soil-test and crop-specific recommendations.",image:"https://upload.wikimedia.org/wikipedia/commons/c/c9/A_bag_of_Astv_fertilizer.jpg",imageAlt:"Bag of fertilizer",photoCredit:"Vee Satayamas · CC BY 4.0",photoUrl:"https://commons.wikimedia.org/wiki/File:A_bag_of_Astv_fertilizer.jpg",buy:267},
  {name:"DAP (50 kg bag)",brand:"IFFCO",brands:["IFFCO","KRIBHCO","National Fertilizers Limited (NFL)","Rashtriya Chemicals and Fertilizers (RCF)","Chambal Fertilisers"],specialization:"Nitrogen and phosphorus fertilizer; verify grade on the label and follow soil-test advice.",image:"https://upload.wikimedia.org/wikipedia/commons/2/25/Bags_of_Fertiliser_-_geograph.org.uk_-_783721.jpg",imageAlt:"Agricultural fertilizer bags",photoCredit:"Steve Partridge · CC BY-SA 2.0",photoUrl:"https://commons.wikimedia.org/wiki/File:Bags_of_Fertiliser_-_geograph.org.uk_-_783721.jpg",buy:1350},
  {name:"Vermicompost (50 kg)",brand:"TrustBasket",brands:["TrustBasket","Ugaoo","IFFCO","Local certified producer"],specialization:"Organic soil amendment that adds organic matter; nutrient content varies by product and batch.",image:"https://upload.wikimedia.org/wikipedia/commons/0/06/EcoDust_Vermicompost_unit.webp",imageAlt:"Vermicompost product and production unit",photoCredit:"Ecodustvermi · CC BY-SA 4.0",photoUrl:"https://commons.wikimedia.org/wiki/File:EcoDust_Vermicompost_unit.webp",buy:450}
];
const SCHEMES = [
  {name:"PM-KISAN",tag:"income support",text:"₹6,000 a year in three instalments to eligible landholding farmer families.",url:"https://pmkisan.gov.in"},
  {name:"PM Fasal Bima Yojana",tag:"crop insurance",text:"Insurance against specified crop losses. Voluntary for farmers and states.",url:"https://pmfby.gov.in"},
  {name:"Kisan Credit Card",tag:"loan credit",text:"Affordable credit for crop and working capital needs through banks.",url:"https://www.myscheme.gov.in"},
  {name:"SMAM",tag:"machinery subsidy",text:"Subsidies for buying farm machinery.",url:"https://agrimachinery.nic.in"},
  {name:"PM Krishi Sinchayee Yojana",tag:"irrigation water",text:"Support for irrigation and efficient water use.",url:"https://pmksy.gov.in"}
];
