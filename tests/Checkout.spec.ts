// import { test, expect } from '@playwright/test';

// test('clicks Edit in cart, navigates to PDP, returns to cart and confirms total', async ({ page }) => {
//   // Step 1: Go to cart with pre-added item
//   await page.goto('https://authenteak.com/cart/?id=32bf0100-9dc3-4cfc-914c-f89480335c29');

//   // Step 2: Wait for Shopping Cart page
//   await expect(page.locator('text=Shopping Cart')).toBeVisible({ timeout: 10000 });

//   // ✅ Get Subtotal by label
//   const subtotal = page.getByLabel('Sub Total');
//   await expect(subtotal).toContainText('$1,050');

//   // ✅ Get Total by label (it's labeled "Grand Total")
//   const total = page.getByLabel('Grand Total');
//   await expect(total).toContainText('$1,050');


//   // ✅ Check Secure Checkout button
//   const secureCheckoutButton = page.locator('text=Secure Checkout');
//   await expect(secureCheckoutButton).toBeVisible({ timeout: 5000 });

  
//   // Wait for "Edit" link in the cart (wait inside this container)
//   const editLink = page.locator('.CartItem_item__container a:has-text("Edit")').first();
//   await expect(editLink).toBeVisible({ timeout: 7000 });

//   // Find all 'Edit' links on the page and log info
//   const editLinks = page.locator('a:has-text("Edit")');
//   const count = await editLinks.count();
//   console.log(`Found ${count} Edit links`);
//   for (let i = 0; i < count; i++) {
//     const visible = await editLinks.nth(i).isVisible();
//     const text = await editLinks.nth(i).innerText();
//     console.log(`Edit link ${i} visible=${visible}, text="${text}"`);
//   }

//   if (count === 0) {
//     throw new Error('No Edit links found on the cart page');
//   }

//   // Click the first visible Edit link
//   let clicked = false;
//   for (let i = 0; i < count; i++) {
//     if (await editLinks.nth(i).isVisible()) {
//       await editLinks.nth(i).click();
//       clicked = true;
//       break;
//     }
//   }
//   if (!clicked) {
//     throw new Error('No visible Edit link to click');
//   }

//   // Wait for the modal to appear
//   const modal = page.locator('text=SELECT SLING');
//   await expect(modal).toBeVisible({ timeout: 7000 });

//   // Select "Black" sling option
//   const newSlingOption = page.locator('text=Black').first();
//   await newSlingOption.click();

//   // Click "Update Cart"
//   const updateCartBtn = page.locator('button:has-text("Update Cart")');
//   await expect(updateCartBtn).toBeVisible();
//   await updateCartBtn.click();

//   // Wait for the modal to close and verify the update
//   await expect(modal).toBeHidden({ timeout: 7000 });
//   await expect(page.locator('text=Selected Sling')).toContainText('Black');
//   await expect(subtotal).toContainText('$1,050');
//   await expect(total).toContainText('$1,050');
// });









import { test, expect } from '@playwright/test';

test('Apply promo code shows discount and updates total', async ({ page }) => {
  // Go to the cart page
  await page.goto('https://authenteak.com/cart/?id=c08daed0-ac95-496d-a16c-4cce3be4a287');

  // Click "Add Promo Code"
  const promoToggle = page.locator('span.PromoCode_toggleText__ZcTT0', { hasText: 'Add Promo Code' });
  await expect(promoToggle).toBeVisible();
  await promoToggle.click();

  // Verify "X Clear & Cancel" appears
  const clearCancel = page.getByText('Clear & Cancel', { exact: true });
  await expect(clearCancel).toBeVisible({ timeout: 5000 });


  // Verify "Promo Code" text is visible (could be the label or near input)
  const promoCodeText = page.getByText('Promo Code');
  await expect(promoCodeText).toBeVisible();

  // Fill in promo code input
  const promoInput = page.locator('input[type="text"]'); // Update if there’s a more specific selector
  await expect(promoInput).toBeVisible();
  await promoInput.fill(''); // Replace with actual working code

  // Click "Apply"
  const applyButton = page.getByRole('button', { name: 'Apply' });
  await expect(applyButton).toBeVisible();
  await applyButton.click();

  // Wait for discount and new total to appear
  const discountAmount = page.locator('.Discount_value__amount, .promo-discount, text=/\\$[\\d,.]+/');
  const newTotal = page.locator('.CartSummary_totalAmount__*, .total-amount');

  await expect(discountAmount).toBeVisible({ timeout: 5000 });
  await expect(newTotal).toBeVisible();

  // Optional: Log values
  console.log('Discount:', await discountAmount.textContent());
  console.log('New Total:', await newTotal.textContent());
});

test('Save For Later and Move to Cart flow', async ({ page }) => {
  // 1. Go to the Shopping Cart page
  await page.goto('https://authenteak.com/cart/?id=c08daed0-ac95-496d-a16c-4cce3be4a287');

  // 2. Click the "Save For Later" link wrapped in <u>
  const saveForLaterLink = page.locator('u', { hasText: 'Save For Later' });
  await expect(saveForLaterLink).toBeVisible();
  await saveForLaterLink.click();

  // 3. Wait for the page to refresh or UI update
  await page.waitForLoadState('networkidle');

  // 4. Verify that saved product info appears with "Move to Cart" and "Delete" links
  // Replace '.saved-product-info' with the actual selector that contains saved product details
  const savedProduct = page.locator('.saved-product-info');
  await expect(savedProduct).toBeVisible();

  // "Move to Cart" link text
  const moveToCartLink = page.getByText('Move to Cart', { exact: true });
  await expect(moveToCartLink).toBeVisible();

  // "Delete" link text
  const deleteLink = page.getByText('Delete', { exact: true });
  await expect(deleteLink).toBeVisible();

  // 5. Click the "Move to Cart" box link
  await moveToCartLink.click();

  // 6. Wait for page refresh / UI update again
  await page.waitForLoadState('networkidle');

  // 7. Verify the product is back in the Shopping Cart section
  // Replace '.cart-product-info' with the actual selector for cart product container
  const cartProduct = page.locator('.cart-product-info');
  await expect(cartProduct).toBeVisible();
});
