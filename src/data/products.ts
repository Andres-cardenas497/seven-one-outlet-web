import type { Product } from "../app/App";
// ─── Data ─────────────────────────────────────────────────────────────────────


export const CATALOG = [


{
  id: 1,
  name: "Hoodie 320g",
  brand: "Seven One Creativos",
  category: "Hoodies",
  gender: "hombre",
  originalPrice: 99000,
  salePrice: 40000,
  discount: 20,
  colors: [
    { 
      name: "Negro", 
      hex: "#111111", 
      sizes: [
        { size: "M", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ],
      images: [
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&auto=format",
       "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
    { 
      name: "Blanco", 
      hex: "#F5F5F5", 
      sizes: [
        { size: "S", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ], 
      images: [
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
  ],
  sizes: ["S", "M", "L", "XL"], 
  stock: 12,
  images: [
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
  ],
  isNew: true,
  description:
    "Hoodie premium de algodón perchado de 320 gramos, confeccionado para brindar comodidad, abrigo y durabilidad. Incluye capota, bolsillo tipo canguro y puños reforzados.",
  material:
    "Algodón perchado 320 g. Composición según referencia disponible."
},



  {
    id: 2, 
    name: "Zapatillas  ", 
    brand: "Pace", 
    category: "Calzado", 
    gender: "hombre",
    originalPrice: 45.200, 
    salePrice: 79.99,
    discount: 50,
  colors: [
    { 
      name: "Negro", 
      hex: "#111111", 
      sizes: [
        { size: "M", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ],
      images: [
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&auto=format",
       "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
    { 
      name: "Blanco", 
      hex: "#F5F5F5", 
      sizes: [
        { size: "S", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ], 
      images: [
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
  ],
  sizes: ["S", "M", "L", "XL"], 
  stock: 12,
  images: [
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
  ],
  isNew: true,
  description:
    "Hoodie premium de algodón perchado de 320 gramos, confeccionado para brindar comodidad, abrigo y durabilidad. Incluye capota, bolsillo tipo canguro y puños reforzados.",
  material:
    "Algodón perchado 320 g. Composición según referencia disponible."
},


  
  {
    id: 3, name: "Chaqueta Urban Wind", 
    brand: "North Form", 
    category: "Chaquetas",
    gender: "unisex",
    originalPrice: 199.99, 
    salePrice: 99.99, 
    discount: 50,
      colors: [
    { 
      name: "Negro", 
      hex: "#111111", 
      sizes: [
        { size: "M", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ],
      images: [
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&auto=format",
       "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
    { 
      name: "Blanco", 
      hex: "#F5F5F5", 
      sizes: [
        { size: "S", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ], 
      images: [
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
  ],
  sizes: ["S", "M", "L", "XL"], 
  stock: 12,
  images: [
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
  ],
  isNew: true,
  description:
    "Hoodie premium de algodón perchado de 320 gramos, confeccionado para brindar comodidad, abrigo y durabilidad. Incluye capota, bolsillo tipo canguro y puños reforzados.",
  material:
    "Algodón perchado 320 g. Composición según referencia disponible."
},



  {
    id: 4, name: "Vestido Minimal Flow", 
    brand: "Forme", 
    category: "Vestidos", 
    gender: "mujer",
    originalPrice: 139.99, 
    salePrice: 55.99, 
    discount: 60,
      colors: [
    { 
      name: "Negro", 
      hex: "#111111", 
      sizes: [
        { size: "M", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ],
      images: [
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&auto=format",
       "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
    { 
      name: "Blanco", 
      hex: "#F5F5F5", 
      sizes: [
        { size: "S", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ], 
      images: [
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
  ],
  sizes: ["S", "M", "L", "XL"], 
  stock: 12,
  images: [
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
  ],
  isNew: true,
  description:
    "Hoodie premium de algodón perchado de 320 gramos, confeccionado para brindar comodidad, abrigo y durabilidad. Incluye capota, bolsillo tipo canguro y puños reforzados.",
  material:
    "Algodón perchado 320 g. Composición según referencia disponible."
},




  {
    id: 5, name: "Pantalón Slim Drift", 
    brand: "Canvass", 
    category: "Pantalones", 
    gender: "hombre",
    originalPrice: 89.99, 
    salePrice: 35.99, 
    discount: 60,
      colors: [
    { 
      name: "Negro", 
      hex: "#111111", 
      sizes: [
        { size: "M", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ],
      images: [
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&auto=format",
       "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
    { 
      name: "Blanco", 
      hex: "#F5F5F5", 
      sizes: [
        { size: "S", stock: 2},
        { size: "L", stock: 1},
        { size: "XL", stock: 3}
      ], 
      images: [
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
      ]
    },
  ],
  sizes: ["S", "M", "L", "XL"], 
  stock: 12,
  images: [
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&h=750&fit=crop&auto=format"
  ],
  isNew: true,
  description:
    "Hoodie premium de algodón perchado de 320 gramos, confeccionado para brindar comodidad, abrigo y durabilidad. Incluye capota, bolsillo tipo canguro y puños reforzados.",
  material:
    "Algodón perchado 320 g. Composición según referencia disponible."
},
] satisfies Product[];