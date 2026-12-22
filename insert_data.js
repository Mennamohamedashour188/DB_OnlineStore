const store = db.getSiblingDB("online_store");

// ---------- Part A: Categories, Customers and Products ----------

const categories = [
  { _id: "electronics", name: "Electronics", description: "Electronic devices and accessories" },
  { _id: "clothing", name: "Clothing", description: "Everyday clothes and footwear" },
  { _id: "home", name: "Home & Kitchen", description: "Household and kitchen products" },
  { _id: "books", name: "Books", description: "Educational and general books" }
];

const customers = [
  { _id: "C001", name: "Ahmed Hassan", email: "ahmed.hassan@example.com", city: "Cairo", created_at: new Date("2026-09-01T00:00:00Z") },
  { _id: "C002", name: "Mariam Ali", email: "mariam.ali@example.com", city: "Giza", created_at: new Date("2026-09-05T00:00:00Z") },
  { _id: "C003", name: "Omar Khaled", email: "omar.khaled@example.com", city: "Alexandria", created_at: new Date("2026-09-12T00:00:00Z") },
  { _id: "C004", name: "Nour Mahmoud", email: "nour.mahmoud@example.com", city: "Cairo", created_at: new Date("2026-10-03T00:00:00Z") },
  { _id: "C005", name: "Youssef Ibrahim", email: "youssef.ibrahim@example.com", city: "Mansoura", created_at: new Date("2026-10-11T00:00:00Z") },
  { _id: "C006", name: "Salma Mostafa", email: "salma.mostafa@example.com", city: "Giza", created_at: new Date("2026-10-20T00:00:00Z") },
  { _id: "C007", name: "Karim Adel", email: "karim.adel@example.com", city: "Aswan", created_at: new Date("2026-11-02T00:00:00Z") },
  { _id: "C008", name: "Hana Tarek", email: "hana.tarek@example.com", city: "Alexandria", created_at: new Date("2026-11-15T00:00:00Z") }
];

const products = [
  { _id: "P001", name: "Wireless Mouse", category_id: "electronics", price: 450, stock: Int32(35) },
  { _id: "P002", name: "USB Keyboard", category_id: "electronics", price: 750, stock: Int32(25) },
  { _id: "P003", name: "Wireless Headphones", category_id: "electronics", price: 1200, stock: Int32(20) },
  { _id: "P004", name: "Cotton T-Shirt", category_id: "clothing", price: 250, stock: Int32(60) },
  { _id: "P005", name: "Hoodie", category_id: "clothing", price: 650, stock: Int32(30) },
  { _id: "P006", name: "Sneakers", category_id: "clothing", price: 950, stock: Int32(15) },
  { _id: "P007", name: "Electric Kettle", category_id: "home", price: 850, stock: Int32(18) },
  { _id: "P008", name: "Desk Lamp", category_id: "home", price: 400, stock: Int32(24) },
  { _id: "P009", name: "Introduction to Programming", category_id: "books", price: 350, stock: Int32(40) },
  { _id: "P010", name: "Database Fundamentals", category_id: "books", price: 500, stock: Int32(28) }
];

const categoryIds = categories.map(category => category._id);
for (const product of products) {
  if (!categoryIds.includes(product.category_id)) {
    throw new Error("Invalid category for product " + product._id);
  }
}

store.categories.insertMany(categories);
store.customers.insertMany(customers);
store.products.insertMany(products);

print("Categories, customers and products inserted successfully.");

// ---------- Part B: Orders ----------

const orders = [
  { _id: "O001", customer_id: "C001", order_date: new Date("2026-09-15T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P001", product_name: "Wireless Mouse", quantity: Int32(1), unit_price: 400 },
      { product_id: "P002", product_name: "USB Keyboard", quantity: Int32(1), unit_price: 750 }
    ] },
  { _id: "O002", customer_id: "C002", order_date: new Date("2026-09-22T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P004", product_name: "Cotton T-Shirt", quantity: Int32(3), unit_price: 250 },
      { product_id: "P005", product_name: "Hoodie", quantity: Int32(1), unit_price: 650 }
    ] },
  { _id: "O003", customer_id: "C003", order_date: new Date("2026-10-02T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P003", product_name: "Wireless Headphones", quantity: Int32(1), unit_price: 1100 }
    ] },
  { _id: "O004", customer_id: "C001", order_date: new Date("2026-10-14T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P010", product_name: "Database Fundamentals", quantity: Int32(1), unit_price: 500 },
      { product_id: "P009", product_name: "Introduction to Programming", quantity: Int32(2), unit_price: 350 }
    ] },
  { _id: "O005", customer_id: "C004", order_date: new Date("2026-10-25T12:00:00Z"), status: "Cancelled",
    items: [
      { product_id: "P006", product_name: "Sneakers", quantity: Int32(1), unit_price: 950 }
    ] },
  { _id: "O006", customer_id: "C005", order_date: new Date("2026-11-01T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P007", product_name: "Electric Kettle", quantity: Int32(1), unit_price: 850 },
      { product_id: "P008", product_name: "Desk Lamp", quantity: Int32(2), unit_price: 400 }
    ] },
  { _id: "O007", customer_id: "C006", order_date: new Date("2026-11-08T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P004", product_name: "Cotton T-Shirt", quantity: Int32(4), unit_price: 250 }
    ] },
  { _id: "O008", customer_id: "C007", order_date: new Date("2026-11-19T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P003", product_name: "Wireless Headphones", quantity: Int32(1), unit_price: 1200 },
      { product_id: "P001", product_name: "Wireless Mouse", quantity: Int32(2), unit_price: 450 }
    ] },
  { _id: "O009", customer_id: "C008", order_date: new Date("2026-11-27T12:00:00Z"), status: "Shipped",
    items: [
      { product_id: "P005", product_name: "Hoodie", quantity: Int32(2), unit_price: 650 },
      { product_id: "P006", product_name: "Sneakers", quantity: Int32(1), unit_price: 950 }
    ] },
  { _id: "O010", customer_id: "C002", order_date: new Date("2026-12-03T12:00:00Z"), status: "Delivered",
    items: [
      { product_id: "P010", product_name: "Database Fundamentals", quantity: Int32(2), unit_price: 500 }
    ] },
  { _id: "O011", customer_id: "C001", order_date: new Date("2026-12-07T12:00:00Z"), status: "Shipped",
    items: [
      { product_id: "P003", product_name: "Wireless Headphones", quantity: Int32(1), unit_price: 1200 },
      { product_id: "P008", product_name: "Desk Lamp", quantity: Int32(1), unit_price: 400 }
    ] },
  { _id: "O012", customer_id: "C003", order_date: new Date("2026-12-11T12:00:00Z"), status: "Cancelled",
    items: [
      { product_id: "P002", product_name: "USB Keyboard", quantity: Int32(1), unit_price: 750 },
      { product_id: "P007", product_name: "Electric Kettle", quantity: Int32(1), unit_price: 850 }
    ] },
  { _id: "O013", customer_id: "C004", order_date: new Date("2026-12-15T12:00:00Z"), status: "Shipped",
    items: [
      { product_id: "P009", product_name: "Introduction to Programming", quantity: Int32(1), unit_price: 350 },
      { product_id: "P004", product_name: "Cotton T-Shirt", quantity: Int32(2), unit_price: 250 }
    ] },
  { _id: "O014", customer_id: "C006", order_date: new Date("2026-12-19T12:00:00Z"), status: "Pending",
    items: [
      { product_id: "P001", product_name: "Wireless Mouse", quantity: Int32(1), unit_price: 450 },
      { product_id: "P005", product_name: "Hoodie", quantity: Int32(1), unit_price: 650 }
    ] },
  { _id: "O015", customer_id: "C008", order_date: new Date("2026-12-21T12:00:00Z"), status: "Pending",
    items: [
      { product_id: "P007", product_name: "Electric Kettle", quantity: Int32(1), unit_price: 850 },
      { product_id: "P010", product_name: "Database Fundamentals", quantity: Int32(1), unit_price: 500 },
      { product_id: "P004", product_name: "Cotton T-Shirt", quantity: Int32(1), unit_price: 250 }
    ] }
];

const customerIds = customers.map(customer => customer._id);
const productIds = products.map(product => product._id);
for (const order of orders) {
  if (!customerIds.includes(order.customer_id)) {
    throw new Error("Invalid customer for order " + order._id);
  }
  for (const item of order.items) {
    if (!productIds.includes(item.product_id)) {
      throw new Error("Invalid product in order " + order._id);
    }
  }
}
store.orders.insertMany(orders);
print("Orders inserted successfully.");