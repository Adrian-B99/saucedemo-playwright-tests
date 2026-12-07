import { test, expect } from "../fixtures/fixtures";
import { products } from "../test-data/products.data";
import { CartPage } from "../pages/cart.page";
import { InventoryPage } from "../pages/inventory.page";
import { ProductDetailsPage } from "../pages/product-details.page";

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

test("Open cart page content", async ({
  loggedInInventoryPage,
  cartPage,
  page,
}) => {
  // Arrange
  const selectedProducts = products.slice(0, 3);
  for (const product of selectedProducts) {
    await loggedInInventoryPage.addToCart(product.name);
  }
  await expect(loggedInInventoryPage.cartBadge).toHaveText("3");

  // Act
  await loggedInInventoryPage.openCartButton.click();

  // Assert
  await expect(page).toHaveURL(CartPage.path);
  await expect(cartPage.cartProducts).toHaveCount(selectedProducts.length);
  await expect(cartPage.productNames).toHaveText(
    selectedProducts.map((product) => product.name),
  );
});

test("Remove one produt from the cart", async ({
  loggedInInventoryPage,
  cartPage,
  page,
}) => {
  // Arrange
  const selectedProducts = products.slice(0, 3);
  const productToRemove = selectedProducts[0];
  const remainingProducts = selectedProducts.filter(
    (product) => product.name !== productToRemove.name,
  );
  for (const product of selectedProducts) {
    await loggedInInventoryPage.addToCart(product.name);
  }
  await expect(loggedInInventoryPage.cartBadge).toHaveText("3");
  await loggedInInventoryPage.openCartButton.click();
  await expect(page).toHaveURL(CartPage.path);
  await expect(cartPage.cartProducts).toHaveCount(selectedProducts.length);

  // Act
  await cartPage.removeFromCartInside(productToRemove.name);

  // Assert
  await expect(cartPage.cartProducts).toHaveCount(remainingProducts.length);
  await expect(cartPage.productNames).toHaveText(
    remainingProducts.map((product) => product.name),
  );
  await expect(loggedInInventoryPage.cartBadge).toHaveText(
    String(remainingProducts.length),
  );
});

test("Click continue shopping from the cart", async ({
  loggedInInventoryPage,
  cartPage,
  page,
}) => {
  // Arrange
  await loggedInInventoryPage.openCartButton.click();
  await expect(page).toHaveURL(CartPage.path);
  // Act
  await cartPage.continueShoppingButton.click();
  // Assert
  await expect(page).toHaveURL(InventoryPage.path);
});

test("Add product from product details page", async ({
  loggedInInventoryPage,
  cartPage,
  page,
  productDetailsPage,
}) => {
  // Arrange
  const product = products[0];
  await loggedInInventoryPage.openProduct(product.name);
  await expect(productDetailsPage.backToProductsButton).toBeVisible();
  await expect(page).toHaveURL(ProductDetailsPage.path(product.id));
  await expect(productDetailsPage.name).toHaveText(product.name);
  // Act
  await productDetailsPage.addToCartButton.click();
  await expect(loggedInInventoryPage.cartBadge).toHaveText("1");
  await loggedInInventoryPage.openCartButton.click();
  // Assert
  await expect(page).toHaveURL(CartPage.path);
  await expect(cartPage.cartProducts).toHaveCount(1);
  await expect(cartPage.productNames).toHaveText(product.name);
});
