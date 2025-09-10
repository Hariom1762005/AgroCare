export const mockProducts = [
  {
    id: 1,
    name: "Organic Quinoa",
    price: 349,
    originalPrice: 399,
    discount: 12,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Grains",
    inStock: true,
    weight: "500g"
  },
  {
    id: 2,
    name: "Fresh Organic Spinach",
    price: 89,
    originalPrice: 120,
    discount: 25,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Vegetables",
    inStock: true,
    weight: "250g"
  },
  {
    id: 3,
    name: "Organic Basmati Rice",
    price: 599,
    originalPrice: 699,
    discount: 14,
    image: "https://images.unsplash.com/photo-1549650687-f8d5d0b3b3b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Grains",
    inStock: true,
    weight: "1kg"
  },
  {
    id: 4,
    name: "Fresh Organic Tomatoes",
    price: 79,
    originalPrice: 95,
    discount: 16,
    image: "https://images.unsplash.com/photo-1546470427-27ebc59d1d6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Vegetables",
    inStock: true,
    weight: "500g"
  },
  {
    id: 5,
    name: "Organic Almonds",
    price: 899,
    originalPrice: 999,
    discount: 10,
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Nuts & Seeds",
    inStock: true,
    weight: "500g"
  },
  {
    id: 6,
    name: "Organic Coconut Oil",
    price: 449,
    originalPrice: 499,
    discount: 10,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Oils",
    inStock: true,
    weight: "500ml"
  },
  {
    id: 7,
    name: "Fresh Organic Carrots",
    price: 69,
    originalPrice: 85,
    discount: 18,
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Vegetables",
    inStock: true,
    weight: "500g"
  },
  {
    id: 8,
    name: "Organic Honey",
    price: 329,
    originalPrice: 399,
    discount: 17,
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Natural Sweeteners",
    inStock: true,
    weight: "500g"
  },
  {
    id: 9,
    name: "Organic Apples",
    price: 199,
    originalPrice: 239,
    discount: 16,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Fruits",
    inStock: true,
    weight: "1kg"
  },
  {
    id: 10,
    name: "Organic Bananas",
    price: 69,
    originalPrice: 89,
    discount: 22,
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "Fruits",
    inStock: true,
    weight: "1kg"
  }
];

export const mockCombos = [
  {
    id: 101,
    name: "Healthy Breakfast Combo",
    items: ["Organic Quinoa", "Organic Honey", "Organic Almonds"],
    price: 999,
    originalPrice: 1299,
    discount: 23,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    savings: 300
  },
  {
    id: 102,
    name: "Fresh Vegetable Bundle",
    items: ["Fresh Spinach", "Fresh Tomatoes", "Fresh Carrots"],
    price: 199,
    originalPrice: 259,
    discount: 23,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    savings: 60
  },
  {
    id: 103,
    name: "Essential Grains Pack",
    items: ["Organic Quinoa", "Organic Basmati Rice"],
    price: 799,
    originalPrice: 949,
    discount: 15,
    image: "https://images.unsplash.com/photo-1571080973188-21dd7e89b86b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    savings: 150
  }
];

export const mockCategories = [
  "Vegetables",
  "Grains",
  "Nuts & Seeds",
  "Oils",
  "Natural Sweeteners",
  "Fruits",
  "Dairy",
  "Spices"
];

export const trustBadges = [
  {
    icon: "Leaf",
    title: "100% Organic",
    description: "Certified organic products"
  },
  {
    icon: "Shield",
    title: "GMO-Free",
    description: "No genetically modified ingredients"
  },
  {
    icon: "Truck",
    title: "Fresh Delivery",
    description: "Farm to your doorstep"
  },
  {
    icon: "Heart",
    title: "Sustainable",
    description: "Environmentally responsible"
  }
];

export const certifications = [
  {
    name: "USDA Organic",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Fair Trade",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Non-GMO",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "ISO Certified",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
  }
];