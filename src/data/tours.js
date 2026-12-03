export const brand = {
  name: 'SMA',
  tagline: 'Curated journeys across India’s mountains, coasts, and culture.',
  phone: '+91 9148495208',
  email: 'mdkhizer15@gmail.com',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'packages', label: 'Packages' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'videos', label: 'Videos' },
  { id: 'destinations', label: 'Map' },
  { id: 'contact', label: 'Contact' },
]

export const tours = [
  {
    id: 'kashmir-valley',
    title: 'Kashmir Valley Escape',
    region: 'Jammu & Kashmir · India',
    duration: '8 days / 7 nights',
    price: 28999,
    rating: 4.9,
    groupSize: '12 max',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80',
    heroVideo: 'https://www.youtube.com/embed/CH3F86OyoYo',
    coords: [34.0837, 74.7973],
    zoom: 7,
    highlights: [
      'Shikara ride on Dal Lake',
      'Mughal gardens of Srinagar',
      'Gulmarg gondola and mountain views',
      'Pahalgam valley excursion',
    ],
    includes: ['Hotels', 'Breakfast daily', 'Local transfers', 'Guided sightseeing'],
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&q=80',
    ],
    description:
      'Explore Srinagar, Dal Lake, Gulmarg, and the mountain scenery of the Kashmir Valley.',
  },
  {
    id: 'kerala-backwaters',
    title: 'Kerala Backwater Journey',
    region: 'Kerala · India',
    duration: '7 days / 6 nights',
    price: 24999,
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
    includes: ['Hotels and houseboat', 'Breakfast daily', 'Local transfers', 'Guided sightseeing'],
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
    price: 31999,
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
    price: 22999,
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
    price: 14999,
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
    price: 18999,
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
