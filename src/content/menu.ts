import type { Filling, MenuCategory, MenuItem } from "@/types/content";

// Update menu items, descriptions, prices, images, and dietary tags here.
export const menuCategories: MenuCategory[] = [
  { id: "appetizers", title: { en: "Appetizers", es: "Entradas" } },
  { id: "main", title: { en: "Mains", es: "Platos Principales" } },
  { id: "desserts", title: { en: "Desserts", es: "Postres" } },
];

export const fillings: Filling[] = [
  { id: "pollo", name: { en: "Chicken", es: "Pollo" }, description: { en: "Marinated chicken", es: "Pollo marinado" } },
  { id: "asada", name: { en: "Steak", es: "Asada" }, description: { en: "Seasoned steak", es: "Carne de res sazonada" } },
  { id: "chorizo", name: { en: "Chorizo", es: "Chorizo" }, description: { en: "Spiced pork sausage", es: "Chorizo de cerdo" } },
  { id: "campechano", name: { en: "Steak and Chorizo", es: "Campechano" }, description: { en: "Steak and chorizo mix", es: "Mezcla de asada y chorizo" } },
  { id: "carnitas", name: { en: "Carnitas", es: "Carnitas" }, description: { en: "Slow-cooked pork", es: "Cerdo" } },
  { id: "suadero", name: { en: "Brisket", es: "Suadero" }, description: { en: "Tender beef brisket", es: "Suadero de res" } },
  { id: "tripa", name: { en: "Tripe", es: "Tripa" }, description: { en: "Crisped tripe", es: "Tripa" } },
  { id: "lengua", name: { en: "Beef Tongue", es: "Lengua" }, description: { en: "Tender beef tongue", es: "Lengua de res" } },
];

export const menuItems: MenuItem[] = [
  {
    id: "nachos-queso-blanco",
    category: "appetizers",
    name: { en: "Nachos with White Cheese", es: "Nachos con Queso Blanco" },
    description: { en: "Tortilla chips, melted queso blanco.", es: "Totopos, queso blanco derretido." },
    image: "/images/menu/NachosWithQuesoBlanco.avif",
  },
  {
    id: "vico-taco",
    category: "main",
    name: { en: "Vico Taco", es: "Vico Taco" },
    description: {
      en: "Al pastor, melted white cheese, grilled pineapple, onion, cilantro, guacamole, two corn tortillas.",
      es: "Pastor, queso blanco derretido, pina asada, cebolla, cilantro, guacamole, dos tortillas de maiz.",
    },
    image: "/images/menu/VicoTaco.avif",
    featured: true,
  },
  {
    id: "queso-carne-taco",
    category: "main",
    name: { en: "Steak and Cheese Taco", es: "Taco Queso Carne" },
    description: {
      en: "Steak, melted white cheese, grilled onions, flour tortilla.",
      es: "Carne asada, queso blanco derretido, cebolla asada, tortilla de harina.",
    },
    image: "/images/menu/QuesoCarneTaco.avif",
    featured: true,
  },
  {
    id: "taco-gringa",
    category: "main",
    name: { en: "Gringa Taco", es: "Taco Gringa" },
    description: {
      en: "Al pastor, melted white cheese, onion, cilantro, pineapple, guacamole salsa, flour tortilla.",
      es: "Pastor, queso blanco derretido, cebolla, cilantro, pina, salsa de guacamole, tortilla de harina.",
    },
    image: "/images/menu/TacoGringa.avif",
    featured: true,
  },
  {
    id: "choriqueso-taco",
    category: "main",
    name: { en: "Chorizo and Cheese Taco", es: "Taco de Choriqueso" },
    description: { en: "Chorizo, melted cheese, grilled onions, flour tortilla.", es: "Chorizo, queso derretido, cebolla asada, tortilla de harina." },
    image: "/images/menu/ChoiquesoTaco.avif",
  },
  {
    id: "tacos",
    category: "main",
    name: { en: "Tacos", es: "Tacos" },
    description: { en: "Choice of protein, onion, cilantro, two corn tortillas.", es: "Carne de tu eleccion, cebolla, cilantro, dos tortillas de maiz." },
    image: "/images/menu/Tacos.avif",
  },
  {
    id: "volcanes",
    category: "main",
    name: { en: "Volcanes", es: "Volcanes" },
    description: {
      en: "Choice of protein, melted cheese, avocado sauce, onion, cilantro, two crispy toasted tortillas.",
      es: "Carne de tu eleccion, queso derretido, salsa de aguacate, cebolla, cilantro, dos tortillas tostadas y crujientes.",
    },
    image: "/images/menu/Volcanes.avif",
    featured: true,
  },
  {
    id: "tortas",
    category: "main",
    name: { en: "Tortas", es: "Tortas" },
    description: {
      en: "Choice of protein, mayonnaise, cilantro, onion, beans, cheese, lettuce, tomato, toasted bolillo.",
      es: "Carne de tu eleccion, mayonesa, cilantro, cebolla, frijoles, queso, lechuga, tomate, bolillo tostado.",
    },
    image: "/images/menu/Torta.avif",
  },
  {
    id: "nachos",
    category: "main",
    name: { en: "Nachos", es: "Nachos" },
    description: {
      en: "Choice of protein, melted cheese, tomatoes, jalapenos, beans, cilantro, onion, guacamole, tortilla chips.",
      es: "Carne de tu eleccion, queso derretido, tomate, jalapenos, frijoles, cilantro, cebolla, guacamole, totopos.",
    },
    image: "/images/menu/Nachos.avif",
  },
  {
    id: "burritos",
    category: "main",
    name: { en: "Burritos", es: "Burritos" },
    description: {
      en: "Choice of protein, cilantro, onion, rice, beans, cheese, lettuce, tomato, flour tortilla.",
      es: "Carne de tu eleccion, cilantro, cebolla, arroz, frijoles, queso, lechuga, tomate, tortilla de harina.",
    },
    image: "/images/menu/Burrito.avif",
  },
  {
    id: "quesadillas",
    category: "main",
    name: { en: "Quesadillas", es: "Quesadillas" },
    description: {
      en: "Choice of protein, melted white cheese, onion, cilantro, flour tortilla, lettuce and tomato on the side.",
      es: "Carne de tu eleccion, queso blanco derretido, cebolla, cilantro, tortilla de harina, lechuga y tomate al lado.",
    },
    image: "/images/menu/Quesadilla.avif",
  },
  { id: "chocoflan", category: "desserts", name: { en: "Chocoflan", es: "Chocoflan" } },
  { id: "tres-leches", category: "desserts", name: { en: "Tres Leches", es: "Pastel de Tres Leches" } },
  { id: "chocolate-tres-leches", category: "desserts", name: { en: "Chocolate Tres Leches", es: "Pastel de Tres Leches de Chocolate" }, image: "/images/menu/TresLechesChocolate.avif" },
];
