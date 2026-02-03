🛒 Mercado Libre Automation Challenge - Playwright
Este proyecto contiene una suite de pruebas automatizadas para la plataforma Mercado Libre, desarrollada como parte del proceso de evaluación técnica de Practia.

📋 Requisitos Previos
Antes de comenzar, asegúrate de tener instalado:

Node.js (Versión 18 o superior).

Visual Studio Code (Recomendado).

🚀 Configuración del Proyecto (Instalación)
Como este es un proyecto de Node.js, sigue estos pasos para preparar el entorno:

Inicializar el proyecto (si empezás de cero):

Bash

npm init -y
Instalar Playwright:

Bash

npm init playwright@latest
(Durante la instalación, selecciona JavaScript y acepta la descarga de los navegadores).

Instalar dependencias adicionales (si las hubiera):

Bash

npm install
🛠️ Estructura del Proyecto
tests/mercadolibre-navigation.spec.js: Contiene los 4 casos de navegación por categorías (Ejercicio 1).

tests/mercadolibre-filters.spec.js: Contiene las búsquedas con filtros de precio configurables (Ejercicio 2).

playwright.config.js: Configuración global del framework.

🧪 Ejecución de los Tests
Playwright ofrece múltiples modos de ejecución según la necesidad:

1. Modo Headless (Por consola - El más rápido)
Ideal para Integración Continua (CI). Corre los tests sin abrir el navegador.

Bash

npx playwright test
2. Modo UI (Interfaz Gráfica - Recomendado para Debug)
Abre una ventana interactiva donde podés ver paso a paso qué hace el script, inspeccionar selectores y ver el historial de acciones.

Bash

npx playwright test --ui
3. Modo Headed (Ver el navegador abierto)
Corre los tests viendo físicamente cómo se abre el navegador (Chromium/Firefox/Webkit).

Bash

npx playwright test --headed
4. Ejecutar un archivo específico
Si solo querés correr los tests de un ejercicio:

Bash

npx playwright test tests/mercadolibre-filters.spec.js
5. Generar Reporte de resultados
Después de correr los tests, podés ver un reporte detallado en HTML:

Bash

npx playwright show-report
📖 Detalles de los Ejercicios
Ejercicio 1: Navegabilidad
Se validan 4 flujos de navegación desde la Home hasta categorías específicas, verificando:

Título de la categoría.

Presencia del contador de resultados totales.

Ejercicio 2: Búsqueda y Filtros
Se implementó un enfoque Data-Driven (basado en datos) utilizando parámetros configurables:

Extracción: El script captura el total de productos antes y después de filtrar.

Configurabilidad: Los términos de búsqueda y rangos de precio se definen en un array de objetos para facilitar el mantenimiento.

🧹 Cómo "Cerrar" o Limpiar el entorno
En Node.js no hace falta "desactivar" un entorno. Si deseas limpiar el proyecto para enviarlo:

Detén cualquier ejecución con Ctrl + C en la terminal.

Si necesitas borrar las descargas de reportes o capturas:

Bash

rm -rf playwright-report test-results