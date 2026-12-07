# Sistema de Préstamo Rápido de Equipos de Laboratorio

Parcial — Programación Web, Grupo 1. React + Vite + Firebase (Cloud Firestore).

**Autor:** Néstor Andrés Barahona Ramírez

## 1. Configurar Firebase (una sola vez)
1. En https://console.firebase.google.com cree un proyecto (o use uno existente).
2. **Firestore Database → Crear base de datos → Comenzar en modo de prueba.**
   Para que no venza a los 30 días, en la pestaña **Reglas** puede dejar:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```
3. Registre una **app web** (ícono `</>`) y copie los valores de `firebaseConfig`.
4. Copie `.env.example` como `.env` y pegue cada valor:
   ```
   VITE_API_KEY=...
   VITE_AUTH_DOMAIN=...
   VITE_PROJECT_ID=...
   VITE_STORAGE_BUCKET=...
   VITE_MESSAGING_SENDER_ID=...
   VITE_APP_ID=...
   ```

## 2. Precargar la colección `equipos` (manual en la consola)
En Firestore → **Iniciar colección** → ID: `equipos`. Cree 4 documentos (ID automático) con los campos (todos **string**):

| nombre | categoria | estado |
|---|---|---|
| Kit Arduino Uno | Microcontroladores | Disponible |
| Router Cisco 1941 | Redes | Disponible |
| Switch TP-Link 24 puertos | Redes | Disponible |
| Multímetro digital Fluke | Medición | Prestado |

La colección `prestamos` **no** se crea a mano: se crea sola cuando se registra el primer préstamo desde la página.

## 3. Ejecutar
```
npm install
npm run dev
```
Abre en http://localhost:5173

## Estructura
```
src/
├── Components/
│   ├── ListaEquipos/
│   │   ├── ListaEquipos.jsx         ← consulta equipos (getDocs en useEffect), tabla con botón "Seleccionar para préstamo"
│   │   └── ListaEquipos.css
│   └── FormularioPrestamo/
│       ├── FormularioPrestamo.jsx   ← recibe el equipo por props, pide nombre y código, guarda con addDoc y muestra alerta
│       └── FormularioPrestamo.css
├── firebase/
│   └── config.js                    ← inicializa Firebase (claves desde .env) y exporta db (getFirestore)
├── App.jsx                          ← guarda el equipo seleccionado y lo pasa por props
├── App.css
└── main.jsx
```

## Firestore
| Colección | Uso | Campos |
|---|---|---|
| `equipos` | Consulta (precargada a mano, 3–4 documentos) | `nombre` (string), `categoria` (string), `estado` (string) |
| `prestamos` | Escritura desde React | `equipoId` (string), `equipoNombre` (string), `nombreEstudiante` (string), `codigoEstudiante` (string), `fecha` (string) |

## Flujo
1. `ListaEquipos` consulta `equipos` con `getDocs` dentro de un `useEffect` y muestra una tabla.
2. Solo los equipos con estado **"Disponible"** se pueden seleccionar.
3. Al hacer clic en **"Seleccionar para préstamo"**, el equipo se envía a `App` con la prop `onSeleccionar`, y `App` se lo pasa a `FormularioPrestamo` con la prop `equipo`.
4. `FormularioPrestamo` pide nombre y código, guarda el documento en `prestamos` con `addDoc` y muestra un `alert` de confirmación.
