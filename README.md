# 📌 Foto-Geo

#Christian Márquez

**Foto-Geo** es una app híbrida desarrollada con **Ionic + Angular** que permite **capturar fotos junto a la ubicación GPS**, almacenarlas de forma local en el dispositivo y mostrarlas en una lista, permitiendo abrir la posición capturada en **Google Maps**.

---

## 🚀 Tecnologías principales

| Componente | Versión |
|------------|---------|
| **Angular** | 20 |
| **Ionic** | 8 (standalone components) |
| **Capacitor** | 7 |
| **Capacitor Plugins** | Camera, Filesystem, Geolocation, SplashScreen |

---

## 📌 Arquitectura y archivos clave

| Función | Archivo |
|---------|---------|
| Servicio de gestión de fotos | `src/app/services/photo.service.ts` |
| Modelo de datos de foto | `src/app/models/photo-entry.ts` |
| Página principal | `src/app/home/home.page.ts` |
| Template UI | `src/app/home/home.page.html` |
| Estilos | `src/app/home/home.page.scss` |
| Splash + bootstrap | `src/main.ts`, `src/app/app.component.ts` |
| Configuración Capacitor | `capacitor.config.ts` (root y app) |

### 📌 Android (nativo)

| Configuración | Archivo |
|--------------|---------|
| Permisos | `AndroidManifest.xml` |
| FileProvider | `file_paths.xml` |
| Build del módulo | `build.gradle` |

---

## 🛰️ Flujo principal

1. **Capturar foto** — con `Camera.getPhoto()`  
2. **Obtener ubicación** — con `Geolocation.getCurrentPosition()`  
3. **Guardar archivo** — `Filesystem.writeFile()` (Directory.Documents)  
4. **Registrar datos**  
   - `entries.json` → lista completa de fotos  
   - `ubicaciones.txt` → log de ubicaciones  
5. **Mostrar en UI** — HomePage con imagen + botón que abre Google Maps

> Se usa `CameraResultType.Uri` para compatibilidad en Android real.  
> En UI se renderiza via `dataURL` y se genera `mapsUrl` para Google Maps.

---

## 📌 Permisos Android

`AndroidManifest.xml` incluye:

```xml
android.permission.INTERNET
android.permission.CAMERA
android.permission.ACCESS_COARSE_LOCATION
android.permission.ACCESS_FINE_LOCATION


🛠️ Comandos útiles
bash
Copiar código
# Instalar dependencias
npm install

# Servir en entorno web
ionic serve

# Build web
ionic build

# Sincronizar Capacitor
npx cap sync

# Abrir Android Studio
npx cap open android
🧪 Tests
bash
Copiar código
npm run test

📌 Decisiones técnicas destacadas
CameraResultType.Uri → mejor compatibilidad en Android físico

Archivos almacenados en Directory.Documents

FileProvider configurado para acceso a archivos nativos

SplashScreen controlado manualmente para mejor UX



✅ Estado del proyecto
Funcional en Android con captura, geolocalización y persistencia local.

<img width="506" height="840" alt="image" src="https://github.com/user-attachments/assets/de53ba65-eda8-4315-8747-473f13ecf62e" />

<img width="501" height="815" alt="image" src="https://github.com/user-attachments/assets/db3a45ec-4f23-45c0-be8f-9cdd7f75fda1" />

<img width="500" height="807" alt="image" src="https://github.com/user-attachments/assets/f7830ce3-499c-4bb7-a790-46937d09f8d5" />





