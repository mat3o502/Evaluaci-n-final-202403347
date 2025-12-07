# Sistema de Gestión de Inventarios para Emprendedores

**Proyecto Final – Desarrollo Web**  
**Universidad Da Vinci de Guatemala**

Este repositorio contiene el código fuente, documentación técnica, prototipo v0 y recursos utilizados para la aplicación web **Sistema de Gestión de Inventarios para Emprendedores**, desarrollada como parte de la evaluación final del curso.

---

## 1. Descripción del Proyecto

Este proyecto propone una aplicación web intuitiva y moderna que permite a emprendedores gestionar su inventario de manera eficiente.  
El sistema permite:

- Registrar productos  
- Editar y eliminar productos  
- Controlar existencias en tiempo real  
- Registrar movimientos de entrada y salida  
- Visualizar alertas de stock mínimo  
- Consultar historial de movimientos  

La aplicación fue diseñada utilizando **v0.app** como herramienta de prototipado UI, cumpliendo con los requisitos del proyecto.

---

## 2. Problema y Solución

### Problema

Muchos emprendedores administran su inventario manualmente (cuadernos, hojas de Excel), lo cual genera:

- Falta de control sobre existencias  
- Errores en registros  
- Compras tardías o excesivas  
- Pérdidas económicas  
- Falta de información para tomar decisiones  

### Solución

Este sistema web permite:

- Registrar productos  
- Controlar stock actualizado  
- Recibir alertas de inventario bajo  
- Documentar cada movimiento  
- Obtener visibilidad clara del inventario total  

---

## 3. Arquitectura del Sistema

### Frontend (React + Tailwind + shadcn/ui + v0.app)

- SPA ligera creada con React  
- UI generada mediante v0.app  
- Componentes modernos y responsivos  

### Backend (Node.js + Express)

- API REST completa  
- CRUD de productos  
- Registro de movimientos  
- Documentación siguiendo el estándar del Anexo 1  

### Base de Datos (MySQL)

Tablas principales:

- `categories`  
- `products`  
- `inventory_movements`  

El modelo está incluido en el documento técnico (página 12).

---

## 4. API – Endpoints Principales

Documentados en el PDF en la sección **Diseño de API** (páginas 13–17).

### Productos

- **GET /api/v1/products** — Obtener todos los productos  
- **POST /api/v1/products** — Crear producto  
- **PUT /api/v1/products/:id** — Actualizar producto  
- **DELETE /api/v1/products/:id** — Eliminar producto  

### Movimientos

- **GET /api/v1/inventory/movements** — Listar movimientos  
- **POST /api/v1/inventory/movements** — Registrar entrada o salida  

---

## 5. Modelo de Datos

Relación principal:

categories (1) —— (N) products (1) —— (N) inventory_movements

---

## 6. Prototipo v0.app

Interfaz generada con IA, cumpliendo los requisitos de prototipado:

- Pantalla principal de productos  
- CRUD completo  
- Registro de movimientos  
- Lista de movimientos  

### Prototipo publicado en Vercel

[https://v0-inventory-management-interface-phi.vercel.app/](https://v0-inventory-management-interface-phi.vercel.app/)

---

## 7. Video de Presentación

El video contiene la presentación del problema, solución, beneficiarios, objetivo y propuesta técnica, utilizando diapositivas tal como lo solicita la evaluación final.

Video en YouTube  
[https://youtu.be/MXmiKx22UT0](https://youtu.be/MXmiKx22UT0)

---

## 8. Documento Técnico (PDF)

Incluye:

- Problema y solución  
- Comparativa tecnológica  
- Arquitectura propuesta  
- Persistencia de datos  
- Modelo ER  
- API  
- Planificación y costos  
- Presupuesto  
- Conclusión  

Documento PDF (versión final):  
[https://drive.google.com/file/d/1ArCZ86BfbkRJM3ADImDPZwlHxAj-TQmD/view?usp=sharing](https://drive.google.com/file/d/1ArCZ86BfbkRJM3ADImDPZwlHxAj-TQmD/view?usp=sharing)

---

## 9. Instalación del Proyecto (Local)

### Requisitos

- Node.js v18+  
- npm o pnpm  
- MySQL 8+  

### Instalación

```bash
git clone https://github.com/USER/REPO.git
cd REPO
npm install

Configurar variables de entorno


Crear archivo .env:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_clave
DB_NAME=inventario

Ejecutar Backend
npm run dev
Ejecutar Frontend (Next.js)
npm run dev

Autor

Walter Gonzalez
Proyecto Final — Desarrollo Web
Universidad Da Vinci de Guatemala
