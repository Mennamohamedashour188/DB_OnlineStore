// create_indexes.js - Run FIRST: mongosh create_indexes.js
const store = db.getSiblingDB("online_store");
store.dropDatabase();

// ---------- categories ----------
store.createCollection("categories", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id", "name"],
    properties: {
      _id: { bsonType: "string" },
      name: { bsonType: "string" },
      description: { bsonType: "string" }
    }
  }}
});

// ---------- customers ----------
store.createCollection("customers", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id", "name", "email", "city", "created_at"],
    properties: {
      _id: { bsonType: "string" },
      name: { bsonType: "string" },
      email: { bsonType: "string", pattern: "^.+@.+\\..+$" },
      phone: { bsonType: "string" },
      city: { bsonType: "string" },
      created_at: { bsonType: "date" }
    }
  }}
});

// ---------- products ----------
store.createCollection("products", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id", "name", "category_id", "price", "stock"],
    properties: {
      _id: { bsonType: "string" },
      name: { bsonType: "string" },
      category_id: { bsonType: "string" },
      price: { bsonType: ["double", "int", "decimal"], minimum: 0 },
      stock: { bsonType: "int", minimum: 0 }
    }
  }}
});

// ---------- orders ----------
store.createCollection("orders", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id", "customer_id", "order_date", "status", "items"],
    properties: {
      _id: { bsonType: "string" },
      customer_id: { bsonType: "string" },
      order_date: { bsonType: "date" },
      status: { enum: ["Pending", "Shipped", "Delivered", "Cancelled"] },
      items: {
        bsonType: "array",
        minItems: 1,
        items: {
          bsonType: "object",
          required: ["product_id", "product_name", "quantity", "unit_price"],
          properties: {
            product_id: { bsonType: "string" },
            product_name: { bsonType: "string" },
            quantity: { bsonType: "int", minimum: 1 },
            unit_price: { bsonType: ["double", "int", "decimal"], minimum: 0 }
          }
        }
      }
    }
  }}
});

// ---------- Indexes ----------
store.customers.createIndex({ email: 1 }, { unique: true, name: "uniq_customer_email" });
store.products.createIndex({ category_id: 1, price: 1 }, { name: "idx_product_category_price" });
store.orders.createIndex({ customer_id: 1, order_date: -1 }, { name: "idx_order_customer_date" });
store.orders.createIndex({ order_date: 1 }, { name: "idx_order_date" });
store.categories.createIndex({ name: 1 }, { unique: true, name: "uniq_category_name" });

print("Collections and indexes created successfully.");