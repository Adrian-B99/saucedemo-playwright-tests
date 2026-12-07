import { test, expect } from "../fixtures/fixtures";
import { products } from "../test-data/products.data";
import { CheckoutInfoPage } from "../pages/checkout-information.page";
import { checkoutData } from "../test-data/checkout.data";
import { CartPage } from "../pages/cart.page";
import { CheckoutCompletePage } from "../pages/checkout-complete.page";
import { CheckoutOverviewPage } from "../pages/checkout-overview.page";
import { InventoryPage } from "../pages/inventory.page";

test.describe("Checkout", () => {
  test("Complete purchase", async ({
    loggedInInventoryPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    cartPage,
    page,
  }) => {
    // Arrange
    const product = products[0];
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    await checkoutInfoPage.enterData();
    await expect(checkoutOverviewPage.productName).toHaveText(product.name);
    // Act
    await checkoutOverviewPage.finishButton.click();

    // Assert
    await expect(page).toHaveURL(CheckoutCompletePage.path);
    await expect(checkoutCompletePage.checkoutHeader).toHaveText(
      checkoutData.orderComplete,
    );
  });

  test("Price total correctness", async ({
    loggedInInventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
  }) => {
    // Arrange
    const selectedProducts = products.slice(0, 2);
    const expectedTotal = selectedProducts.reduce(
      (sum, product) => sum + product.price,
      0,
    );
    for (const product of selectedProducts) {
      await loggedInInventoryPage.addToCart(product.name);
    }
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();

    // Act
    await checkoutInfoPage.enterData();
    // Assert
    await expect(checkoutOverviewPage.productsTotalPrice).toHaveText(
      `Item total: $${expectedTotal.toFixed(2)}`,
    );
  });

  test("Checkout without first name", async ({
    loggedInInventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    // Arrange
    const product = products[0];
    const errorText = "Error: First Name is required";
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    // Act
    await checkoutInfoPage.lastNameField.fill(checkoutData.checkout.lastName);
    await checkoutInfoPage.zipCodeField.fill(checkoutData.checkout.zipCode);
    await checkoutInfoPage.continueButton.click();
    // Assert
    await expect(checkoutInfoPage.errorMessage).toHaveText(errorText);
  });

  test("Checkout without last name", async ({
    loggedInInventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    // Arrange
    const product = products[0];
    const errorText = "Error: Last Name is required";
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    // Act
    await checkoutInfoPage.firstNameField.fill(checkoutData.checkout.firstName);
    await checkoutInfoPage.zipCodeField.fill(checkoutData.checkout.zipCode);
    await checkoutInfoPage.continueButton.click();
    // Assert
    await expect(checkoutInfoPage.errorMessage).toHaveText(errorText);
  });

  test("Checkout without zip code", async ({
    loggedInInventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    // Arrange
    const product = products[0];
    const errorText = "Error: Postal Code is required";
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    // Act
    await checkoutInfoPage.firstNameField.fill(checkoutData.checkout.firstName);
    await checkoutInfoPage.lastNameField.fill(checkoutData.checkout.lastName);
    await checkoutInfoPage.continueButton.click();
    // Assert
    await expect(checkoutInfoPage.errorMessage).toHaveText(errorText);
  });

  test("Cancel on the information page", async ({
    loggedInInventoryPage,
    cartPage,
    checkoutInfoPage,
    page,
  }) => {
    // Arrange
    const product = products[0];
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL(CheckoutInfoPage.path);
    // Act
    await checkoutInfoPage.cancelButton.click();
    // Assert
    await expect(page).toHaveURL(CartPage.path);
    await expect(cartPage.productNames).toHaveText([product.name]);
  });

  test("Cancel on the overview page", async ({
    loggedInInventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    page,
  }) => {
    // Arrange
    const product = products[0];
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    await checkoutInfoPage.enterData();
    await expect(page).toHaveURL(CheckoutOverviewPage.path);
    // Act
    await checkoutOverviewPage.cancelButton.click();
    // Assert
    await expect(page).toHaveURL(InventoryPage.path);
    await expect(loggedInInventoryPage.cartBadge).toHaveText("1");
  });

  test("Return to the homepage after purchase", async ({
    loggedInInventoryPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    cartPage,
    page,
  }) => {
    // Arrange
    const product = products[0];
    await loggedInInventoryPage.addToCart(product.name);
    await loggedInInventoryPage.openCartButton.click();
    await cartPage.checkoutButton.click();
    await checkoutInfoPage.enterData();
    await checkoutOverviewPage.finishButton.click();
    await expect(page).toHaveURL(CheckoutCompletePage.path);
    // Act
    await checkoutCompletePage.backHomeButton.click();
    // Assert
    await expect(page).toHaveURL(InventoryPage.path);
    await expect(loggedInInventoryPage.cartBadge).toBeHidden;
  });
});
