# 💌 Carta Interactiva de San Valentín

Una página web interactiva y romántica para San Valentín con efectos especiales y música de fondo.

## ✨ Características

- 🎯 **Botón esquivo**: El botón "No" huye del cursor/touch
- 💬 **Mensajes personalizados**: Diferentes mensajes emergentes al intentar presionar "No"
- 🎵 **Música de fondo**: Control de audio opcional
- 💕 **Animaciones románticas**: Corazones flotantes y efectos visuales
- 📱 **Responsive**: Funciona perfectamente en móviles y escritorio
- 🎨 **Diseño único**: Paleta de colores romántica con gradientes y efectos suaves

## 🚀 Desplegar en GitHub Pages

### Paso 1: Crear el repositorio

1. Ve a [GitHub](https://github.com) y crea un nuevo repositorio
2. Nómbralo como quieras (ej: `san-valentin-2026`)
3. Márcalo como **público**

### Paso 2: Subir el archivo

1. Clona el repositorio en tu computadora:
   ```bash
   git clone https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   cd TU-REPOSITORIO
   ```

2. Copia el archivo `index.html` a la carpeta del repositorio

3. Sube los cambios:
   ```bash
   git add index.html
   git commit -m "Agregar página de San Valentín"
   git push origin main
   ```

### Paso 3: Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en **Settings** (Configuración)
3. En el menú lateral, click en **Pages**
4. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`
5. Click en **Save**
6. ¡Listo! Tu página estará disponible en: `https://TU-USUARIO.github.io/TU-REPOSITORIO/`

### Método alternativo (sin Git)

1. Ve a tu repositorio en GitHub
2. Click en **Add file** → **Upload files**
3. Arrastra el archivo `index.html`
4. Click en **Commit changes**
5. Activa GitHub Pages como se describe arriba

## 🎵 Personalizar la música

El archivo usa una música de ejemplo. Para usar tu propia música:

1. Sube tu archivo de audio (MP3) al repositorio
2. En `index.html`, busca esta línea (alrededor de la línea 431):
   ```html
   <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
   ```
3. Cámbiala por:
   ```html
   <source src="tu-cancion.mp3" type="audio/mpeg">
   ```

### Recomendaciones de música:

- Usa archivos MP3 optimizados (no muy grandes)
- Música romántica o significativa para ustedes
- Asegúrate de tener derechos para usar la música

## 🎨 Personalización

### Cambiar el texto principal

Busca estas líneas en `index.html`:

```html
<h1>¿Quieres ser mi San Valentín?</h1>
<p class="question">Una pregunta simple con una respuesta que ya conozco en mi corazón... 💕</p>
```

### Cambiar los mensajes del modal

Busca el array `messages` en el script (alrededor de la línea 445):

```javascript
const messages = [
    "Espero que solo haya sido para probar 👀",
    "¿En serio? 🥺 Dale otra oportunidad...",
    // ... agrega tus propios mensajes
];
```

### Cambiar el mensaje de éxito

Busca estas líneas (alrededor de la línea 437):

```html
<h2>¡Sabía que dirías que sí! 💕</h2>
<p>Has hecho el día más especial...</p>
```

## 💡 Tips

- Comparte el enlace de GitHub Pages con tu persona especial
- Puedes personalizar colores en la sección `:root` del CSS
- La página funciona sin conexión una vez cargada (excepto la música externa)
- Es completamente responsive - funciona en cualquier dispositivo

## 🐛 Solución de problemas

**La música no suena:**
- Algunos navegadores bloquean el audio automático
- El usuario debe interactuar con la página primero (click en el botón de música)
- Asegúrate de que el archivo de audio esté correctamente cargado

**El botón "No" no se mueve en móvil:**
- Usa `ontouchstart` en lugar de `onmouseover` (ya está implementado)
- Asegúrate de que JavaScript esté habilitado

## 📝 Licencia

Siéntete libre de usar y modificar este código para tus propósitos románticos 💕

---

Hecho con 💖 para un San Valentín especial
