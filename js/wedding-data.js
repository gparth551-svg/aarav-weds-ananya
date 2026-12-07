/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION FILE (wedding-data.js)
 * ============================================================================
 * Edit ONLY this file to customize the entire wedding website!
 * No coding knowledge is required:
 *  - Replace text inside quotes ("...") with your own details.
 *  - Replace image paths with your own photos placed inside `assets/images/`.
 *  - Save the file and refresh the browser to see your changes.
 * ============================================================================
 */

const WEDDING_DATA = {
  // --------------------------------------------------------------------------
  // 1. COUPLE & WEDDING OVERVIEW
  // --------------------------------------------------------------------------
  bride: {
    firstName: "Ananya",
    fullName: "Ananya Sharma",
    tagline: "Daughter of Smt. Meera & Shri Rajesh Sharma",
    bio: "A dreamer with a love for classical music, sunlit mornings, and timeless literature. She brings warmth, grace, and laughter into every room she enters.",
    photo: "assets/images/bride.jpg",
  },

  groom: {
    firstName: "Aarav",
    fullName: "Aarav Malhotra",
    tagline: "Son of Smt. Kavita & Shri Vikram Malhotra",
    bio: "An architect by profession and a traveler at heart, who finds beauty in quiet details, heritage courtyards, and shared cups of filter coffee.",
    photo: "assets/images/groom.jpg",
  },

  // Order of names displayed across the site ("Bride & Groom" or "Groom & Bride")
  coupleDisplayTitle: "Aarav & Ananya",
  hashtag: "#AaravWedsAnanya",

  // Wedding Date & Time for the Live Countdown (YYYY-MM-DDTHH:MM:SS)
  // Example: "2027-02-14T19:00:00+05:30" (Indian Standard Time)
  weddingDateISO: "2027-02-14T19:00:00+05:30",
  weddingDateDisplay: "Sunday, 14 February 2027",
  weddingCity: "Jaipur, Rajasthan",

  // --------------------------------------------------------------------------
  // 2. HERO & INVITATION MESSAGES
  // --------------------------------------------------------------------------
  heroBackgroundImage: "assets/images/hero-couple.jpg",
  welcomeEyebrow: "With the blessings of our elders",
  welcomeSubtitle: "You are cordially invited to celebrate the wedding of",
  invitationMessage:
    "Together with our families, we joyfully invite you to share in our happiness as we begin our forever. Your presence and blessings mean the world to us.",

  // --------------------------------------------------------------------------
  // 3. FAMILY DETAILS
  // --------------------------------------------------------------------------
  family: {
    blessings: "Late Smt. Shanti Devi & Late Shri Harishchandra Malhotra",
    brideParents: "Smt. Meera & Shri Rajesh Sharma",
    groomParents: "Smt. Kavita & Shri Vikram Malhotra",
    hosts: "The Malhotra & Sharma Families",
    childrenNote: "With endless excitement from little Kabir, Tara & Vivaan",
  },

  // --------------------------------------------------------------------------
  // 4. OUR STORY & RELATIONSHIP TIMELINE
  // --------------------------------------------------------------------------
  story: {
    heading: "Two Paths, One Journey",
    intro:
      "What began as a chance conversation over rain-drenched books in Udaipur slowly blossomed into a friendship, a thousand shared journeys, and a promise for a lifetime.",
    timeline: [
      {
        year: "Autumn 2023",
        title: "First Met in Udaipur",
        description:
          "A quiet heritage café overlooking Lake Pichola, an accidental swap of umbrellas, and three hours of effortless conversation.",
      },
      {
        year: "Spring 2024",
        title: "First Trip Together",
        description:
          "Winding mountain roads through Himachal, stargazing by a cedar bonfire, and realizing home is a person, not a place.",
      },
      {
        year: "Winter 2025",
        title: "The Proposal",
        description:
          "Under a canopy of warm fairy lights and jasmine blooms, Aarav went down on one knee—and Ananya said yes before he could finish.",
      },
      {
        year: "February 2027",
        title: "Forever Begins",
        description:
          "Surrounded by our dearest family and friends in the Pink City, we take our seven vows together.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. WEDDING EVENTS (Haldi, Mehndi, Sangeet, Wedding, Reception)
  // --------------------------------------------------------------------------
  events: [
    {
      id: "haldi",
      name: "Haldi Ceremony",
      date: "Friday, 12 February 2027",
      time: "10:30 AM – 1:30 PM",
      venue: "The Courtyard Lawns, Suryagarh Heritage",
      address: "Amer Road, Jaipur, Rajasthan 302002",
      dressCode: "Shades of Marigold & Ivory",
      description:
        "A sun-drenched morning of turmeric, rosewater, floral showers, and joyful folk melodies.",
      mapsUrl: "https://maps.google.com/?q=Amer+Road+Jaipur+Rajasthan",
    },
    {
      id: "mehndi",
      name: "Mehndi Ceremony",
      date: "Friday, 12 February 2027",
      time: "4:00 PM – 7:30 PM",
      venue: "Champa Bagh Terrace, Suryagarh Heritage",
      address: "Amer Road, Jaipur, Rajasthan 302002",
      dressCode: "Sage Green, Blush & Pastel Florals",
      description:
        "Intricate henna artistry, lac bangles, chilled thandai, and acoustic sitar music at sunset.",
      mapsUrl: "https://maps.google.com/?q=Amer+Road+Jaipur+Rajasthan",
    },
    {
      id: "sangeet",
      name: "Sangeet Night",
      date: "Saturday, 13 February 2027",
      time: "7:30 PM Onwards",
      venue: "Sheesh Mahal Ballroom, Suryagarh Heritage",
      address: "Amer Road, Jaipur, Rajasthan 302002",
      dressCode: "Indo-Western Glam & Champagne Gold",
      description:
        "An evening of family performances, shimmering lights, and dancing late into the starry Jaipur night.",
      mapsUrl: "https://maps.google.com/?q=Amer+Road+Jaipur+Rajasthan",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      date: "Sunday, 14 February 2027",
      time: "Baraat 5:30 PM · Pheras 7:00 PM",
      venue: "The Royal Mandap, Suryagarh Heritage",
      address: "Amer Road, Jaipur, Rajasthan 302002",
      dressCode: "Traditional Indian Festive",
      description:
        "The royal Baraat procession followed by sacred Vedic pheras under a jasmine-draped mandap.",
      mapsUrl: "https://maps.google.com/?q=Amer+Road+Jaipur+Rajasthan",
    },
    {
      id: "reception",
      name: "Grand Reception",
      date: "Sunday, 14 February 2027",
      time: "8:30 PM Onwards",
      venue: "Darbar Courtyard, Suryagarh Heritage",
      address: "Amer Road, Jaipur, Rajasthan 302002",
      dressCode: "Evening Elegance",
      description:
        "A celebratory dinner beneath lantern-lit arches to toast the newlyweds.",
      mapsUrl: "https://maps.google.com/?q=Amer+Road+Jaipur+Rajasthan",
    },
  ],

  // --------------------------------------------------------------------------
  // 6. VENUE & GOOGLE MAPS
  // --------------------------------------------------------------------------
  venue: {
    name: "Suryagarh Heritage Palace",
    address: "Royal Heritage Courtyard, Amer Road, Jaipur, Rajasthan 302002, India",
    photo: "assets/images/venue.jpg",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Amer+Fort+Road+Jaipur+Rajasthan",
    // Standard free Google Maps embed iframe URL (no API key required!)
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Amer+Road,+Jaipur,+Rajasthan+302002&output=embed",
  },

  // --------------------------------------------------------------------------
  // 7. PHOTO GALLERY
  // --------------------------------------------------------------------------
  galleryImages: [
    {
      src: "assets/images/hero-couple.jpg",
      caption: "Golden hour in the palace courtyard",
    },
    {
      src: "assets/images/bride.jpg",
      caption: "Ananya — radiant in champagne ivory",
    },
    {
      src: "assets/images/groom.jpg",
      caption: "Aarav — timeless heritage elegance",
    },
    {
      src: "assets/images/gallery-1.jpg",
      caption: "Intricate mehndi & blush roses",
    },
    {
      src: "assets/images/gallery-2.jpg",
      caption: "Jasmine-draped mandap at dusk",
    },
    {
      src: "assets/images/venue.jpg",
      caption: "The candlelit courtyard awaiting our celebration",
    },
  ],

  // --------------------------------------------------------------------------
  // 8. RSVP & WHATSAPP INTEGRATION
  // --------------------------------------------------------------------------
  // Enter WhatsApp number with country code, WITHOUT '+' or spaces (e.g., "919876543210")
  whatsappNumber: "919876543210",
  rsvpDeadline: "15 January 2027",
  // Message used when guests click "Share Invitation on WhatsApp"
  whatsappShareMessage:
    "You are warmly invited to celebrate the wedding of Aarav & Ananya on 14 February 2027 in Jaipur! View our digital invitation here:",

  // --------------------------------------------------------------------------
  // 9. BACKGROUND MUSIC (Optional, Royalty-Free)
  // --------------------------------------------------------------------------
  music: {
    enabled: true,
    // Place your royalty-free MP3 in `assets/music/wedding-theme.mp3` and set `src` to it.
    // Leave `src` empty ("") to use the built-in gentle ambient chime synthesizer.
    src: "",
    title: "Instrumental Wedding Theme",
    autoplay: false, // Never autoplays without user interaction
  },

  // --------------------------------------------------------------------------
  // 10. FINAL THANK YOU SECTION
  // --------------------------------------------------------------------------
  thankYouHeading: "With Love & Gratitude",
  thankYouMessage:
    "We are endlessly grateful for your love, prayers, and presence as we step into this new chapter together. We cannot wait to celebrate with you in Jaipur.",
};
