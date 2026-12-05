# Landing — Colegio César Vallejo Ingenieros

**…¡Del Colegio a la Universidad!** · `cesarvallejoingenieros.com`

Sitio estático (HTML + CSS + JavaScript). No necesita base de datos, PHP ni compilación: se sube tal cual a Hostinger.

---

## 1. Estructura del proyecto

```
cv-ingenieros-web/
├── index.html                ← la landing (todas las secciones)
├── 404.html                  ← página de "no encontrado"
├── .htaccess                 ← HTTPS, sin www, atajo /intranet, caché (Hostinger)
├── robots.txt / sitemap.xml  ← para Google
└── assets/
    ├── css/styles.css        ← diseño (colores de la marca en :root)
    ├── js/config.js          ← ⭐ ENLACE DE INTRANET, WhatsApp, correos, redes
    ├── js/ingresantes.js     ← ⭐ MURO DE INGRESANTES (agregar alumnos)
    ├── js/main.js            ← interacción (no hace falta tocarlo)
    └── img/                  ← escudo, favicon, fotos de ingresantes
```

## 2. Lo que vas a editar con frecuencia

| Quiero… | Archivo | Qué hacer |
|---|---|---|
| Conectar el botón **Intranet** | `assets/js/config.js` | Pegar el enlace en `intranet.estudiante` y `intranet.administrador` |
| Cambiar un WhatsApp o agregar correo | `assets/js/config.js` | Editar `sedes.unger` / `sedes.monteazul` |
| Agregar un ingresante | `assets/js/ingresantes.js` + foto en `assets/img/ingresantes/` | Copiar un bloque `{ ... }` |
| Poner fotos reales del colegio | `index.html`, sección "VIDA ESCOLAR" | Agregar `style="--bg:url('assets/img/galeria/aulas.webp')"` a cada `.tile` |
| Cambiar testimonios | `index.html`, sección "TESTIMONIOS" | ⚠️ Los actuales son de ejemplo: reemplazar por reales |

Fotos: usa formato **.webp** o **.jpg**, vertical 4:5 para ingresantes (ej. 640×800) y menos de 200 KB cada una
(puedes comprimir en squoosh.app).

## 3. Probar en tu computadora

Abre `index.html` con doble clic, o en Antigravity usa una extensión tipo *Live Server*.

---

## 4. Subir el código a GitHub con Antigravity

1. Abre Antigravity → **File › Open Folder** → elige la carpeta `cv-ingenieros-web`.
2. Panel **Source Control** (ícono de ramas, `Ctrl+Shift+G`):
   - Si dice *Initialize Repository*, haz clic. (Este proyecto ya viene con un commit inicial, así que puede que no aparezca.)
   - Escribe un mensaje (ej. `Landing inicial`) y pulsa **Commit**.
3. Pulsa **Publish Branch** → inicia sesión con GitHub → elige **Private repository**
   → nombre sugerido: `cv-ingenieros-web`.

Equivalente por terminal (dentro de la carpeta):

```bash
git add -A
```

```bash
git commit -m "Landing inicial"
```

```bash
git remote add origin https://github.com/TU-USUARIO/cv-ingenieros-web.git
```

```bash
git push -u origin main
```

---

## 5. Publicar en Hostinger (escenario A: tienes **plan de hosting** en Hostinger)

### 5.1 Asociar el dominio al hosting
1. hPanel → **Sitios web** → **Agregar sitio web** (o "Crear o migrar un sitio web").
2. Elige **Sitio vacío / Personalizado** y selecciona `cesarvallejoingenieros.com`.
   No instales WordPress ni uses el constructor.
3. Si el dominio se compró en Hostinger, el DNS queda configurado solo.

### 5.2 Dejar vacía la carpeta pública
hPanel → tu sitio → **Archivos › Administrador de archivos** → entra a `public_html`
→ borra `default.php` (o cualquier archivo de ejemplo). **La carpeta debe quedar vacía** para que Git pueda desplegar.

### 5.3 Conectar el repositorio (despliegue con Git)
1. hPanel → tu sitio → **Avanzado › GIT**.
2. **Si el repositorio es privado** (recomendado):
   - En esa misma pantalla, en "Clave SSH privada", pulsa **Generar clave SSH** y cópiala.
   - En GitHub: repositorio → **Settings › Deploy keys › Add deploy key** → pega la clave (solo lectura) → *Add key*.
   - En "Repositorio" usa la URL SSH: `git@github.com:TU-USUARIO/cv-ingenieros-web.git`
3. Si es público, usa: `https://github.com/TU-USUARIO/cv-ingenieros-web.git`
4. **Rama:** `main` · **Directorio:** déjalo **vacío** (así se instala en `public_html`).
5. Pulsa **Crear** y luego **Desplegar (Deploy)**.

### 5.4 Despliegue automático (cada `git push` actualiza la web)
1. En **Avanzado › GIT**, en tu repositorio pulsa **Auto Deployment** y copia la **Webhook URL**.
2. En GitHub: **Settings › Webhooks › Add webhook** → pega la URL en *Payload URL*
   → Content type `application/json` → evento *Just the push event* → **Add webhook**.

Desde ahora: editas en Antigravity → Commit → **Sync/Push** → en 1 minuto la web se actualiza.

### 5.5 Certificado SSL (candado https)
hPanel → **Seguridad › SSL** → instala el **SSL gratuito** para `cesarvallejoingenieros.com`
(y `www`). Puede tardar hasta 1 hora en activarse. El `.htaccess` ya redirige todo a `https://` sin `www`.

### 5.6 Verificar el DNS
hPanel → **Dominios** → `cesarvallejoingenieros.com` → **DNS / Nameservers**:

- **Nameservers** de Hostinger (por defecto): `ns1.dns-parking.com` y `ns2.dns-parking.com`.
- Registros que deben existir:

| Tipo | Nombre | Apunta a | TTL |
|---|---|---|---|
| A | `@` | IP de tu hosting (hPanel › Hosting › Detalles del plan) | 14400 |
| CNAME | `www` | `cesarvallejoingenieros.com` | 14400 |

La propagación puede tardar de minutos a 24 horas. Comprueba en dnschecker.org.

---

## 6. Escenario B: solo compraste el **dominio** (sin plan de hosting)

Puedes publicar gratis con **GitHub Pages** y apuntar el dominio desde Hostinger:

1. GitHub → repositorio → **Settings › Pages** → *Source*: rama `main`, carpeta `/ (root)` → Save.
2. En *Custom domain* escribe `cesarvallejoingenieros.com` → Save → activa **Enforce HTTPS** cuando aparezca.
3. hPanel → **Dominios › DNS**: borra los registros A/CNAME de `@` y `www` que existan y crea:

| Tipo | Nombre | Apunta a |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `TU-USUARIO.github.io` |

> En GitHub Pages el archivo `.htaccess` no se usa (no pasa nada; GitHub ya fuerza https).

---

## 7. Conectar la Intranet (Sistema CV Ingenieros)

Cuando el sistema tenga su enlace:

1. **Botón Intranet de la landing:** en `assets/js/config.js`:
   ```js
   intranet: {
     estudiante:    "https://intranet.cesarvallejoingenieros.com/login",
     administrador: "https://intranet.cesarvallejoingenieros.com/admin"
   },
   ```
   Commit + Push. (Mientras estén vacíos, el botón muestra "La intranet estará disponible muy pronto".)

2. **Atajo `cesarvallejoingenieros.com/intranet`:** en `.htaccess` cambia la línea
   `RewriteRule ^intranet/?$ /#intranet [L,R=302,NE]` por
   `RewriteRule ^intranet/?$ https://intranet.cesarvallejoingenieros.com/ [L,R=302]`.

3. **Subdominio recomendado** `intranet.cesarvallejoingenieros.com`:
   - Si el sistema vive en Hostinger: hPanel → **Dominios › Subdominios** → crear `intranet`.
   - Si vive en otro servidor (Vercel, Render, VPS, etc.): hPanel → **DNS** → agrega
     `CNAME intranet → (dirección que te dé ese servicio)` o `A intranet → (IP del servidor)`.

4. El **registro de usuarios** lo hace el propio sistema (el colegio crea las cuentas); la landing solo enlaza.

---

## 8. Pendientes antes de lanzar

- [ ] Correo de la sede Unger en `config.js` (se mostrará en Contacto). Sugerencia: crear `informes@cesarvallejoingenieros.com` en hPanel › Correos.
- [ ] Reemplazar los **testimonios de ejemplo** por testimonios reales (con permiso).
- [ ] Fotos reales: aulas, sala de cómputo, patio y actividades (sección Vida escolar).
- [ ] Confirmar la ubicación exacta de la Sede Monteazul en el mapa (cambiar el `src` del iframe por el de Google Maps › Compartir › Insertar mapa).
- [ ] Enlace de la intranet cuando esté listo.
- [ ] Dar de alta el sitio en Google Search Console y enviar `sitemap.xml`.
- [ ] Crear/actualizar el perfil de **Google Business** de cada sede con el enlace a la web.
