# 🔐 Sistema de Login Web

Una aplicación web de login simple y moderna con validación de credenciales, desarrollada con HTML, CSS y JavaScript puro, siguiendo buenas prácticas de desarrollo.

## 📋 Características

✅ **Validación de Formulario**
- Validación de campos vacíos
- Validación de credenciales incorrectas
- Mensajes de error/éxito contextualizados

✅ **Interfaz de Usuario**
- Diseño moderno con gradientes
- Responsive design (funciona en mobile y desktop)
- Animaciones suaves
- UX intuitiva

✅ **Seguridad**
- Almacenamiento de sesión con `sessionStorage`
- Validación cliente-side
- Campos de contraseña enmascarados

✅ **Experiencia de Usuario**
- Mensajes de feedback instantáneos
- Redirección automática tras login correcto
- Botón de cerrar sesión
- Acceso denegado si no hay sesión activa

## 🚀 Cómo Usar

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No se requieren dependencias externas

### Instalación
1. Descarga todos los archivos del proyecto
2. Coloca todos los archivos en la misma carpeta:
   - `index.html`
   - `welcome.html`
   - `styles.css`
   - `script.js`
   - `welcome.js`

### Ejecución
1. Abre el archivo `index.html` en tu navegador web
2. O utiliza un servidor local (recomendado):
   ```bash
   # Usando Python 3
   python -m http.server 8000
   
   # Usando Python 2
   python -m SimpleHTTPServer 8000
   
   # Usando Node.js (con http-server instalado)
   http-server
   ```

## 🔑 Credenciales por Defecto

| Campo | Valor |
|-------|-------|
| **Usuario** | `Admin` |
| **Contraseña** | `1234` |

## 📁 Estructura de Archivos

```
Login/
├── index.html           # Página de login principal
├── welcome.html         # Página de bienvenida y chat interactivo
├── styles.css           # Estilos compartidos y de chat
├── script.js            # Lógica del login
├── welcome.js           # Lógica de la página de bienvenida y comportamiento del chat
└── README.md            # Este archivo
```

## 🎨 Estilos y Colores

- **Fondo Gradiente**: De `#667eea` a `#764ba2` (Morado/Azul)
- **Texto Principal**: `#333` (Gris oscuro)
- **Mensaje de Error**: Fondo rojo claro, texto rojo
- **Mensaje de Éxito**: Fondo verde claro, texto verde
- **Chat**: Caja central blanca con sombras suaves y bordes redondeados. Mensajes de usuario en azul claro y de bot en gris claro.

## 📱 Responsive Design

La aplicación se adapta automáticamente a diferentes tamaños de pantalla:
- **Desktop**: Formulario centrado con padding amplio
- **Tablet**: Ajuste moderado de espacios
- **Mobile**: Interfaz optimizada para pantallas pequeñas

## 🔄 Flujo de la Aplicación

```
┌─────────────────┐
│  index.html     │
│  (Página Login) │
└────────┬────────┘
         │
         ▼
    ┌────────────────────┐
    │ Ingresa Credenciales│
    └────────┬────────────┘
             │
    ┌────────▼─────────┐
    │ ¿Campos Vacíos?  │───► Mensaje: "Debe ingresar Usuario y Contraseña"
    └────────┬─────────┘
             │ No
    ┌────────▼─────────┐
    │ ¿Credenciales OK?│───► Mensaje: "Usuario o Contraseña Incorrectos"
    └────────┬─────────┘
             │ Sí
    ┌────────▼──────────────────┐
    │ Mensaje: "Acceso Correcto"│
    │ Guardar usuario en sesión │
    │ Redirigir a welcome.html  │
    └────────┬──────────────────┘
             │
             ▼
    ┌───────────────────────────────────────────────┐
    │ welcome.html                                 │
    │ (Bienvenida + Chat)                          │
    │ "Bienvenido al chat de Reconversión de Talentos" →
    │  cuadro con entradas y respuesta de IA básica │
    └───────────────────────────────────────────────┘
```

## 💻 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos, flexbox, gradientes, media queries
- **JavaScript ES6**: Lógica de aplicación, DOM manipulation

## 🔍 Detalles Técnicos

### HTML
- Estructura semántica con etiquetas `<main>`, `<form>`, etc.
- Atributos `role="alert"` para accesibilidad
- Meta tags para viewport responsivo

### CSS
- Grid/Flexbox para layout
- Animaciones con `@keyframes`
- Transiciones suaves con `transition`
- Media queries para responsive design

### JavaScript
- Funciones documentadas con JSDoc
- Event listeners para validación en tiempo real
- `sessionStorage` para persistencia de sesión
- Prevención de comportamiento por defecto con `preventDefault()`

## 📝 Validaciones Implementadas

| Caso | Mensaje | Color |
|------|---------|-------|
| Campos vacíos | "Debe ingresar Usuario y Contraseña" | 🔴 Rojo |
| Credenciales incorrectas | "Usuario o Contraseña Incorrectos" | 🔴 Rojo |
| Credenciales correctas | "Acceso Correcto" | 🟢 Verde |

## 🛡️ Medidas de Seguridad

⚠️ **Nota Importante**: Esta es una aplicación educativa. Para producción:
- ✅ Implementar autenticación en servidor
- ✅ Usar HTTPS
- ✅ Hash de contraseñas
- ✅ Validación servidor-side
- ✅ CSRF tokens
- ✅ Rate limiting

## 🎯 Funcionalidades Adicionales

- ✨ Mensaje desaparece al escribir en los campos
- ✨ Efecto hover en botones
- ✨ Redirección automática tras 1.5 segundos
- ✨ Botón "Cerrar Sesión" en página de bienvenida
- ✨ Protección: redirige al login si accedes a welcome.html sin sesión

## � Funcionalidades del Chat

- ✅ Mensaje inicial del bot: "Bienvenido, `<usuario>`, en qué puedo ayudarte".
- ✅ Caja de chat centrada, pequeña y con diseño amigable.
- ✅ Mensajes de usuario alineados a la derecha; mensajes del bot a la izquierda.
- ⏱ Inactividad de 30 segundos dispara recordatorio: "Indícame en qué puedo ayudarte".
- 🔄 Botón de cierre de sesión ubicado bajo el chat.

## �🚦 Estados del Sistema

### Login Incorrecto
```
Usuario: Admin
Contraseña: 5678
Resultado: ❌ "Usuario o Contraseña Incorrectos"
```

### Campos Vacíos
```
Usuario: (vacío)
Contraseña: 1234
Resultado: ❌ "Debe ingresar Usuario y Contraseña"
```

### Login Correcto
```
Usuario: Admin
Contraseña: 1234
Resultado: ✅ "Acceso Correcto" → Redirige a welcome.html
```

## 📧 Notas

- Los campos se limpian automáticamente al hacer click en "Cerrar Sesión"
- El nombre de usuario se preserva durante la sesión
- La sesión se elimina al cerrar la pestaña o cerrar sesión explícitamente

## ✅ Buenas Prácticas Aplicadas

✔️ Separación de responsabilidades (HTML/CSS/JS)
✔️ Código limpio y documentado
✔️ Nombres de variables descriptivos
✔️ Funciones reutilizables
✔️ Validación de entrada
✔️ Mensajes de usuario claros
✔️ Diseño responsive
✔️ Accesibilidad web
✔️ Performance optimizado
✔️ Manejo de eventos eficiente

---

**Versión**: 1.0  
**Última actualización**: Febrero 2026  
**Autor**: Proyecto Educativo  
**Licencia**: Libre para uso educativo
