# Step-by-Step Documentation for Database Setup

## Step 1: Creating the Database

1. Open **phpMyAdmin** or any MySQL/MariaDB management tool.
2. Create a new database named `portfolio` (or match the database name used in your project config).
3. Either import the included `database.sql` file via the **Import** tab, or run the SQL commands below to create the necessary tables:

### Admin Users Table

```sql
CREATE TABLE admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Projects Table

```sql
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Skills Table

```sql
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    proficiency INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Experience Table

```sql
CREATE TABLE experience (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role VARCHAR(150) NOT NULL,
    company VARCHAR(150),
    start_date DATE,
    end_date DATE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Messages Table

```sql
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

> **Note:** Check your actual `database.sql` in the repo and adjust column
> names/types to match it exactly if they differ.

---

## Step 2: Setting Up `db.php`

The project uses a config template so real credentials are never committed.

1. Go to the `includes/` folder (or wherever your database config lives):
   ```
   portfolio-app/includes/
   ```
2. Copy `db.example.php` and rename the copy to `db.php`:
   ```
   portfolio-app/includes/db.php
   ```
   On Windows (Command Prompt):
   ```bash
   copy includes\db.example.php includes\db.php
   ```
   On macOS/Linux:
   ```bash
   cp includes/db.example.php includes/db.php
   ```
3. Open `includes/db.php` in your editor and update the connection values:
   ```php
   <?php
   $host = "localhost";
   $user = "root";          // default XAMPP user
   $pass = "";              // default XAMPP password is empty
   $dbname = "portfolio";   // must match the database you created
   $port = 3306;            // change to 3307 if your MySQL runs on that port

   $conn = new mysqli($host, $user, $pass, $dbname, $port);

   if ($conn->connect_error) {
       die("Connection failed: " . $conn->connect_error);
   }
   ?>
   ```
4. Save the file.

> **Important:** `includes/db.php` should be listed in `.gitignore` so your
> local password/port is never pushed to GitHub. Keep `db.example.php` in the
> repo as the template.

---

## Step 3: Testing the Database Connection

Before using the site, confirm PHP can connect to MySQL.

1. Create a temporary file in the project root, e.g. `test_db.php`:
   ```php
   <?php
   require_once 'includes/db.php';

   if ($conn) {
       echo "Database connection successful!";
   } else {
       echo "Database connection failed.";
   }
   ?>
   ```
2. Make sure **Apache** and **MySQL** are running in XAMPP.
3. Open your browser and visit:
   ```
   http://localhost/portfolio-app/test_db.php
   ```
4. You should see:
   ```
   Database connection successful!
   ```
5. If you see an error instead, check:
   - Database name is exactly `portfolio`
   - MySQL port matches XAMPP (3306 default, 3307 if changed)
   - `db.php` exists inside `includes/`
   - `root` user has no password (XAMPP default) or matches your setup
6. **Delete `test_db.php`** after testing so it isn't left in the repo.

---

## Step 4: Creating an Admin Account

1. Generate a hashed password using PHP (e.g., via a temporary script or online tool using `PASSWORD_DEFAULT`):
   ```php
   <?php
   echo password_hash('yourpassword', PASSWORD_DEFAULT);
   ?>
   ```
2. In phpMyAdmin, insert an admin user:
   ```sql
   INSERT INTO admin_users (email, password)
   VALUES ('your@email.com', '$2y$10$...hashed_password...');
   ```
3. Open the welcome page (`http://localhost/portfolio-app/index.php` or `index.html`) and sign in through the **Admin portal** (`admin/login.php`).

---

## Step 5: Next Steps

Now that the database is ready:

1. **Run the app:** Open `http://localhost/portfolio-app/` and test the visitor flow:
   - Homepage → Browse projects → View skills/experience → Submit contact form
2. **Test the admin flow:**
   - Admin login → Dashboard → Add/edit/delete a project → Manage skills & experience → View messages
3. **Add sample data (optional):** Insert a few projects and skills into the database so the portfolio isn't empty on first run.
4. **Document the pages:** Ensure `00_documentation.md` matches your actual filenames and features.
5. **Security check before submission:**
   - Confirm `includes/db.php` is in `.gitignore`
   - Confirm passwords are hashed and queries use prepared statements
   - Confirm output is escaped with `htmlspecialchars()`
   - Confirm image uploads (if any) are limited to JPG/PNG/GIF/WEBP
