/* ==========================================================================
   CONFIGURACIÓN DEL SITIO — Colegio César Vallejo Ingenieros
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para cambiar:
   enlaces de la intranet, números de WhatsApp, correo y redes sociales.
   ========================================================================== */

window.CV_CONFIG = {

  /* ---------- INTRANET (Sistema CV Ingenieros) ----------
     Cuando el sistema esté listo, pega aquí el enlace.
     Mientras esté vacío (""), el botón mostrará "Muy pronto".
     Ejemplo: "https://intranet.cesarvallejoingenieros.com/login"            */
  intranet: {
    estudiante:    "https://cvi-app-staging.cvi-plataforma.workers.dev/portal",   // acceso de estudiantes / apoderados (notas)
    administrador: "https://cvi-app-staging.cvi-plataforma.workers.dev/"          // acceso administrativo / docentes
  },

  /* ---------- SEDES Y WHATSAPP ----------
     whatsapp: código de país + número, SIN espacios ni "+" (Perú = 51)    */
  sedes: {
    unger: {
      nombre:    "Sede UNI (Gerardo Unger)",
      whatsapp:  "51915156667",
      telefono:  "915 156 667",
      correo:    "cvingenieros1@gmail.com",
      direccion: "Av. Gerardo Unger 1375 — frente a la ex UNI (Metro)"
    },
    monteazul: {
      nombre:    "Sede Monteazul (SMP)",
      whatsapp:  "51919147457",
      telefono:  "919 147 457",
      correo:    "",  // si la sede Monteazul tiene correo propio, ponlo aquí
      direccion: "Av. San José Mz. A Lt. 7, 2da Etapa Monteazul — San Martín de Porres"
    }
  },

  /* ---------- REDES SOCIALES (deja "" para ocultar) ---------- */
  redes: {
    facebook:  "https://www.facebook.com/cvingenierosuni/",  // Facebook de la Sede UNI (Unger)
    instagram: "",
    tiktok:    "",
    youtube:   ""
  }
};
