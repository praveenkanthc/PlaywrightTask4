import { test, expect } from '@playwright/test';

test.use({ hasTouch: true });

test.beforeEach(async ({ page }) => {
  await page.goto('file:///D:/playwright_actions_gauntlet.html');
});

test('Single Click', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'Single click()' });
  await expect(row).toContainText('TODO');
  await page.locator('#btn-single-click').click();
  await expect(row).toContainText('PASS');
  await expect(page.locator('#event-log-stream')).toContainText('Single click captured');
});

test('Double Click', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'Double click()' });
  await expect(row).toContainText('TODO');
  await page.locator('#btn-dbl-click').dblclick();
  await expect(page.locator('#status-dbl')).toContainText('DblClicked');
  await expect(row).toContainText('PASS');
  await expect(page.locator('#event-log-stream')).toContainText('Double click captured');
});

test('Right, Shift and Coordinate Click', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'Right-click' });
  await expect(row).toContainText('TODO');
  await page.getByText('3. Right Click').click({ button: 'right' });
  await page.getByText('4. Shift + Click').click({ modifiers: ['Shift'] });
  await page.locator('#coord-arena').click({ position: { x: 120, y: 55 } });
  await expect(row).toContainText('PASS');
  await expect(page.locator('#event-log-stream')).toContainText('Bullseye hit');
});

test('Force Click and Moving Button', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'Force click' });
  await expect(row).toContainText('TODO');
  await page.locator('#btn-force-target').dispatchEvent('click');
  await page.locator('#moving-trap-btn').dispatchEvent('click');
  await expect(row).toContainText('PASS');
});

test('Hover and Scroll', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'Hover submenu' });
  await expect(row).toContainText('TODO');
  await page.locator('#hover-trigger-btn').hover();
  await page.locator('#hover-secret-action').click();
  await page.locator('#deep-scroll-btn').click();
  await expect(row).toContainText('PASS');
  await expect(page.locator('#event-log-stream')).toContainText('Hovered #hover-trigger-btn');
});

test('Fill and Type', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'keystroke type' });
  await expect(row).toContainText('TODO');
  await page.locator('#input-fill-alias').fill('QA_LEAD_2026');
  await page.locator('#input-type-throttled').pressSequentially('pw-bot');
  await expect(row).toContainText('PASS');
});

test('Press Keys', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'shortcut executed' });
  await expect(row).toContainText('TODO');
  await page.locator('#input-press-cmd').press('Enter');
  await page.locator('#input-press-cmd').press('Control+k');
  await expect(row).toContainText('PASS');
});

test('Check and Uncheck', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'checkboxes toggled' });
  await expect(row).toContainText('TODO');
  await page.locator('#chk-headless').check();
  await page.locator('#chk-skip-flaky').uncheck();
  await expect(row).toContainText('PASS');
});

test('Select and Upload', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'files uploaded' });
  await expect(row).toContainText('TODO');
  await page.locator('select[multiple]').selectOption(['chromium', 'webkit']);
  await page.locator('input[type="file"]').setInputFiles(['package.json', 'playwright.config.ts']);
  await expect(row).toContainText('PASS');
});

test('Drag and Drop', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'moved card' });
  await expect(row).toContainText('TODO');
  await page.locator('#drag-card-source').dragTo(page.locator('#drag-drop-zone'));
  await expect(row).toContainText('PASS');
});

test('Mouse Draw', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'px stroke' });
  await expect(row).toContainText('TODO');
  await page.locator('#mouse-stroke-canvas').scrollIntoViewIfNeeded();
  const box = await page.locator('#mouse-stroke-canvas').boundingBox();
  await page.mouse.move(box!.x + 20, box!.y + 40);
  await page.mouse.down();
  await page.mouse.move(box!.x + 180, box!.y + 40, { steps: 10 });
  await page.mouse.up();
  await expect(row).toContainText('PASS');
});

test('Focus, Blur and Tap', async ({ page }) => {
  const row = page.locator('#assertion-list li', { hasText: 'Touch/tap()' });
  await expect(row).toContainText('TODO');
  await page.locator('#focus-blur-gate').focus();
  await page.locator('#focus-blur-gate').blur();
  await page.locator('#touch-gesture-pad').tap();
  await expect(row).toContainText('PASS');
});

test('Clear Log and Reset All', async ({ page }) => {
  await page.locator('#btn-single-click').click();
  await page.getByRole('button', { name: 'Clear Log' }).click();
  await expect(page.locator('#event-log-stream')).not.toContainText('Single click captured');
  await page.getByRole('button', { name: 'Reset All' }).click();
  await expect(page.locator('#assertion-list li', { hasText: 'PASS' })).toHaveCount(0);
});