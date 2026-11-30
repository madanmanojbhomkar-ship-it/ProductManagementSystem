USE laptop_inventory_db;
-- Optional: populate missing demo specifications only. Verify against actual laptop variants.
-- Existing nonblank specifications, price and quantity are preserved.
START TRANSACTION;
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='hp pavilion 15';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'AMD Ryzen 5') WHERE LOWER(ProductName)='hp victus 15';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i7') WHERE LOWER(ProductName)='hp envy x360';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'8 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='dell inspiron 15';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core Ultra 7') WHERE LOWER(ProductName)='dell xps 13';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'32 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'1 TB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i7') WHERE LOWER(ProductName)='dell alienware';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'8 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='lenovo ideapad slim 3';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='lenovo thinkpad e14';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'1 TB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'AMD Ryzen 7') WHERE LOWER(ProductName)='lenovo legion 5';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'AMD Ryzen 7') WHERE LOWER(ProductName)='lenovo yoga slim 7';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'8 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='asus vivobook 15';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'1 TB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core Ultra 7') WHERE LOWER(ProductName)='asus zenbook 14';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'1 TB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i7') WHERE LOWER(ProductName)='asus rog strix g16';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'AMD Ryzen 7') WHERE LOWER(ProductName)='asus tuf gaming a15';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'8 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='acer aspire 5';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i5') WHERE LOWER(ProductName)='acer nitro v 15';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core Ultra 5') WHERE LOWER(ProductName)='acer swift go 14';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'256 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Apple M3') WHERE LOWER(ProductName)='apple macbook air';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'18 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'512 GB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Apple M3 Pro') WHERE LOWER(ProductName)='apple macbook pro';
UPDATE Products SET Ram=COALESCE(NULLIF(TRIM(Ram),''),'16 GB'), Storage=COALESCE(NULLIF(TRIM(Storage),''),'1 TB SSD'), Processor=COALESCE(NULLIF(TRIM(Processor),''),'Intel Core i7') WHERE LOWER(ProductName)='msi katana 15';
COMMIT;
SELECT ProductName, Price, Quantity, Ram, Storage, Processor FROM Products;
