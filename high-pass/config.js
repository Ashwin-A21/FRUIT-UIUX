/* All words, photos and links for the site live here.
   Photos: any URL or a local path like "assets/hero-1.jpg".
   The defaults are free-license photos from Unsplash, loaded by URL. */
const U = (id, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.SITE = {
  brand: "High Pass",
  timezone: { zone: "Asia/Kolkata", label: "IST", offset: "GMT +5:30" },
  motto: ["Roads that", "change you"],

  hero: {
    title: ["Ready for", "the high road?"],
    lead: "High Pass is where big mountains meet long days in the saddle.",
    sub: "From first gear to last light, we run motorcycle expeditions across Ladakh.",
    slides: [U("1781950879122-c4bad75e164e"), U("1768410318080-57c4426dbe25"), U("1616142013278-ca9adc34b000"), U("1686993999944-f7fd395cdcf7")],
    seconds: 4.5
  },

  intro: {
    title: ["Big roads", "well", "ridden."],
    lead: "We find the roads worth crossing a continent for, then take care of everything else.",
    body: "Permits, oxygen, spares, a mechanic who has seen it all and a kitchen that follows you to 4,500 metres. You bring a licence and two free weeks. The mountains do the rest.",
    button: { label: "See the expeditions", href: "#routes" },
    partners: ["THIN AIR", "Kesar & Co.", "NORTHBOUND", "Torque + Dust", "SUMMIT SUPPLY", "The Long Way"]
  },

  about: {
    title: ["Made in", "Ladakh"],
    lead: "Born on the old caravan roads, we ride where the map runs out of green.",
    body: "Ladakh isn’t just where we work. It’s how we ride: patient on the climbs, early to the passes, always home for tea. High Pass could only have started here, in a land as stubborn and generous as the people who keep its roads open.",
    button: { label: "About High Pass", href: "#contact" },
    image: U("1695954590956-fcc5a72d7986", 2200)
  },

  routes: {
    title: ["Great", "roads", "demand", "great", "company"],
    button: { label: "Get the full calendar", href: "#contact" },
    items: [
      { name: "Khardung La",  meta: "5,359 m · 6 days",  image: U("1670644654521-6fbfffeaba87", 900) },
      { name: "Pangong Tso",  meta: "4,225 m · 8 days",  image: U("1636800877579-b69375ae9532", 900) },
      { name: "Nubra Valley", meta: "3,048 m · 7 days",  image: U("1593118960299-4818285df788", 900) },
      { name: "Changthang",   meta: "4,500 m · 11 days", image: U("1467094568967-95f87ee9c873", 900) },
      { name: "Zanskar",      meta: "3,669 m · 12 days", image: U("1713214414117-5b8acc5aa06d", 900) },
      { name: "Spiti Link",   meta: "3,894 m · 14 days", image: U("1617159156637-dfb8655c9f95", 900) }
    ]
  },

  stories: {
    title: ["Long roads.", "Tall tales."],
    lead: "The latest from High Pass",
    sub: "Field notes, rider diaries and road reports worth reading twice.",
    button: { label: "All field notes", href: "#" },
    items: [
      { title: "Six riders, one puncture kit and the worst tea in Tangtse", date: "28.11.2026", image: U("1758090524309-199d4588e225", 1100), href: "#" },
      { title: "What a 411cc single does above five thousand metres", date: "02.10.2026", image: U("1709874859086-b50e500f4136", 1100), href: "#" },
      { title: "A night with the monks at Diskit", date: "14.09.2026", image: U("1720593446768-45372cd424df", 1100), href: "#" },
      { title: "The road to Leh is open again", date: "21.05.2026", image: U("1758090524388-b98e4a85751d", 1100), href: "#" }
    ]
  },

  contact: [
    { label: "Ride with us",  href: "mailto:ride@highpass.example",  bg: "#0d2a31", fg: "#ff8b21" },
    { label: "Private trip",  href: "mailto:ride@highpass.example",  bg: "#b9391c", fg: "#f0e7d5" },
    { label: "Join the crew", href: "mailto:crew@highpass.example",  bg: "#f3bf52", fg: "#8a3f0c" }
  ],

  menu: {
    image: U("1701599347330-f01207c56ca5", 1400),
    links: [
      { label: "Expeditions", href: "#routes" },
      { label: "About", href: "#about" },
      { label: "Field notes", href: "#stories" },
      { label: "Contact", href: "#contact" },
      { label: "Say hello", href: "#footer" }
    ]
  },

  footer: {
    address: "14 Changspa Road, Leh, Ladakh 194101",
    social: [
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" },
      { label: "Strava", href: "#" }
    ],
    email: "ride@highpass.example",
    copyright: "© High Pass 2026"
  }
};
