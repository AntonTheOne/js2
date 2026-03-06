const express = require("express");
const app = express();
const PORT = 8000;
const cors = require("cors");
const Database = require("better-sqlite3");
const dbhero = new Database("./db/hero.db", { verbose: console.log });
const dbProducts = new Database("./db/producter.db", { verbose: console.log });
const dbSpots = new Database("./db/spots.db", { verbose: console.log });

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

app.get("/api/productsData/:id", (req, res) => {
  const { id } = req.params;
  const select = dbProducts.prepare("SELECT id, img, title, brand, price, slug, description FROM products WHERE id = ?");
  const product = select.get(id);

    res.json(product);

});

app.get("/api/spots", (req, res) => {
  
  const select = dbSpots.prepare("SELECT id, title, image_url FROM spots");

  const spotsData = select.all();

  res.json(spotsData);


});





app.listen(PORT, () => {
  console.log(`Servern körs på http://localhost:${PORT}`);
});