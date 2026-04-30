import { test, expect } from '@playwright/test'

test.describe('Precision Agriculture E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should load homepage', async ({ page }) => {
    await expect(page).toHaveTitle(/Agricultura/i)
  })

  test('should navigate to dashboard', async ({ page }) => {
    await page.click('text=Dashboard')
    await expect(page).toHaveURL(/dashboard/)
    await expect(page.locator('h1')).toContainText('Dashboard')
  })

  test('should display metrics cards', async ({ page }) => {
    await page.goto('/dashboard')

    await expect(page.locator('text=Rendimiento Estimado')).toBeVisible()
    await expect(page.locator('text=Estado Hídrico')).toBeVisible()
    await expect(page.locator('text=Alertas Activas')).toBeVisible()
  })

  test('should navigate to reportes', async ({ page }) => {
    await page.goto('/reportes')

    await expect(page.locator('h1')).toContainText('Reportes')
    await expect(page.locator('text=Generar Nuevo Reporte')).toBeVisible()
  })

  test('should navigate to lotes', async ({ page }) => {
    await page.goto('/lotes')

    await expect(page.locator('h1')).toContainText('Lotes')
    await expect(page.locator('text=Nuevo Lote')).toBeVisible()
  })

  test('should filter reports by type', async ({ page }) => {
    await page.goto('/reportes')

    await page.selectOption('select', { label: 'Operacional' })
    await expect(page.locator('[class*="badge"]').first()).toContainText('operacional')
  })
})

test.describe('Authentication Flow', () => {
  test('should show login form', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('input[type="email"]')).toBeVisible()
    await expect(page.locator('input[type="password"]')).toBeVisible()
  })

  test('should validate email format', async ({ page }) => {
    await page.goto('/login')

    await page.fill('input[type="email"]', 'invalid-email')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')

    await expect(page.locator('text=email')).toBeVisible()
  })

  test('should require password', async ({ page }) => {
    await page.goto('/login')

    await page.fill('input[type="email"]', 'test@example.com')
    await page.click('button[type="submit"]')

    await expect(page.locator('text=password')).toBeVisible()
  })
})

test.describe('Reports Download', () => {
  test('should show download button for reports', async ({ page }) => {
    await page.goto('/reportes')

    const downloadButton = page.locator('text=Descargar PDF').first()
    await expect(downloadButton).toBeVisible()
  })
})