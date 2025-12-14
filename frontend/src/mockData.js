export const companyData = {
  name: "J.K Powder Coating",
  location: "Faridabad, Haryana",
  gst: "06AQTPD5970F1ZL",
  rating: 3.0,
  reviewCount: 3,
  yearsInBusiness: 10,
  established: 2010,
  natureOfBusiness: "Manufacturer",
  legalStatus: "Proprietorship",
  annualTurnover: "0 - 40 L",
  gstDate: "30-12-2017",
  employees: "Upto 10 People"
};

export const services = [
  {
    id: 1,
    category: "Colored Anodizing Services",
    items: [
      {
        id: "25744465173",
        name: "Champion Aluminum Anodizing Service",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/UE/TN/SE/17553766/yellow-aluminium-anodizing-service-500x500.jpg"
      },
      {
        id: "25744448291",
        name: "Black Aluminium Anodizing Service",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/HZ/MG/DI/17553766/black-aluminium-anodizing-service-500x500.jpg"
      },
      {
        id: "19413841630",
        name: "Silver Aluminium Anodizing Service",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/PJ/SU/BL/17553766/silver-aluminium-anodizing-service-500x500.jpg"
      }
    ]
  },
  {
    id: 2,
    category: "Anodizing Services",
    items: [
      {
        id: "2855115426497",
        name: "Aluminium Anodizing Services",
        image: "https://5.imimg.com/data5/SELLER/Default/2024/10/457912322/HA/RL/ZL/17553766/aluminium-bowl-500x500.jpeg"
      },
      {
        id: "25744503448",
        name: "Aluminium Anodising Service",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/VJ/ZF/CL/17553766/aluminium-powder-coating-service-500x500.jpg"
      }
    ]
  },
  {
    id: 3,
    category: "Electro-color Anodizing Services",
    items: [
      {
        id: "25811885988",
        name: "Industrial Anodizing Services",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/WB/MM/QX/17553766/silver-electro-color-anodizing-service-500x500.jpg"
      },
      {
        id: "25786675133",
        name: "Electro-Color Anodizing Service",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/TH/OL/ZW/17553766/gold-electro-color-anodizing-service-500x500.jpg"
      },
      {
        id: "23006305262",
        name: "Black Electro-Color Anodizing Service",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/5/RA/UG/HX/17553766/black-electro-color-anodizing-service-500x500.jpg"
      }
    ]
  }
];

export const allProducts = [
  {
    id: "2855115426497",
    name: "Aluminium Anodizing Services",
    image: "https://5.imimg.com/data5/SELLER/Default/2024/10/457912322/HA/RL/ZL/17553766/aluminium-bowl-500x500.jpeg",
    category: "Anodizing Services"
  },
  {
    id: "25811885988",
    name: "Industrial Anodizing Services",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/WB/MM/QX/17553766/silver-electro-color-anodizing-service-500x500.jpg",
    category: "Electro-color Anodizing Services"
  },
  {
    id: "25744465173",
    name: "Champion Aluminum Anodizing Service",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/UE/TN/SE/17553766/yellow-aluminium-anodizing-service-500x500.jpg",
    category: "Colored Anodizing Services"
  },
  {
    id: "25744503448",
    name: "Aluminium Anodising Service",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/VJ/ZF/CL/17553766/aluminium-powder-coating-service-500x500.jpg",
    category: "Anodizing Services"
  },
  {
    id: "25786675133",
    name: "Electro-Color Anodizing Service",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/TH/OL/ZW/17553766/gold-electro-color-anodizing-service-500x500.jpg",
    category: "Electro-color Anodizing Services"
  },
  {
    id: "25744448291",
    name: "Black Aluminium Anodizing Service",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/HZ/MG/DI/17553766/black-aluminium-anodizing-service-500x500.jpg",
    category: "Colored Anodizing Services"
  },
  {
    id: "23006305262",
    name: "Black Electro-Color Anodizing Service",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/RA/UG/HX/17553766/black-electro-color-anodizing-service-500x500.jpg",
    category: "Electro-color Anodizing Services"
  },
  {
    id: "19413841630",
    name: "Silver Aluminium Anodizing Service",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/5/PJ/SU/BL/17553766/silver-aluminium-anodizing-service-500x500.jpg",
    category: "Colored Anodizing Services"
  }
];

export const navigationLinks = [
  { id: 1, name: "Home", path: "/" },
  {
    id: 2,
    name: "Our Services",
    path: "/services",
    submenu: [
      {
        name: "Colored Anodizing Services",
        items: [
          "Champion Aluminum Anodizing Service",
          "Black Aluminium Anodizing Service",
          "Silver Aluminium Anodizing Service"
        ]
      },
      {
        name: "Anodizing Services",
        items: [
          "Aluminium Anodizing Services",
          "Aluminium Anodising Service"
        ]
      },
      {
        name: "Electro-color Anodizing Services",
        items: [
          "Industrial Anodizing Services",
          "Electro-Color Anodizing Service",
          "Black Electro-Color Anodizing Service"
        ]
      }
    ]
  },
  { id: 3, name: "About Us", path: "/about" },
  { id: 4, name: "Testimonial", path: "/testimonial" },
  { id: 5, name: "Photos", path: "/photos" },
  { id: 6, name: "Contact Us", path: "/contact" }
];
