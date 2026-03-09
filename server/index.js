const express = require("express");
const app = express();
const PORT = 8000;
const cors = require("cors");
const Database = require("better-sqlite3");
const dbhero = new Database("./db/hero.db", { verbose: console.log });
const dbProducts = new Database("./db/producter.db", { verbose: console.log });
const dbSpots = new Database("./db/spots.db", { verbose: console.log });


app.use(express.json());

app.use(cors({
  origin: ["http://localhost:3000"]
}));


app.get("/api/heroData", (req, res) => {
  
  const select = dbhero.prepare("SELECT id, image, title, content FROM hero WHERE is_active = 1");

  const heroData = select.all();

  res.json(heroData);


});

app.get("/api/productsData", (req, res) => {
  
  const select = dbProducts.prepare("SELECT id, img, title, brand, price, slug FROM products");

  const productsData = select.all();

  res.json(productsData);


});

app.get("/api/productsData/:slug", (req, res) => {
  const { slug } = req.params;
  const select = dbProducts.prepare(
    "SELECT id, img, title, brand, price, slug, description FROM products WHERE slug = ?"
  );
  const product = select.get(slug);


  res.json(product);
});

app.get("/api/search", (req, res) => {
  let q = req.query.q || "";
  q = q.toLowerCase().replace(/[^a-z0-9]/g, ""); // tar bort mellanslag, bindestreck osv

  const select = dbProducts.prepare(`
    SELECT id, img, title, brand, price, slug
    FROM products
  `);

  const productsData = select.all().filter(product => {
    const title = product.title.toLowerCase().replace(/[^a-z0-9]/g, "");
    const brand = product.brand.toLowerCase().replace(/[^a-z0-9]/g, "");
    return title.includes(q) || brand.includes(q);
  });

  res.json(productsData);
});

app.get("/api/spots", (req, res) => {
  
  const select = dbSpots.prepare("SELECT id, title, image_url FROM spots");

  const spotsData = select.all();

  res.json(spotsData);


});

app.post("/api/productsData", (req, res) => {

  const { title, description, img, brand, sku, price } = req.body;

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

  const sql = `
  INSERT INTO products (title, description, img, brand, sku, price, slug)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  try {

    const stmt = dbProducts.prepare(sql);

    const result = stmt.run(title, description, img, brand, sku, price, slug);

    res.json({
      message: "Produkt skapad",
      id: result.lastInsertRowid
    });

  } catch (err) {

    console.log(err);
    res.status(500).json(err);

  }

});





app.listen(PORT, () => {
  console.log(`Servern körs på http://localhost:${PORT}`);
});