import { test, expect } from "../fixtures/fixtures";
import { products } from "../test-data/products.data";
import { CartPage } from "../pages/cart.page";

test.describe("Cart operations", () => {
  test("Add one product to the cart", async ({ loggedInInventoryPage }) => {
    // Arrange
    const product = products[0];
    // Act
    await loggedInInventoryPage.addToCart(product.name);
    // Assert
    await expect(loggedInInventoryPage.cartBadge).toHaveText("1");
  });
});

test("Add multiple products to the cart", async ({ loggedInInventoryPage }) => {
  // Arrange
  const selectedProducts = products.slice(0, 3);

  // Act
  for (const product of selectedProducts) {
    await loggedInInventoryPage.addToCart(product.name);
  }

  // Assert
  await expect(loggedInInventoryPage.cartBadge).toHaveText(
    String(selectedProducts.length),
  );
});

test("Remove products from inventory page", async ({
  loggedInInventoryPage,
}) => {
  // Arrange
  const selectedProducts = products.slice(0, 3);
  for (const product of selectedProducts) {
    await loggedInInventoryPage.addToCart(product.name);
  }
  await expect(loggedInInventoryPage.cartBadge).toHaveText("3");

  // Act
  for (const product of selectedProducts) {
    await loggedInInventoryPage.removeFromCart(product.name);
  }

  // Assert
  await expect(loggedInInventoryPage.cartBadge).toBeHidden();
});

test("Open cart page content", async ({ loggedInInventoryPage, cartPage }) => {
  // Arrange
  const selectedProducts = products.slice(0, 3);
  for (const product of selectedProducts) {
    await loggedInInventoryPage.addToCart(product.name);
  }
  await expect(loggedInInventoryPage.cartBadge).toHaveText("3");

  // Act
  await loggedInInventoryPage.openCartButton.click();

  // Assert
  await expect(cartPage).toHaveLength(products.length);
});
