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

<!-- TODO (Member 2): explain that order items are embedded inside orders and why
     (read together with the order, bounded size, no join needed, price/name snapshot). -->

---

## 3. Where referencing was used and why

<!-- TODO (Member 2): explain the references:
     orders.customer_id -> customers, products.category_id -> categories,
     items.product_id -> products, and why each was referenced instead of embedded. -->

---

## 4. Aggregation pipelines

Cancelled orders are excluded from sales and spending reports (pipelines 8, 9, 10).

### 4.1 Order Summary
<!-- TODO (Member 4): purpose + stages
     ($lookup customers -> $unwind -> $addFields order total -> $project -> $sort) -->

### 4.2 Sales per Category
<!-- TODO (Member 4): purpose + stages
     ($match -> $unwind items -> $lookup products -> $unwind -> $group -> $lookup categories -> $project -> $sort) -->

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
<!-- TODO (Member 2): add screenshots/compass_view.png from MongoDB Compass
     showing the online_store database, its collections and indexes. -->