# 🍸 Bar VIP Manager

Sistema profesional de gestión para bar VIP con códigos QR únicos, control de membresías, programa de premios y integración POS.

## 🚀 Características Principales

- **Gestión de Miembros VIP** con códigos QR únicos
- **Membresías de 90 días** con renovación automática
- **Programa de Premios** y puntos de lealtad
- **Sistema Multiusuario** con roles y permisos
- **Verificaciones Automáticas** de membresías
- **Preparado para POS** (efectivo, tarjeta, digital)
- **Seguridad Robusta** con autenticación

## 📋 Requisitos del Sistema

- **Windows 11** (o Windows 10)
- **Node.js 18+** - [Descargar aquí](https://nodejs.org/)
- **Navegador web moderno** (Chrome, Firefox, Edge)

## ⚡ Instalación Rápida (Windows)

### Opción 1: Instalación Automática
1. Descomprime el proyecto en una carpeta
2. Haz doble clic en `install.bat`
3. Espera a que termine la instalación
4. Haz doble clic en `start.bat`
5. Abre tu navegador en `http://localhost:3000`

### Opción 2: Instalación Manual
\`\`\`bash
# Abrir PowerShell o CMD en la carpeta del proyecto
npm install
npm run dev
\`\`\`

## 🔐 Credenciales de Administrador

Para acceso completo al sistema:

- **Email:** `manager@barvip.com`
- **Contraseña:** (configurada en Supabase Auth)

## 🗂️ Estructura del Proyecto

\`\`\`
vip-bar-management/
├── app/                    # Páginas de la aplicación
│   ├── dashboard/         # Dashboard principal
│   ├── members/           # Gestión de miembros
│   ├── products/          # Gestión de productos
│   ├── pos/              # Sistema POS
│   ├── admin/users/      # Gestión de usuarios
│   └── login/            # Página de login
├── components/            # Componentes reutilizables
├── lib/                  # Librerías y utilidades
├── scripts/              # Scripts de base de datos
├── install.bat           # Instalador automático
├── start.bat            # Iniciador del servidor
└── build.bat            # Constructor para producción
\`\`\`

## 🎯 Funcionalidades

### 👥 Gestión de Miembros
- Crear miembros VIP con códigos QR únicos
- Control de membresías (90 días)
- Seguimiento de gastos y puntos
- Renovación automática

### 🛍️ Gestión de Productos
- Catálogo completo de productos
- Códigos QR para productos
- Control de inventario
- Gestión de proveedores

### 💳 Sistema POS
- Soporte para múltiples métodos de pago
- Escáner QR integrado
- Historial completo de transacciones
- Puntos de lealtad automáticos

### 👤 Gestión de Usuarios
- Sistema de roles (Administrador, Gerente, Cajero)
- Control de acceso granular
- Creación y edición de usuarios
- Auditoría de actividades

### 📊 Dashboard y Reportes
- Métricas en tiempo real
- Notificaciones automáticas
- Control de membresías por vencer
- Estadísticas de ingresos

### 🔒 Seguridad
- Autenticación robusta con Supabase
- Permisos basados en roles
- Sesiones seguras
- Auditoría completa

## 🛠️ Configuración de Producción

### Base de Datos Supabase
Para usar con base de datos real:

1. Crea una cuenta en [Supabase](https://supabase.com)
2. Crea un nuevo proyecto
3. Crea un archivo `.env.local` en la raíz:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://hzhgbdhihpqffmoefmmv.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6aGdiZGhpaHBxZmZtb2VmbW12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MzQ5MjYsImV4cCI6MjA3MDUxMDkyNn0.0yHC5dB5YAAz-RZgLYz6h03i3OsqFFqSLdoNIh7ezpw
\`\`\`
4. Ejecuta el script SQL `scripts/verify-complete-system.sql`
5. Crea el usuario administrador en Supabase Auth

## 📱 Uso del Sistema

### Roles de Usuario
- **Administrador:** Acceso completo al sistema
- **Gerente:** Gestión de miembros, productos y reportes
- **Cajero:** Procesamiento de pagos únicamente

### Flujo de Trabajo
1. **Login** con credenciales
2. **Dashboard** - Vista general del sistema
3. **Miembros** - Crear y gestionar miembros VIP
4. **Productos** - Gestionar catálogo de productos
5. **POS** - Procesar ventas y pagos
6. **Usuarios** - Gestionar equipo (solo administradores)

## 🔧 Comandos Útiles

\`\`\`bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Iniciar en modo producción
npm run lint         # Verificar código

# Windows (archivos .bat)
install.bat          # Instalar dependencias
start.bat           # Iniciar servidor
build.bat           # Construir proyecto
\`\`\`

## 🐛 Solución de Problemas

### Error: "Node.js no encontrado"
- Instala Node.js desde https://nodejs.org/
- Reinicia la terminal/CMD

### Error: "Puerto 3000 en uso"
- Cierra otras aplicaciones en el puerto 3000
- O cambia el puerto: `npm run dev -- -p 3001`

### Error de Configuración Supabase
- Verifica que el archivo .env.local esté en la raíz
- Confirma que las variables NEXT_PUBLIC_ estén correctas
- Reinicia el servidor después de cambios

## 📞 Soporte

Para soporte técnico o preguntas:
- Revisa la documentación en el código
- Verifica los logs en la consola del navegador
- Asegúrate de tener Node.js actualizado

## 🚀 Despliegue en Producción

Para desplegar en un servidor:

1. Ejecuta `build.bat` o `npm run build`
2. Sube la carpeta `.next` y archivos necesarios
3. Configura las variables de entorno
4. Ejecuta `npm start`

## 📄 Licencia

Este proyecto es para uso comercial del Bar VIP.

---

**¡Disfruta gestionando tu Bar VIP! 🍸**
