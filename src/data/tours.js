export const brand = {
  name: 'SMA Travels',
  // tagline: 'corporation colony govindarajanagar bangalore 560079.',
  phone: '+91 9513779513',
  phone1: '+91 8867809209',
  email: 'smatravels25@gmail.com',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'packages', label: 'Packages' },
  // { id: 'gallery', label: 'Gallery' },
  { id: 'videos', label: 'Videos' },
  { id: 'destinations', label: 'Map' },
  { id: 'contact', label: 'Contact' },
]

export const tours = [
  {
    id: 'Kashmir',
    title: 'Kashmir',
    region: 'Jammu & Kashmir · India',
    duration: '5 days / 4 nights',
    price: 2899,
    rating: 4.9,
    groupSize: '2,4,6,8,10',
    image:
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    heroVideo: 'https://www.youtube.com/embed/CH3F86OyoYo',
    coords: [34.0837, 74.7973],
    zoom: 7,
    highlights: [
      'Srinagar sightseeing: Nishat Bagh, Shalimar Bagh, Chashme Shahi and Pari Mahal',
      'Sonamarg excursion, including Thajiwas Glacier (weather and access permitting)',
      'Gulmarg meadows, St. Mary’s Church and golf course',
      'Pahalgam sightseeing: Betaab Valley, Aru Valley, Lidder River and local market',
    ],
    includes: [
      '3 nights at Hotel City Grace, Srinagar, and 1 night at Royal Clif Resort, Pahalgam',
      'Double/triple-sharing accommodation; extra bed or mattress as per occupancy',
      'Daily breakfast for 4 mornings and dinner for 4 nights (hotel menu and timings)',
      'Srinagar airport or railway-station pickup and drop',
      'Private vehicle for the listed transfers and sightseeing, including driver allowance, fuel and parking',
      'Srinagar, Sonamarg, Gulmarg and Pahalgam sightseeing',
      'One-hour Dal Lake Shikara ride, if included in the confirmed booking',
    ],
    accommodation: {
      // category: '3-star accommodation',
      stays: [
        '3 nights at Hotel City Grace, Srinagar',
        '1 night at Royal Clif Resort, Pahalgam',
        'Rooms on a double/triple-sharing basis; extra bed or mattress according to occupancy',
      ],
    },
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Srinagar & local sightseeing',
        stay: 'Srinagar — Hotel City Grace',
        activities: [
          {
            title: 'Arrival and hotel transfer',
            description: 'Pickup from Srinagar Airport or railway station, transfer to the hotel, check-in and time to freshen up.',
          },
          {
            title: 'Srinagar sightseeing',
            description: 'Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi and Pari Mahal.',
          },
          {
            title: 'Evening Shikara ride',
            description: 'Enjoy a one-hour ride on Dal Lake; confirm that it is included in the final booking.',
          },
        ],
      },
      {
        day: 'Day 2',
        title: 'Sonamarg excursion',
        stay: 'Srinagar — Hotel City Grace',
        activities: [
          {
            title: 'Full-day trip from Srinagar',
            description: 'Scenic drive to Sonamarg Valley, also known as the Meadow of Gold, with views of the surrounding mountains and Sindh River.',
          },
          {
            title: 'Explore the area',
            description: 'Visit Thajiwas Glacier and Baltal Valley where weather and local access allow. A short trek is optional; pony rides are self-sponsored.',
          },
          {
            title: 'Weather and local costs',
            description: 'Thajiwas Glacier access and timings may change with weather, road conditions or local regulations. Local vehicles, Zero Point excursions and activities are extra.',
          },
        ],
      },
      {
        day: 'Day 3',
        title: 'Srinagar to Gulmarg excursion',
        stay: 'Srinagar — Hotel City Grace',
        activities: [
          {
            title: 'Morning drive',
            description: 'After breakfast, drive via Tangmarg to Gulmarg, the Meadow of Flowers.',
          },
          {
            title: 'Gulmarg sightseeing',
            description: 'Explore Gulmarg meadows, St. Mary’s Church and the golf course. Seasonal snow activities depend on availability.',
          },
          {
            title: 'Gondola',
            description: 'Gulmarg Gondola Phase 1 and Phase 2 tickets are not included and are subject to weather and operations.',
          },
          {
            title: 'Return to Srinagar',
            description: 'Return to Srinagar for dinner and overnight stay.',
          },
        ],
      },
      {
        day: 'Day 4',
        title: 'Srinagar to Pahalgam',
        stay: 'Pahalgam — Royal Clif Resort',
        activities: [
          {
            title: 'Drive to Pahalgam',
            description: 'After breakfast and hotel check-out, travel through the countryside to Pahalgam.',
          },
          {
            title: 'En-route sightseeing',
            description: 'Stop at Pampore saffron fields, Awantipora Ruins and apple orchards where seasonal conditions permit.',
          },
          {
            title: 'Pahalgam sightseeing',
            description: 'Explore Betaab Valley, Aru Valley, views of the Lidder River and Pahalgam Market. Local union vehicle charges are extra.',
          },
          {
            title: 'Evening',
            description: 'Check in to the resort, have dinner and stay overnight in Pahalgam.',
          },
        ],
      },
      {
        day: 'Day 5',
        title: 'Pahalgam to Srinagar — departure',
        activities: [
          {
            title: 'Morning and check-out',
            description: 'Enjoy breakfast, check out of the resort and begin the drive to Srinagar.',
          },
          {
            title: 'Departure transfer',
            description: 'Drop-off at Srinagar International Airport or railway station according to your departure schedule.',
          },
        ],
      },
    ],
    exclusions: [
      'Flight and train tickets',
      'Gulmarg Gondola Phase 1 and Phase 2 tickets',
      'Pony rides, horse riding and adventure or recreational activities',
      'Pahalgam local union vehicle charges',
      'Sonamarg local vehicle and optional Zero Point excursion charges',
      'Monument, garden and attraction entry tickets',
      'Lunch, snacks, beverages and additional meals',
      'Room service, laundry, telephone and personal expenses',
      'Early check-in and late check-out charges',
      'Additional sightseeing not listed in the itinerary',
      'Expenses caused by weather disruptions, road closures or other unforeseen circumstances',
      'GST, if applicable and not included in the quotation',
    ],
    travelInfo: [
      'Carry valid government-issued photo identification and some cash for remote destinations.',
      'Wear comfortable walking shoes and bring warm clothing, even in summer.',
      'Keep medicines and personal essentials with you; follow local traffic, weather, security and activity-safety instructions.',
      'Avoid restricted areas and keep belongings secure in crowded tourist areas.',
      'Sightseeing and timings may change because of weather, road conditions or government regulations.',
    ],
    // emergencyContacts: [
    //   { label: 'Tourist Police', number: '1363' },
    //   { label: 'Police', number: '100' },
    //   { label: 'Ambulance', number: '102' },
    // ],
    gallery: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&q=80',
    ],
    description:
      'Explore Srinagar, Gulmarg, Sonamarg and the mountain scenery of the Pahalgam valley.',
  },
  {
    id: 'kerala-backwaters',
    title: 'Kerala Backwater Journey',
    region: 'Kerala · India',
    duration: '7 days / 6 nights',
    price: 2199,
    rating: 4.8,
    groupSize: '10 max',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80',
    heroVideo: 'https://www.youtube.com/embed/1La4QzGeaaQ',
    coords: [9.4981, 76.3388],
    zoom: 7,
    highlights: [
      'Houseboat cruise through Alleppey',
      'Tea gardens of Munnar',
      'Fort Kochi heritage walk',
      'Traditional Kerala cuisine',
    ],
    includes: ['Hotels and houseboat', 'daily breakfast and dinner', 'Local transfers', 'Guided sightseeing'],
    gallery: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
      'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800&q=80',
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80',
    ],
    description:
      'Sail Kerala’s palm-lined backwaters, discover Munnar’s tea country, and enjoy the coast around Kochi.',
  },
  {
    id: 'rajasthan-heritage',
    title: 'Rajasthan Heritage Trail',
    region: 'Rajasthan · India',
    duration: '8 days / 7 nights',
    price: 3499,
    rating: 4.9,
    groupSize: '12 max',
    image:
      'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200&q=80',
    heroVideo: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    coords: [26.9124, 75.7873],
    zoom: 6,
    highlights: [
      'Jaipur’s Amber Fort and Hawa Mahal',
      'Jodhpur’s blue lanes and Mehrangarh Fort',
      'Jaisalmer Fort and desert sunset',
      'Local markets and Rajasthani cuisine',
    ],
    includes: ['Heritage hotels', 'Breakfast daily', 'Intercity transfers', 'Guided fort visits'],
    gallery: [
      'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800&q=80',
      'https://images.unsplash.com/photo-1567157577867-2cc9712b2b1a?w=800&q=80',
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
    ],
    description:
      'Travel through Jaipur, Jodhpur, and Jaisalmer for grand forts, lively bazaars, and desert landscapes.',
  },
  {
    id: 'himachal-mountain',
    title: 'Himachal Mountain Retreat',
    region: 'Himachal Pradesh · India',
    duration: '7 days / 6 nights',
    price: 3199,
    rating: 4.9,
    groupSize: '12 max',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=80',
    heroVideo: 'https://www.youtube.com/embed/ueOi5slIU2I',
    coords: [32.2432, 77.1892],
    zoom: 6,
    highlights: [
      'Mountain views in Manali',
      'Old Manali cafés and village lanes',
      'Solang Valley excursion',
      'Naggar Castle and Kullu Valley',
    ],
    includes: ['Mountain-view hotels', 'Breakfast daily', 'Local transfers', 'Guided sightseeing'],
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    ],
    description:
      'Unwind among the Himalayas with time in Manali, Solang Valley, and the villages of Kullu.',
  },
  {
    id: 'varanasi-spiritual',
    title: 'Varanasi Cultural Stay',
    region: 'Uttar Pradesh · India',
    duration: '4 days / 3 nights',
    price: 3999,
    rating: 4.9,
    groupSize: '10 max',
    image:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=80',
    heroVideo: 'https://www.youtube.com/embed/rJqXUYulQK0',
    coords: [25.3176, 82.9739],
    zoom: 11,
    highlights: [
      'Sunrise boat ride on the Ganges',
      'Evening Ganga Aarti at Dashashwamedh Ghat',
      'Walk through the old city lanes',
      'Sarnath heritage excursion',
    ],
    includes: ['Hotel stay', 'Breakfast daily', 'Local guide', 'Airport transfers'],
    gallery: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
      'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800&q=80',
    ],
    description:
      'Experience Varanasi’s riverfront, ancient lanes, evening aarti, and the nearby Buddhist site of Sarnath.',
  },
  {
    id: 'goa-coast',
    title: 'Goa Coast and Culture',
    region: 'Goa · India',
    duration: '5 days / 4 nights',
    price: 4299,
    rating: 4.8,
    groupSize: '12 max',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80',
    heroVideo: 'https://www.youtube.com/embed/CMNmB0K5NAs',
    coords: [15.2993, 74.124],
    zoom: 8,
    highlights: [
      'Old Goa churches and heritage sites',
      'Beaches of North Goa',
      'Fontainhas Latin Quarter walk',
      'Local Goan seafood and markets',
    ],
    includes: ['Hotel stay', 'Breakfast daily', 'Local transfers', 'Guided heritage walk'],
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    ],
    description:
      'Combine Goa’s beaches with the historic churches, colourful neighbourhoods, and flavours of the state.',
  },
]

export const stats = [
  { value: '12+', label: 'Destinations' },
  { value: '1k', label: 'Happy Travelers' },
  { value: '5', label: 'Average Rating' },
  { value: '24/7', label: 'Trip Support' },
]
