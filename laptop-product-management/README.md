# Product Management System — Laptop Inventory

Consolidated Eclipse Maven project (Java 17, Spring Boot 3.3.5, MySQL, Bootstrap 5.3.6, vanilla JS).

## Run in Eclipse (Windows)
1. Stop your old application (port 8081). Back up your existing project. Extract this ZIP in a separate location.
2. Existing database: use `laptop_inventory_db` and skip database.sql if your Products table already exists. Fresh database: open database.sql in MySQL Workbench and execute it. It creates the schema and inserts 20 sample models, without dropping data. Re-running can restore missing sample models.
3. Optional: review and run optional-fill-specifications.sql to fill missing sample hardware specifications. Existing nonblank specs, prices and stock are preserved.
4. Eclipse > File > Import > Maven > Existing Maven Projects > select the extracted laptop-product-management folder (pom.xml) > Finish. If the old project has the same name, use a separate workspace or remove the old project from the workspace WITHOUT deleting its contents.
5. Set Java 17 or later compatible JDK. Right-click project > Maven > Update Project.
6. Open src/main/resources/application.properties. Replace YOUR_MYSQL_PASSWORD with your actual local MySQL password (or use DB_PASSWORD environment variable). Default user root, host localhost, port 3306. Do not commit credentials. Hibernate validates the existing schema.
7. Run ProductManagementApplication.java as Spring Boot App or Java Application. After successful startup Windows opens http://localhost:8081/ automatically. If not, open it manually. Set app.open-browser=false to disable automatic opening.
8. Press Ctrl+F5 in the browser if old styles are cached.

## Consolidated changes
- Midnight blue/violet dashboard, sidebar title Product Management System, corrected logo and spacing, offline Bootstrap, responsive layout.
- 20 laptop seed models; brand/category dropdowns; price, quantity, RAM, storage, processor and description.
- Automatic model matching on input, no Enter/Tab required. Unique existing model fills form; ambiguous matches require more typing or optional selection. Unknown models require manual entry. Hardware fallback specs are illustrative, not verified manufacturer specs. Quantity is copied as an editable suggestion; Add creates a separate row, not a restock operation.
- Product name allows ASCII letters, digits and spaces, requires a letter. Frontend removes special characters; backend DTO rejects invalid names. Existing invalid records remain unchanged.
- Reports button opens all products and fetches latest MySQL records; active report refreshes after CRUD; search stays within current report. Low stock threshold below 10. Filtered reports show only qualifying products.
- API errors and HTTP statuses; local Bootstrap assets; no mock final database.

## REST API
Base `/api/v1/products`: GET all (200), POST add (201); GET /{productId} (200), PUT /{productId} (200), DELETE /{productId} (204). Invalid input 400; missing ID 404.
- GET `/reports/price?minPrice=50000`
- GET `/reports/category?category=Gaming`
- GET `/reports/top-stock?limit=5`
All report paths are relative to the base and return 200 on success.

Example POST JSON: `{"productName":"HP Victus 15","brand":"HP","category":"Gaming","price":78000,"quantity":8,"ram":"16 GB","storage":"512 GB SSD","processor":"AMD Ryzen 5","description":"Demo laptop"}`.

## Lab checklist
Capture actual screenshots: dashboard, add form/autofill, successful addition, edit/delete, all reports and filters, SQL table, Postman status codes, running Eclipse console. Test invalid names, negative price/quantity, fractional quantity and missing IDs. No live screenshots are fabricated.

## Git
Initialize a local repo, commit baseline and subsequent changes meaningfully; never commit real passwords. Keep generated target/ out of Git. Maven compilation and MySQL execution must be checked in your Eclipse environment.
