const express = require('express');
const app = express();
const port = 3000;

// Middleware to serve static files (for the HTML page)
app.use(express.static('public'));

// --- DATA REQUIREMENTS ---
// 6 items, 3 categories, mix of veg/non-veg
const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato and mozzarella"
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    category: "Main Course",
    price: 450,
    isVegetarian: false,
    description: "Grilled chicken chunks in spicy curry sauce"
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Appetizer",
    price: 250,
    isVegetarian: true,
    description: "Spiced grilled cottage cheese cubes"
  },
  {
    id: 4,
    name: "Chicken Wings",
    category: "Appetizer",
    price: 300,
    isVegetarian: false,
    description: "Crispy wings tossed in BBQ sauce"
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    category: "Dessert",
    price: 150,
    isVegetarian: true,
    description: "Rich chocolate fudge brownie"
  },
  {
    id: 6,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 100,
    isVegetarian: true,
    description: "Sweet milk solids dipped in sugar syrup"
  }
];

// --- API ENDPOINTS ---

// 1. GET /menu: Returns all menu items
app.get('/menu', (req, res) => {
  res.json(menuItems);
});

// 2. GET /menu/vegetarian: Returns only vegetarian items
app.get('/menu/vegetarian', (req, res) => {
  const vegetarianItems = menuItems.filter(item => item.isVegetarian === true);
  res.json(vegetarianItems);
});

// 3. GET /menu/categories: Returns categories with item counts
app.get('/menu/categories', (req, res) => {
  // We use reduce to group categories and count them
  const categories = menuItems.reduce((acc, item) => {
    // Check if the category already exists in our accumulator array
    const existingCategory = acc.find(cat => cat.name === item.category);

    if (existingCategory) {
      existingCategory.itemCount++;
    } else {
      acc.push({ name: item.category, itemCount: 1 });
    }
    return acc;
  }, []);

  // Return the result wrapped in an object as per instructions
  res.json({ categories: categories });
});

// Start the server
app.listen(port, () => {
  console.log(`Restaurant API listening at http://localhost:${port}`);
});