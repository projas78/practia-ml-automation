// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Ejecución en paralelo para demostrar eficiencia */
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  /* Optimizamos workers para no saturar la PC en local */
  workers: process.env.CI ? 1 : undefined,
  
  /* Reportería profesional exigida en el challenge */
  reporter: [['html'], ['list']], 

  use: {
    baseURL: 'https://www.mercadolibre.com.ar',

    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    
    /* Evitamos que el test falle por lentitud de red */
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    /* Mantenemos solo Chromium para el challenge para que la ejecución 
       sea rápida, pero dejamos la puerta abierta a otros.
    */
  ],
});