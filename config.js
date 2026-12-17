/* =====================================================================
   إعدادات موقع مطعم الصاج — أنشأها استوديو رانيا
   كل ما يخص العميل هنا: الأسماء، الأرقام، الروابط، الألوان، المنتجات، الأسعار، النصوص
   items = القطع (price بالشيكل، weight بالغرام، weights = خيارات وزن يدوية)
   looks = الإطلالات، categories = الأصناف، sections = الأقسام الإضافية، text = تعديل نصوص الموقع
   لتعديل الموقع لاحقاً: استوردي ملف zip هذا في الاستوديو
   ===================================================================== */
window.SITE = {
  "type": "rest",
  "brand": {
    "ar": "مطعم الصاج",
    "en": "Al Saj Restaurant",
    "latin": "ALSAJ RESTAURANT"
  },
  "logo": "assets/img/u-02ckr5n1s.png",
  "year": "2026",
  "cur": "₪",
  "colors": {
    "light": {
      "bg": "#fbf6ef",
      "bg2": "#f3e7d8",
      "card": "#ffffff",
      "ink": "#2a1d15",
      "mut": "#7d6a5c",
      "gold": "#c2502e",
      "gold2": "#8e3519",
      "line": "#ecdcc8",
      "dark": "#2a1d15"
    },
    "dark": {
      "bg": "#17120f",
      "bg2": "#221a15",
      "card": "#2a211b",
      "ink": "#f6ece1",
      "mut": "#b9a796",
      "gold": "#e8794f",
      "gold2": "#c2502e",
      "line": "#3b2f27",
      "dark": "#0f0b09"
    }
  },
  "brandClr": {
    "all": {
      "light": "",
      "dark": ""
    }
  },
  "fonts": {},
  "whatsapp": [
    "970597213372",
    ""
  ],
  "whatsappShow": [
    "0597213372",
    ""
  ],
  "socials": [],
  "address": {
    "ar": "غزة، الرمال، شارع عمر المختار",
    "en": "Gaza, Al-Rimal, Omar Al-Mukhtar St."
  },
  "mapUrl": "",
  "hours": {
    "from": "11:00",
    "to": "23:30",
    "dayFrom": {
      "ar": "السبت",
      "en": "Saturday"
    },
    "dayTo": {
      "ar": "الخميس",
      "en": "Thursday"
    }
  },
  "quickHide": [],
  "storeImg": "assets/rest/p/store.webp",
  "hero": {
    "img": "assets/rest/p/mashab.webp",
    "more": [
      {
        "img": "assets/img/u-lwya7i9ni.jpg",
        "title": {
          "ar": "قهوتك تُحضَّر بحب",
          "en": "Your Coffee Is Made with Love"
        },
        "sub": {
          "ar": "استمتع بمشروبك بأجواء الهدوء",
          "en": "Enjoy Your Drink in a Calm Atmosphere"
        }
      }
    ]
  },
  "categories": [
    {
      "key": "shawarma",
      "ar": "شاورما وصاج",
      "en": "Shawarma & saj",
      "icon": "grill"
    },
    {
      "key": "pizza",
      "ar": "بيتزا",
      "en": "Pizza",
      "icon": "pizza"
    },
    {
      "key": "burger",
      "ar": "برجر وساندويشات",
      "en": "Burgers & sandwiches",
      "icon": "burger"
    },
    {
      "key": "meals",
      "ar": "وجبات",
      "en": "Meals",
      "icon": "soup"
    },
    {
      "key": "offers",
      "ar": "العروض",
      "en": "Offers",
      "icon": "star"
    },
    {
      "key": "hot",
      "ar": "مشروبات ساخنة",
      "en": "Hot drinks",
      "icon": "coffee"
    },
    {
      "key": "cold",
      "ar": "مشروبات باردة",
      "en": "Cold drinks",
      "icon": "drink"
    },
    {
      "key": "dessert",
      "ar": "حلويات",
      "en": "Desserts",
      "icon": "dessert"
    }
  ],
  "items": [
    {
      "id": "s1",
      "cat": "shawarma",
      "ar": "شاورما سوري",
      "en": "Syrian shawarma",
      "descAr": "شاورما دجاج بخبز الصاج مع سلطة مايونيز ومخلل",
      "descEn": "Chicken shawarma in saj bread with mayo slaw and pickles",
      "price": 25,
      "imgs": [
        "assets/rest/p/shawarma-1.webp",
        "assets/rest/p/shawarma-2.webp",
        "assets/rest/p/shawarma-3.webp"
      ],
      "tags": [
        "best"
      ],
      "home": true,
      "avail": true,
      "sizes": [],
      "adds": [
        "x1",
        "x2"
      ]
    },
    {
      "id": "s2",
      "cat": "shawarma",
      "ar": "أساور شاورما",
      "en": "Shawarma bracelets",
      "descAr": "لفائف شاورما مقرمشة مقطّعة",
      "descEn": "Crispy sliced shawarma rolls",
      "price": 28,
      "imgs": [
        "assets/rest/p/asawer-1.webp",
        "assets/rest/p/asawer-2.webp"
      ],
      "tags": [
        "new"
      ],
      "avail": true,
      "video": "https://drive.google.com/file/d/1SA2OQEXl-S4gALupRzT9RYAKWlDaCYqE/view?usp=sharing",
      "ingr": [
        {
          "ar": "",
          "en": ""
        }
      ]
    },
    {
      "id": "s3",
      "cat": "shawarma",
      "ar": "صفيحة شاورما",
      "en": "Shawarma sfiha",
      "descAr": "صفيحة بالشاورما والجبنة مع سلطة",
      "descEn": "Shawarma and cheese sfiha with salad",
      "price": 30,
      "imgs": [
        "assets/rest/p/sfiha.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "s4",
      "cat": "shawarma",
      "ar": "كرسبي صاج",
      "en": "Crispy saj",
      "descAr": "دجاج كرسبي بخبز الصاج",
      "descEn": "Crispy chicken in saj bread",
      "price": 25,
      "imgs": [
        "assets/rest/p/crispy.webp"
      ],
      "tags": [
        "best"
      ],
      "avail": true
    },
    {
      "id": "s5",
      "cat": "shawarma",
      "ar": "سمبوسك الصاج",
      "en": "Saj sambousek",
      "descAr": "سمبوسك مقرمش بحشوة الدجاج",
      "descEn": "Crispy chicken sambousek",
      "price": 20,
      "imgs": [
        "assets/rest/p/sambousek.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "s6",
      "cat": "shawarma",
      "ar": "مسحب بالجبنة",
      "en": "Cheesy musahhab",
      "descAr": "دجاج مشوي على الخبز بجبنة ذائبة مع بطاطا متبلة",
      "descEn": "Grilled chicken on bread with melted cheese and spiced fries",
      "price": 35,
      "imgs": [
        "assets/rest/p/mashab.webp"
      ],
      "tags": [
        "new"
      ],
      "home": true,
      "avail": true
    },
    {
      "id": "p1",
      "cat": "pizza",
      "ar": "تشكن بيتزا",
      "en": "Chicken pizza",
      "descAr": "بيتزا بقطع الدجاج والجبنة",
      "descEn": "Pizza with chicken and cheese",
      "price": 25,
      "imgs": [
        "assets/rest/p/chpizza-2.webp"
      ],
      "tags": [
        "best"
      ],
      "home": true,
      "avail": true,
      "adds": [
        "x9",
        "x5",
        "x6",
        "x2",
        "x1",
        "x10",
        "x11"
      ],
      "sizes": [
        {
          "ar": "العادية",
          "en": "Regular",
          "price": 25
        },
        {
          "ar": "الصاروخ",
          "en": "The Missile",
          "price": 35
        }
      ],
      "ingr": [
        {
          "ar": "جبنة موزوريلا",
          "en": "Mozzarella Cheese"
        },
        {
          "ar": "زيتون أسود",
          "en": "Black Olives"
        },
        {
          "ar": "شطة",
          "en": "Chili"
        },
        {
          "ar": "زعتر اريجانو",
          "en": "Thyme Oregano"
        }
      ],
      "groups": [
        {
          "ar": "الثلج",
          "en": "Ice",
          "type": "one",
          "req": true,
          "opts": [
            {
              "ar": "ثلج عادي",
              "en": "Normal ice",
              "price": 0
            },
            {
              "ar": "ثلج خفيف",
              "en": "Light ice",
              "price": 0
            },
            {
              "ar": "بدون ثلج",
              "en": "No ice",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p2",
      "cat": "pizza",
      "ar": "بيتزا خضار",
      "en": "Veggie pizza",
      "descAr": "فلفل، فطر، زيتون وذرة",
      "descEn": "Peppers, mushrooms, olives and corn",
      "price": 30,
      "imgs": [
        "assets/rest/p/veg-pizza.webp"
      ],
      "tags": [
        "veg"
      ],
      "avail": true,
      "sizes": [
        {
          "ar": "صغير",
          "en": "Small",
          "price": 10
        },
        {
          "ar": "وسط",
          "en": "Middle",
          "price": 12
        },
        {
          "ar": "كبير",
          "en": "Big",
          "price": 15
        }
      ],
      "ingr": [
        {
          "ar": "زيتون أسود",
          "en": "Black Olives"
        },
        {
          "ar": "بصل",
          "en": "Onion"
        },
        {
          "ar": "فلفل أخضر",
          "en": "Green Pepper"
        },
        {
          "ar": "جبنة موزوريلا",
          "en": "Mozzarella Cheese"
        },
        {
          "ar": "جبنة جريتس",
          "en": "Grits Cheese"
        }
      ],
      "adds": [
        "x9",
        "x5",
        "x6",
        "x2",
        "x1",
        "x10",
        "x11"
      ]
    },
    {
      "id": "b1",
      "cat": "burger",
      "ar": "بيف برجر",
      "en": "Beef burger",
      "descAr": "برجر لحم بقري مع جبنة وخضار",
      "descEn": "Beef burger with cheese and veggies",
      "price": 28,
      "imgs": [
        "assets/rest/p/beef-burger.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "b2",
      "cat": "burger",
      "ar": "برجر كلاسيك",
      "en": "Classic burger",
      "descAr": "برجر بالخس والبندورة والصوص",
      "descEn": "Burger with lettuce, tomato and sauce",
      "price": 25,
      "imgs": [
        "assets/rest/p/classic-burger.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "b3",
      "cat": "burger",
      "ar": "ساندويش زنجر",
      "en": "Zinger sandwich",
      "descAr": "صدر دجاج حار مقرمش",
      "descEn": "Spicy crispy chicken breast",
      "price": 30,
      "imgs": [
        "assets/rest/p/zinger.webp"
      ],
      "tags": [
        "spicy"
      ],
      "avail": true
    },
    {
      "id": "b4",
      "cat": "burger",
      "ar": "تشكن راب",
      "en": "Chicken wrap",
      "descAr": "دجاج مع خضار وصوص ملفوف بالتورتيلا",
      "descEn": "Chicken, veggies and sauce in a tortilla",
      "price": 22,
      "imgs": [
        "assets/rest/p/wrap.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "b5",
      "cat": "burger",
      "ar": "فليه تركي",
      "en": "Turkish fillet",
      "descAr": "فليه دجاج تركي بالصوص",
      "descEn": "Turkish-style chicken fillet with sauce",
      "price": 30,
      "imgs": [
        "assets/rest/p/fillet.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "c1",
      "cat": "meals",
      "ar": "اسكالوبيني دجاج",
      "en": "Chicken scallopini",
      "descAr": "صدر دجاج بصوص الكريمة مع بطاطا",
      "descEn": "Chicken breast in cream sauce with fries",
      "price": 35,
      "imgs": [
        "assets/rest/p/scallopini-1.webp",
        "assets/rest/p/scallopini-2.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "c2",
      "cat": "meals",
      "ar": "دجاج بالذرة",
      "en": "Chicken with corn",
      "descAr": "دجاج وذرة وجبنة في خبز مخبوز مع بطاطا",
      "descEn": "Chicken, corn and cheese baked in bread with fries",
      "price": 30,
      "imgs": [
        "assets/rest/p/corn-chicken-1.webp",
        "assets/rest/p/chpizza-2.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "o1",
      "cat": "offers",
      "ar": "وجبة 3×1",
      "en": "3-in-1 meal",
      "descAr": "لاروزا بالجبنة، سمبوسك الصاج وشاورما سوري مع بطاطا وسلطة مايونيز ومخلل",
      "descEn": "Cheese larosa, saj sambousek and Syrian shawarma with fries, mayo slaw and pickles",
      "price": 45,
      "imgs": [
        "assets/rest/p/meal3-1.webp",
        "assets/rest/p/meal3-2.webp",
        "assets/rest/p/meal3-3.webp",
        "assets/rest/p/meal3-4.webp"
      ],
      "tags": [
        "best"
      ],
      "home": true,
      "avail": true
    },
    {
      "id": "o2",
      "cat": "offers",
      "ar": "عرض الـ25 ₪",
      "en": "The 25 ₪ deal",
      "descAr": "اختر صنفك بسعر واحد",
      "descEn": "Pick your item at one price",
      "price": 25,
      "imgs": [
        "assets/rest/p/offer25.webp"
      ],
      "tags": [],
      "avail": true,
      "groups": [
        {
          "ar": "اختر الصنف",
          "en": "Pick your item",
          "type": "one",
          "req": true,
          "opts": [
            {
              "ar": "تشكن بيتزا",
              "en": "Chicken pizza",
              "price": 0
            },
            {
              "ar": "شاورما سوري",
              "en": "Syrian shawarma",
              "price": 0
            },
            {
              "ar": "كرسبي صاج",
              "en": "Crispy saj",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "h1",
      "cat": "hot",
      "ar": "لاتيه",
      "en": "Latte",
      "descAr": "إسبريسو مع حليب مبخّر",
      "descEn": "Espresso with steamed milk",
      "price": 12,
      "imgs": [
        "assets/rest/p/latte-1.webp",
        "assets/rest/p/latte-2.webp",
        "assets/rest/p/latte-3.webp"
      ],
      "tags": [],
      "home": true,
      "avail": true,
      "sizes": [
        {
          "ar": "صغير",
          "en": "Small",
          "price": 12
        },
        {
          "ar": "كبير",
          "en": "Large",
          "price": 15
        }
      ]
    },
    {
      "id": "h2",
      "cat": "hot",
      "ar": "إسبريسو",
      "en": "Espresso",
      "descAr": "",
      "descEn": "",
      "price": 8,
      "imgs": [
        "assets/rest/p/espresso.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "h3",
      "cat": "hot",
      "ar": "شاي",
      "en": "Tea",
      "descAr": "شاي أحمر على الطريقة البلدية",
      "descEn": "Traditional black tea",
      "price": 5,
      "imgs": [
        "assets/rest/p/tea-1.webp",
        "assets/rest/p/tea-2.webp"
      ],
      "tags": [],
      "avail": true,
      "groups": [
        {
          "ar": "السكر",
          "en": "Sugar",
          "type": "one",
          "req": true,
          "opts": [
            {
              "ar": "بدون سكر",
              "en": "No sugar",
              "price": 0
            },
            {
              "ar": "سكر خفيف",
              "en": "Light sugar",
              "price": 0
            },
            {
              "ar": "سكر عادي",
              "en": "Normal sugar",
              "price": 0
            },
            {
              "ar": "سكر زيادة",
              "en": "Extra sugar",
              "price": 0
            }
          ]
        }
      ],
      "sizes": [
        {
          "ar": "كاسة صغيرة",
          "en": "Small Cup",
          "price": 5
        },
        {
          "ar": "كاسة وسط",
          "en": "Medium Cup",
          "price": 8
        },
        {
          "ar": "ماج",
          "en": "Mag",
          "price": 15
        }
      ]
    },
    {
      "id": "h4",
      "cat": "hot",
      "ar": "شاي أعشاب بالليمون",
      "en": "Herbal tea with lemon",
      "descAr": "ميرمية أو نعناع مع ليمون",
      "descEn": "Sage or mint with lemon",
      "price": 7,
      "imgs": [
        "assets/rest/p/herbal-1.webp",
        "assets/rest/p/herbal-2.webp",
        "assets/rest/p/herbal-3.webp"
      ],
      "tags": [
        "veg"
      ],
      "avail": true
    },
    {
      "id": "d1",
      "cat": "cold",
      "ar": "آيس كوفي",
      "en": "Iced coffee",
      "descAr": "",
      "descEn": "",
      "price": 14,
      "imgs": [
        "assets/rest/p/iced-1.webp",
        "assets/rest/p/iced-2.webp",
        "assets/rest/p/iced-3.webp",
        "assets/rest/p/iced-4.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "d2",
      "cat": "cold",
      "ar": "موهيتو باشن فروت",
      "en": "Passion fruit mojito",
      "descAr": "باشن فروت ونعناع وثلج",
      "descEn": "Passion fruit, mint and ice",
      "price": 15,
      "imgs": [
        "assets/rest/p/mojito-1.webp",
        "assets/rest/p/mojito-2.webp",
        "assets/rest/p/mojito-3.webp"
      ],
      "tags": [
        "best"
      ],
      "avail": true
    },
    {
      "id": "d3",
      "cat": "cold",
      "ar": "عصائر طبيعية",
      "en": "Fresh juices",
      "descAr": "برتقال، فراولة، مانجا وكيوي",
      "descEn": "Orange, strawberry, mango and kiwi",
      "price": 12,
      "imgs": [
        "assets/rest/p/juice-1.webp",
        "assets/rest/p/juice-2.webp",
        "assets/rest/p/juice-3.webp"
      ],
      "tags": [],
      "avail": true,
      "groups": [
        {
          "ar": "النكهة",
          "en": "Flavor",
          "type": "one",
          "req": true,
          "opts": [
            {
              "ar": "برتقال",
              "en": "Orange",
              "price": 0
            },
            {
              "ar": "فراولة",
              "en": "Strawberry",
              "price": 0
            },
            {
              "ar": "مانجا",
              "en": "Mango",
              "price": 0
            },
            {
              "ar": "كيوي",
              "en": "Kiwi",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "d4",
      "cat": "cold",
      "ar": "ماتشا",
      "en": "Matcha",
      "descAr": "",
      "descEn": "",
      "price": 16,
      "imgs": [
        "assets/rest/p/matcha.webp"
      ],
      "tags": [
        "new"
      ],
      "avail": true
    },
    {
      "id": "d5",
      "cat": "cold",
      "ar": "ميلك شيك",
      "en": "Milkshake",
      "descAr": "",
      "descEn": "",
      "price": 16,
      "imgs": [
        "assets/rest/p/shake-1.webp",
        "assets/rest/p/shake-2.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "d6",
      "cat": "cold",
      "ar": "مشروبات غازية",
      "en": "Soft drinks",
      "descAr": "",
      "descEn": "",
      "price": 5,
      "imgs": [
        "assets/rest/p/soda.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "t1",
      "cat": "dessert",
      "ar": "تيراميسو",
      "en": "Tiramisu",
      "descAr": "",
      "descEn": "",
      "price": 18,
      "imgs": [
        "assets/rest/p/tiramisu-1.webp",
        "assets/rest/p/tiramisu-2.webp"
      ],
      "tags": [
        "best"
      ],
      "home": true,
      "avail": true,
      "groups": [
        {
          "ar": "السكر",
          "en": "Sugar",
          "type": "one",
          "req": true,
          "opts": [
            {
              "ar": "بدون سكر",
              "en": "No sugar",
              "price": 0
            },
            {
              "ar": "سكر خفيف",
              "en": "Light sugar",
              "price": 0
            },
            {
              "ar": "سكر عادي",
              "en": "Normal sugar",
              "price": 0
            },
            {
              "ar": "سكر زيادة",
              "en": "Extra sugar",
              "price": 0
            }
          ]
        }
      ],
      "ingr": [
        {
          "ar": "فانيلا",
          "en": "Vanilla"
        },
        {
          "ar": "شوكولاتة توركو",
          "en": "Turku Chocolate"
        },
        {
          "ar": "شوكولاتة جلكسي",
          "en": "Galaxy Chocolate"
        },
        {
          "ar": "جوذ هند",
          "en": "Goh Hind"
        }
      ],
      "sizes": [
        {
          "ar": "عادية",
          "en": "Normal",
          "price": 8
        },
        {
          "ar": "كبيرة",
          "en": "Great",
          "price": 15
        }
      ]
    },
    {
      "id": "t2",
      "cat": "dessert",
      "ar": "بروفيترول",
      "en": "Profiteroles",
      "descAr": "بصوص الشوكولاتة",
      "descEn": "With chocolate sauce",
      "price": 20,
      "imgs": [
        "assets/rest/p/profiterole-1.webp",
        "assets/rest/p/profiterole-2.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "t3",
      "cat": "dessert",
      "ar": "آيس كريم فستق",
      "en": "Pistachio ice cream",
      "descAr": "",
      "descEn": "",
      "price": 14,
      "imgs": [
        "assets/rest/p/pistachio.webp"
      ],
      "tags": [],
      "avail": true
    },
    {
      "id": "t4",
      "cat": "dessert",
      "ar": "كيك بالفواكه المجففة",
      "en": "Fruit cake",
      "descAr": "",
      "descEn": "",
      "price": 15,
      "imgs": [
        "assets/rest/p/fruitcake.webp"
      ],
      "tags": [],
      "avail": true
    }
  ],
  "order": {
    "on": true,
    "paused": false,
    "delivery": true,
    "pickup": true,
    "minOrder": 30,
    "prep": {
      "ar": "٣٠–٤٥ دقيقة",
      "en": "30–45 min"
    },
    "later": true,
    "zones": [
      {
        "ar": "الرمال",
        "en": "Al-Rimal",
        "fee": 5
      },
      {
        "ar": "تل الهوى",
        "en": "Tal Al-Hawa",
        "fee": 8
      },
      {
        "ar": "النصر",
        "en": "Al-Nasr",
        "fee": 8
      },
      {
        "ar": "الشجاعية",
        "en": "Shujaiya",
        "fee": 12
      }
    ]
  },
  "pay": {
    "mode": "both",
    "receiptReq": false,
    "methods": [
      {
        "key": "jawwal",
        "on": true,
        "ar": "جوال باي",
        "en": "Jawwal Pay",
        "num": "0597213372",
        "holder": {
          "ar": "مطعم الصاج",
          "en": "Al Sufra"
        },
        "note": {
          "ar": "",
          "en": ""
        }
      },
      {
        "key": "palpay",
        "on": true,
        "ar": "بال باي",
        "en": "PalPay",
        "num": "0597213372",
        "holder": {
          "ar": "مطعم الصاج",
          "en": "Al Sufra"
        },
        "note": {
          "ar": "",
          "en": ""
        }
      },
      {
        "key": "bank",
        "on": true,
        "ar": "تحويل بنكي",
        "en": "Bank transfer",
        "num": "PS00 BANK 0000 0000 0000 0000",
        "holder": {
          "ar": "مطعم الصاج— بنك فلسطين",
          "en": "Al Sufra — Bank of Palestine"
        },
        "note": {
          "ar": "",
          "en": ""
        }
      },
      {
        "key": "cash",
        "on": true,
        "cash": true,
        "ar": "الدفع عند الاستلام",
        "en": "Cash on delivery",
        "num": "",
        "holder": {
          "ar": "",
          "en": ""
        },
        "note": {
          "ar": "ادفع نقداً للمندوب أو عند الاستلام",
          "en": "Pay cash to the driver or at pickup"
        }
      }
    ]
  },
  "booking": {
    "on": true,
    "mode": "free",
    "deposit": 50,
    "hourly": 20,
    "hourlyPer": "table",
    "durations": [
      1,
      2,
      3,
      4
    ],
    "maxPeople": 30,
    "kidsChairs": true,
    "from": "12:00",
    "to": "23:00",
    "areas": [
      {
        "ar": "صالة داخلية",
        "en": "Indoor hall"
      },
      {
        "ar": "الجلسة الخارجية",
        "en": "Outdoor seating"
      },
      {
        "ar": "قسم العائلات",
        "en": "Family section"
      },
      {
        "ar": "قاعة خاصة",
        "en": "Private room"
      }
    ],
    "terms": {
      "ar": "نؤكد الحجز على واتساب. يُرجى الحضور في الموعد، وتُحفظ الطاولة ٢٠ دقيقة بعده.",
      "en": "We confirm on WhatsApp. Please arrive on time; the table is held 20 minutes."
    },
    "wa": "",
    "plan": {
      "on": true,
      "h": 70,
      "tables": [
        {
          "n": "1",
          "x": 12,
          "y": 14,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 4,
          "near": {
            "ar": "الشباك",
            "en": "the window"
          }
        },
        {
          "n": "2",
          "x": 30,
          "y": 14,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 4,
          "near": {
            "ar": "الشباك",
            "en": "the window"
          }
        },
        {
          "n": "3",
          "x": 50,
          "y": 14,
          "w": 14,
          "h": 8,
          "shape": "rect",
          "seats": 6,
          "near": {
            "ar": "الشباك",
            "en": "the window"
          }
        },
        {
          "n": "4",
          "x": 70,
          "y": 14,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 4,
          "near": {
            "ar": "الشباك",
            "en": "the window"
          }
        },
        {
          "n": "5",
          "x": 86,
          "y": 22,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 2,
          "near": {
            "ar": "زاوية هادئة",
            "en": "a quiet corner"
          }
        },
        {
          "n": "6",
          "x": 14,
          "y": 34,
          "w": 14,
          "h": 8,
          "shape": "rect",
          "seats": 6,
          "near": {
            "ar": "قسم العائلات",
            "en": "the family section"
          }
        },
        {
          "n": "7",
          "x": 36,
          "y": 34,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 4,
          "near": {
            "ar": "وسط الصالة",
            "en": "the middle of the hall"
          }
        },
        {
          "n": "8",
          "x": 56,
          "y": 34,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 4,
          "near": {
            "ar": "وسط الصالة",
            "en": "the middle of the hall"
          }
        },
        {
          "n": "9",
          "x": 76,
          "y": 34,
          "w": 7,
          "h": 7,
          "shape": "round",
          "seats": 2,
          "near": {
            "ar": "",
            "en": ""
          }
        },
        {
          "n": "10",
          "x": 20,
          "y": 52,
          "w": 16,
          "h": 9,
          "shape": "rect",
          "seats": 8,
          "near": {
            "ar": "شجرة الزينة",
            "en": "the decor tree"
          }
        },
        {
          "n": "11",
          "x": 40,
          "y": 52,
          "w": 9,
          "h": 9,
          "shape": "round",
          "seats": 4,
          "near": {
            "ar": "المدخل",
            "en": "the entrance"
          }
        },
        {
          "n": "12",
          "x": 64,
          "y": 46,
          "w": 7,
          "h": 7,
          "shape": "round",
          "seats": 2,
          "near": {
            "ar": "المطبخ",
            "en": "the kitchen"
          }
        }
      ],
      "marks": [
        {
          "kind": "window",
          "x": 20,
          "y": 2.4,
          "w": 22,
          "h": 2,
          "label": {
            "ar": "شباك",
            "en": "Window"
          }
        },
        {
          "kind": "window",
          "x": 50,
          "y": 2.4,
          "w": 22,
          "h": 2,
          "label": {
            "ar": "شباك",
            "en": "Window"
          }
        },
        {
          "kind": "window",
          "x": 80,
          "y": 2.4,
          "w": 22,
          "h": 2,
          "label": {
            "ar": "شباك",
            "en": "Window"
          }
        },
        {
          "kind": "door",
          "x": 50,
          "y": 67.6,
          "w": 14,
          "h": 3,
          "label": {
            "ar": "المدخل",
            "en": "Entrance"
          }
        },
        {
          "kind": "box",
          "x": 89,
          "y": 58,
          "w": 18,
          "h": 20,
          "label": {
            "ar": "المطبخ",
            "en": "Kitchen"
          }
        },
        {
          "kind": "box",
          "x": 66,
          "y": 64.5,
          "w": 16,
          "h": 6,
          "label": {
            "ar": "الكاشير",
            "en": "Cashier"
          }
        },
        {
          "kind": "tree",
          "x": 7,
          "y": 60,
          "w": 8,
          "h": 8,
          "label": {
            "ar": "شجرة زينة",
            "en": "Decor tree"
          }
        },
        {
          "kind": "plant",
          "x": 93,
          "y": 8,
          "w": 5,
          "h": 5,
          "label": {
            "ar": "",
            "en": ""
          }
        }
      ],
      "merge": true
    }
  },
  "occasions": {
    "on": true,
    "budget": true,
    "types": [
      {
        "key": "birthday",
        "on": true,
        "ar": "عيد ميلاد",
        "en": "Birthday",
        "icon": "cake",
        "pricing": "fixed",
        "cake": true,
        "groups": [
          {
            "ar": "البالونات",
            "en": "Balloons",
            "items": [
              {
                "id": "b1",
                "ar": "بالون هيليوم",
                "en": "Helium balloon",
                "price": 5,
                "qty": true
              },
              {
                "id": "b2",
                "ar": "بالون أرقام العمر",
                "en": "Age number balloons",
                "price": 25,
                "qty": false,
                "age": true
              },
              {
                "id": "b3",
                "ar": "قوس بالونات",
                "en": "Balloon arch",
                "price": 120,
                "qty": true
              }
            ]
          },
          {
            "ar": "الشموع",
            "en": "Candles",
            "items": [
              {
                "id": "b4",
                "ar": "شموع عادية",
                "en": "Regular candles",
                "price": 5,
                "qty": false
              },
              {
                "id": "b5",
                "ar": "شمعة أرقام",
                "en": "Number candle",
                "price": 8,
                "qty": true,
                "age": true
              },
              {
                "id": "b6",
                "ar": "شمعة نارية",
                "en": "Sparkler candle",
                "price": 10,
                "qty": true
              }
            ]
          },
          {
            "ar": "مستلزمات الحفلة",
            "en": "Party supplies",
            "items": [
              {
                "id": "b7",
                "ar": "قبعات حفلة",
                "en": "Party hats",
                "price": 2,
                "qty": true
              },
              {
                "id": "b8",
                "ar": "لافتة بالاسم",
                "en": "Name banner",
                "price": 30,
                "qty": false
              },
              {
                "id": "b9",
                "ar": "زينة الطاولة",
                "en": "Table decoration",
                "price": 40,
                "qty": false
              },
              {
                "id": "b10",
                "ar": "توزيعات للأطفال",
                "en": "Kids favors",
                "price": 6,
                "qty": true
              },
              {
                "id": "b11",
                "ar": "تصوير الحفلة",
                "en": "Party photography",
                "price": 150,
                "qty": false
              }
            ]
          }
        ],
        "person": true
      },
      {
        "key": "anniv",
        "on": true,
        "ar": "عيد زواج",
        "en": "Wedding anniversary",
        "icon": "heart",
        "pricing": "fixed",
        "cake": true,
        "groups": [
          {
            "ar": "التنسيق",
            "en": "Setup",
            "items": [
              {
                "id": "a1",
                "ar": "بوكيه ورد",
                "en": "Flower bouquet",
                "price": 60,
                "qty": false
              },
              {
                "id": "a2",
                "ar": "بتلات ورد على الطاولة",
                "en": "Rose petals on the table",
                "price": 25,
                "qty": false
              },
              {
                "id": "a3",
                "ar": "شموع طاولة",
                "en": "Table candles",
                "price": 15,
                "qty": false
              },
              {
                "id": "a4",
                "ar": "لافتة بالأسماء",
                "en": "Names banner",
                "price": 30,
                "qty": false
              },
              {
                "id": "a5",
                "ar": "تصوير",
                "en": "Photography",
                "price": 120,
                "qty": false
              }
            ]
          }
        ]
      },
      {
        "key": "newyear",
        "on": true,
        "ar": "رأس السنة",
        "en": "New Year",
        "icon": "star",
        "pricing": "fixed",
        "cake": true,
        "groups": [
          {
            "ar": "الزينة",
            "en": "Decoration",
            "items": [
              {
                "id": "n1",
                "ar": "زينة ذهبية",
                "en": "Gold decoration",
                "price": 50,
                "qty": false
              },
              {
                "id": "n2",
                "ar": "بالونات ذهبية",
                "en": "Gold balloons",
                "price": 5,
                "qty": true
              },
              {
                "id": "n3",
                "ar": "قبعات وأدوات احتفال",
                "en": "Hats & party props",
                "price": 3,
                "qty": true
              },
              {
                "id": "n4",
                "ar": "قائمة طعام خاصة بالليلة",
                "en": "Special night menu",
                "price": 90,
                "qty": true,
                "unit": {
                  "ar": "للشخص",
                  "en": "per person"
                }
              }
            ]
          }
        ]
      },
      {
        "key": "engage",
        "on": true,
        "ar": "خطوبة",
        "en": "Engagement",
        "icon": "ring",
        "pricing": "quote",
        "cake": true,
        "groups": [
          {
            "ar": "التجهيزات",
            "en": "Setup",
            "items": [
              {
                "id": "e1",
                "ar": "خلفية تصوير (كوشة صغيرة)",
                "en": "Photo backdrop",
                "price": 0,
                "qty": false
              },
              {
                "id": "e2",
                "ar": "تنسيق ورد",
                "en": "Flower arrangement",
                "price": 0,
                "qty": false
              },
              {
                "id": "e3",
                "ar": "صينية تقديم الدبل",
                "en": "Rings tray",
                "price": 0,
                "qty": false
              },
              {
                "id": "e4",
                "ar": "ضيافة",
                "en": "Hospitality",
                "price": 0,
                "qty": true,
                "unit": {
                  "ar": "للشخص",
                  "en": "per person"
                }
              },
              {
                "id": "e5",
                "ar": "تصوير",
                "en": "Photography",
                "price": 0,
                "qty": false
              }
            ]
          }
        ]
      },
      {
        "key": "wedding",
        "on": true,
        "ar": "زواج",
        "en": "Wedding",
        "icon": "rings",
        "pricing": "quote",
        "cake": true,
        "groups": [
          {
            "ar": "التجهيزات",
            "en": "Setup",
            "items": [
              {
                "id": "w1",
                "ar": "القاعة أو الجناح",
                "en": "Hall or suite",
                "price": 0,
                "qty": false
              },
              {
                "id": "w2",
                "ar": "كوشة",
                "en": "Bridal stage",
                "price": 0,
                "qty": false
              },
              {
                "id": "w3",
                "ar": "ضيافة وعشاء",
                "en": "Hospitality & dinner",
                "price": 0,
                "qty": true,
                "unit": {
                  "ar": "للشخص",
                  "en": "per person"
                }
              },
              {
                "id": "w4",
                "ar": "تصوير",
                "en": "Photography",
                "price": 0,
                "qty": false
              }
            ]
          }
        ]
      }
    ]
  },
  "cake": {
    "designs": [
      {
        "id": "c1",
        "ar": "كلاسيك بالكريمة",
        "en": "Classic cream",
        "draw": "classic",
        "price": 0
      },
      {
        "id": "c2",
        "ar": "دريب بالشوكولاتة",
        "en": "Chocolate drip",
        "draw": "drip",
        "price": 10
      },
      {
        "id": "c3",
        "ar": "كيك القلب",
        "en": "Heart cake",
        "draw": "heart",
        "price": 15
      },
      {
        "id": "c4",
        "ar": "كيك بالورد",
        "en": "Floral cake",
        "draw": "floral",
        "price": 20
      }
    ],
    "sizes": [
      {
        "ar": "٦–٨ أشخاص",
        "en": "6–8 people",
        "price": 60
      },
      {
        "ar": "١٠–١٢ شخص",
        "en": "10–12 people",
        "price": 90
      },
      {
        "ar": "٢٠ شخص",
        "en": "20 people",
        "price": 150
      }
    ],
    "layers": [
      {
        "ar": "طبقة واحدة",
        "en": "One tier",
        "price": 0
      },
      {
        "ar": "طبقتان",
        "en": "Two tiers",
        "price": 40
      },
      {
        "ar": "ثلاث طبقات",
        "en": "Three tiers",
        "price": 90
      }
    ],
    "flavors": [
      {
        "ar": "فانيلا",
        "en": "Vanilla"
      },
      {
        "ar": "شوكولاتة",
        "en": "Chocolate"
      },
      {
        "ar": "ريد فيلفيت",
        "en": "Red velvet"
      },
      {
        "ar": "فراولة",
        "en": "Strawberry"
      }
    ],
    "colors": [
      {
        "c": "#f6c1cf",
        "ar": "وردي",
        "en": "Pink"
      },
      {
        "c": "#bfe3f5",
        "ar": "أزرق فاتح",
        "en": "Light blue"
      },
      {
        "c": "#fff3c4",
        "ar": "أصفر فاتح",
        "en": "Light yellow"
      },
      {
        "c": "#d9c3f0",
        "ar": "بنفسجي فاتح",
        "en": "Lilac"
      },
      {
        "c": "#ffffff",
        "ar": "أبيض",
        "en": "White"
      },
      {
        "c": "#5a3a2a",
        "ar": "شوكولاتة",
        "en": "Chocolate"
      }
    ],
    "print": 20,
    "writing": true,
    "extras": [
      {
        "id": "e1",
        "ar": "ورد طبيعي",
        "en": "Fresh flowers",
        "price": 25
      },
      {
        "id": "e2",
        "ar": "ورد صناعي",
        "en": "Artificial flowers",
        "price": 10
      },
      {
        "id": "e3",
        "ar": "توبر باسم صاحب المناسبة",
        "en": "Name topper",
        "price": 15
      },
      {
        "id": "e4",
        "ar": "فواكه طازجة على الوجه",
        "en": "Fresh fruit on top",
        "price": 18
      },
      {
        "id": "e5",
        "ar": "لمسات ذهبية",
        "en": "Gold touches",
        "price": 12
      }
    ],
    "num": true,
    "noteOn": false
  },
  "hideNative": [],
  "sections": [],
  "sectionMounts": {
    "top": "#hero",
    "hero": "#hero",
    "quick": "#quick",
    "acts": "#acts",
    "best": "#best",
    "menu": "#menuS",
    "offers": "#offers"
  },
  "nativeParts": {
    "hero": [
      "#hero"
    ],
    "quick": [
      "#quick"
    ],
    "acts": [
      "#acts"
    ],
    "best": [
      "#best"
    ],
    "menu": [
      "#menuS"
    ]
  },
  "text": {
    "ar": {},
    "en": {}
  },
  "looks": [],
  "frames": {},
  "allergens": [
    {
      "ar": "مكسرات وفول سوداني",
      "en": "Nuts & peanuts"
    },
    {
      "ar": "غلوتين (قمح)",
      "en": "Gluten (wheat)"
    },
    {
      "ar": "حليب ومشتقاته",
      "en": "Milk & dairy"
    },
    {
      "ar": "بيض",
      "en": "Eggs"
    },
    {
      "ar": "سمسم",
      "en": "Sesame"
    },
    {
      "ar": "سمك ومأكولات بحرية",
      "en": "Fish & seafood"
    },
    {
      "ar": "صويا",
      "en": "Soy"
    }
  ],
  "notice": {
    "on": true,
    "popup": true,
    "once": false,
    "badgeOn": true,
    "badge": {
      "ar": "مغلق يوم الجمعة",
      "en": "Closed on Fridays"
    },
    "title": {
      "ar": "الجمعة إجازتنا",
      "en": "We are closed on Fridays"
    },
    "text": {
      "ar": "نود إعلامكم بأن المطعم مغلق يوم الجمعة، ونستقبل طلباتكم يوم السبت بكل محبة.",
      "en": "The restaurant is closed on Fridays. We look forward to your orders on Saturday."
    },
    "img": "assets/rest/p/store.webp"
  },
  "addons": [
    {
      "id": "x1",
      "ar": "كوكاكولا",
      "en": "Coca-Cola",
      "price": 3,
      "icon": "drink",
      "img": "assets/rest/p/soda.webp"
    },
    {
      "id": "x2",
      "ar": "سبرايت",
      "en": "Sprite",
      "price": 3,
      "icon": "drink"
    },
    {
      "id": "x3",
      "ar": "ماء",
      "en": "Water",
      "price": 1,
      "icon": "drink"
    },
    {
      "id": "x4",
      "ar": "عصير برتقال طبيعي",
      "en": "Fresh orange juice",
      "price": 6,
      "icon": "drink",
      "img": "assets/rest/p/juice-2.webp"
    },
    {
      "id": "x5",
      "ar": "سلطة خضراء",
      "en": "Green salad",
      "price": 5,
      "icon": "salad"
    },
    {
      "id": "x6",
      "ar": "سلطة ملفوف (كول سلو)",
      "en": "Coleslaw",
      "price": 4,
      "icon": "salad"
    },
    {
      "id": "x7",
      "ar": "حمص",
      "en": "Hummus",
      "price": 6,
      "icon": "salad"
    },
    {
      "id": "x8",
      "ar": "متبل",
      "en": "Mutabbal",
      "price": 6,
      "icon": "salad"
    },
    {
      "id": "x9",
      "ar": "بطاطا مقلية",
      "en": "French fries",
      "price": 6,
      "icon": "dish"
    },
    {
      "id": "x10",
      "ar": "صوص ثومية",
      "en": "Garlic sauce",
      "price": 2,
      "icon": "dish"
    },
    {
      "id": "x11",
      "ar": "مخلل",
      "en": "Pickles",
      "price": 2,
      "icon": "salad"
    },
    {
      "id": "x12",
      "ar": "آيس كريم فانيلا",
      "en": "Vanilla ice cream",
      "price": 5,
      "icon": "dessert"
    }
  ]
};
