export type Spot = {
  id: string; // WICHTIG: Jede Tour braucht eine ID für die URL
  title: string;
  duration: string;
  price: string;
  img: string;
};

export type City = {
  city: string;
  title: string;
  description: string;
  img: string;
  spots: Spot[];
};

export const tours: City[] = [
  // Cusco
  {
    city: "Cusco",
    title: "Das goldene Herz des Reiches",
    description:
      "Cusco liegt auf 3.400m Höhe. Wer Cusco betritt, spürt die Energie der Inka. Es ist nicht nur eine Stadt, es ist ein lebendes Denkmal, in dem jeder Schritt auf jahrtausendealtem Stein widerhallt.",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=500",
    spots: [
      {
        id: "machu-picchu",
        title: "Machu Picchu Express",
        duration: "1 Tag",
        price: "299€",
        img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=500",
      },
      {
        id: "sacsayhuaman",
        title: "City Tour & Sacsayhuamán",
        duration: "4 Std.",
        price: "45€",
        img: "https://images.unsplash.com/photo-1640549768697-6e9483127244?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: "rainbowmountain",
        title: "Rainbow Mountain Trek",
        duration: "1 Tag",
        price: "65€",
        img: "https://images.unsplash.com/photo-1674104115289-0e57dd4268b6?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: "sacsayhuaman-city-tour",
        title: "City Tour & Sacsayhuamán",
        price: "45€",
        duration: "4 Std.",
        img: "https://images.unsplash.com/photo-1640549768697-6e9483127244?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
    ],
  },
  // Arequipa
  {
    city: "Arequipa",
    title: "Die weiße Stadt",
    description:
      "Bewacht vom majestätischen Vulkan Misti, strahlt Arequipa eine Eleganz aus weißem Vulkangestein aus. Besuchen: Das Kloster Santa Catalina und den Colca Canyon. Essen: Rocoto Relleno (scharfe gefüllte Paprika). Genießen: Den Sonnenuntergang auf einer Dachterrasse direkt an der Kathedrale.",
    img: "https://images.unsplash.com/photo-1617382119463-101efd32d048?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    spots: [
      {
        id: "colca-canyon",
        title: "Colca Canyon Trekking",
        duration: "2 Tage",
        price: "120€",
        img: "https://images.unsplash.com/photo-1617382119463-101efd32d048?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: "sillar-route",
        title: "Sillar Route & Kloster",
        duration: "5 Std.",
        price: "35€",
        img: "https://images.unsplash.com/photo-1597188446821-359133fe0729?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
    ],
  },
  // PUNO (1 Tour)
  {
    city: "Puno",
    title: "Uros-Titika-See",
    description:
      "Hier am Titicacasee scheint der Himmel greifbar nah – ein Ort, an dem Wasser und Legenden verschmelzen. Besuchen: Die schwimmenden Inseln der Uros und die Insel Taquile. Essen: Frische Trucha frita (Forelle). Genießen: Die absolute Stille und den Sternenhimmel über dem höchsten schiffbaren See der Welt.",
    img: "https://images.unsplash.com/photo-1536705284215-000a0c2f0406?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    spots: [
      {
        id: "Uros-Taquile-Inseln",
        title: "Uros & Taquile Inseln",
        duration: "1 Tag",
        price: "55€",
        img: "https://images.unsplash.com/photo-1536705284215-000a0c2f0406?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: "puno-city",
        title: "City-Tour",
        duration: "1 Tag",
        price: "55€",

        img: "https://images.unsplash.com/photo-1568805647831-79a19e414f21?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: "Sillustani Gra",
        title: "Sillustani Grabtürme",
        duration: "4 Std.",
        price: "40€",
        img: "https://images.unsplash.com/photo-1620417396507-9a57523d16a6?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: "titikaka-lake",
        title: "Ttikaka See",
        duration: "Tages Flug",
        price: "40€",
        img: "https://images.unsplash.com/photo-1668982781588-7e3c0f970fc5?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
    ],
  },
];
