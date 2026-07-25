# 📱 Cómo correr Fiesta Shots en el Emulador Android

> Guía paso a paso para levantar la app en un emulador Android usando **Expo CLI**.
> Plataforma: **Windows** | Framework: **Expo SDK 57** | React Native 0.86

---

## Requisitos previos

Antes de empezar, necesitas tener instalado:

| Herramienta | Versión mínima | Para qué |
|---|---|---|
| **Node.js** | v18+ | Correr Expo CLI |
| **Android Studio** | Ladybug o superior | Emulador Android |
| **Java JDK** | 17+ | Android SDK |
| **Git** | cualquiera | Control de versiones |

---

## Paso 1 — Instalar Android Studio

1. Descarga Android Studio desde: https://developer.android.com/studio
2. Ejecuta el instalador y acepta los valores por defecto.
3. Durante la instalación, asegúrate de que estén marcadas estas opciones:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device (AVD)

---

## Paso 2 — Configurar Variables de Entorno

Después de instalar Android Studio, debes añadir las variables de entorno para que la terminal pueda encontrar el SDK.

### En Windows:

1. Abre **Configuración del sistema** → Propiedades del sistema → Variables de entorno.
2. En **Variables del sistema**, crea o edita:

   | Variable | Valor típico |
   |---|---|
   | `ANDROID_HOME` | `C:\Users\TU_USUARIO\AppData\Local\Android\Sdk` |
   | `JAVA_HOME` | `C:\Program Files\Android\Android Studio\jbr` |

3. En la variable **Path**, añade estas dos líneas:
   ```
   %ANDROID_HOME%\emulator
   %ANDROID_HOME%\platform-tools
   ```

4. Cierra y vuelve a abrir la terminal para que los cambios surtan efecto.

### Verificar que funciona:
```powershell
# Verifica que ADB está disponible
adb --version

# Verifica que el emulador está disponible
emulator -list-avds
```

---

## Paso 3 — Crear un Emulador (AVD)

1. Abre **Android Studio**.
2. Ve a **Tools → Device Manager** (o el ícono de teléfono en la barra lateral).
3. Haz clic en **"Create Virtual Device"**.
4. Selecciona un dispositivo. Recomendados:
   - `Pixel 6` o `Pixel 7` (relación de aspecto buena para móviles)
5. Elige la imagen del sistema. Recomendada:
   - **API Level 34** (Android 14) — UpsideDownCake
   - Si no la tienes, haz clic en **"Download"** y espera.
6. Dale un nombre al AVD (ej: `Pixel_6_API_34`).
7. Haz clic en **Finish**.

---

## Paso 4 — Iniciar el Emulador

### Opción A — Desde Android Studio:
1. En **Device Manager**, busca el AVD que creaste.
2. Haz clic en el ícono ▶️ (Play) para iniciarlo.
3. Espera a que el emulador arranque completamente (puede tardar 1-2 minutos la primera vez).

### Opción B — Desde la terminal (más rápido la próxima vez):
```powershell
# Lista los AVDs disponibles
emulator -list-avds

# Inicia un AVD específico (reemplaza el nombre)
emulator -avd Pixel_6_API_34
```

### Verificar que el emulador está listo:
```powershell
# Debe mostrar algo como: emulator-5554    device
adb devices
```

---

## Paso 5 — Instalar dependencias del proyecto

Abre una terminal en la carpeta del proyecto:

```powershell
# Navega al proyecto
cd d:\Codigos\Ruleta

# Instala las dependencias (solo la primera vez o cuando cambies package.json)
npm install
```

---

## Paso 6 — Correr la app en el emulador

Con el emulador ya corriendo, ejecuta:

```powershell
# Opcion recomendada: lanza directamente en Android
npx expo start --android

# Alternativa: abre el menu de Expo y presiona 'a' para Android
npx expo start
# Luego en el menu interactivo presiona: a
```

Expo compilara el bundle JavaScript y lo instalara en el emulador automaticamente.
La primera vez puede tardar **1-3 minutos** en instalar la app "Expo Go" si no la tiene.

---

## Paso 7 — Flujo de desarrollo normal (día a día)

Una vez que ya tienes todo instalado, el flujo diario es:

```powershell
# 1. Inicia el emulador (si no está corriendo)
emulator -avd Pixel_6_API_34

# 2. En otra terminal, lanza Expo
cd d:\Codigos\Ruleta
npx expo start --android
```

Los cambios en el codigo se reflejan automaticamente con **Hot Reload**.
Si el Hot Reload no funciona, presiona **`r`** en la terminal de Expo para recargar manualmente.

---

## Comandos útiles en la terminal de Expo

Una vez que Expo está corriendo, puedes usar estas teclas en la terminal:

| Tecla | Acción |
|---|---|
| `a` | Abrir en emulador Android |
| `i` | Abrir en simulador iOS (solo Mac) |
| `r` | Recargar la app |
| `m` | Abrir menú de desarrollador en el dispositivo |
| `j` | Abrir el Inspector de JavaScript (Chrome DevTools) |
| `Ctrl + C` | Detener el servidor Expo |

---

## Solución de Problemas Comunes

### ERROR: "adb not found"
**Causa:** Las variables de entorno no estan configuradas correctamente.
**Solución:** Revisa el Paso 2 y reinicia la terminal.

### ERROR: "No emulators found"
**Causa:** El emulador no esta corriendo o ADB no lo detecta.
**Solución:**
```powershell
adb devices        # verifica si aparece el emulador
adb kill-server
adb start-server
adb devices        # intenta de nuevo
```

### ERROR: "Unable to resolve module..."
**Causa:** Faltan dependencias o hay un cache corrupto.
**Solución:**
```powershell
# Limpia el cache de Expo
npx expo start --clear

# O limpia node_modules y reinstala
Remove-Item -Recurse node_modules
npm install
npx expo start --android
```

### La app se instala pero queda en pantalla blanca / crashea
**Causa:** Error en el JavaScript. Revisa la terminal de Expo.
**Solución:**
- Lee el mensaje de error en la terminal.
- Recarga la app con `r` en la terminal.
- Abre el menu de desarrollador en el emulador con `m` → "Reload".

### El emulador es muy lento
**Causa:** La virtualizacion por hardware no esta activada.
**Solución:**
1. Abre Android Studio → SDK Manager → SDK Tools.
2. Instala: **"Intel x86 Emulator Accelerator (HAXM)"** (Intel) o **"Android Emulator Hypervisor Driver"** (AMD).
3. Reinicia el emulador.

---

## Tips Extra

- Hot Refresh esta activado por defecto — los cambios aparecen en 1-2 segundos sin recargar.
- Para tomar screenshot del emulador: barra lateral del emulador → icono de camara.
- Para inspeccionar el layout: en el emulador, sacude el dispositivo o presiona `m` en Expo → "Toggle Element Inspector".
- El estado de la app **se reinicia** cada vez que recargas con `r`. Esto es normal en Expo Go.
- Expo tambien tiene una interfaz web en `http://localhost:8081` cuando el servidor esta corriendo.

---

## Referencia Rápida (Cheat Sheet)

```powershell
# Iniciar emulador
emulator -avd Pixel_6_API_34

# Correr la app
cd d:\Codigos\Ruleta && npx expo start --android

# Correr limpiando cache (cuando hay problemas)
cd d:\Codigos\Ruleta && npx expo start --clear --android

# Ver dispositivos conectados
adb devices

# Verificar TypeScript sin errores
npx tsc --noEmit

# Ver nombre de tu AVD
emulator -list-avds
```
