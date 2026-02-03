import { test, expect } from '@playwright/test';

test.describe('Ejercicio 1: Navegabilidad de Categorías', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const cookies = page.getByRole('button', { name: 'Entendido' });
    if (await cookies.isVisible()) await cookies.click();
  });

  test('Navegación: Construcción > Baños y Sanitarios > Grifería para Baño', async ({ page }) => {
    await page.locator('.nav-menu-categories-link').hover();

    await page.locator('a[href*="construccion#menu=categories"]').click();
    await page.waitForURL(/.*construccion/);

    const verMasBanos = page.locator('a[href*="/construccion/banos-sanitarios/nuevo/"]');
    await verMasBanos.scrollIntoViewIfNeeded();
    await verMasBanos.click();

    const tituloIntermedio = page.locator('h1.ui-search-breadcrumb__title');
    await expect(tituloIntermedio).toHaveText('Baños y Sanitarios Nuevo');

    await page.getByLabel('Mostrar más Categorías').click();

    const opcionGriferia = page.locator('span.ui-search-search-modal-filter-name', { hasText: 'Grifería para Baño' });
    await opcionGriferia.waitFor({ state: 'visible' });
    await opcionGriferia.click();

    const tituloFinal = page.locator('h1');
    await expect(tituloFinal).toContainText('Grifería para Baño');

    const resultados = page.locator('.ui-search-search-result__quantity-results, .ui-search-head__quantity-results');
    await expect(resultados).toBeVisible();

    const totalTexto = await resultados.innerText();
    console.log(`LOGRADO: ${await tituloFinal.innerText()} | Total: ${totalTexto}`);
  });

  test('Caso 2: Tecnología > Accesorios para Celulares', async ({ page }) => {
    await page.locator('.nav-menu-categories-link').hover();
 
    const menuTecno = page.getByRole('button', { name: 'Tecnología', exact: true });
    await menuTecno.hover();

    const opcionAccesorios = page.locator('a[href*="celulares-telefonos/accesorios-celulares/#menu=categories"]');
    await opcionAccesorios.waitFor({ state: 'visible' });
    await opcionAccesorios.click();
    
    const tituloFinal = page.locator('h1');
    await expect(tituloFinal).toBeVisible();
    await expect(tituloFinal).toContainText('Accesorios para Celulares');
    
  });
  test('Caso 3: Ofertas > Ofertas del día', async ({ page }) => {
    const linkOfertas = page.locator('a.nav-menu-item-link', { hasText: 'Ofertas' });
    await linkOfertas.click();
    
    await page.waitForURL(/.*ofertas/);
    const filtroOfertaDia = page.locator('span[role="link"]', { hasText: 'Oferta del día' });
    await filtroOfertaDia.scrollIntoViewIfNeeded();
    await filtroOfertaDia.click();
    const tituloFinal = page.locator('h1');
    await expect(tituloFinal).toBeVisible();
    await expect(tituloFinal).toContainText('Ofertas'); 

    const subTitulo = page.locator('h3.title', { hasText: 'Todas' });
    await expect(subTitulo).toBeVisible();
    
    const resultados = page.locator('.results-quantity');
    await expect(resultados).toBeVisible();

    const cantidadStr = await resultados.innerText();
    console.log(`[OK] Ofertas: Título "${await tituloFinal.innerText()}" validado.`);
    console.log(`[RESULTADO] Cantidad: ${cantidadStr}`);
  });
  test('Caso 4: Navegación a Supermercado', async ({ page }) => {
    const linkSuper = page.getByRole('link', { name: 'Supermercado', exact: true })
    await linkSuper.click();
    
    await page.waitForURL(/.*supermercado/);
  });
});