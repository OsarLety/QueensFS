import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import AuthModal from "../components/AuthModal";
import "./CategoryProducts.css";

// Base de datos simulada de productos por categoría
const productsDatabase: Record<string, any[]> = {
  // Ropa de Mujer
  "ropa-mujer": [
    {
      id: 101,
      name: "Vestido Floral Estampado",
      price: 32800,
      category: "Ropa de Mujer",
      image:
        "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=800&q=80",
      description: "Vestido largo con estampado floral, ideal para primavera",
      sizes: ["XS", "S", "M", "L"],
      colors: ["Multicolor", "Azul", "Rosa"],
    },
    {
      id: 102,
      name: "Blusa Elegante de Seda",
      price: 26200,
      category: "Ropa de Mujer",
      image:
        "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80",
      description: "Blusa de seda con detalles en los puños",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blanco", "Negro", "Burdeos"],
    },
    {
      id: 103,
      name: "Pantalón Palazzo",
      price: 29500,
      category: "Ropa de Mujer",
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      description: "Pantalón ancho y fluido, muy cómodo",
      sizes: ["S", "M", "L"],
      colors: ["Negro", "Beige", "Verde"],
    },
    {
      id: 104,
      name: "Falda Midi Plisada",
      price: 23000,
      category: "Ropa de Mujer",
      image:
        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
      description: "Falda plisada con cintura elástica",
      sizes: ["XS", "S", "M", "L"],
      colors: ["Rosa", "Azul marino", "Gris"],
    },
    {
      id: 105,
      name: "Blazer Estructurado",
      price: 45900,
      category: "Ropa de Mujer",
      image:
        "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=80",
      description: "Blazer de corte moderno para ocasiones especiales",
      sizes: ["S", "M", "L"],
      colors: ["Negro", "Crema", "Rosa"],
    },
    {
      id: 106,
      name: "Top Crop Básico",
      price: 13100,
      category: "Ropa de Mujer",
      image:
        "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80",
      description: "Top corto básico, combina con todo",
      sizes: ["XS", "S", "M", "L"],
      colors: ["Blanco", "Negro", "Gris", "Verde"],
    },
  ],

  // Ropa de Hombre
  "ropa-hombre": [
    {
      id: 201,
      name: "Camisa Oxford",
      price: 23000,
      category: "Ropa de Hombre",
      image:
        "https://images.unsplash.com/photo-1598033129077-9c5a9b4a9e9f?auto=format&fit=crop&w=800&q=80",
      description: "Camisa clásica de algodón",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blanco", "Azul", "Rosa"],
    },
    {
      id: 202,
      name: "Pantalón Chino",
      price: 29500,
      category: "Ropa de Hombre",
      image:
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
      description: "Pantalón chino de corte slim",
      sizes: ["30", "32", "34", "36"],
      colors: ["Beige", "Azul marino", "Gris"],
    },
    {
      id: 203,
      name: "Chaqueta Vaquera",
      price: 39400,
      category: "Ropa de Hombre",
      image:
        "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=800&q=80",
      description: "Chaqueta denim clásica",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Azul claro", "Azul oscuro"],
    },
  ],

  // Vestidos Cortos
  "vestidos-cortos": [
    {
      id: 301,
      name: "Vestido Casual Floral",
      price: 26200,
      category: "Vestidos Cortos",
      image:
        "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=800&q=80",
      description: "Vestido corto con estampado floral",
      sizes: ["XS", "S", "M", "L"],
      colors: ["Multicolor", "Azul"],
    },
    {
      id: 302,
      name: "Vestido Negro Noche",
      price: 32800,
      category: "Vestidos Cortos",
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      description: "Elegante vestido negro para ocasiones especiales",
      sizes: ["S", "M", "L"],
      colors: ["Negro"],
    },
  ],

  // Zapatillas
  zapatillas: [
    {
      id: 401,
      name: "Sneakers Blancas",
      price: 39400,
      category: "Zapatillas",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      description: "Zapatillas deportivas blancas",
      sizes: ["36", "37", "38", "39", "40", "41", "42"],
      colors: ["Blanco", "Negro"],
    },
    {
      id: 402,
      name: "Nike Air Max",
      price: 59000,
      category: "Zapatillas",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      description: "Zapatillas con cámara de aire",
      sizes: ["38", "39", "40", "41", "42", "43"],
      colors: ["Rojo", "Azul", "Negro"],
    },
  ],

  // Bolsos
  bolsos: [
    {
      id: 501,
      name: "Bolso de Cuero",
      price: 52500,
      category: "Bolsos",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      description: "Bolso de cuero genuino",
      sizes: ["Único"],
      colors: ["Negro", "Marrón", "Crema"],
    },
    {
      id: 502,
      name: "Mochila Urbana",
      price: 32800,
      category: "Bolsos",
      image:
        "https://images.unsplash.com/photo-1622560480654-962d9f2d961f?auto=format&fit=crop&w=800&q=80",
      description: "Mochila resistente para el día a día",
      sizes: ["Único"],
      colors: ["Gris", "Negro", "Verde"],
    },
  ],

  // ── Categorías desde Categories.tsx ──

  // Vestidos (id: "vestidos")
  vestidos: [
    {
      id: 601,
      name: "Vestido Floral Largo",
      price: 39400,
      category: "Vestidos",
      image:
        "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=800&q=80",
      description: "Vestido largo con estampado floral, ideal para verano",
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Multicolor", "Azul", "Rosa"],
    },
    {
      id: 602,
      name: "Vestido Negro de Noche",
      price: 59000,
      category: "Vestidos",
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      description: "Elegante vestido negro para ocasiones especiales",
      sizes: ["S", "M", "L"],
      colors: ["Negro"],
    },
    {
      id: 603,
      name: "Vestido Midi Satinado",
      price: 49200,
      category: "Vestidos",
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80",
      description: "Vestido midi en satén con escote en V",
      sizes: ["XS", "S", "M", "L"],
      colors: ["Champán", "Burdeos", "Verde esmeralda"],
    },
    {
      id: 604,
      name: "Vestido Casual Rayas",
      price: 26200,
      category: "Vestidos",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
      description: "Vestido casual de rayas para el día a día",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Azul/Blanco", "Negro/Blanco"],
    },
    {
      id: 605,
      name: "Vestido Lino Verano",
      price: 32800,
      category: "Vestidos",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
      description: "Vestido de lino fresco y transpirable",
      sizes: ["XS", "S", "M", "L"],
      colors: ["Blanco", "Beige", "Naranja"],
    },
  ],

  // Zapatos (id: "zapatos")
  zapatos: [
    {
      id: 701,
      name: "Tacones Stiletto",
      price: 52500,
      category: "Zapatos",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
      description: "Tacones de aguja elegantes para ocasiones especiales",
      sizes: ["36", "37", "38", "39", "40", "41"],
      colors: ["Negro", "Nude", "Rojo"],
    },
    {
      id: 702,
      name: "Sneakers Blancas",
      price: 39400,
      category: "Zapatos",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      description: "Zapatillas deportivas blancas clásicas",
      sizes: ["36", "37", "38", "39", "40", "41", "42"],
      colors: ["Blanco", "Negro"],
    },
    {
      id: 703,
      name: "Botas Chelsea",
      price: 62300,
      category: "Zapatos",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      description: "Botas Chelsea de cuero con elástico lateral",
      sizes: ["37", "38", "39", "40", "41"],
      colors: ["Negro", "Marrón"],
    },
    {
      id: 704,
      name: "Sandalias Planas",
      price: 23000,
      category: "Zapatos",
      image:
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
      description: "Sandalias planas cómodas para el verano",
      sizes: ["36", "37", "38", "39", "40"],
      colors: ["Dorado", "Plateado", "Marrón"],
    },
    {
      id: 705,
      name: "Deportivas Running",
      price: 59000,
      category: "Zapatos",
      image:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
      description: "Zapatillas de running con amortiguación",
      sizes: ["37", "38", "39", "40", "41", "42"],
      colors: ["Azul/Blanco", "Negro/Rojo", "Rosa/Gris"],
    },
  ],

  // Accesorios (id: "accesorios")
  accesorios: [
    {
      id: 801,
      name: "Bolso de Mano Charol",
      price: 43300,
      category: "Accesorios",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      description: "Bolso de mano en charol con cierre dorado",
      sizes: ["Único"],
      colors: ["Negro", "Rojo", "Nude"],
    },
    {
      id: 802,
      name: "Collar Dorado Perlas",
      price: 19700,
      category: "Accesorios",
      image:
        "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=800&q=80",
      description: "Collar de perlas artificiales con baño en oro",
      sizes: ["Único"],
      colors: ["Dorado", "Plateado"],
    },
    {
      id: 803,
      name: "Cinturón de Cuero",
      price: 16400,
      category: "Accesorios",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      description: "Cinturón de cuero genuino con hebilla metálica",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Negro", "Marrón"],
    },
    {
      id: 804,
      name: "Gafas de Sol Aviador",
      price: 26200,
      category: "Accesorios",
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      description: "Gafas de sol estilo aviador con lentes espejo",
      sizes: ["Único"],
      colors: ["Dorado/Azul", "Plateado/Gris", "Negro/Verde"],
    },
    {
      id: 805,
      name: "Pañuelo Seda Estampado",
      price: 13100,
      category: "Accesorios",
      image:
        "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
      description: "Pañuelo de seda con estampado floral",
      sizes: ["Único"],
      colors: ["Multicolor", "Azul/Blanco", "Rojo/Negro"],
    },
  ],

  // Ropa de Niños (id: "ropa-ninos")
  "ropa-ninos": [
    {
      id: 901,
      name: "Conjunto Niña Flores",
      price: 19700,
      category: "Ropa Infantil",
      image:
        "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
      description: "Conjunto de camiseta y falda con estampado floral",
      sizes: ["2A", "4A", "6A", "8A", "10A"],
      colors: ["Rosa", "Amarillo", "Azul"],
    },
    {
      id: 902,
      name: "Pantalón Jogger Niño",
      price: 13100,
      category: "Ropa Infantil",
      image:
        "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
      description: "Pantalón jogger cómodo para niños activos",
      sizes: ["4A", "6A", "8A", "10A", "12A"],
      colors: ["Gris", "Azul marino", "Negro"],
    },
    {
      id: 903,
      name: "Vestido Niña Fiesta",
      price: 23000,
      category: "Ropa Infantil",
      image:
        "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
      description: "Vestido de tul para ocasiones especiales",
      sizes: ["2A", "4A", "6A", "8A"],
      colors: ["Rosa", "Blanco", "Lila"],
    },
    {
      id: 904,
      name: "Camiseta Gráfica Niño",
      price: 9800,
      category: "Ropa Infantil",
      image:
        "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
      description: "Camiseta con estampado gráfico divertido",
      sizes: ["4A", "6A", "8A", "10A", "12A", "14A"],
      colors: ["Blanco", "Gris", "Azul"],
    },
  ],

  // Belleza (id: "belleza")
  belleza: [
    {
      id: 1001,
      name: "Paleta de Sombras",
      price: 16400,
      category: "Belleza",
      image:
        "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=800&q=80",
      description: "Paleta de 18 sombras de ojos con acabados mate y shimmer",
      sizes: ["Único"],
      colors: ["Tierra", "Ahumados", "Colorida"],
    },
    {
      id: 1002,
      name: "Sérum Vitamina C",
      price: 23000,
      category: "Belleza",
      image:
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80",
      description: "Sérum iluminador con vitamina C al 20%",
      sizes: ["30ml", "50ml"],
      colors: ["Único"],
    },
    {
      id: 1003,
      name: "Labial Mate Larga Duración",
      price: 9800,
      category: "Belleza",
      image:
        "https://images.unsplash.com/photo-1586495777744-4e6232bf2571?auto=format&fit=crop&w=800&q=80",
      description: "Labial mate de larga duración, hasta 12 horas",
      sizes: ["Único"],
      colors: ["Rojo", "Nude", "Rosa", "Coral", "Burdeos"],
    },
    {
      id: 1004,
      name: "Crema Hidratante SPF50",
      price: 13100,
      category: "Belleza",
      image:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
      description: "Crema hidratante con protección solar SPF50",
      sizes: ["50ml", "100ml"],
      colors: ["Único"],
    },
  ],

  // Perfumes (id: "perfumes")
  perfumes: [
    {
      id: 1101,
      name: "Eau de Parfum Rose Noir",
      price: 39400,
      category: "Perfumes",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      description: "Fragancia floral con notas de rosa negra y ámbar",
      sizes: ["30ml", "50ml", "100ml"],
      colors: ["Único"],
    },
    {
      id: 1102,
      name: "Cologne Homme Boisé",
      price: 32800,
      category: "Perfumes",
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80",
      description: "Colonia masculina con notas de madera y cedro",
      sizes: ["50ml", "100ml"],
      colors: ["Único"],
    },
    {
      id: 1103,
      name: "Perfume Unisex Citrus",
      price: 29500,
      category: "Perfumes",
      image:
        "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
      description: "Fragancia unisex fresca con notas cítricas",
      sizes: ["30ml", "50ml", "100ml"],
      colors: ["Único"],
    },
  ],

  // Hogar (id: "hogar")
  hogar: [
    {
      id: 1201,
      name: "Set de Ollas Inox",
      price: 59000,
      category: "Hogar",
      image:
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
      description: "Set de 5 ollas de acero inoxidable con tapa",
      sizes: ["Único"],
      colors: ["Plateado"],
    },
    {
      id: 1202,
      name: "Juego de Cama Premium",
      price: 39400,
      category: "Hogar",
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
      description: "Juego de cama de 4 piezas en algodón 400 hilos",
      sizes: ["90cm", "135cm", "150cm", "180cm"],
      colors: ["Blanco", "Gris", "Azul marino", "Beige"],
    },
    {
      id: 1203,
      name: "Cafetera Espresso",
      price: 52500,
      category: "Hogar",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      description: "Cafetera espresso de 15 bares de presión",
      sizes: ["Único"],
      colors: ["Negro", "Plateado", "Rojo"],
    },
    {
      id: 1204,
      name: "Lámpara de Mesa Nórdica",
      price: 29500,
      category: "Hogar",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      description: "Lámpara de mesa de estilo escandinavo con pantalla de lino",
      sizes: ["Único"],
      colors: ["Blanco", "Negro", "Beige"],
    },
    {
      id: 1205,
      name: "Toallas de Baño Rizo",
      price: 16400,
      category: "Hogar",
      image:
        "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80",
      description: "Pack de 2 toallas de baño en algodón rizo 600g",
      sizes: ["50x90cm", "70x140cm"],
      colors: ["Blanco", "Gris", "Azul", "Verde"],
    },
  ],

  // Relojes (id: "relojes")
  relojes: [
    {
      id: 1301,
      name: "Reloj Minimalist Gold",
      price: 59000,
      category: "Relojes",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      description:
        "Reloj de pulsera minimalista con correa de cuero y esfera dorada",
      sizes: ["Único"],
      colors: ["Dorado/Marrón", "Plateado/Negro", "Rosado/Beige"],
    },
    {
      id: 1302,
      name: "Smartwatch Pro Series",
      price: 98400,
      category: "Relojes",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
      description: "Smartwatch con monitor cardíaco, GPS y pantalla AMOLED",
      sizes: ["40mm", "44mm"],
      colors: ["Negro", "Plata", "Azul medianoche"],
    },
    {
      id: 1303,
      name: "Reloj Clásico Automático",
      price: 150900,
      category: "Relojes",
      image:
        "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80",
      description: "Reloj mecánico automático con movimiento suizo visible",
      sizes: ["Único"],
      colors: ["Plata/Blanco", "Dorado/Negro", "Bronce/Azul"],
    },
    {
      id: 1304,
      name: "Reloj Deportivo Cronógrafo",
      price: 78700,
      category: "Relojes",
      image:
        "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80",
      description:
        "Reloj deportivo con función cronógrafo y resistencia al agua 100m",
      sizes: ["Único"],
      colors: ["Negro/Rojo", "Azul/Plata", "Verde militar"],
    },
    {
      id: 1305,
      name: "Reloj Mujer Cristales",
      price: 49200,
      category: "Relojes",
      image:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
      description:
        "Elegante reloj femenino con cristales en el bisel y correa de malla",
      sizes: ["Único"],
      colors: ["Dorado/Blanco", "Rosado", "Plateado"],
    },
    {
      id: 1306,
      name: "Reloj Vintage Retro",
      price: 42600,
      category: "Relojes",
      image:
        "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80",
      description: "Reloj de estilo vintage con correa de piel envejecida",
      sizes: ["Único"],
      colors: ["Marrón/Crema", "Negro/Gris", "Azul/Beige"],
    },
  ],

  // Fragancias (id: "fragancias")
  fragancias: [
    {
      id: 1401,
      name: "Chanel Nº5 (similar)",
      price: 45900,
      category: "Fragancias",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      description:
        "Fragancia floral aldehídica con notas de ylang-ylang y sándalo",
      sizes: ["30ml", "50ml", "100ml"],
      colors: ["Único"],
    },
    {
      id: 1402,
      name: "Oud Royal Intense",
      price: 59000,
      category: "Fragancias",
      image:
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
      description:
        "Perfume oriental intenso con notas de oud, ámbar y madera de cedro",
      sizes: ["50ml", "100ml"],
      colors: ["Único"],
    },
    {
      id: 1403,
      name: "Aqua di Mare Fresca",
      price: 32800,
      category: "Fragancias",
      image:
        "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80",
      description:
        "Colonia acuática fresca con notas marinas, bergamota y musgo blanco",
      sizes: ["30ml", "75ml", "150ml"],
      colors: ["Único"],
    },
    {
      id: 1404,
      name: "Rose Noire Elixir",
      price: 52500,
      category: "Fragancias",
      image:
        "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=800&q=80",
      description: "Eau de parfum con rosa negra, pachulí y vainilla ahumada",
      sizes: ["30ml", "50ml", "100ml"],
      colors: ["Único"],
    },
    {
      id: 1405,
      name: "Vanilla Blossom",
      price: 29500,
      category: "Fragancias",
      image:
        "https://images.unsplash.com/photo-1588514912908-e6de8e2f1c66?auto=format&fit=crop&w=800&q=80",
      description: "Perfume dulce y cálido con vainilla, jazmín y almizcle",
      sizes: ["50ml", "100ml"],
      colors: ["Único"],
    },
    {
      id: 1406,
      name: "Sport Homme Frais",
      price: 26200,
      category: "Fragancias",
      image:
        "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=800&q=80",
      description: "Colonia masculina deportiva con cítricos, menta y madera",
      sizes: ["75ml", "150ml"],
      colors: ["Único"],
    },
  ],
};

// Función para obtener productos por categoría
const getProductsByCategory = (categoryId: string): any[] => {
  return productsDatabase[categoryId] || [];
};

const CategoryProducts: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite: ctxToggleFavorite } = useFavorites();

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [pendingAction, setPendingAction] = useState<{
    type: "favorite" | "cart" | "buy";
    productId: number;
  } | null>(null);

  const products = categoryId ? getProductsByCategory(categoryId) : [];

  // Efecto para el toast
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // Ejecutar acción pendiente después de login
  useEffect(() => {
    if (user && pendingAction) {
      console.log("Ejecutando acción pendiente:", pendingAction);

      switch (pendingAction.type) {
        case "favorite":
          toggleFavorite(pendingAction.productId);
          break;
        case "cart":
          const product = products.find(
            (p) => p.id === pendingAction.productId
          );
          if (product) {
            addToCart(product);
          }
          break;
        case "buy":
          const buyProduct = products.find(
            (p) => p.id === pendingAction.productId
          );
          if (buyProduct) {
            handleBuyClick(buyProduct);
          }
          break;
      }
      setPendingAction(null);
    }
  }, [user, pendingAction, products]);

  // Función para verificar si un ID está en favoritos
  // Obtener el nombre de la categoría formateado
  const getCategoryName = (id: string): string => {
    const categoryMap: Record<string, string> = {
      "ropa-mujer": "Ropa de Mujer",
      "ropa-hombre": "Ropa de Hombre",
      "vestidos-cortos": "Vestidos Cortos",
      "vestidos-largos": "Vestidos Largos",
      "abrigos-invierno": "Abrigos de Invierno",
      "chaquetas-vaqueras": "Chaquetas Vaqueras",
      "cazadoras-cuero": "Cazadoras de Cuero",
      "deportivo-mujer": "Ropa Deportiva Mujer",
      "deportivo-hombre": "Ropa Deportiva Hombre",
      tacon: "Zapatos de Tacón",
      zapatillas: "Zapatillas Deportivas",
      botas: "Botas y Botines",
      "zapatos-casuales": "Zapatos Casuales",
      sandalias: "Sandalias y Chanclas",
      bolsos: "Bolsos y Carteras",
      joyeria: "Joyería Fina",
      relojes: "Relojes",
      fragancias: "Fragancias",
      "gafas-sol": "Gafas de Sol",
      cinturones: "Cinturones",
      "gorras-sombreros": "Gorras y Sombreros",
      bikinis: "Bikinis",
      banadores: "Bañadores",
      lenceria: "Lencería",
      pijamas: "Pijamas y Ropa de Dormir",
      "bufandas-gorros": "Bufandas y Gorros",
      calcetines: "Calcetines y Medias",
      "corbatas-pajaritas": "Corbatas y Pajaritas",
      paraguas: "Paraguas",
    };
    return categoryMap[id] || id.replace(/-/g, " ");
  };

  const toggleFavorite = (productId: number) => {
    if (!user) {
      setPendingAction({ type: "favorite", productId });
      setShowAuthModal(true);
      return;
    }
    const product = products.find((p) => p.id === productId);
    if (product) {
      ctxToggleFavorite({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      });
    }
  };

  const addToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      priceStr: `${product.price.toLocaleString()} XAF`,
      image: product.image,
      category: product.category,
    });
    setToastMessage(`${product.name} añadido al carrito`);
    setShowToast(true);
  };

  const handleCartClick = (product: any) => {
    console.log("Click en carrito, usuario:", user);

    if (!user) {
      console.log(
        "Usuario no logueado, guardando acción carrito y abriendo modal"
      );
      setPendingAction({ type: "cart", productId: product.id });
      setShowAuthModal(true);
      return;
    }

    addToCart(product);
  };

  const handleBuyClick = (product: any) => {
    console.log("Click en comprar, usuario:", user);

    if (!user) {
      console.log(
        "Usuario no logueado, guardando acción comprar y abriendo modal"
      );
      setPendingAction({ type: "buy", productId: product.id });
      setShowAuthModal(true);
      return;
    }

    setSelectedProduct(product);
    setShowPurchaseForm(true);
  };

  const closePurchaseForm = () => {
    setShowPurchaseForm(false);
    setSelectedProduct(null);
  };

  return (
    <div className="category-products-page">
      <button className="back-button" onClick={() => navigate("/categories")}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Volver a Categorías
      </button>

      <h1>{getCategoryName(categoryId || "")}</h1>
      <p className="products-count">{products.length} productos disponibles</p>

      {products.length > 0 ? (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                <div className="product-overlay">
                  <button
                    className="quick-view-btn"
                    onClick={() => handleBuyClick(product)}
                  >
                    Comprar ahora
                  </button>
                </div>
                {product.colors && (
                  <div className="color-options">
                    {product.colors
                      .slice(0, 3)
                      .map((color: string, index: number) => (
                        <span
                          key={index}
                          className="color-dot"
                          style={{ backgroundColor: color.toLowerCase() }}
                          title={color}
                        />
                      ))}
                    {product.colors.length > 3 && (
                      <span className="more-colors">
                        +{product.colors.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="product-info">
                <div className="product-header">
                  <h3>{product.name}</h3>
                  <div className="product-actions-row">
                    <button
                      className={`action-icon heart-icon ${
                        isFavorite(product.id) ? "active" : ""
                      }`}
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={
                        isFavorite(product.id)
                          ? "Quitar de favoritos"
                          : "Añadir a favoritos"
                      }
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill={isFavorite(product.id) ? "#c2185b" : "none"}
                        stroke={isFavorite(product.id) ? "#c2185b" : "#999"}
                        strokeWidth="1.5"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                    <button
                      className="action-icon cart-icon"
                      onClick={() => handleCartClick(product)}
                      aria-label="Añadir al carrito"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="product-description">{product.description}</p>
                <div className="product-price-row">
                  <span className="product-price">${product.price}</span>
                  <button
                    className="buy-btn"
                    onClick={() => handleBuyClick(product)}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-products">
          <p>Próximamente más productos en esta categoría</p>
          <button onClick={() => navigate("/categories")}>
            Explorar otras categorías
          </button>
        </div>
      )}

      {/* Modal de formulario de compra */}
      {showPurchaseForm && selectedProduct && (
        <PurchaseForm product={selectedProduct} onClose={closePurchaseForm} />
      )}

      {/* Modal de autenticación */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => {
          console.log("Cerrando modal de autenticación");
          setShowAuthModal(false);
          setPendingAction(null); // Cancelar acción pendiente si cierra el modal
        }}
        onSuccess={() => {
          console.log("Login exitoso, cerrando modal");
          setShowAuthModal(false);
          // La acción pendiente se ejecutará automáticamente por el useEffect
        }}
        triggerAction="favorite"
      />

      {/* Toast de notificación centrado */}
      {showToast && (
        <div className="toast-notification">
          <span className="toast-icon">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <span className="toast-message">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

// Componente del formulario de compra
const PurchaseForm: React.FC<{ product: any; onClose: () => void }> = ({
  product,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    size: product.sizes ? product.sizes[0] : "Único",
    color: product.colors ? product.colors[0] : "Único",
    quantity: 1,
    paymentMethod: "tarjeta",
    comments: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log("Datos de compra:", formData);
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="purchase-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        {isSuccess ? (
          <div className="success-message">
            <div className="success-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3>¡Solicitud enviada con éxito!</h3>
            <p>Te contactaremos a la brevedad para confirmar tu compra.</p>
          </div>
        ) : (
          <>
            <h2>Completar Compra</h2>
            <div className="product-summary">
              <img src={product.image} alt={product.name} />
              <div>
                <h3>{product.name}</h3>
                <p className="product-summary-price">${product.price}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="purchase-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre completo *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Ej: María García"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ejemplo@correo.com"
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+34 600 000 000"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Dirección de envío *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="Calle, número, piso"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Ciudad *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Ciudad"
                  />
                </div>
                <div className="form-group">
                  <label>Código Postal *</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                    placeholder="28000"
                  />
                </div>
              </div>

              <div className="form-row">
                {product.sizes && (
                  <div className="form-group">
                    <label>Talla *</label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      required
                    >
                      {product.sizes.map((size: string) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {product.colors && (
                  <div className="form-group">
                    <label>Color *</label>
                    <select
                      name="color"
                      value={formData.color}
                      onChange={handleChange}
                      required
                    >
                      {product.colors.map((color: string) => (
                        <option key={color} value={color}>
                          {color}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Cantidad *</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    max="10"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Método de pago *</label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="tarjeta">Tarjeta de crédito/débito</option>
                    <option value="transferencia">
                      Transferencia bancaria
                    </option>
                    <option value="paypal">PayPal</option>
                    <option value="contrareembolso">Contrareembolso</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Comentarios adicionales</label>
                <textarea
                  name="comments"
                  value={formData.comments}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Instrucciones especiales, notas de entrega, etc."
                />
              </div>

              <div className="form-total">
                <span>Total:</span>
                <span className="total-amount">
                  {Math.round(
                    product.price * formData.quantity
                  ).toLocaleString()}{" "}
                  XAF
                </span>
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Procesando..." : "Confirmar compra"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryProducts;
