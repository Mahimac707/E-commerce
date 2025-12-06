const express = require('express');
const path = require("path");
const bcrypt = require("bcrypt");
const session = require('express-session');
const collection = require("./config"); // Your MongoDB collection

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views')); // Adjust if needed

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Session setup
app.use(session({
  secret: 'yourSecretKey',
  resave: false,
  saveUninitialized: false,
}));

// Authentication middleware
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/login');
}

// Routes

// Homepage (static)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Login page
app.get("/login", (req, res) => {
  const message = req.query.message || "";
  res.render("Login", { message });
});

// Signup page
app.get("/signup", (req, res) => {
  res.render("Signup");
});

// Signup logic
app.post("/signup", async (req, res) => {
  const data = {
    name: req.body.username,
    password: req.body.password
  };

  const existingUser = await collection.findOne({ name: data.name });

  if (existingUser) {
    return res.send("User already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);
  data.password = hashedPassword;
  await collection.insertOne(data); // Use insertOne for single doc

  res.redirect("/login?message=Signup successful. Please log in.");
});

// Login logic
app.post("/login", async (req, res) => {
  const user = await collection.findOne({ name: req.body.username });

  if (!user) return res.send("Username not found");

  const match = await bcrypt.compare(req.body.password, user.password);
  if (match) {
    req.session.user = user.name;
    res.redirect("/home");
  } else {
    res.send("Wrong password");
  }
});

// Home (protected)
app.get("/home", isAuthenticated, (req, res) => {
  res.render("home", { username: req.session.user });
});

// Categories
app.get("/categories", (req, res) => {
  res.render("categories", { username: req.session.user || null });
});

  
// Search
app.get("/search", (req, res) => {
  res.render("search", { username: req.session.user || null });
});


  
// In-memory cart storage
const cartItems = [];


app.post('/add-to-cart', (req, res) => {
  const { id, title, price, image, description, size, color, quantity } = req.body;

  if (!req.session.cartItems) {
    req.session.cartItems = [];
  }

  const cartItem = {
    id,
    title,
    price: parseFloat(price),
    image,
    description,
    size,
    color,
    quantity: parseInt(quantity)
  };

  req.session.cartItems.push(cartItem);
  res.redirect('/cart');
});



app.get('/cart', (req, res) => {
  const cartItems = req.session.cartItems || [];
  const username = req.session.username; // optional if you show it
  res.render('cart', { cartItems, username:req.session.user || null });
});

// Global middleware
app.use((req, res, next) => {
  res.locals.username = req.session.username;
  next();
});


// Remove from cart
app.post("/remove-from-cart", (req, res) => {
  const { title } = req.body;
  const cartItems = req.session.cartItems || [];
  const index = cartItems.findIndex(item => item.title === title);
  if (index !== -1) {
    cartItems.splice(index, 1);
  }
  req.session.cartItems = cartItems;
  res.redirect("/cart");
});

// Product description by ID
app.get("/description/:id", async (req, res) => {
  const productId = req.params.id;

  try {
    // Using global fetch available in Node.js 18+
    const response = await fetch(`https://api.escuelajs.co/api/v1/products/${productId}`);
    const product = await response.json();

    if (!product || product.message === 'Product not found') {
      return res.status(404).send("Product not found");
    }

    res.render("description", {
      username: req.session.user || null,
      product,
    });
  } catch (error) {
    console.error("Failed to fetch product:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.log(err);
      return res.redirect("/home");
    }
    res.redirect("/");
  });
});

// Start server
const port = 5500;
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
