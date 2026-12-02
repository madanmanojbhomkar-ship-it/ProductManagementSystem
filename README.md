# ProductManagementSystem

DEPLOY LINK
productmanagementsystem-production-fbc95016.up.railway.app
 Product Management System — Laptop Inventory

A full-stack **Product Management System** for managing a laptop inventory through a responsive web dashboard. The frontend uses **HTML, CSS, Bootstrap, and vanilla JavaScript**, the backend exposes **Spring Boot REST APIs**, and **MySQL** stores product details.

The application manages laptops from HP, Dell, Lenovo, ASUS, Acer, Apple, and MSI. It provides product management, model-based autofill, stock tracking, searching, sorting, and inventory reports.

> **Project type:** Academic / demonstration inventory application. Prices and sample laptop specifications are illustrative and should be verified before real-world use.

## Features

- **Dashboard overview:** Product catalogue count, products in stock, low-stock count, most common category, and stock-health indicators.
- **Add product:** Create a laptop record with product name, brand, category, price, quantity, RAM, storage, processor, and description.
- **Automatic model suggestions and autofill:** Enter or select a known laptop model to fill available inventory details. Fields remain editable when adding a product.
- **Edit product:** Open a product by its unique ID and update its details. In the latest frontend design, the product name is **read-only while editing** to prevent accidental renaming.
- **Delete product:** Remove a product through a confirmation dialog.
- **Save feedback:** Show success messages after the backend confirms add, update, or delete operations.
- **Inventory list:** Display laptop cards showing category, price, quantity, and available specifications.
- **Search and sorting:** Search by product attributes; sort by stock quantity. Default inventory ordering can place newer Product IDs first.
- **Low-stock alerts:** Highlight products with **fewer than 10 units** remaining.
- **Reports:** Filter by minimum price, category, or top products by quantity.
- **Validation and errors:** Validate product names, positive prices, and non-negative whole-number quantities; display API errors.
- **Responsive design:** Dashboard layout with local Bootstrap assets.

## Technologies Used

| Layer / Purpose | Technology |
| --- | --- |
| Frontend structure | HTML5 |
| Styling and responsive UI | CSS3, Bootstrap 5 |
| Frontend behavior | Vanilla JavaScript, Fetch API |
| Backend / REST APIs | Java 17, Spring Boot 3.3.5, Spring Web |
| Business validation | Spring Boot Validation |
| Data access | Spring Data JPA / Hibernate |
| Database | MySQL |
| Build and dependencies | Maven |
| Development IDE | Eclipse / Spring Tools |
| API testing | Postman or another REST client |
| Version control | Git and GitHub |

## How the System Works

```text
User (Browser)
    |
    v
HTML + CSS + Bootstrap + JavaScript
    |
    | Fetch API requests (JSON / HTTP)
    v
Spring Boot REST Controller
    |
    v
Service / Business Logic
    |  Validation, stock checks, filters
    v
Spring Data JPA Repository
    |
    v
MySQL Database: laptop_inventory_db
    |
    | Products table
    v
REST response -> JavaScript -> Updated dashboard
```

### Layered Architecture

1. **Presentation layer:** `index.html`, `css/style.css`, `js/app.js` display the dashboard and handle user interaction.
2. **REST/controller layer:** `ProductController` receives incoming HTTP requests and returns JSON and status codes.
3. **Service and persistence layers:** `ProductService` / implementation apply rules; `ProductRepository` uses JPA to query MySQL; `Product` and `ProductDTO` represent stored and transferred data.
4. **Database layer:** MySQL stores the product records in the `Products` table.

### Example: Updating a Laptop

1. A user clicks **Edit** on a laptop card.
2. JavaScript requests `GET /api/v1/products/{productId}`.
3. The form displays the selected record's brand, category, price, quantity, RAM, storage, processor, and description.
4. The user modifies the permitted fields and clicks **Update Product**.
5. JavaScript sends a `PUT` request with JSON to the REST API.
6. The service validates and saves changes through Spring Data JPA to MySQL.
7. On successful response, the page shows a confirmation and refreshes the inventory.

## Project Structure

```text
laptop-product-management/
|
|-- src/
|   |-- main/
|   |   |-- java/com/example/productmanagement/
|   |   |   |-- ProductManagementApplication.java
|   |   |   |-- controller/             # REST endpoints
|   |   |   |-- service/                # Service interfaces / logic
|   |   |   |-- repository/             # Spring Data JPA
|   |   |   |-- entity/                 # Product entity
|   |   |   |-- dto/                    # Request/response objects
|   |   |   `-- exception/              # API error handling
|   |   `-- resources/
|   |       |-- application.properties
|   |       `-- static/
|   |           |-- index.html
|   |           |-- css/style.css
|   |           |-- js/app.js
|   |           `-- vendor/              # Bootstrap files
|   `-- test/                            # Tests
|
|-- database.sql                        # MySQL schema and demo data
|-- optional-fill-specifications.sql   # Optional missing demo specs
|-- pom.xml
|-- README.md
`-- .gitignore
```

> The Java package layout above represents the layered project design. The exact source files present in a given revision may differ; verify against your Eclipse project before publishing.

## MySQL Database

**Database:** `laptop_inventory_db`  
**Table:** `Products`

| Column | Type | Description |
| --- | --- | --- |
| `ProductID` | `INT` primary key, auto-increment | Unique ID |
| `ProductName` | `VARCHAR(100)` | Model name |
| `Brand` | `VARCHAR(50)` | Manufacturer |
| `Category` | `VARCHAR(50)` | E.g. Gaming, Student, Premium |
| `Price` | `DECIMAL(10,2)` | Price in INR, greater than zero |
| `Quantity` | `INT` | Units available, zero or greater |
| `Ram` | `VARCHAR(50)` | RAM specification |
| `Storage` | `VARCHAR(100)` | Storage specification |
| `Processor` | `VARCHAR(100)` | Processor specification |
| `Description` | `VARCHAR(500)` | Laptop description |

`database.sql` creates the database and table and contains **20 sample laptop models**. The separate `optional-fill-specifications.sql` can supply missing **demo** RAM, storage, and processor values without overwriting existing nonblank specifications.

### Useful SQL

```sql
USE laptop_inventory_db;
SELECT * FROM Products;
SELECT ProductID, ProductName, Ram, Storage, Processor, Description
FROM Products;
```

## REST API Endpoints

Base path: `/api/v1/products`

| Operation | Method | Endpoint | Success |
| --- | --- | --- | --- |
| Add a product | `POST` | `/api/v1/products` | `201 Created` |
| List products | `GET` | `/api/v1/products` | `200 OK` |
| Get by ID | `GET` | `/api/v1/products/{productId}` | `200 OK` |
| Update by ID | `PUT` | `/api/v1/products/{productId}` | `200 OK` |
| Delete by ID | `DELETE` | `/api/v1/products/{productId}` | `204 No Content` |
| Minimum price report | `GET` | `/api/v1/products/reports/price?minPrice=50000` | `200 OK` |
| Category report | `GET` | `/api/v1/products/reports/category?category=Gaming` | `200 OK` |
| Top-stock report | `GET` | `/api/v1/products/reports/top-stock?limit=5` | `200 OK` |

Invalid input can return `400 Bad Request`; an ID that does not exist can return `404 Not Found`.

### Sample Add Product Request

```http
POST /api/v1/products
Content-Type: application/json
```

```json
{
  "productName": "HP Victus 15",
  "brand": "HP",
  "category": "Gaming",
  "price": 78000,
  "quantity": 8,
  "ram": "16 GB",
  "storage": "512 GB SSD",
  "processor": "AMD Ryzen 5",
  "description": "Sample laptop inventory record"
}
```

## Getting Started (Eclipse + MySQL)

### Prerequisites

- JDK **17 or later** (compatible with the project)
- Eclipse IDE / Spring Tools
- Maven (or Eclipse Maven integration)
- MySQL Server and MySQL Workbench
- Browser (Chrome, Edge, Firefox, etc.)

### Run Locally

1. **Clone** this repository:

   ```bash
   git clone https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem.git
   ```

2. **Create the database:** Open MySQL Workbench and execute `database.sql` for a fresh installation. **If you already have a populated `laptop_inventory_db`, back it up and review the script first; do not recreate or overwrite your existing records.**
3. **Import the project:** Eclipse → **File → Import → Maven → Existing Maven Projects** → select the folder containing `pom.xml` → **Finish**.
4. **Update Maven:** Right-click the project → **Maven → Update Project**.
5. **Set database credentials:** In `src/main/resources/application.properties`, configure your local MySQL credentials. Prefer environment variables and never commit your actual password.

   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/laptop_inventory_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
   spring.datasource.username=${DB_USER:root}
   spring.datasource.password=${DB_PASSWORD}
   spring.jpa.hibernate.ddl-auto=validate
   server.port=8081
   ```

   The example assumes `DB_PASSWORD` is set in your local environment. Use the port configured in your actual project, which may be `8080` or `8081`.

6. **Run:** Open `ProductManagementApplication.java` → **Run As → Spring Boot App** (or **Java Application**).
7. **Open the site:** Visit `http://localhost:8081/` if you use port 8081, or the corresponding configured port. On Windows, the project can open the browser automatically when `app.open-browser=true`.
8. **Refresh after frontend changes:** Press **Ctrl + Shift + R** in Chrome to bypass cached JavaScript and CSS.

### Basic Smoke Test

- Open the dashboard and confirm products load from MySQL.
- Add a product and confirm a successful save message.
- Edit a product, verify the existing fields are shown, then update quantity or specifications.
- Confirm the name stays read-only on the Edit form.
- Delete a test product through the confirmation dialog.
- Test minimum price, category, and top-stock reports.
- Test invalid input (negative price, negative quantity, non-integer quantity, invalid product name).

## Screenshots

Add screenshots taken from **your actual running application** under a `screenshots/` folder. Suggested filenames:

- `dashboard.png` — Overview and stock metrics
- `add-product.png` — Add Product form and autofill
- `edit-product.png` — Edit Product with specifications
- `inventory.png` — Product cards
- `reports.png` — Filters and reports
- `success-message.png` — Confirmation after an operation

Then embed them here using Markdown, for example:

```markdown
![Dashboard](screenshots/dashboard.png)
![Add Product](screenshots/add-product.png)
![Edit Product](screenshots/edit-product.png)
```

Do not add the image references until the screenshot files actually exist in the repository.

## Advantages

- Reduces manual inventory tracking.
- Displays current database records in one central dashboard.
- Makes product management faster with autofill and easy editing.
- Helps identify products that need restocking.
- Supports quick comparison and reporting by price, category, and quantity.
- Separates frontend, business logic, and database access for easier maintenance and expansion.

## Notes and Limitations

- This is an **inventory management application**, not a payment or order-processing website.
- Laptop variants may share the same model name; unique Product IDs distinguish records.
- Saved database specifications should take priority over demo fallback values.
- Making the product name read-only in the website does **not** by itself prevent updates through direct API requests; the backend must enforce that rule if required.
- The frontend's stock alert threshold is **quantity below 10**.
- MySQL credentials and environment secrets must not be committed to GitHub.

## Future Improvements

- Authentication and role-based access control
- Product image uploads
- Order management and invoices
- Stock history and audit logs
- CSV / PDF report export
- Pagination and advanced search
- Automated integration tests

## Repository

Maintained as a Spring Boot academic project.  
GitHub: [ProductManagementSystem](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem)



#images
![ProductManagementSystem](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/ProductManagementSystem.png?raw=true)

![AddProduct](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-ADDPRODUCT.png?raw=true)

![UpdateProduct1](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-UPDATEPRODUCT-1.png?raw=true)

![UpdateProduct2](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-UDATEPRODUCT-2.png?raw=true)

![Stock](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-UDATEPRODUCT-2.png?raw=true)


![Report](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-STOCK.png?raw=true)

![MinPrice](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-REPORT.png?raw=true)

![Categoryoutput-1](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-MINPRICE.png?raw=true)

![Categoryoutput-2](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-CATEGORY-1.png?raw=true)

![Deleteoutput-1](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-CATEGORY-1.png?raw=true)

![DeleteOutput-2](https://github.com/madanmanojbhomkar-ship-it/ProductManagementSystem/blob/main/PD-DELETEPD-1.png?raw=true)











