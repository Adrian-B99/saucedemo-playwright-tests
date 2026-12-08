# Test Cases

Test cases for the [SauceDemo](https://www.saucedemo.com/) store, grouped by area.

## Login

| Title                                  | Steps                                                                                                                   |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Login with correct data                | 1. Enter the username in the Username field<br>2. Enter the password in the Password field<br>3. Click the Login button |
| Login with incorrect password          | 1. Enter a valid username<br>2. Enter an incorrect password<br>3. Click Login                                           |
| Login with incorrect username          | 1. Enter a non-existent username<br>2. Enter any password<br>3. Click Login                                             |
| Login with empty username and password | 1. Leave both fields empty<br>2. Click Login                                                                            |
| Login without a password               | 1. Enter the username<br>2. Leave the Password field empty<br>3. Click Login                                            |
| Login without a username               | 1. Leave the Username field empty<br>2. Enter the password<br>3. Click Login                                            |
| Login locked out user                  | 1. Enter the username of the locked-out user<br>2. Enter the password<br>3. Click Login                                 |
| Close the error message                | 1. Click Login with empty fields<br>2. Click the X icon on the error message                                            |
| Log out of the application             | 1. Click the menu icon (hamburger)<br>2. Select Logout                                                                  |

## Access

| Title                               | Steps                                                      |
| ----------------------------------- | ---------------------------------------------------------- |
| Access inventory page without login | 1. Go directly to https://www.saucedemo.com/inventory.html |

## Products

| Title                            | Steps                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------------------- |
| Display the product list         | 1. Review the product list on the /inventory.html page                                  |
| Default sorting by Name (A to Z) | 1. Select Name (A to Z) from the sorting list<br>2. Check the order of the products     |
| Sort by Name (Z to A)            | 1. Select Name (Z to A) from the sorting list<br>2. Check the order of the products     |
| Sort by Price (low to high)      | 1. Select Price (low to high) from the sorting list<br>2. Check the order of the prices |
| Sort by Price (high to low)      | 1. Select Price (high to low) from the sorting list<br>2. Check the order of the prices |
| Open the product details page    | 1. Click the product name Sauce Labs Backpack                                           |

## Cart

| Title                                     | Steps                                                                                                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add one product to the cart from the list | 1. Click "Add to cart" next to Sauce Labs Backpack                                                                                                    |
| Add multiple products to the cart         | 1. Click "Add to cart" next to three different products                                                                                               |
| Remove products from inventory page       | 1. Click "Remove" next to Sauce Labs Backpack on the product list                                                                                     |
| Open cart page content                    | 1. Click the cart icon<br>2. Check the list of items                                                                                                  |
| Remove a product on the cart page         | 1. Click "Remove" next to one of the products                                                                                                         |
| Continue shopping from the cart           | 1. Click "Continue Shopping"                                                                                                                          |
| Add product from product details page     | 1. Click on the Sauce Labs Backpack product to open its product details page.<br>2. Click "Add to cart".<br>3. Verify the items in the shopping cart. |

## Checkout

| Title                          | Steps                                                                                                                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Complete purchase – happy path | 1. Add Sauce Labs Backpack to the cart<br>2. Open the cart and click Checkout<br>3. Fill in First Name, Last Name and Zip/Postal Code<br>4. Click Continue<br>5. Review the order summary<br>6. Click Finish  |
| Price total correctness        | 1. Go through the information form<br>2. Check Price total                                                                                                                                                    |
| Checkout without first name    | 1. Leave First Name empty<br>2. Fill in Last Name and Postal Code<br>3. Click Continue                                                                                                                        |
| Checkout without last name     | 1. Fill in First Name and Postal Code<br>2. Leave Last Name empty<br>3. Click Continue                                                                                                                        |
| Checkout without zip code      | 1. Fill in First Name and Last Name<br>2. Leave Postal Code empty<br>3. Click Continue                                                                                                                        |
| Cancel on the information page | 1. Add Sauce Labs Backpack to the cart<br>2. Open the cart and click Checkout<br>3. Click Cancel                                                                                                              |
| Cancel on the overview page    | 1. Add Sauce Labs Backpack to the cart<br>2. Open the cart and click Checkout<br>3. Fill in First Name, Last Name and Zip/Postal Code<br>4. Click Continue<br>5. Click Cancel on the Checkout: Overview page. |
