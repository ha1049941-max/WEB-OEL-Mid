const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Cart",
  tableName: "cart",
  columns: {
    id: { primary: true, type: "int", generated: true },
    quantity: { type: "int", default: 1 },
  },
  relations: {
    user: {
      target: "User",
      type: "many-to-one",
      joinColumn: true,
      onDelete: "CASCADE",
    },
    product: {
      target: "Product",
      type: "many-to-one",
      joinColumn: true,
      eager: true, // Automatically loads product details when fetching cart
    },
  },
});