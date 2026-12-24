# MongoDB Project - Option 1: Online Store & Order Analytics System

Course: SIS418 - Selected Topics in Database
Database name: `online_store`

## How to run (order matters)
```bash
mongosh create_indexes.js   # creates collections, validation rules, indexes
mongosh insert_data.js      # inserts sample data
mongosh queries.js          # CRUD / find queries
mongosh aggregations.js     # analytics pipelines
```
`create_indexes.js` drops and recreates the database, so the scripts can be re-run from scratch.

---

## 1. Database schema and design decisions

| Collection | Main fields |
|---|---|
| `categories` | `_id` (e.g. "electronics"), `name`, `description` |
| `customers` | `_id`, `name`, `email` (unique), `phone`, `city`, `created_at` |
| `products` | `_id`, `name`, `category_id`, `price`, `stock` |
| `orders` | `_id`, `customer_id`, `order_date`, `status`, `items[]` |

Each order item: `{ product_id, product_name, quantity, unit_price }`.

Data modeling requirements and how they are met:
1. **Unique customer email**: unique index `uniq_customer_email`.
2. **At least one item per order**: `$jsonSchema` validator with `items.minItems: 1`.
3. **Items embedded in the order**: the `items` array lives inside each order document.
4. **Order references its customer**: `orders.customer_id` -> `customers._id`.
5. **Price at purchase time**: `unit_price` is copied into the item when the order is created, so later product price changes do not affect old orders.
6. **No product in a non-existing category**: MongoDB has no foreign keys, so `insert_data.js` checks every `category_id` against the categories list and throws an error before inserting. In a real application the same check would be done in the application layer.

Order `status` is restricted by validation to: Pending, Shipped, Delivered, Cancelled.
The order total is not stored; it is calculated in the aggregations to avoid inconsistent data.

### Indexes
| Index | Purpose |
|---|---|
| `customers {email:1}` unique | enforce unique email |
| `products {category_id:1, price:1}` | find products by category and price range |
| `orders {customer_id:1, order_date:-1}` | find a customer's orders, latest first |
| `orders {order_date:1}` (extra) | date-range queries across all customers |
| `categories {name:1}` unique (extra) | avoid duplicate category names |

---

## 2. Where embedding was used and why

The order items are embedded as an array of documents inside each order. Each item contains
`product_id`, `product_name`, `quantity` and `unit_price`.

Items are usually read together with the order, and each order is expected to have a limited
number of items. Embedding lets us retrieve the order and its items in a single query without
joining a separate order-items collection. The embedded product name and unit price are
snapshots at the time of purchase, so later changes in the product catalog do not change
the original order details.

---

## 3. Where referencing was used and why

- `orders.customer_id` references `customers._id`. A customer can place many orders, so
  storing the customer separately avoids copying the customer's full details into every order.
- `products.category_id` references `categories._id`. Several products can belong to the
  same category, so the category name and description are stored once.
- `orders.items.product_id` references `products._id`. The reference identifies the original
  product and allows product-based reports, while its name and purchase-time price remain
  embedded as historical snapshots.

MongoDB does not automatically check foreign keys. The data insertion script checks product
category IDs before inserting the products.

### Sample data (Part A)

- Categories: `electronics`, `clothing`, `home`, `books`
- Customers: `C001` to `C008`
- Products: `P001` to `P010` (prices in EGP)

Part B should use the existing customer and product IDs in the order documents. For Q2 and
Q3 to return results, include orders for customer `C001` and orders during December 2026.
Q2 and Q3 will return no orders until Part B is inserted.

---

## 4. Aggregation pipelines

Cancelled orders are excluded from sales and spending reports (pipelines 8, 9, 10).

### 4.1 Order Summary
**Purpose:** Show each order with its customer information, date, items and total.
All statuses are included, and the status is shown for each order.

1. `$lookup`: joins each order with its customer using `customer_id`.
2. `$unwind`: converts the `customer` array into a single object.
3. `$addFields`: calculates `order_total` as the sum of `quantity * unit_price`.
4. `$project`: selects and renames the output fields.
5. `$sort`: shows the newest orders first.

### 4.2 Sales per Category
**Purpose:** Show the number of items sold and total sales for each category.

1. `$match`: excludes cancelled orders.
2. `$unwind`: creates one document per order item.
3. `$lookup`: joins each item with its product to get `category_id`.
4. `$unwind`: converts the `product` array into a single object.
5. `$group`: groups by category and sums quantities and sales, using the purchase-time `unit_price`.
6. `$lookup`: gets the category details.
7. `$project`: shapes the output and extracts the category name.
8. `$sort`: orders categories by total sales, highest first.

Categories with no sales do not appear in the result.
### 4.3 Top-Selling Products
<!-- TODO (Member 5): purpose + stages
     ($match -> $unwind items -> $group -> $sort -> $project) -->

### 4.4 Customer Spending
<!-- TODO (Member 5): purpose + stages
     ($match -> $addFields order total -> $group -> $lookup customers -> $unwind -> $project -> $sort) -->

---

## 5. Additional collections and assumptions

- No additional collections were added.
- String `_id` values (e.g. `C001`, `P001`, `electronics`) are used to keep the sample data readable.
- Product name is duplicated inside order items as a snapshot, for faster reads and historical accuracy.
- Stock is updated manually in `queries.js`; it is not reduced automatically when an order is inserted.
- Category existence is enforced by script/application logic, not by the database.
- Cancelled orders are excluded from sales and spending reports.

---

## Screenshot
After running `create_indexes.js` and `insert_data.js` on a local MongoDB server:

1. Open MongoDB Compass and connect to `mongodb://localhost:27017`.
2. Select the `online_store` database to show its four collections and index counts.
3. Capture the database view and save it as `screenshots/compass_view.png`.
   For individual index definitions, select a collection and open its **Indexes** tab.

A real Compass capture is still pending. At the end of Part A, the expected document counts
are 4 categories, 8 customers, 10 products, and 0 orders.