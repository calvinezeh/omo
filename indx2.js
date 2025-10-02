const express = require("express");

const app = express();

app.use(express.json())


const logger = (req, res, next) => {
  console.log("Request received at: ", new Date().toLocaleString())
  next();
}


// app.use(logger)

const products = [
  {
    id: "prod_001",
    name: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 159.99,
    currency: "USD",
    description:
      "Over-ear headphones with Bluetooth connectivity and active noise cancellation.",
    imageUrl: "https://example.com/images/headphones.jpg",
    stock: 120,
    brand: "SoundMax",
    rating: 4.6,
    tags: ["audio", "headphones", "wireless", "bluetooth"],
    discount: 10, // in percentage
    createdAt: new Date(),
  },
  {
    id: "prod_002",
    name: "Organic Cotton T-Shirt",
    category: "Fashion",
    price: 25.0,
    currency: "USD",
    description:
      "Eco-friendly t-shirt made from 100% organic cotton. Available in multiple colors.",
    imageUrl: "https://example.com/images/tshirt.jpg",
    stock: 250,
    brand: "EcoWear",
    rating: 4.3,
    tags: ["clothing", "cotton", "organic", "eco-friendly"],
    discount: 5,
    createdAt: new Date(),
  },
  {
    id: "prod_003",
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 89.99,
    currency: "USD",
    description:
      "Track your workouts, heart rate, and sleep with this water-resistant smart watch.",
    imageUrl: "https://example.com/images/fitness-watch.jpg",
    stock: 80,
    brand: "FitGen",
    rating: 4.5,
    tags: ["fitness", "wearables", "health", "smartwatch"],
    discount: 15,
    createdAt: new Date(),
  },
  {
    id: "prod_004",
    name: "Stainless Steel Cookware Set",
    category: "Home & Kitchen",
    price: 129.99,
    currency: "USD",
    description:
      "10-piece durable stainless steel cookware set with glass lids.",
    imageUrl: "https://example.com/images/cookware.jpg",
    stock: 60,
    brand: "ChefPro",
    rating: 4.7,
    tags: ["kitchen", "cookware", "cooking"],
    discount: 20,
    createdAt: new Date(),
  },
  {
    id: "prod_005",
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 199.99,
    currency: "USD",
    description:
      "Mesh office chair with lumbar support, adjustable arms, and headrest.",
    imageUrl: "https://example.com/images/office-chair.jpg",
    stock: 45,
    brand: "ComfySeat",
    rating: 4.8,
    tags: ["office", "chair", "ergonomic", "furniture"],
    discount: 10,
    createdAt: new Date(),
  },
  {
    id: "prod_006",
    name: "Bluetooth Portable Speaker",
    category: "Electronics",
    price: 49.99,
    currency: "USD",
    description:
      "Compact Bluetooth speaker with rich bass and waterproof design.",
    imageUrl: "https://example.com/images/speaker.jpg",
    stock: 150,
    brand: "SoundPulse",
    rating: 4.4,
    tags: ["audio", "portable", "bluetooth", "speaker"],
    discount: 8,
    createdAt: new Date(),
  },
  {
    id: "prod_007",
    name: "LED Desk Lamp with USB Charging Port",
    category: "Home & Office",
    price: 39.99,
    currency: "USD",
    description:
      "Touch-sensitive LED lamp with brightness control and USB charging slot.",
    imageUrl: "https://example.com/images/desk-lamp.jpg",
    stock: 200,
    brand: "BrightLite",
    rating: 4.2,
    tags: ["lamp", "led", "office", "desk"],
    discount: 12,
    createdAt: new Date(),
  },
  {
    id: "prod_008",
    name: "Men’s Running Shoes",
    category: "Footwear",
    price: 79.99,
    currency: "USD",
    description:
      "Lightweight and breathable running shoes designed for long-distance runs.",
    imageUrl: "https://example.com/images/running-shoes.jpg",
    stock: 100,
    brand: "StrideX",
    rating: 4.5,
    tags: ["shoes", "running", "men", "sports"],
    discount: 18,
    createdAt: new Date(),
  },
  {
    id: "prod_009",
    name: "Hair Dryer with Ionic Technology",
    category: "Beauty",
    price: 59.99,
    currency: "USD",
    description:
      "Salon-quality hair dryer that reduces frizz and speeds up drying.",
    imageUrl: "https://example.com/images/hair-dryer.jpg",
    stock: 85,
    brand: "GlowPro",
    rating: 4.6,
    tags: ["hair", "dryer", "beauty", "ionic"],
    discount: 10,
    createdAt: new Date(),
  },
  {
    id: "prod_010",
    name: "Smart LED Light Bulb (4-Pack)",
    category: "Home Automation",
    price: 34.99,
    currency: "USD",
    description:
      "Voice-controlled smart bulbs with color changing and scheduling features.",
    imageUrl: "https://example.com/images/smart-bulb.jpg",
    stock: 300,
    brand: "BrightIQ",
    rating: 4.3,
    tags: ["light", "smart", "home", "bulb"],
    discount: 20,
    createdAt: new Date(),
  },
  {
    id: "prod_011",
    name: "4K Ultra HD Smart TV (50-inch)",
    category: "Electronics",
    price: 429.99,
    currency: "USD",
    description:
      "50-inch smart TV with 4K UHD resolution, HDR, and streaming apps.",
    imageUrl: "https://example.com/images/4k-tv.jpg",
    stock: 35,
    brand: "ViewStar",
    rating: 4.7,
    tags: ["tv", "smart", "4k", "entertainment"],
    discount: 15,
    createdAt: new Date(),
  },
  {
    id: "prod_012",
    name: "Yoga Mat with Carrying Strap",
    category: "Fitness",
    price: 19.99,
    currency: "USD",
    description: "Non-slip yoga mat made from eco-friendly TPE material.",
    imageUrl: "https://example.com/images/yoga-mat.jpg",
    stock: 180,
    brand: "ZenMat",
    rating: 4.1,
    tags: ["yoga", "fitness", "mat", "eco"],
    discount: 5,
    createdAt: new Date(),
  },
  {
    id: "prod_013",
    name: "Reusable Stainless Steel Water Bottle",
    category: "Outdoors",
    price: 24.99,
    currency: "USD",
    description:
      "Insulated bottle that keeps drinks cold for 24 hours and hot for 12 hours.",
    imageUrl: "https://example.com/images/water-bottle.jpg",
    stock: 250,
    brand: "HydraSteel",
    rating: 4.4,
    tags: ["bottle", "reusable", "eco", "outdoor"],
    discount: 7,
    createdAt: new Date(),
  },
  {
    id: "prod_014",
    name: "Children’s Educational Tablet",
    category: "Toys & Games",
    price: 99.99,
    currency: "USD",
    description:
      "Kid-friendly tablet with parental controls and pre-installed learning apps.",
    imageUrl: "https://example.com/images/kids-tablet.jpg",
    stock: 75,
    brand: "EduPlay",
    rating: 4.5,
    tags: ["tablet", "kids", "education", "learning"],
    discount: 10,
    createdAt: new Date(),
  },
  {
    id: "prod_015",
    name: "Double-Layer Inverted Umbrella",
    category: "Accessories",
    price: 18.99,
    currency: "USD",
    description:
      "Windproof umbrella that opens in reverse, keeping you dry when closing.",
    imageUrl: "https://example.com/images/inverted-umbrella.jpg",
    stock: 140,
    brand: "DrySmart",
    rating: 4.3,
    tags: ["umbrella", "rain", "windproof", "accessory"],
    discount: 6,
    createdAt: new Date(),
  },
];

app.get("/products", (req, res) => {
  const category = req.query.category;

  if (category) {
    const filteredProducts = products.filter((product) => {
      return product.category.toLowerCase() === category;
    });

    return res.status(200).json({
      filteredProducts: filteredProducts,
      message: `Product fetched by category of  ${category} `,
    });
  }

  return res.status(200).json({ allProducts: products });
});

app.get("/product/:id", (req, res) => {
  const id = req.params.id;

  const foundProduct = products.find((product) => {
    return product.id == id;
  });

  res
    .status(200)
    .json({ product: foundProduct, message: "Product successfuly retrieved" });
});


app.post('/add-product', (req, res) => {
  const newProduct = req.body;

  products.push(newProduct);

  return res.status(201).json({products: products})
})


app.patch('/edit-product/:id', (req, res) => {
  const id = req.params.id;
  const updatedProduct = req.body;
  const foundProduct = products.find((product) => product.id === id);

  if (!foundProduct) {
    return res.status(404).json({ message: "Product not found" });
  }

  const index = products.indexOf(foundProduct);
  products[index] = { ...foundProduct, ...updatedProduct }
  
  return res.status(200).json({ products: products, message: "Product updated successfully" });
  
})

app.delete('/delete-product/:id', logger, (req, res) => { 
  const id = req.params.id;
  const foundProduct = products.find((product) => product.id === id);

  if(!foundProduct) {
    return res.status(404).json({ message: "Product not found" });
  }


  const index = products.indexOf(foundProduct);
  products.splice(index, 1);

  return res.status(200).json({ products: products, message: "Product deleted successfully" });
})



app.listen(3000, () => {
  console.log('Server running on https://localhost:3000');

  })