// Only add share links intended for guests. Keep private albums restricted at the provider.
const guestContent = {
  albums: {
    pennukanal: '',
    fixation: '',
    betrothal: ''
  },

  // Map destinations use the specific branch or a starting point for a walk.
  // Photo keys and credits live in guide-photos.js.
  cafes: [
    {
      name: 'Happy Cup', area: 'Panampilly Nagar', kind: 'Café', photo: 'happy-cup', exteriorPhoto: 'happy-cup-exterior',
      about: 'Stop for coffee on Main Avenue after a walk through Panampilly Nagar. If you’re staying for lunch, split a pizza.',
      order: ['Temptation pizza', 'Kozhi creamy mirch tikka'],
      travel: 'Take the Metro to Kadavanthra, then an auto to Main Avenue.',
      map: 'Happy Cup Cafe, Main Avenue, Panampilly Nagar, Kochi',
      placeId: 'ChIJ_a-dUydzCDsRdEd6660F2SE'
    },
    {
      name: 'Caravan Ice Creams', area: 'Broadway, South End', kind: 'Ice cream parlour', photo: 'caravan', exteriorPhoto: 'caravan-exterior',
      about: 'A sweet end to an evening on Marine Drive. Take two spoons and share a waffle topped with ice cream and fruit compote.',
      order: ['Waffle sundae', 'Caravan Special ice cream'],
      travel: 'Walk over from Marine Drive or take an auto to the CSI Shopping Complex at the south end of Broadway.',
      map: 'Caravan Ice Cream Cafe, CSI Shopping Complex, Broadway, Kochi',
      placeId: 'ChIJC-kqwFMNCDsRc3mDBozLcco'
    }
  ],
  restaurants: [
    {
      name: 'T&T', area: 'Kathrikadavu', kind: 'Arabian grills', photo: 'tt', exteriorPhoto: 'tt-exterior',
      about: 'Grab a wrap for the road or sit down together and share a slow-roasted chicken fresh off the spit.',
      order: ['Chicken shawarma', 'Grilled shawaya'],
      travel: 'Take an auto or cab to T&T Kaloor on Thammanam–Pullepady Road.',
      map: '9.9843611,76.3050277'
    },
    {
      name: 'Arippa', area: 'MG Road, Pallimukku', kind: 'Kerala kitchen', photo: 'arippa', exteriorPhoto: 'arippa-exterior',
      about: 'Tear a hot, flaky porotta into pieces to scoop up the roast. The lacy rice pancakes are especially good for soaking up a fish curry.',
      order: ['Porotta with beef roast', 'Palappam with fish mango curry'],
      travel: 'Take the Metro to Ernakulam South and an auto to the Pallimukku branch on MG Road.',
      map: 'Arippa, Mahatma Gandhi Road, Pallimukku, Kochi',
      placeId: 'ChIJIcE6jLUNCDsRTGRnAjUZSQM'
    },
    {
      name: 'Mehrab Mandi', area: 'Padivattom, Edappally', kind: 'Yemeni', photo: 'mehrab', exteriorPhoto: 'mehrab-exterior',
      about: 'Bring a few hungry friends for a platter of fragrant rice and tender meat. Order the slow-cooked ribs if you’re sharing.',
      order: ['Chicken mandi', 'Mutton haneeth rib'],
      travel: 'Take an auto or Uber to MKS Square on the NH 66 west service road.',
      map: 'Mehrab Mandi Yemeni Restaurant, MKS Square, Padivattom, Kochi',
      placeId: 'ChIJSUv55LENCDsRN4AhAPIjq4M'
    },
    {
      name: 'Dhe Puttu', area: 'Edappally', kind: 'Kerala specialities', photo: 'dhe-puttu', exteriorPhoto: 'dhe-puttu-exterior',
      about: 'Puttu is steamed rice flour layered with coconut. The vegetarian thaali lets you taste it with black chickpea curry and several other sides.',
      order: ['Vegetarian puttu thaali with kadala curry', 'Puttu ice cream'],
      travel: 'From Edappally Metro, take an auto to the east service road of NH 66. The restaurant is upstairs.',
      map: '10.0207214,76.3107251'
    },
    {
      name: 'Ponjikkara Cozinha', area: 'Chittoor Road, Shenoys', kind: 'Seafood', photo: 'ponjikkara', exteriorPhoto: 'ponjikkara-exterior',
      about: 'Ask what came in fresh for lunch. Look for karimeen pollichathu, a local pearl spot fish cooked with spices inside a banana leaf.',
      order: ['Karimeen pollichathu', 'Prawn roast'],
      travel: 'Take an auto to Chittoor Road near the Rajaji Road junction.',
      map: 'Ponjikkara Cozinha, Chittoor Road, Shenoys, Kochi',
      placeId: 'ChIJCdU249gNCDsRlAhqdd6_vCg'
    },
    {
      name: 'Pai Dosa', area: 'AS Tower, Edappally', kind: 'Dosas', photo: 'pai-dosa', exteriorPhoto: 'pai-dosa-exterior',
      about: 'Stop by in the evening for a crisp dosa with ghee and spiced potatoes. If you like a little heat, try the egg dosa with podi, a spiced lentil powder.',
      order: ['Ghee masala dosa', 'Podi egg dosa'],
      travel: 'From Edappally Metro, take an auto to AS Tower near Al-Ameen Public School.',
      map: 'Pai Dosa, Pallikadavu Road, Nethaji Nagar, Edappally, Kochi',
      placeId: 'ChIJF5rK-MwNCDsRRAFA3o3jzEk'
    }
  ],
  sights: [
    {
      name: 'Fort Kochi', area: 'Vasco da Gama Square', when: 'Late afternoon', photo: 'fort-kochi',
      about: 'Start on Princess Street, wander past the old shopfronts and end at the waterfront. The Chinese fishing nets make beautiful silhouettes just before sunset.',
      travel: 'Take the Water Metro from High Court to Fort Kochi, then explore on foot. Check the return sailing before you set off.',
      map: 'Vasco da Gama Square, Fort Kochi, Kerala',
      placeId: 'ChIJs_OTkjNtCDsR1fRDSsm4XZE'
    },
    {
      name: 'Edappally Church', area: 'St. George’s Forane Church', when: 'Between morning services', photo: 'edappally',
      about: 'Look up at the dome and the two bell towers, then visit the older church in the same grounds. Please give worshippers space during Mass.',
      travel: 'Take the Metro to Edappally. The church is a short walk from the station.',
      mapLabel: 'Directions to Edappally Church',
      map: 'St George’s Syro-Malabar Forane Church, Edappally, Kochi',
      placeId: 'ChIJHVkzz2YGCDsRYkcRot_zeUo'
    },
    {
      name: 'Panampilly Nagar', area: 'Central Park & Main Avenue', when: 'Early evening', photo: 'panampilly',
      about: 'Start at Central Park and stroll the tree-lined paths. Browse the small shops along the way and stop at Happy Cup for coffee.',
      travel: 'Take the Metro to Kadavanthra, then an auto to Panampilly Nagar Central Park.',
      map: 'Panampilly Nagar Central Park, Kochi',
      placeId: 'ChIJnxVr2MdyCDsRjVzZGxnzL2I'
    },
    {
      name: 'Broadway Market', area: 'Ernakulam, near Marine Drive', when: 'Weekday mornings', photo: 'broadway',
      about: 'Wander through the narrow lanes lined with fabric shops and spice merchants. Pick up a little cardamom or black pepper to take home, then stop at Caravan for ice cream.',
      travel: 'Take an auto to Menaka Junction or walk over from Marine Drive. Explore the market on foot.',
      map: 'Broadway, Ernakulam, Kochi, Kerala 682031',
      placeId: 'ChIJs6vS0VYNCDsRJg4EmAfa69M'
    },
    {
      name: 'LuLu Mall', area: 'Edappally Junction', when: 'Weekday mornings', photo: 'lulu',
      about: 'Go before the lunch rush. Pick up Kerala banana chips, tea and spices at the hypermarket, or take the family bowling upstairs.',
      travel: 'Take the Metro to Edappally and follow the covered skywalk straight into the mall.',
      map: 'LuLu International Shopping Mall, Edappally, Kochi',
      placeId: 'ChIJH3jL62kNCDsRjOEkUfa88cg'
    }
  ],
  hangouts: [
    {
      name: 'Kochi Water Metro', area: 'High Court to Fort Kochi', when: 'Late afternoon', photo: 'water-metro',
      about: 'Take a window seat and watch the city slip away as you cross the harbour. Leave time at the other end to walk to the Chinese fishing nets before sunset.',
      travel: 'Take an auto to the High Court Water Metro terminal on Marine Drive. Check the return sailing before you board.',
      mapLabel: 'Directions to High Court terminal',
      map: '9.9839114,76.2730021'
    },
    {
      name: 'Marine Drive', area: 'Ernakulam waterfront', when: 'Sunset into evening', photo: 'marine-drive',
      about: 'Stroll along the promenade to the Rainbow Bridge and watch the ferries come and go. If you have room for dessert, head to Caravan on Broadway afterwards.',
      travel: 'Take an auto to the Marine Drive walkway, or start on foot from the High Court Water Metro terminal.',
      map: 'Marine Drive Walkway, APJ Abdul Kalam Marg, Kochi',
      placeId: 'ChIJuyHuRWQTCDsR9LXxtBFaOsE'
    },
    {
      name: 'Queen’s Walkway', area: 'Chathiath Road', when: 'Early evening', photo: 'queens-walkway',
      about: 'Walk beside the backwaters while the light is still soft. Check access before you go, as parts of the promenade may be under renovation. Marine Drive is a good alternative.',
      travel: 'Take an auto or cab to Queen’s Walkway on Chathiath Road.',
      map: 'Queens Walkway, Ayyappankavu, Kochi',
      placeId: 'ChIJA_GyfgANCDsREIzmXyhSaCg'
    },
    {
      name: 'Varapuzha Basilica', area: 'Church Landing Road', when: 'Evening by the river', photo: 'varapuzha-basilica',
      about: 'Come just before dusk for a quiet stroll by the Periyar. Look for the white façade and bell tower of Our Lady of Mount Carmel and St. Joseph’s Basilica. Please be mindful of evening services.',
      travel: 'Take a cab to Church Landing Road in Varapuzha and explore the area on foot.',
      mapLabel: 'Directions to the basilica',
      map: 'Our Lady of Mount Carmel and St Joseph’s Basilica, Varapuzha, Kerala',
      placeId: 'ChIJC61k5AQOCDsR5SzwptEcFCw'
    },
    {
      name: 'Kadamakudy Islands', area: 'Valiya Kadamakudy', when: 'Sunrise to 8:30 am', photo: 'kadamakudy',
      about: 'Bring binoculars for a slow morning by the water. Watch for birds among the pokkali rice fields and look for the reflections of the palms.',
      travel: 'Book a cab both ways via Varapuzha Market. Follow the public road towards the lake viewpoint and stay on the paths beside the fields.',
      map: 'Kadamakkudy Lake View Point, Kadamakudy Road, Kerala',
      placeId: 'ChIJIURz8ZARCDsR0ltBKILbE8Q'
    },
    {
      name: 'Valappu Beach', area: 'Vypin Island', when: 'An hour before sunset', photo: 'valappu',
      about: 'Walk along the sand past the fishing boats, then find a spot to watch the colours change over the Arabian Sea. Bring water for the walk.',
      travel: 'Take the Water Metro from High Court to Vypin, then an auto to Falcon Beach Road. Arrange your ride back before dusk.',
      map: 'Valappu Beach, Falcon Beach Road, Vypin, Kochi',
      placeId: 'ChIJV2AHrswTCDsRydGu_CBi7qw'
    },
    {
      name: 'Container Road', area: 'Kochikkayal, Mulavukad', when: 'Just before sunset', photo: 'container-road',
      about: 'Time a drive along the backwaters for the last light of the day. Look out for the changing colours on the water as you cross the islands.',
      travel: 'Take a cab towards the Kochikkayal viewpoint on NH 966A. Keep driving unless there’s a designated parking area off the highway.',
      map: 'Kochikkayal Container Road View Point, Mulavukad, Kerala',
      placeId: 'ChIJo_QE0WsSCDsRJfVnlTgx614'
    }
  ],
  daytrips: [
    {
      name: 'Alleppey (Alappuzha)', area: 'Punnamada backwaters', when: 'Morning cruise', photo: 'alleppey',
      about: 'Set aside a day and book a morning shikara, a small covered boat that can slip into the narrower canals. Leave time for a Kerala lunch ashore.',
      travel: 'Take a train from Ernakulam Junction to Alappuzha, then an auto to Punnamada Finishing Point. Confirm the exact jetty with your boat operator.',
      map: 'Punnamada Finishing Point, Alappuzha, Kerala',
      placeId: 'ChIJW3nvlyOFCDsR6u0_8RJp8QM'
    }
  ],

  // Each dish is a pair of strings, [name, description].
  dishes: []
};
