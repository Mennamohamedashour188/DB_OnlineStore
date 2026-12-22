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

//Q4: Update the stock quantity of a product (add 10 units to P001)
print("\nQ4: Update stock of product P001");
printjson(store.products.updateOne(
  { _id: "P001" },
  { $inc: { stock: Int32(10) } }
));
printjson(store.products.findOne({ _id: "P001" }));

//Q5: Cancel an order (only a Pending order can be cancelled)
print("\nQ5: Cancel order O014");
printjson(store.orders.updateOne(
  { _id: "O014", status: "Pending" },
  { $set: { status: "Cancelled" } }
));
printjson(store.orders.findOne({ _id: "O014" }));

//Q6: Find products whose price is within a given range (400 to 900 EGP)
print("\nQ6: Products priced between 400 and 900 EGP");
store.products.find({ price: { $gte: 400, $lte: 900 } })
  .sort({ price: 1 })
  .forEach(printjson);
