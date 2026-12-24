// aggregations.js - Run after insert_data.js: mongosh aggregations.js
const store = db.getSiblingDB("online_store");

// ---------- 1) Order Summary ----------
print("=== Order Summary ===");
printjson(store.orders.aggregate([
  { $lookup: {
      from: "customers",
      localField: "customer_id",
      foreignField: "_id",
      as: "customer"
  }},
  { $unwind: "$customer" },
  { $addFields: {
      order_total: {
        $sum: {
          $map: {
            input: "$items",
            as: "item",
            in: { $multiply: ["$$item.quantity", "$$item.unit_price"] }
          }
        }
      }
  }},
  { $project: {
      _id: 0,
      order_id: "$_id",
      customer: {
        name: "$customer.name",
        email: "$customer.email",
        city: "$customer.city"
      },
      order_date: 1,
      status: 1,
      items: 1,
      order_total: 1
  }},
  { $sort: { order_date: -1 } }
]).toArray());

// ---------- 2) Sales per Category ----------
print("=== Sales per Category ===");
printjson(store.orders.aggregate([
  { $match: { status: { $ne: "Cancelled" } } },
  { $unwind: "$items" },
  { $lookup: {
      from: "products",
      localField: "items.product_id",
      foreignField: "_id",
      as: "product"
  }},
  { $unwind: "$product" },
  { $group: {
      _id: "$product.category_id",
      items_sold: { $sum: "$items.quantity" },
      total_sales: { $sum: { $multiply: ["$items.quantity", "$items.unit_price"] } }
  }},
  { $lookup: {
      from: "categories",
      localField: "_id",
      foreignField: "_id",
      as: "category"
  }},
  { $project: {
      _id: 0,
      category_id: "$_id",
      category_name: { $first: "$category.name" },
      items_sold: 1,
      total_sales: 1
  }},
  { $sort: { total_sales: -1 } }
]).toArray());