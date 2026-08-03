# 📊 Dashboard de Ventas - AdventureWorks Data Warehouse

## 📖 Descripción

Este proyecto consiste en el desarrollo de un **Dashboard de Ventas** utilizando la base de datos **AdventureWorks Data Warehouse**.

El sistema fue desarrollado como parte del **Curso Libre Profesional**, permitiendo analizar el rendimiento comercial mediante indicadores (KPIs) y reportes interactivos para facilitar la toma de decisiones.

---

# 🚀 Tecnologías Utilizadas

## Frontend

- React 19
- Vite
- Material UI (MUI)
- Recharts
- Axios

## Backend

- Node.js
- Express.js
- SQL Server (mssql)

## Base de Datos

- SQL Server
- AdventureWorks Data Warehouse

## Herramientas

- Visual Studio Code
- Git
- GitHub
- Somee

---

# 📊 Funcionalidades del Dashboard

## Dashboard General

Muestra los principales indicadores del negocio:

- 💰 Total de ventas
- 📦 Productos vendidos
- 👥 Clientes
- 🧾 Pedidos realizados

---

## Reporte 1 - Rendimiento Geográfico

Permite analizar las ventas según la ubicación geográfica.

Incluye:

- Ventas por ciudad
- Ventas por categoría

---

## Reporte 2 - Productos y Tendencias

Permite visualizar el comportamiento de las ventas.

Incluye:

- Tendencia mensual de ventas
- Top 10 productos más vendidos

---

## Reporte 3 - Vendedores y Clientes

Permite evaluar el desempeño comercial.

Incluye:

- Ranking de vendedores
- Clientes principales

---

# ⚙️ Instalación del Proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/dashboard-ventas-adventureworks.git
```

---

## 2. Instalar dependencias del Backend

```bash
cd backend
npm install
```

---

## 3. Ejecutar el Backend

```bash
npm start
```

El servidor se ejecutará en:

```
http://localhost:3001
```

---

## 4. Instalar dependencias del Frontend

```bash
cd frontend
npm install
```

---

## 5. Ejecutar el Frontend

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

---

# 🗄️ Base de Datos

La aplicación utiliza la base de datos **AdventureWorks Data Warehouse**.

Servidor desplegado en **Somee**.

**URL / Cadena de conexión:**

```
AdventureWorksDW_Chris_Norman.mssql.somee.com
```

---

# 📷 Capturas del Dashboard

## Dashboard General

![Dashboard General](screenshots/dashboard.png)

---

## Reporte 1 - Rendimiento Geográfico

![Reporte 1](screenshots/1.png1.png)

---

## Reporte 2 - Productos y Tendencias

![Reporte 2](screenshots/2.png)
![Reporte 2](screenshots/3.png)

---

## Reporte 3 - Vendedores y Clientes

![Reporte 3](screenshots/4.png)

---

# 📁 Estructura del Proyecto

```
dashboard-ventas-adventureworks
│
├── backend
│   ├── config
│   ├── routes
│   ├── services
│   └── app.js
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── assets
│   │   └── App.jsx
│   │
│   └── package.json
│
├── screenshots
│   ├── dashboard.png
│   ├── reporte1.png
│   ├── reporte2.png
│   └── reporte3.png
│
├── README.md
└── .gitignore
```

---

# 🔗 Entregables

## Repositorio GitHub

```
https://gitlab.com/cristoferenmanuelbarbosacastro/dashboard-ventas-adventureworks
```

---

## Base de Datos (Somee)

```
AdventureWorksDW_Chris_Norman.mssql.somee.com
```

---

## Dashboard Funcional

```
URL DEL DASHBOARD (si fue desplegado)
```

En caso de no estar desplegado, la demostración se realiza ejecutando el proyecto localmente.

---

# 👨‍💻 Autor

**Nombre:** Cristhofer Enmanuel Barbosa Castro
Norman Cascante

Curso Libre Profesional

Ingeniería en Sistemas de Información

Universidad Politécnica de Nicaragua (UPOLI / UNP)

2026
