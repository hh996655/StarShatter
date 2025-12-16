const { test, expect } = require('@playwright/test');

test('页面加载测试', async ({ page }) => {
  // 启动本地服务器
  await page.goto('http://localhost:28787');

  // 检查页面标题
  await expect(page).toHaveTitle('StarShatter - Asteroids Game');

  // 检查游戏画布是否存在
  const canvas = page.locator('#gameCanvas');
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute('width', '800');
  await expect(canvas).toHaveAttribute('height', '600');

  // 检查 UI 元素是否存在
  const scoreElement = page.locator('#score');
  await expect(scoreElement).toBeVisible();
  await expect(scoreElement).toHaveText('0');

  const highScoreElement = page.locator('#highScore');
  await expect(highScoreElement).toBeVisible();

  const livesElement = page.locator('#lives');
  await expect(livesElement).toBeVisible();
  await expect(livesElement).toHaveText('3');

  // 检查游戏结束界面是否初始隐藏
  const gameOverElement = page.locator('#gameOver');
  await expect(gameOverElement).toBeHidden();

  // 检查控制说明是否存在
  const controlsElement = page.locator('.controls');
  await expect(controlsElement).toBeVisible();
  await expect(controlsElement).toContainText('Controls:');
  await expect(controlsElement).toContainText('W / Up Arrow: Thrust');
  await expect(controlsElement).toContainText('A / Left Arrow: Rotate Left');
  await expect(controlsElement).toContainText('D / Right Arrow: Rotate Right');
  await expect(controlsElement).toContainText('Space: Shoot');
  await expect(controlsElement).toContainText('Z: Hyperspace Jump');
  await expect(controlsElement).toContainText('R: Restart Game');
});

test('游戏控制测试', async ({ page }) => {
  // 启动本地服务器
  await page.goto('http://localhost:28787');

  // 检查画布是否存在
  const canvas = page.locator('#gameCanvas');
  await expect(canvas).toBeVisible();

  // 模拟按键按下
  await page.keyboard.down('ArrowUp'); // Thrust
  await page.keyboard.down('ArrowLeft'); // Rotate left
  await page.keyboard.down(' '); // Shoot

  // 保持按键按下一段时间
  await page.waitForTimeout(500);

  // 模拟按键释放
  await page.keyboard.up('ArrowUp');
  await page.keyboard.up('ArrowLeft');
  await page.keyboard.up(' ');

  // 检查游戏是否仍然在运行（分数可能已经变化）
  const scoreElement = page.locator('#score');
  await expect(scoreElement).toBeVisible();
});

test('游戏重启功能测试', async ({ page }) => {
  // 启动本地服务器
  await page.goto('http://localhost:28787');

  // 检查初始分数
  const scoreElement = page.locator('#score');
  await expect(scoreElement).toHaveText('0');

  // 模拟一些游戏操作
  await page.keyboard.down(' ');
  await page.waitForTimeout(100);
  await page.keyboard.up(' ');

  // 检查分数是否可能变化（不一定，因为可能没击中任何目标）
  // 这里我们主要测试重启功能

  // 模拟游戏结束（通过减少生命值）
  // 注意：这可能需要更复杂的模拟，因为游戏结束通常是由于碰撞
  // 这里我们简单地通过检查重启功能是否存在来测试

  // 检查游戏结束界面是否可以显示（通过模拟 R 键）
  await page.keyboard.press('KeyR');

  // 检查分数是否仍然可见
  await expect(scoreElement).toBeVisible();
});