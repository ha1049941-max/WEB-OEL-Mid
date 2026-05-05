const { DataSource } = require("typeorm");
const User = require("./entities/User");
const Product = require("./entities/Product");
const Cart = require("./entities/Cart");

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres", // Your DB username
  password: "1234", // Your DB password
  database: "weboel",  // Create this DB in Postgres first!
  synchronize: true,    // Auto-creates tables (use only in dev)
  logging: false,
  entities: [User, Product, Cart],
});

module.exports = AppDataSource;