# Landing — Colegio César Vallejo Ingenieros

**…¡Del Colegio a la Universidad!** · `cesarvallejoingenieros.com`

Sitio estático (HTML + CSS + JavaScript). No necesita base de datos, PHP ni compilación.
Se publica **gratis con GitHub Pages** y el dominio comprado en Hostinger apunta a él.

---

## 1. Estructura del proyecto

```
cv-ingenieros-web/
├── index.html                ← la landing (todas las secciones)
├── 404.html                  ← página de "no encontrado"
├── CNAME                     ← le dice a GitHub Pages cuál es el dominio (no borrar)
├── .nojekyll                 ← GitHub Pages sirve los archivos tal cual (no borrar)
├── intranet/index.html       ← atajo cesarvallejoingenieros.com/intranet
├── .htaccess                 ← solo se usa si algún día migras a hosting de Hostinger
├── robots.txt / sitemap.xml  ← para Google
└── assets/
    ├── css/styles.css        ← diseño (colores de la marca en :root)
    ├── js/config.js          ← ⭐ ENLACE DE INTRANET, WhatsApp, correos, redes
    ├── js/ingresantes.js     ← ⭐ MURO DE INGRESANTES
    ├── js/main.js            ← interacción (no hace falta tocarlo)
    └── img/
        ├── ingresantes/      ← fotos de ingresantes (vertical 4:5)
        └── galeria/          ← fotos del colegio (cada una con versión -sm para miniatura)
```

## 2. Lo que vas a editar con frecuencia

| Quiero… | Archivo | Qué hacer |
|---|---|---|
| Conectar el botón **Intranet** | `assets/js/config.js` y `intranet/index.html` | Ver sección 6 |
| Cambiar WhatsApp, correo o redes | `assets/js/config.js` | Editar `sedes` y `redes` |
| Agregar un ingresante | `assets/js/ingresantes.js` + foto en `assets/img/ingresantes/` | Copiar un bloque `{ ... }` |
| Cambiar una foto de la galería | `assets/img/galeria/` | Reemplazar el archivo con el **mismo nombre** (y su versión `-sm`) |
| Agregar una foto a la galería | `index.html`, sección "GALERÍA" | Copiar un `<figure>` y cambiar las rutas |
| Cambiar testimonios | `index.html`, sección "TESTIMONIOS" | ⚠️ Los actuales son de ejemplo: reemplazar por reales |

Fotos: formato **.webp** o **.jpg**, menos de 300 KB (puedes comprimir y convertir en **squoosh.app**).
Evita fotos donde se lean nombres de alumnos o se vean rostros de menores sin autorización.

## 3. Probar en tu computadora

En Antigravity instala la extensión **Live Server** → clic derecho en `index.html` → *Open with Live Server*.

---

## 4. Publicar (solo dominio → GitHub Pages, gratis)

> GitHub Pages gratis requiere que el repositorio sea **público**. No hay problema: es una web pública y
> el repositorio no contiene contraseñas. **Nunca** subas claves ni datos de alumnos a este repositorio.

### 4.1 Subir el código a GitHub desde Antigravity
1. Crea una cuenta en github.com (si no tienes). Ideal: una cuenta del colegio, p. ej. con `cvingenieros1@gmail.com`.
2. Descomprime el `.zip` → Antigravity → **File › Open Folder** → `cv-ingenieros-web`.
3. Panel **Source Control** (`Ctrl+Shift+G`). El proyecto ya trae commits; si hay cambios, escribe un mensaje y pulsa **Commit**.
4. Pulsa **Publish Branch** → inicia sesión con GitHub → elige **Public repository** → nombre: `cv-ingenieros-web`.

Equivalente por terminal (dentro de la carpeta, después de crear el repositorio vacío en GitHub):

```bash
git remote add origin https://github.com/TU-USUARIO/cv-ingenieros-web.git
```

```bash
git push -u origin main
```

### 4.2 Activar GitHub Pages
1. GitHub → tu repositorio → **Settings › Pages**.
2. *Build and deployment* → Source: **Deploy from a branch** → Branch: **main** / carpeta **/ (root)** → **Save**.
3. En **Custom domain** debe aparecer `cesarvallejoingenieros.com` (lo toma del archivo `CNAME`). Si no, escríbelo y pulsa **Save**.
4. Espera la verificación DNS (siguiente paso) y luego marca **Enforce HTTPS**.

### 4.3 Configurar el DNS en Hostinger
hPanel → **Dominios** → `cesarvallejoingenieros.com` → **DNS / Nameservers** → pestaña **Registros DNS**.

1. Verifica que los **nameservers** sean los de Hostinger (`ns1.dns-parking.com` y `ns2.dns-parking.com`).
   Si no, en la pestaña *Nameservers* elige "Usar nameservers de Hostinger".
2. **Borra** los registros que ya existan con nombre `@` de tipo **A** o **AAAA**, y el registro `www`
   (suelen venir apuntando a una "página de estacionamiento" de Hostinger).
3. **Agrega** estos registros:

| Tipo | Nombre | Apunta a | TTL |
|---|---|---|---|
| A | `@` | `185.199.108.153` | 3600 |
| A | `@` | `185.199.109.153` | 3600 |
| A | `@` | `185.199.110.153` | 3600 |
| A | `@` | `185.199.111.153` | 3600 |
| CNAME | `www` | `TU-USUARIO.github.io` | 3600 |

4. **No toques** los registros MX ni TXT (son para correo, si algún día los usas).
5. La propagación tarda de 10 minutos a 24 horas. Comprueba en **dnschecker.org** que `cesarvallejoingenieros.com`
   muestre las IPs `185.199.10x.153`.
6. Vuelve a **Settings › Pages**: cuando diga *"DNS check successful"*, activa **Enforce HTTPS**
   (el certificado SSL gratuito puede tardar hasta 1 hora).

### 4.4 Actualizar la web
Cada vez que cambies algo: Antigravity → **Commit** → **Sync Changes (Push)**.
En 1–2 minutos GitHub Pages publica la nueva versión (puedes verlo en la pestaña **Actions** del repositorio).

---

## 5. (Futuro) Si contratas hosting en Hostinger

No es necesario para la landing. Si algún día lo contratas (por ejemplo, para alojar el Sistema CV Ingenieros):
hPanel → **Avanzado › GIT** → conectar el repositorio, rama `main`, directorio vacío (con `public_html` vacío) → **Deploy**,
y activar **Auto Deployment** pegando el webhook en GitHub › Settings › Webhooks. En ese caso el DNS se cambia a:
`A @ → IP del hosting` y `CNAME www → cesarvallejoingenieros.com`, y se borran los 4 registros de GitHub.
El archivo `.htaccess` ya está listo para ese escenario.

---

## 6. Conectar la Intranet (Sistema CV Ingenieros)

Cuando el sistema tenga su enlace:

1. **Botón Intranet de la landing** — en `assets/js/config.js`:
   ```js
   intranet: {
     estudiante:    "https://intranet.cesarvallejoingenieros.com/login",
     administrador: "https://intranet.cesarvallejoingenieros.com/admin"
   },
   ```
   (Mientras estén vacíos, el botón muestra "La intranet estará disponible muy pronto".)

2. **Atajo `cesarvallejoingenieros.com/intranet`** — en `intranet/index.html` cambia `/#intranet`
   (aparece 2 veces) por el enlace del sistema.

3. **Subdominio recomendado** `intranet.cesarvallejoingenieros.com` — en hPanel › DNS agrega:
   - `CNAME intranet → (dirección que te dé el servicio donde vive el sistema)`, o
   - `A intranet → (IP del servidor)` si es un VPS.

4. El **registro de usuarios** lo hace el propio sistema (el colegio crea las cuentas). La landing solo enlaza.

---

## 7. Mapa exacto de la Sede Monteazul

El botón **Cómo llegar** ya usa el enlace exacto. Para que el **mapa incrustado** marque el punto exacto:
Google Maps → abre la ubicación de la sede → **Compartir › Insertar un mapa** → copia solo lo que está dentro de
`src="..."` → en `index.html` reemplaza el `src` del iframe que tiene el comentario "MAPA EXACTO".

---

## 8. Pendientes

- [ ] Reemplazar los **testimonios de ejemplo** por reales (con permiso).
- [ ] Foto de la **sala de cómputo** y de **actividades** (paseos, Día de la Madre/Padre) → sección Vida escolar.
- [ ] Fotos originales de los ingresantes (más nitidez que las recortadas del afiche).
- [ ] Mapa incrustado exacto de Monteazul (sección 7).
- [ ] Enlace de la intranet (sección 6).
- [ ] Facebook de la Sede Monteazul cuando exista → `config.js`.
- [ ] Google Search Console: dar de alta el dominio y enviar `sitemap.xml`.
- [ ] Perfil de **Google Business** de cada sede con el enlace a la web.
