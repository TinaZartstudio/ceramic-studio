const works = [
  {
    "id": "C01",
    "title": "Petals in Motion",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "6 × 6 × 6 in",
    "completed": "April 2026"
  },
  {
    "id": "C02",
    "title": "Seasons in Rotation",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "8 × 8 × 6 in",
    "completed": "April 2026"
  },
  {
    "id": "C03",
    "title": "Shifting Terrains",
    "status": "Available",
    "price": 85,
    "dimensions": "8 × 7 × 7 in",
    "completed": "February 2026"
  },
  {
    "id": "C04",
    "title": "The Hollow Within",
    "status": "Available",
    "price": 60,
    "dimensions": "7 × 7 × 6 in",
    "completed": "September 2025"
  },
  {
    "id": "C05",
    "title": "Entwined",
    "status": "Available",
    "price": 80,
    "dimensions": "4.5 × 4.5 × 13 in",
    "completed": "October 2025"
  },
  {
    "id": "C06",
    "title": "Earthbound",
    "status": "Available",
    "price": 45,
    "dimensions": "4.5 × 5 × 4 in",
    "completed": "September 2025"
  },
  {
    "id": "C07",
    "title": "Symbiosis",
    "status": "Available",
    "price": 100,
    "dimensions": "5 × 6 × 7 in",
    "completed": "2026"
  },
  {
    "id": "C08",
    "title": "Orbit",
    "status": "Available",
    "price": 80,
    "dimensions": "2.5 × 9.5 × 9 in",
    "completed": "February 2026"
  },
  {
    "id": "C09",
    "title": "Quiet Horizons",
    "status": "Available",
    "price": 45,
    "dimensions": "2.5 × 6 × 4 in",
    "completed": "November 2025"
  },
  {
    "id": "C10",
    "title": "The Secret Garden",
    "status": "Available",
    "price": 200,
    "dimensions": "6 × 6 × 12 in",
    "completed": "April 2025"
  },
  {
    "id": "C11",
    "title": "Life on Another Planet",
    "status": "Available",
    "price": 180,
    "dimensions": "12 × 12 × 8 in",
    "completed": "April 2025"
  },
  {
    "id": "C12",
    "title": "Wild Orchid",
    "status": "Available",
    "price": 100,
    "dimensions": "7 × 9 × 2 in",
    "completed": "March 2026 (estimated)"
  },
  {
    "id": "C13",
    "title": "Midnight Blossom",
    "status": "Available",
    "price": null,
    "dimensions": "5.5 × 5.5 × 9.5 in",
    "completed": "March 2026"
  },
  {
    "id": "C14",
    "title": "Desert Portal",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "2.5 × 7 × 8 in",
    "completed": "April 2026"
  },
  {
    "id": "C15",
    "title": "Garden Reverie",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "3 × 4.5 × 2.5; 3 × 4 × 3; 3.5 × 5 × 3; 2.5 × 4 × 2.5 in",
    "completed": "March 2025"
  },
  {
    "id": "C16",
    "title": "Visual Jazz",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "3.5 × 3.5 × 3.5; 4 × 4 × 3 in",
    "completed": "February 2025"
  },
  {
    "id": "C17",
    "title": "Earth & Horizon(3 piece set)",
    "status": "Available",
    "price": 110,
    "dimensions": "Plate: 10.5 × 4; cups: 3.5 × 3.5 × 2 in",
    "completed": "March 2026"
  },
  {
    "id": "C18",
    "title": "The Garden Guardian",
    "status": "Available",
    "price": 65,
    "dimensions": "8.5 × 8.5 × 1 in",
    "completed": "March 2025"
  },
  {
    "id": "C19",
    "title": "A Fish in Golden Waters",
    "status": "Available",
    "price": 50,
    "dimensions": "8 × 8 × 1.5 in",
    "completed": "February 2025"
  },
  {
    "id": "C20",
    "title": "Forgotten Language",
    "status": "Available",
    "price": 55,
    "dimensions": "7.5 × 7.5 × 1 in",
    "completed": "March 2025"
  },
  {
    "id": "C21",
    "title": "Indigo Koi (3-piece set)",
    "status": "Available",
    "price": 120,
    "dimensions": "Plate: 8 × 8 × 1; bowl: 6 × 6 × 1.5; cup: 3.5 × 5 × 3 in",
    "completed": "Fall 2024"
  },
  {
    "id": "C22",
    "title": "Dumpling Feast",
    "status": "Available",
    "price": 75,
    "dimensions": "5 × 5 × 1 in",
    "completed": "Fall 2024"
  },
  {
    "id": "C23",
    "title": "Earth and Smoke",
    "status": "Available",
    "price": 45,
    "dimensions": "3 × 4 × 9 in",
    "completed": "November 2025"
  },
  {
    "id": "C24",
    "title": "Feline Personalities (pair)",
    "status": "Available",
    "price": 80,
    "dimensions": "6 × 6 × 1 (each) in",
    "completed": "September 2025"
  },
  {
    "id": "S01",
    "title": "Architectural Tension",
    "status": "Available",
    "price": 70,
    "dimensions": "5 × 4 × 8 in",
    "completed": "August 2026"
  },
  {
    "id": "S02",
    "title": "Bronze Architecture",
    "status": "Available",
    "price": null,
    "dimensions": "4 × 8 × 5 in",
    "completed": "January 2026"
  },
  {
    "id": "S03",
    "title": "Interwoven Currents",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "4.5 × 17 × 4 in",
    "completed": "November 2026"
  },
  {
    "id": "S04",
    "title": "Earth and Midnight(pair)",
    "status": "Available",
    "price": 80,
    "dimensions": "4 × 4.5 × 4; 4 × 4.5 × 4.5 in",
    "completed": "September 2026"
  },
  {
    "id": "S05",
    "title": "Layers of Existence",
    "status": "Artist’s Collection",
    "price": null,
    "dimensions": "8 × 8 × 9.5 in",
    "completed": "October 2026"
  },
  {
    "id": "S06",
    "title": "Earth Impressions(for two)",
    "status": "Available",
    "price": 80,
    "dimensions": "4 × 5.5 × 5.5; 3.5 × 5 × 5; 3.5 × 4.5 × 5 in",
    "completed": "November 2026"
  },
  {
    "id": "S07",
    "title": "Seeds of Abundance — Seed I",
    "status": "Available",
    "price": 150,
    "dimensions": "9 × 9 × 1.5 in",
    "completed": "September 2026"
  },
  {
    "id": "S08",
    "title": "Germination — Seed II",
    "status": "Studio Archive",
    "price": null,
    "dimensions": "7.5 × 7.5 × 2 in",
    "completed": "September 2026"
  },
  {
    "id": "S09",
    "title": "Dormancy — Seed III",
    "status": "Available",
    "price": 110,
    "dimensions": "6.5 × 6.5 × 1.5 in",
    "completed": "October 2026"
  },
  {
    "id": "S10",
    "title": "Convergence",
    "status": "Available",
    "price": 85,
    "dimensions": "9 × 12 × 8 in",
    "completed": "October 2026"
  },
  {
    "id": "S11",
    "title": "Quiet Machinery",
    "status": "Available",
    "price": 65,
    "dimensions": "6 × 6 × 6 in",
    "completed": "September 2026"
  },
  {
    "id": "S12",
    "title": "Tidal Architecture",
    "status": "Available",
    "price": 85,
    "dimensions": "8 × 8 × 5.5 in",
    "completed": "October 2026"
  },
  {
    "id": "S13",
    "title": "Two Seasons",
    "status": "Available",
    "price": 65,
    "dimensions": "5 × 8 × 6.5 in",
    "completed": "November 2026"
  },
  {
    "id": "S14",
    "title": "Shifting Landscape",
    "status": "Available",
    "price": 55,
    "dimensions": "8 × 9 × 2.5 in",
    "completed": "September 2026"
  },
  {
    "id": "S15",
    "title": "Unfolding",
    "status": "Available",
    "price": 50,
    "dimensions": "2.5 × 3.5 × 6 in",
    "completed": "September 2026"
  }
];
