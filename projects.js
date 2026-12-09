/*
  Link Local — project map data.

  To add a project, copy any line in `projects` below, paste it at the end of the
  list, and change the values. The map, the market buttons, the side list and the
  counts on the page all update on their own.

    market  must match an `id` in `markets`
    name    street or cross-street shown to visitors
    city    city shown under the name
    type    "Static", "Digital" or "Wallscape" (any text works); leave "" to hide it
    size    face size shown in the popup; leave "" to hide it
    lat,lng decimal coordinates (right-click a spot in Google Maps to copy them)

  To add a new market, add a line to `markets` and use its `id` in your projects.

  This file is public (anyone can view source), so keep private notes, landowner
  names and deal status out of it.
*/
window.LINK_LOCAL = {
  markets: [
    { id: "sun-city", name: "Sun City, AZ" },
    { id: "phoenix", name: "Greater Phoenix, AZ" },
    { id: "sf-bay", name: "San Francisco Bay Area" },
  ],

  projects: [
    // Sun City, Arizona
    { market: "sun-city", name: "Bell Rd & 99th Ave", city: "Sun City, AZ", type: "Static", size: "10′ × 30′", lat: 33.637786, lng: -112.2725 },
    { market: "sun-city", name: "99th Ave & Greenway Rd", city: "Sun City, AZ", type: "Static", size: "10′ × 30′", lat: 33.621806, lng: -112.269369 },
    { market: "sun-city", name: "Del Webb Blvd & Thunderbird Rd", city: "Sun City, AZ", type: "Static", size: "10′ × 30′", lat: 33.617972, lng: -112.290956 },
    { market: "sun-city", name: "Grand Ave & 108th Ave", city: "Sun City, AZ", type: "Static", size: "10′ × 30′", lat: 33.603392, lng: -112.293572 },
    { market: "sun-city", name: "Grand Ave (US 60) & 99th Ave", city: "Sun City, AZ", type: "Static", size: "10′ × 30′", lat: 33.597153, lng: -112.271794 },
    { market: "sun-city", name: "Bell Rd & Avenue of the Arts", city: "Sun City, AZ", type: "Static", size: "14′ × 48′", lat: 33.638431, lng: -112.305736 },
    { market: "sun-city", name: "Meeker Blvd & R.H. Johnson Blvd", city: "Sun City West, AZ", type: "Static", size: "10′ × 30′", lat: 33.659297, lng: -112.361069 },
    { market: "sun-city", name: "Bell Rd, east of Avenue of the Arts", city: "Sun City, AZ", type: "Static", size: "14′ × 48′", lat: 33.63833046, lng: -112.3029989 },

    // Greater Phoenix, Arizona
    { market: "phoenix", name: "Grand Ave south of Greenway Rd", city: "El Mirage, AZ", type: "Digital", size: "10′ × 36′", lat: 33.616044, lng: -112.321922 },
    { market: "phoenix", name: "Olive Ave & 116th Ave", city: "El Mirage, AZ", type: "Digital", size: "10′6″ × 36′", lat: 33.56563, lng: -112.311315 },
    { market: "phoenix", name: "Southern Ave & 39th Ave", city: "Phoenix, AZ", type: "Static", size: "10′ × 30′", lat: 33.391822, lng: -112.143117 },
    { market: "phoenix", name: "Southern Ave & 43rd Ave", city: "Phoenix, AZ", type: "Static", size: "10′ × 30′", lat: 33.392294, lng: -112.150478 },
    { market: "phoenix", name: "43rd Ave & Southern Ave", city: "Phoenix, AZ", type: "Static", size: "10′ × 30′", lat: 33.392569, lng: -112.150681 },
    { market: "phoenix", name: "Broadway Rd & Crismon Rd", city: "Mesa, AZ", type: "Static", size: "10′ × 30′", lat: 33.408039, lng: -111.616225 },
    { market: "phoenix", name: "Crismon Rd & Broadway Rd", city: "Mesa, AZ", type: "Static", size: "10′ × 30′", lat: 33.408225, lng: -111.615708 },

    // San Francisco Bay Area, California
    { market: "sf-bay", name: "I-80 & 5th St", city: "San Francisco, CA", type: "Static", size: "12′3″ × 24′6″", lat: 37.777572, lng: -122.403479 },
    { market: "sf-bay", name: "Mission St, between 1st & 2nd", city: "San Francisco, CA", type: "Wallscape", size: "50′ × 18′", lat: 37.7888284, lng: -122.3983979 },
    { market: "sf-bay", name: "I-880 north of Market St", city: "Oakland, CA", type: "Digital", size: "14′ × 48′", lat: 37.802807, lng: -122.285311 },
    { market: "sf-bay", name: "I-880 north of Fruitvale Ave", city: "Oakland, CA", type: "Digital", size: "14′ × 48′", lat: 37.773648, lng: -122.230752 },
    { market: "sf-bay", name: "I-880 south of Fruitvale Ave", city: "Oakland, CA", type: "Digital", size: "14′ × 48′", lat: 37.772345, lng: -122.226457 },
    { market: "sf-bay", name: "I-880 south of High St", city: "Oakland, CA", type: "Digital", size: "20′ × 60′", lat: 37.764501, lng: -122.218132 },
    { market: "sf-bay", name: "I-880 north of Hegenberger Rd", city: "Oakland, CA", type: "Digital", size: "20′ × 60′", lat: 37.744762, lng: -122.198767 },
    { market: "sf-bay", name: "I-580 west of San Pablo Ave", city: "Emeryville, CA", type: "Static", size: "14′ × 48′", lat: 37.8278, lng: -122.281158 },

    // Added later (order is kept so IDs in the text doc stay stable)
    { market: "sf-bay", name: "I-580 near Peralta St", city: "Oakland, CA", type: "", size: "", lat: 37.8271172, lng: -122.2815569 },
    { market: "sf-bay", name: "I-580 near 36th St", city: "Oakland, CA", type: "", size: "", lat: 37.8263546, lng: -122.2746695 },
    { market: "sf-bay", name: "I-980 near West Grand Ave", city: "Oakland, CA", type: "", size: "", lat: 37.8127336, lng: -122.2725237 },
    { market: "sf-bay", name: "I-980 near 23rd St", city: "Oakland, CA", type: "", size: "", lat: 37.8139025, lng: -122.2729572 },
    { market: "sf-bay", name: "Hwy 24 near Telegraph Ave", city: "Oakland, CA", type: "", size: "", lat: 37.8414982, lng: -122.2619374 },
    { market: "sf-bay", name: "Hwy 24 near 52nd St", city: "Oakland, CA", type: "", size: "", lat: 37.8380111, lng: -122.264655 },
    { market: "sf-bay", name: "I-80 near the Bay Bridge approach", city: "Oakland, CA", type: "", size: "", lat: 37.8247571, lng: -122.3031853 },
    { market: "sun-city", name: "Grand Ave (US 60), west of 108th Ave", city: "Sun City, AZ", type: "", size: "", lat: 33.6061698, lng: -112.3032564 },
    { market: "phoenix", name: "Grand Ave (US 60) near Greenway Rd", city: "El Mirage, AZ", type: "", size: "", lat: 33.6181947, lng: -112.3247949 },
    { market: "phoenix", name: "E San Tan Blvd", city: "Queen Creek, AZ", type: "", size: "", lat: 33.2119375, lng: -111.6844418 },
    { market: "phoenix", name: "E Pegasus Dr", city: "Queen Creek, AZ", type: "", size: "", lat: 33.2119644, lng: -111.6755621 },
  ],
};
