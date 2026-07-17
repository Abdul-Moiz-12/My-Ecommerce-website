const foodData = [
    {
      id: 1,
      name: "Classic Beef Burger",
      category: "Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      price: 8.99,
      originalPrice: 10.99,
      rating: 4.8,
      reviews: 245,
      description:
        "Juicy grilled beef patty with cheddar cheese, lettuce, tomato, onions, pickles, and special sauce.",
      ingredients: [
        "Beef Patty",
        "Cheddar Cheese",
        "Lettuce",
        "Tomato",
        "Pickles",
        "Burger Bun"
      ],
      calories: 650,
      prepTime: "15-20 min",
      spicy: false,
      veg: false,
      discount: 18,
      inStock: true,
      featured: true
    },
    {
      id: 2,
      name: "Zinger Chicken Burger",
      category: "Burger",
      image: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=500",
      price: 7.49,
      originalPrice: 8.99,
      rating: 4.7,
      reviews: 198,
      description:
        "Crispy fried chicken fillet with lettuce, mayo, and soft sesame bun.",
      ingredients: [
        "Chicken Fillet",
        "Lettuce",
        "Mayonnaise",
        "Sesame Bun"
      ],
      calories: 590,
      prepTime: "12-18 min",
      spicy: true,
      veg: false,
      discount: 15,
      inStock: true,
      featured: false
    },
    {
      id: 3,
      name: "BBQ Chicken Pizza",
      category: "Pizza",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
      price: 12.99,
      originalPrice: 15.99,
      rating: 4.9,
      reviews: 321,
      description:
        "Loaded with BBQ chicken, mozzarella cheese, onions, and BBQ sauce.",
      ingredients: [
        "Chicken",
        "Mozzarella",
        "Onions",
        "BBQ Sauce"
      ],
      calories: 820,
      prepTime: "20-25 min",
      spicy: false,
      veg: false,
      discount: 20,
      inStock: true,
      featured: true
    },
    {
      id: 4,
      name: "Pepperoni Pizza",
      category: "Pizza",
      image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500",
      price: 13.99,
      originalPrice: 16.99,
      rating: 4.8,
      reviews: 287,
      description:
        "Classic pepperoni pizza with extra cheese and tomato sauce.",
      ingredients: [
        "Pepperoni",
        "Cheese",
        "Tomato Sauce"
      ],
      calories: 860,
      prepTime: "20 min",
      spicy: false,
      veg: false,
      discount: 17,
      inStock: true,
      featured: false
    },
    {
      id: 5,
      name: "French Fries",
      category: "Sides",
      image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500",
      price: 3.99,
      originalPrice: 4.99,
      rating: 4.6,
      reviews: 412,
      description:
        "Golden crispy fries served with ketchup and garlic dip.",
      ingredients: [
        "Potatoes",
        "Salt",
        "Garlic Dip"
      ],
      calories: 340,
      prepTime: "8 min",
      spicy: false,
      veg: true,
      discount: 20,
      inStock: true,
      featured: false
    },
    {
      id: 6,
      name: "Chicken Nuggets",
      category: "Sides",
      image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=500",
      price: 5.49,
      originalPrice: 6.49,
      rating: 4.7,
      reviews: 183,
      description:
        "Crispy chicken nuggets served with BBQ and spicy sauce.",
      ingredients: [
        "Chicken",
        "Breadcrumbs",
        "BBQ Sauce"
      ],
      calories: 450,
      prepTime: "10 min",
      spicy: false,
      veg: false,
      discount: 15,
      inStock: true,
      featured: false
    },
    {
      id: 7,
      name: "Chocolate Shake",
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500",
      price: 4.99,
      originalPrice: 5.99,
      rating: 4.9,
      reviews: 264,
      description:
        "Rich chocolate milkshake topped with whipped cream.",
      ingredients: [
        "Milk",
        "Chocolate",
        "Ice Cream"
      ],
      calories: 510,
      prepTime: "5 min",
      spicy: false,
      veg: true,
      discount: 16,
      inStock: true,
      featured: true
    },
    {
      id: 8,
      name: "Coca-Cola",
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500",
      price: 2.49,
      originalPrice: 2.99,
      rating: 4.5,
      reviews: 140,
      description:
        "Chilled Coca-Cola served with ice.",
      ingredients: ["Soft Drink"],
      calories: 140,
      prepTime: "2 min",
      spicy: false,
      veg: true,
      discount: 10,
      inStock: true,
      featured: false
    }
  ];
  
  export default foodData;