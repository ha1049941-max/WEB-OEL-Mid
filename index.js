const express = require("express");
const AppDataSource = require("./data-source");

const app = express();
app.use(express.json());

AppDataSource.initialize()
  .then(() => {
    console.log("Database Connected!");

    // Initialize all repositories here
    const cartRepo = AppDataSource.getRepository("Cart");
    const productRepo = AppDataSource.getRepository("Product");
    const userRepo = AppDataSource.getRepository("User");

    // --- ROUTES ---

    // 1. SEED USER (Fix for your error)
    app.post("/seed-user", async (req, res) => {
      try {
        const user = await userRepo.save(req.body);
        res.json(user);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // 2. SEED PRODUCT
    app.post("/seed-product", async (req, res) => {
      try {
        const prod = await productRepo.save(req.body);
        res.json(prod);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // 3. ADD PRODUCT TO CART
    app.post("/cart", async (req, res) => {
      const { userId, productId, quantity } = req.body;
      
      let item = await cartRepo.findOne({
        where: { user: { id: userId }, product: { id: productId } }
      });

      if (item) {
        item.quantity += (quantity || 1);
      } else {
        item = cartRepo.create({
          user: { id: userId },
          product: { id: productId },
          quantity: quantity || 1
        });
      }
      
      const savedItem = await cartRepo.save(item);
      res.json(savedItem);
    });

    // 4. FETCH CART & SHOW TOTAL BILL
    app.get("/cart/:userId", async (req, res) => {
      const { userId } = req.params;
      const items = await cartRepo.find({
        where: { user: { id: userId } }
      });

      const totalBill = items.reduce((acc, item) => {
        return acc + (parseFloat(item.product.price) * item.quantity);
      }, 0);

      res.json({
        cart: items,
        totalBill: totalBill.toFixed(2)
      });
    });

    // 5. UPDATE QUANTITY
    app.put("/cart", async (req, res) => {
      const { userId, productId, quantity } = req.body;
      const item = await cartRepo.findOne({
        where: { user: { id: userId }, product: { id: productId } }
      });

      if (!item) return res.status(404).json({ message: "Item not found" });

      item.quantity = quantity;
      await cartRepo.save(item);
      res.json({ message: "Quantity updated", item });
    });

    // 6. REMOVE PRODUCT
    app.delete("/cart", async (req, res) => {
      const { userId, productId } = req.body;
      const item = await cartRepo.findOne({
        where: { user: { id: userId }, product: { id: productId } }
      });

      if (!item) return res.status(404).json({ message: "Item not found" });

      await cartRepo.remove(item);
      res.json({ message: "Product removed from cart" });
    });

    // Start Server inside the .then block
    app.listen(3000, () => console.log("Server running on http://localhost:3000"));
  })
  .catch((err) => console.log("Database Error: ", err));