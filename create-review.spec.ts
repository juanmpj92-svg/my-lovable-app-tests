import { test, expect } from '@playwright/test';

test('should create, save, and view a new business review', async ({ page }) => {
  // Step 1: Navigate to the Project Dashboard with TestProject
  await page.goto('/project-dashboard?project=TestProject');

  // Step 2: Click the "Create New Review" button
  await page.getByRole('button', { name: 'Create New Review' }).click();

  // Step 3: Assert that we navigated to the submit page
  await expect(page).toHaveURL(/.*submit/);

  // Step 4: Fill out the review form
  // Fill the review period
  await page.getByLabel('Review Period').fill('January 2024');

  // Add a bucket
  await page.getByRole('button', { name: 'Add Bucket' }).click();

  // Fill bucket details
  await page.getByLabel('Bucket Name').fill('Test Bucket');
  await page.getByLabel('Hours Planned').fill('100');
  await page.getByLabel('Hours Used').fill('50');

  // Fill the brain dump summary
  await page.getByLabel("PjM's Brain Dump...").fill('This is an E2E test summary. This test will check for this exact text on the final slide.');

  // Step 5: Save and view the slide
  await page.getByRole('button', { name: 'Save & View Slide' }).click();

  // Step 6: Assert that we navigated to the view-slide page with a reviewId
  await expect(page).toHaveURL(/.*view-slide\?reviewId=/);

  // Step 7: Assert that the content appears correctly on the final slide
  await expect(page.getByText('Test Bucket')).toBeVisible();
  await expect(page.getByText('50 / 100')).toBeVisible();
  await expect(page.getByText('This is an E2E test summary.')).toBeVisible();
});
