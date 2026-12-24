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
// temp and rain = ideal values, demand = 0 to 100, price = base ₹/quintal
const CROPS = [
  {name:"Paddy",temp:28,rain:1200,demand:80,price:2350},
  {name:"Maize",temp:27,rain:700,demand:75,price:2200},
  {name:"Cotton",temp:29,rain:800,demand:78,price:7400},
  {name:"Red gram",temp:28,rain:650,demand:88,price:7800},
  {name:"Groundnut",temp:28,rain:600,demand:72,price:6600},
  {name:"Wheat",temp:21,rain:500,demand:82,price:2500},
  {name:"Turmeric",temp:27,rain:1100,demand:70,price:12500}
];
const ITEM_IMAGE_BASE = "../../product-images/";
const ITEMS = [
  {name:"Tractor",brand:"Mahindra",brands:["Mahindra","Swaraj","John Deere","Sonalika","Massey Ferguson","TAFE","Kubota"],specialization:"Utility tractors for ploughing, haulage and everyday field work; compare horsepower and implements.",image:"tractor.svg",rent:900,unit:"hour",buy:650000},
  {name:"Rotavator",brand:"Shaktiman",brands:["Shaktiman","Fieldking","Mahindra","Sonalika","Dasmesh"],specialization:"Tractor-mounted soil implement for seedbed preparation and residue mixing; check tractor compatibility.",image:"rotavator.svg",rent:700,unit:"hour",buy:120000},
  {name:"Harvester",brand:"John Deere",brands:["John Deere","CLAAS","New Holland","Kubota","Mahindra"],specialization:"Combine harvesting for grain crops; confirm crop, header and field compatibility.",image:"harvester.svg",rent:2500,unit:"hour",buy:2200000},
  {name:"Sprayer",brand:"KisanKraft",brands:["KisanKraft","ASPEE","Neptune","STIHL","Jacto"],specialization:"Portable spraying for crop-protection or nutrient solutions; choose capacity and type for your plot.",image:"sprayer.svg",rent:300,unit:"day",buy:4500},
  {name:"Urea (45 kg bag)",brand:"IFFCO",brands:["IFFCO","KRIBHCO","National Fertilizers Limited (NFL)","Rashtriya Chemicals and Fertilizers (RCF)","Chambal Fertilisers"],specialization:"Nitrogen fertilizer; check the bag label and follow soil-test and crop-specific recommendations.",image:"urea.svg",buy:267},
  {name:"DAP (50 kg bag)",brand:"IFFCO",brands:["IFFCO","KRIBHCO","National Fertilizers Limited (NFL)","Rashtriya Chemicals and Fertilizers (RCF)","Chambal Fertilisers"],specialization:"Nitrogen and phosphorus fertilizer; verify grade on the label and follow soil-test advice.",image:"dap.svg",buy:1350},
  {name:"Vermicompost (50 kg)",brand:"TrustBasket",brands:["TrustBasket","Ugaoo","IFFCO","Local certified producer"],specialization:"Organic soil amendment that adds organic matter; nutrient content varies by product and batch.",image:"vermicompost.svg",buy:450}
];
const SCHEMES = [
  {name:"PM-KISAN",tag:"income support",text:"₹6,000 a year in three instalments to eligible landholding farmer families.",url:"https://pmkisan.gov.in"},
  {name:"PM Fasal Bima Yojana",tag:"crop insurance",text:"Insurance against specified crop losses. Voluntary for farmers and states.",url:"https://pmfby.gov.in"},
  {name:"Kisan Credit Card",tag:"loan credit",text:"Affordable credit for crop and working capital needs through banks.",url:"https://www.myscheme.gov.in"},
  {name:"SMAM",tag:"machinery subsidy",text:"Subsidies for buying farm machinery.",url:"https://agrimachinery.nic.in"},
  {name:"PM Krishi Sinchayee Yojana",tag:"irrigation water",text:"Support for irrigation and efficient water use.",url:"https://pmksy.gov.in"}
];
