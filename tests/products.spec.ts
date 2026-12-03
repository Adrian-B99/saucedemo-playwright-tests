import { test, expect } from "../fixtures/fixtures";
import { products, formatPrice } from "../test-data/products.data";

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
