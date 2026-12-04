/*
  PROJECTS — the only file to edit to add, remove or reorder work.

  Each project:
    slug      -> the page address: anavalfernandez.com/work/<slug>
    file      -> file name (without .mp4) of:
                   the full video on R2   https://video.anavalfernandez.com/<file>.mp4
                   the 5s preview          /assets/previews/<file>.mp4
                   the cover image         /assets/posters/<file>.jpg
    heading   -> big title (usually the brand)
    sub       -> second line (campaign / title)
    credits   -> list of [label, value] shown on the project page and on hover on the home page
                 (order: Director, Role, Production Company, Type)

  The order here is the order on the home page.
*/
window.VIDEO_BASE = "https://video.anavalfernandez.com/";

window.PROJECTS = [
  { slug: "nba", file: "01-nba-the-air-belongs-to-those-who-dream",
    heading: "NBA", sub: "El aire es de los que sueñan",
    credits: [["Director", "Amaury Barrera"], ["Role", "Line Producer"], ["Production Company", "PRIMO"], ["Type", "Short Film"]] },

  { slug: "lala-teleton", file: "02-lala-teleton-alejandra-kelly",
    heading: "Lala + Teletón", sub: "Tú cambias todo",
    credits: [["Directors", "Alejandra Kelly & Amaury Barrera"], ["Role", "Production Manager"], ["Production Company", "Cicatriz"], ["Type", "Campaign"]] },

  { slug: "flamin-hot", file: "03-flamin-hot-doritos-lava",
    heading: "Flamin’ Hot", sub: "Muy Hot",
    credits: [["Director", "Rodrigo Valdes"], ["Role", "Project Manager (Agency Virtue)"], ["Production Company", "The Maestros"], ["Type", "Commercial"]] },

  { slug: "mas-de-lo-que-se-decir", file: "04-sofia-campos-mas-de-lo-que-se-decir",
    heading: "Más de lo que sé decir", sub: "Sofía Campos",
    credits: [["Artist", "Sofía Campos"], ["Director", "Giuliana Tommasi"], ["Role", "Production Manager"], ["Production Company", "The Maestros"], ["Type", "Music Video"]] },

  { slug: "cheetos", file: "05-cheetos-isla-negra",
    heading: "Cheetos", sub: "Promesas",
    credits: [["Directors", "Clan (Nico & Fede)"], ["Role", "Executive Producer"], ["Production Company", "PRIMO"], ["Type", "Commercial"]] },

  { slug: "sprite-i-love-u-hater", file: "06-sprite-marmaremoto",
    heading: "Sprite", sub: "I ♥ U Hater",
    credits: [["Director", "Nicotine"], ["Role", "Project Manager (Agency Virtue)"], ["Production Company", "Landia"], ["Type", "Commercial"]] },

  { slug: "nescafe-passion", file: "07-nescafe-taster-choice-aventura",
    heading: "Nescafé Taster’s Choice", sub: "Passion",
    credits: [["Director", "Gonzalo Oliveró"], ["Role", "Executive Producer Coordinator"], ["Production Company", "The Maestros"], ["Type", "Commercial"]] },

  { slug: "burger-king-tamarindo", file: "08-burger-king-tamarindo-king",
    heading: "Burger King", sub: "King Tamarindo",
    credits: [["Directors", "Rodrigo Valdes & Juan Flesca"], ["Role", "Executive Producer Coordinator"], ["Production Company", "The Maestros"], ["Type", "Commercial"]] },

  { slug: "todos-los-tacos-hard-shell", file: "09-todos-los-tacos-t4-e1-hard-shell-taco",
    heading: "Mundet", sub: "Todos los Tacos · S4 E1: Hard Shell",
    credits: [["Brand", "Mundet"], ["Role", "Project Manager (Agency Virtue)"], ["Production Company", "VICE"], ["Type", "Series"]] },

  { slug: "todos-los-tacos-fish-taco", file: "10-todos-los-tacos-t4-e2-taco-baja",
    heading: "Mundet", sub: "Todos los Tacos · S4 E2: Fish Taco",
    credits: [["Brand", "Mundet"], ["Role", "Project Manager (Agency Virtue)"], ["Production Company", "VICE"], ["Type", "Series"]] },

  { slug: "todos-los-tacos-burrito", file: "11-todos-los-tacos-t4-e3-burritos",
    heading: "Mundet", sub: "Todos los Tacos · S4 E3: Burrito",
    credits: [["Brand", "Mundet"], ["Role", "Project Manager (Agency Virtue)"], ["Production Company", "VICE"], ["Type", "Series"]] },

  { slug: "sprite-pndjos", file: "12-sprite-pndjos",
    heading: "Sprite", sub: "PNDJOS",
    credits: [["Director", "Alina Montero"], ["Role", "Executive Producer"], ["Production Company", "The Maestros"], ["Type", "Commercial"]] },

  { slug: "kfc-rockstar", file: "14-kfc-rockstar-megabox",
    heading: "KFC", sub: "Rockstar",
    credits: [["Director", "Las Flaminguettes"], ["Role", "Executive Producer"], ["Production Company", "The Maestros"], ["Type", "Commercial"]] },

  { slug: "burger-king-biscoff", file: "15-burger-king-helado-biscoff",
    heading: "Burger King", sub: "Biscoff",
    credits: [["Director", "Eduardo Ávila"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "bimbo-sponch", file: "16-bimbo-sponch",
    heading: "Bimbo", sub: "Tabletop — Sponch",
    credits: [["Director", "Xander Bartole"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "bimbo-barritas", file: "17-bimbo-barritas",
    heading: "Bimbo", sub: "Tabletop — Barritas",
    credits: [["Director", "Xander Bartole"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "bimbo-pan-blanco", file: "18-bimbo-pan-blanco",
    heading: "Bimbo", sub: "Tabletop — Pan Blanco",
    credits: [["Director", "Xander Bartole"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "bimbo-triki-trakes", file: "19-bimbo-triki-trakes",
    heading: "Bimbo", sub: "Tabletop — Triki Trakes",
    credits: [["Director", "Xander Bartole"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "bimbo-familia-parrilleros", file: "20-bimbo-fam-parrillera",
    heading: "Bimbo", sub: "Tabletop — Familia Parrilleros",
    credits: [["Director", "Xander Bartole"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "bimbo-medias-noches", file: "21-bimbo-medias-noches",
    heading: "Bimbo", sub: "Tabletop — Medias Noches",
    credits: [["Director", "Xander Bartole"], ["Role", "Executive Producer"], ["Production Company", "FFFRAME"], ["Type", "Commercial"]] },

  { slug: "sacrificio", file: "22-sacrificio",
    heading: "Sacrificio", sub: "Short Film",
    credits: [["Director", "Amaury Barrera"], ["Role", "Production Manager"], ["Production", "Independent Project"], ["Type", "Short Film"]] },

  { slug: "wells-fargo", file: "23-wells-fargo-camiseta",
    heading: "Wells Fargo", sub: "Selección Mexicana",
    credits: [["Director", "Luisa Kracht"], ["Role", "Production Manager"], ["Production Company", "Oriental Films (Service)"], ["Type", "Commercial"]] },

  { slug: "velo", file: "24-velo-hassle-free",
    heading: "VELO", sub: "Hassle-Free and Just for Me",
    credits: [["Director", "Alden Wallace"], ["Role", "Production Coordinator"], ["Production Company", "The Maestros (Service)"], ["Type", "Commercial"]] },

  { slug: "samsung-nfl", file: "25-samsung-100-nfl",
    heading: "Samsung", sub: "NFL",
    credits: [["Director", "Toño Maya"], ["Role", "Project Manager"], ["Production Company", "Central Films"], ["Type", "Commercial"]] }
];
