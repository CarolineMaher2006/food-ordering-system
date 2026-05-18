
-- ============================================
-- CREATE DATABASE
-- ============================================
CREATE DATABASE CRMC_Restaurant; -- In Server db name is db49942
USE CRMC_Restaurant;

-- ============================================
-- CATEGORIES TABLE
-- ============================================
CREATE TABLE Categories (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    ImageUrl VARCHAR(500) NOT NULL
);

-- ============================================
-- PRODUCTS TABLE
-- ============================================
CREATE TABLE Products (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    CategoryId INT NOT NULL,
    Name VARCHAR(150) NOT NULL,
    Description TEXT,
    Price DECIMAL(10,2) NOT NULL,
    CookingTime INT NOT NULL, -- Minutes
    ImageUrl VARCHAR(500) NOT NULL,

    CONSTRAINT FK_Products_Categories
        FOREIGN KEY (CategoryId)
        REFERENCES Categories(Id)
        ON DELETE CASCADE
);

-- ============================================
-- RESTAURANT TABLES
-- ============================================
CREATE TABLE RestaurantTables (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    TableNumber INT NOT NULL UNIQUE,
    Capacity INT NOT NULL,
    Status ENUM('Available', 'Occupied', 'Reserved')
        DEFAULT 'Available'
);

-- ============================================
-- ORDERS TABLE
-- ============================================
CREATE TABLE Orders (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    TableId INT NOT NULL,

    Status ENUM(
        'Pending',
        'Preparing',
        'Completed',
        'Cancelled'
    ) DEFAULT 'Pending',

    TotalAmount DECIMAL(10,2) DEFAULT 0,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT FK_Orders_Tables
        FOREIGN KEY (TableId)
        REFERENCES RestaurantTables(Id)
        ON DELETE CASCADE
);

-- ============================================
-- ORDER ITEMS TABLE
-- ============================================
CREATE TABLE OrderItems (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    OrderId INT NOT NULL,
    ProductId INT NOT NULL,

    Quantity INT NOT NULL DEFAULT 1,
    UnitPrice DECIMAL(10,2) NOT NULL,

    SubTotal DECIMAL(10,2)
    GENERATED ALWAYS AS (Quantity * UnitPrice) STORED,

    CONSTRAINT FK_OrderItems_Orders
        FOREIGN KEY (OrderId)
        REFERENCES Orders(Id)
        ON DELETE CASCADE,

    CONSTRAINT FK_OrderItems_Products
        FOREIGN KEY (ProductId)
        REFERENCES Products(Id)
        ON DELETE CASCADE
);

-- ============================================
-- INSERT CATEGORIES
-- ============================================
INSERT INTO Categories (Name, ImageUrl)
VALUES
('Burger', 'Assets/Images/burger1.jpg'),
('Pizza', 'Assets/Images/pizza1.jpg'),
('Drinks', 'Assets/Images/drinks1.jpg'),
('Desserts', 'Assets/Images/dessert1.jpg'),
('Snacks', 'Assets/Images/snack1.jpg');

-- ============================================
-- INSERT BURGERS
-- CategoryId = 1
-- ============================================
INSERT INTO Products
(CategoryId, Name, Description, Price, CookingTime, ImageUrl)
VALUES
(1, 'The Smoky Brisket', 'Smoky brisket burger with cheese', 150, 15, 'Assets/Images/burger1.jpg'),
(1, 'The Aoha burger', 'Special crispy burger', 120, 20, 'Assets/Images/Burger2.jpg'),
(1, 'The Aloha Burger', 'Hawaiian style burger', 140, 20, 'Assets/Images/Burger3.jpg'),
(1, 'The Mediterranean', 'Mediterranean beef burger', 150, 25, 'Assets/Images/Burger4.jpg'),
(1, 'The Spicy Seoul', 'Korean spicy burger', 130, 20, 'Assets/Images/Burger5.jpg'),
(1, 'The Truffle Double', 'Double truffle burger', 180, 20, 'Assets/Images/Burger6.jpg'),
(1, 'The Hot Chi''s', 'Hot crispy chicken burger', 160, 25, 'Assets/Images/Burger7.jpg'),
(1, 'The VEG Delight', 'Vegetarian burger', 130, 15, 'Assets/Images/Burger9.jpg');

-- ============================================
-- INSERT PIZZAS
-- CategoryId = 2
-- ============================================
INSERT INTO Products
(CategoryId, Name, Description, Price, CookingTime, ImageUrl)
VALUES
(2, 'The Diavola', 'Spicy Italian pizza', 130, 15, 'Assets/Images/pizza1.jpg'),
(2, 'The Veggie Harvest', 'Fresh vegetable pizza', 140, 15, 'Assets/Images/pizza2.jpg'),
(2, 'The Seafood Special', 'Seafood pizza', 140, 20, 'Assets/Images/pizza3.jpg'),
(2, 'The Fungi Feast', 'Mushroom pizza', 120, 15, 'Assets/Images/pizza4.jpg'),
(2, 'Smoky Salami', 'Salami pizza', 160, 15, 'Assets/Images/pizza5.jpg'),
(2, 'Mediterranian', 'Mediterranean pizza', 150, 20, 'Assets/Images/pizza6.jpg'),
(2, 'Four Cheese', 'Four cheese pizza', 130, 15, 'Assets/Images/pizza7.jpg');

-- ============================================
-- INSERT DESSERTS
-- CategoryId = 4
-- ============================================
INSERT INTO Products
(CategoryId, Name, Description, Price, CookingTime, ImageUrl)
VALUES
(4, 'The Golden Tart', 'Luxury tart dessert', 90, 12, 'Assets/Images/dessert1.jpg'),
(4, 'The Velvet Dome', 'Velvet chocolate dessert', 120, 12, 'Assets/Images/dessert2.jpg'),
(4, 'The Baklava Supreme', 'Premium baklava', 130, 15, 'Assets/Images/dessert3.jpg'),
(4, 'Lava Cake Sublime', 'Chocolate lava cake', 180, 18, 'Assets/Images/dessert4.jpg'),
(4, 'Truffle Platter', 'Chocolate truffle dessert', 160, 18, 'Assets/Images/dessert5.jpg'),
(4, 'Golden Baklava', 'Golden oriental baklava', 110, 15, 'Assets/Images/dessert6.jpg'),
(4, 'Berry Tartlet', 'Berry tart dessert', 140, 15, 'Assets/Images/dessert7.jpg');

-- ============================================
-- INSERT DRINKS
-- CategoryId = 3
-- ============================================
INSERT INTO Products
(CategoryId, Name, Description, Price, CookingTime, ImageUrl)
VALUES
(3, 'The Lavender Latte', 'Lavender flavored latte', 110, 15, 'Assets/Images/drinks1.jpg'),
(3, 'The Mango Tango', 'Fresh mango drink', 100, 12, 'Assets/Images/drinks2.jpg'),
(3, 'The Smoked Old Fashioned', 'Smoked cocktail drink', 140, 12, 'Assets/Images/drinks3.jpg'),
(3, 'The Berry Blast Smoothie', 'Berry smoothie', 140, 15, 'Assets/Images/drinks4.jpg'),
(3, 'Mint Mojito', 'Fresh mint mojito', 120, 12, 'Assets/Images/drinks5.jpg'),
(3, 'Royal Espresso', 'Premium espresso coffee', 120, 10, 'Assets/Images/drinks6.jpg');

-- ============================================
-- INSERT SNACKS
-- CategoryId = 5
-- ============================================
INSERT INTO Products
(CategoryId, Name, Description, Price, CookingTime, ImageUrl)
VALUES
(5, 'The Exotic Fruit Plate', 'Mixed exotic fruits', 140, 12, 'Assets/Images/snack1.jpg'),
(5, 'The Truffle Fries', 'French fries with truffle', 130, 13, 'Assets/Images/snack2.jpg'),
(5, 'The Wagyu Skewers', 'Wagyu meat skewers', 160, 15, 'Assets/Images/snack3.jpg'),
(5, 'Garden Fresh', 'Fresh vegetable salad', 80, 14, 'Assets/Images/snack4.jpg'),
(5, 'The Duck Spring Rolls', 'Duck spring rolls', 160, 12, 'Assets/Images/snack5.jpg');

-- ============================================
-- INSERT RESTAURANT TABLES
-- ============================================
INSERT INTO RestaurantTables
(TableNumber, Capacity)
VALUES
(1, 2),
(2, 4),
(3, 4),
(4, 6),
(5, 8);
