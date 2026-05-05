const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: { primary: true, type: "int", generated: true },
    username: { type: "varchar" },
  },
  relations: {
    cartItems: {
      target: "Cart",
      type: "one-to-many",
      inverseSide: "user",
    },
  },
});