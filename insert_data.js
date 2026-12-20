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

