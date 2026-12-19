// Source, photographer and licence for each guide image, also shown in the photo viewer.
const guidePhotos = {
  "broadway": {
    "alt": "A sign in English and Malayalam beside the shops on Broadway in Ernakulam",
    "author": "നിരക്ഷരൻ",
    "title": "Broadway ernakulam.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Broadway_ernakulam.JPG",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
  },
  "water-metro": {
    "alt": "A blue and white Water Metro boat passing the Kochi waterfront",
    "author": "Pinakpani",
    "title": "Watercraft of the Kochi Water Metro in Kerala 04.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Watercraft_of_the_Kochi_Water_Metro_in_Kerala_04.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
  },
  "caravan": {
    "alt": "A strawberry and vanilla ice cream sundae with chocolate drizzle and a crisp wafer at Caravan Ice Creams",
    "author": "Caravan Ice Creams on Zomato",
    "title": "Caravan Ice Creams, Broadway — ice cream sundae",
    "source": "https://www.zomato.com/kochi/caravan-ice-creams-marine-drive/photos",
    "prefix": "Photo via "
  },
  "caravan-exterior": {
    "alt": "The brick storefront and lit sign of Caravan Ice Cream Parlour at CSI Shopping Complex on Broadway",
    "author": "Caravan Ice Creams on Zomato",
    "title": "Caravan Ice Cream Parlour, Broadway — exterior",
    "source": "https://www.zomato.com/kochi/caravan-ice-creams-marine-drive/photos",
    "prefix": "Exterior view via "
  },
  "marine-drive": {
    "alt": "Boats resting by the shore at sunset on Marine Drive",
    "author": "Anand Venugopal",
    "title": "Sunset from Marine Drive.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sunset_from_Marine_Drive.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "queens-walkway": {
    "alt": "The waterfront path and trees along Queen’s Walkway",
    "author": "Sarathgks92",
    "title": "Queens way pachalam.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Queens_way_pachalam.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "varapuzha-basilica": {
    "alt": "The white façade and bell tower of Varapuzha Basilica",
    "author": "Linetouch",
    "title": "St-Joseph-church-varapuzha Island.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:St-Joseph-church-varapuzha_Island.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "happy-cup": {
    "alt": "A cappuccino with tulip latte art served at Happy Cup in Panampilly Nagar",
    "author": "Happy Cup on Zomato",
    "title": "Happy Cup, Panampilly Nagar — cappuccino",
    "source": "https://www.zomato.com/kochi/happy-cup-panampilly-nagar/photos",
    "prefix": "Photo via "
  },
  "happy-cup-exterior": {
    "alt": "Illuminated exterior storefront of Happy Cup on Main Avenue in Panampilly Nagar",
    "author": "Wanderlog",
    "title": "Happy Cup Cafe, Panampilly Nagar — exterior",
    "source": "https://wanderlog.com/place/details/3987907/happy-cup-cafe",
    "prefix": "Exterior view via "
  },
  "tt": {
    "alt": "Slow-roasted Arabian grilled shawaya chicken on a black plate with a shawarma wrap at T&T",
    "author": "T&T Hospitality",
    "title": "T&T — grilled shawaya and shawarma",
    "source": "https://tandthospitalityllp.com/",
    "prefix": "Photo from "
  },
  "tt-exterior": {
    "alt": "Evening exterior of T&T’s Kaloor branch on Thammanam–Pullepady Road with its illuminated sign",
    "author": "T&T Hospitality",
    "title": "T&T Kaloor — exterior",
    "source": "https://tandthospitalityllp.com/",
    "prefix": "Exterior view from "
  },
  "arippa": {
    "alt": "Three lacy white palappams served on a banana leaf with spiced Kerala curry at Arippa",
    "author": "Arippa on Zomato",
    "title": "Arippa, MG Road — palappam and curry",
    "source": "https://www.zomato.com/kochi/arippa-restaurant-mg-road/photos",
    "prefix": "Photo via "
  },
  "arippa-exterior": {
    "alt": "The illuminated Malayalam Arippa signboard and outdoor tables at the Pallimukku branch on MG Road",
    "author": "Wanderlog",
    "title": "Arippa, Pallimukku — exterior",
    "source": "https://wanderlog.com/place/details/1725970/arippa",
    "prefix": "Exterior view via "
  },
  "mehrab": {
    "alt": "Roasted Yemeni chicken mandi over fragrant spiced long-grain rice at Mehrab Mandi",
    "author": "Mehrab Mandi on Zomato",
    "title": "Mehrab Mandi, Edappally — chicken mandi",
    "source": "https://www.zomato.com/kochi/mehrab-mandi-restaurant-edappally/photos",
    "prefix": "Photo via "
  },
  "mehrab-exterior": {
    "alt": "The portico entrance and golden Mehrab Mandi Yemeni Cuisine signboard at MKS Square in Padivattom",
    "author": "Where-e",
    "title": "Mehrab Mandi, MKS Square — exterior",
    "source": "https://mehrab-mandi-yemeni-restaurant.wheree.com/",
    "prefix": "Exterior view via "
  },
  "dhe-puttu": {
    "alt": "A puttu thaali on a banana leaf ringed by small bowls of curry as tea is poured at Dhe Puttu",
    "author": "Dhe Puttu",
    "title": "Dhe Puttu — puttu thaali",
    "source": "https://dheputtu.com/",
    "prefix": "Photo from "
  },
  "dhe-puttu-exterior": {
    "alt": "Daytime storefront and entrance steps of Dhe Puttu along the NH 66 service road in Edappally",
    "author": "Wanderlog",
    "title": "Dhe Puttu, Edappally — exterior",
    "source": "https://wanderlog.com/place/details/107857/dhe-puttu",
    "prefix": "Exterior view via "
  },
  "ponjikkara": {
    "alt": "Spiced fried karimeen, coastal fish and prawn roast served on fresh banana leaves at Ponjikkara Cozinha",
    "author": "Wanderlog",
    "title": "Ponjikkara Cozinha — seafood spread",
    "source": "https://wanderlog.com/place/details/9666012/ponjikkara-cozinha",
    "prefix": "Photo via "
  },
  "ponjikkara-exterior": {
    "alt": "The Chittoor Road exterior of Ponjikkara Cozinha with its fish-shaped signboard and tiled courtyard",
    "author": "Ponjikkara Cozinha on Zomato",
    "title": "Ponjikkara Cozinha, Chittoor Road — exterior",
    "source": "https://www.zomato.com/kochi/ponjikkara-cozinha-1-mg-road/photos",
    "prefix": "Exterior view via "
  },
  "pai-dosa": {
    "alt": "A crisp golden ghee masala dosa on a steel platter with sambar and two chutneys at Pai Dosa",
    "author": "Pai Dosa on Zomato",
    "title": "Pai Dosa, Edappally — ghee masala dosa",
    "source": "https://www.zomato.com/kochi/pai-dosa-edappally/photos",
    "prefix": "Photo via "
  },
  "pai-dosa-exterior": {
    "alt": "The orange 36 Pai Dosa storefront and entrance at AS Tower in Edappally",
    "author": "Wanderlog",
    "title": "Pai Dosa, Edappally — exterior",
    "source": "https://wanderlog.com/place/details/3680898/pai-dosa",
    "prefix": "Exterior view via "
  },
  "kadamakudy": {
    "alt": "A row of coconut palms reflected in the Kadamakudy backwaters",
    "author": "Slash7",
    "title": "Kadamakudy (98024867).jpeg",
    "source": "https://commons.wikimedia.org/wiki/File:Kadamakudy_(98024867).jpeg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
  },
  "lulu": {
    "alt": "The glass-roofed atrium of LuLu Mall in Kochi",
    "author": "Benison",
    "title": "Lulu Mall Kochi Atrium.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lulu_Mall_Kochi_Atrium.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "fort-kochi": {
    "alt": "A Chinese fishing net silhouetted at sunset in Fort Kochi",
    "author": "Bockomet",
    "title": "Fishing nets in Fort Kochi.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Fishing_nets_in_Fort_Kochi.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "valappu": {
    "alt": "Soft pink dusk over the waves at Valappu Beach",
    "author": "Bynswanderings",
    "title": "Kerala, Valappu Beach",
    "source": "https://pixabay.com/photos/kerala-valappu-beach-beach-10009429/",
    "license": "Pixabay Content License",
    "licenseUrl": "https://pixabay.com/service/license-summary/"
  },
  "alleppey": {
    "alt": "A houseboat on the Alappuzha backwaters in the morning",
    "author": "Devender Goyal",
    "title": "House Boat in morning, Alappuzha, Kerala.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:House_Boat_in_morning,_Alappuzha,_Kerala.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "edappally": {
    "alt": "The dome and twin bell towers of St. George’s Forane Church, Edappally",
    "author": "Vachan5678",
    "title": "St. George's Forane Church, Edapally 2.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:St._George%27s_Forane_Church,_Edapally_2.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "panampilly": {
    "alt": "A tree-lined walking path in Panampilly Nagar",
    "author": "Gokulnairfreelancewriter",
    "title": "Panampilly1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Panampilly1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "container-road": {
    "alt": "The orange evening sky along Vallarpadam Container Road",
    "author": "binnyva",
    "title": "The Highway to Nowhere.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:The_Highway_to_Nowhere.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
  }
};
