import { test, expect } from '@playwright/test'

test.use({
  viewport: { width: 1280, height: 720 },
  ignoreHTTPSErrors: true,
})

test.describe('Dashboard Interactions', () => {
  test('should switch between tabs', async ({ page }) => {
    await page.goto('/dashboard')

    await page.click('text=Rendimiento')
    await expect(page.locator('text=Rendimiento por Cultivo')).toBeVisible()

    await page.click('text=Riego')
    await expect(page.locator('text=Humedad del Suelo')).toBeVisible()

    await page.click('text=Alertas')
    await expect(page.locator('text=Alertas Recientes')).toBeVisible()
  })

  test('should select season filter', async ({ page }) => {
    await page.goto('/dashboard')

    await page.click('[class*="select-trigger"]')
    await page.click('text=Temporada 2023')

    await expect(page.locator('[class*="select-trigger"]')).toContainText('2023')
  })

  test('should export data', async ({ page }) => {
    await page.goto('/dashboard')

    const downloadPromise = page.waitForEvent('download')
    await page.click('text=Exportar')
    const download = await downloadPromise

    expect(download.suggestedFilename()).toMatch(/\.(csv|xlsx)$/)
  })
})

test.describe('Lotes Management', () => {
  test('should filter lots by status', async ({ page }) => {
    await page.goto('/lotes')

    await page.click('text=Lotes Activos')
    await expect(page.locator('text=4')).toBeVisible()
  })

  test('should open new lot modal', async ({ page }) => {
    await page.goto('/lotes')

    await page.click('text=Nuevo Lote')
    await expect(page.locator('text=Crear Nuevo Lote')).toBeVisible()
  })
})