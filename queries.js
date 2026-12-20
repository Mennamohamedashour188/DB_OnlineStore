const store = db.getSiblingDB("online_store");

//Q1: Find all products in a selected category
print("\nQ1: Products in the electronics category");
store.products.find({ category_id: "electronics" }).forEach(printjson);

//Q2: Find orders placed by a specific customer
print("\nQ2: Orders placed by customer C001");
store.orders.find({ customer_id: "C001" })
  .sort({ order_date: -1 })
  .forEach(printjson);

//Q3: Find orders within a specified date range (December 2026)
print("\nQ3: Orders placed during December 2026");
store.orders.find({
  order_date: {
    $gte: new Date("2026-12-01T00:00:00Z"),
    $lt: new Date("2027-01-01T00:00:00Z")
  }
}).sort({ order_date: 1 }).forEach(printjson);

