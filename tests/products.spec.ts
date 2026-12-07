import { test, expect } from "../fixtures/fixtures";
import { products, formatPrice } from "../test-data/products.data";
import { ProductDetailsPage } from "../pages/product-details.page";

test.describe("Product list and sorting", () => {
  test("Display product list", async ({ loggedInInventoryPage }) => {
    // Assert
    await expect(loggedInInventoryPage.products).toHaveCount(products.length);

    await expect(loggedInInventoryPage.productsNames).toHaveText(
      products.map((product) => product.name),
    );

    await expect(loggedInInventoryPage.productsPrices).toHaveText(
      products.map((product) => formatPrice(product.price)),
    );

    await expect(loggedInInventoryPage.addToCartButtons).toHaveCount(
      products.length,
    );
  });
});

test("Sort by name a to z", async ({ loggedInInventoryPage }) => {
  // Arrange
  const expectedNames = products
    .map((product) => product.name)
    .sort((a, b) => a.localeCompare(b));

  // Act
  await loggedInInventoryPage.sortProducts("az");

  // Assert
  await expect(loggedInInventoryPage.productsNames).toHaveText(expectedNames);
});

test("Sort by name z to a", async ({ loggedInInventoryPage }) => {
  // Arrange
  const expectedNames = products
    .map((product) => product.name)
    .sort((a, b) => b.localeCompare(a));

  // Act
  await loggedInInventoryPage.sortProducts("za");

  // Assert
  await expect(loggedInInventoryPage.productsNames).toHaveText(expectedNames);
});

test("Sort by price low to high", async ({ loggedInInventoryPage }) => {
  // Arrange
  const expectedPrices = products
    .map((product) => product.price)
    .sort((a, b) => a - b);

  // Act
  await loggedInInventoryPage.sortProducts("lohi");

  // Assert
  await expect(loggedInInventoryPage.productsPrices).toHaveText(
    expectedPrices.map((price) => `$${price.toFixed(2)}`),
  );
});

test("Open product details", async ({
  loggedInInventoryPage,
  page,
  productDetailsPage,
}) => {
  // Arrange
  const product = products[0];

  // Act
  await loggedInInventoryPage.openProduct(product.name);

  // Assert
  await expect(productDetailsPage.backToProductsButton).toBeVisible();
  await expect(page).toHaveURL(ProductDetailsPage.path(product.id));
  await expect(productDetailsPage.name).toHaveText(product.name);
  await expect(productDetailsPage.price).toHaveText(`$${product.price}`);
  await expect(productDetailsPage.addToCartButton).toBeVisible();
  await expect(productDetailsPage.backToProductsButton).toBeVisible();
});
