import { test, expect } from '@playwright/test';

// Parámetros configurables para el Caso 1
const BUSQUEDA = 'Higiene del bebe'; 
const PRECIO_MIN = '10000';
const PRECIO_MAX = '40000';

// Parámetros configurables para el Caso 2 (NUEVO)
const BUSQUEDA_MONITOR = 'Monitores';
const PRECIO_MIN_MONITOR = '150000';
const PRECIO_MAX_MONITOR = '300000';

test.describe('Ejercicio 2: Búsqueda y Filtros', () => {

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Entendido' }).click().catch(() => {});
  });

  test('Caso 1: Aplicar filtros de precio y extraer totales', async ({ page }) => {
    const buscador = page.getByPlaceholder('Buscar productos, marcas y más…');
    await buscador.fill(BUSQUEDA);
    await page.keyboard.press('Enter');

    const resultadosLoc = page.locator('.ui-search-search-result__quantity-results, .ui-search-head__quantity-results');
    await resultadosLoc.waitFor({ state: 'visible' });
    const totalSinFiltro = await resultadosLoc.innerText();

    console.log(`[ANTES] Total para "${BUSQUEDA}": ${totalSinFiltro}`);
    await page.locator('[data-testid="Minimum-price"]').fill(PRECIO_MIN);
    const inputMax = page.locator('[data-testid="Maximum-price"]');
    await inputMax.fill(PRECIO_MAX);
    await inputMax.press('Enter');

    await page.waitForLoadState('domcontentloaded');
    await expect(resultadosLoc).toBeVisible();
    const totalConFiltro = await resultadosLoc.innerText();
    console.log(`[DESPUÉS] Total con filtro ($${PRECIO_MIN}-$${PRECIO_MAX}): ${totalConFiltro}`);
    await expect(page.locator('.ui-search-applied-filters')).toBeVisible();
  });

  test('Caso 2: Búsqueda de Monitores con filtros configurables', async ({ page }) => {
    const buscador = page.getByPlaceholder('Buscar productos, marcas y más…');
    await buscador.fill(BUSQUEDA_MONITOR);
    await page.keyboard.press('Enter');

    const resultadosLoc = page.locator('.ui-search-search-result__quantity-results, .ui-search-head__quantity-results');
    await resultadosLoc.waitFor({ state: 'visible' });
    const totalSinFiltro = await resultadosLoc.innerText();
    console.log(`[CASO 2 - ANTES] Total para "${BUSQUEDA_MONITOR}": ${totalSinFiltro}`);

    await page.locator('[data-testid="Minimum-price"]').fill(PRECIO_MIN_MONITOR);
    const inputMax = page.locator('[data-testid="Maximum-price"]');
    await inputMax.fill(PRECIO_MAX_MONITOR);
    await inputMax.press('Enter'); 

    await page.waitForLoadState('domcontentloaded');
    await expect(resultadosLoc).toBeVisible();
    const totalConFiltro = await resultadosLoc.innerText();
    console.log(`[CASO 2 - DESPUÉS] Total con filtro ($${PRECIO_MIN_MONITOR}-$${PRECIO_MAX_MONITOR}): ${totalConFiltro}`);

    await expect(page.locator('.ui-search-applied-filters')).toBeVisible();
  });
});