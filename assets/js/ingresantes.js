/* ==========================================================================
   MURO DE INGRESANTES
   --------------------------------------------------------------------------
   Para agregar un ingresante:
   1) Sube su foto (formato vertical 4:5, ej. 640x800) a assets/img/ingresantes/
   2) Copia un bloque { ... } y cambia los datos.
   universidad: usa la sigla corta (UNI, UNMSM, UNAC, UNFV, UNALM, etc.).
   Los filtros de universidad se generan solos.
   ========================================================================== */

window.CV_INGRESANTES = [
  { nombre: "Fiorella Marca Medina",    carrera: "Arquitectura",         universidad: "UNI",  anio: 2026, foto: "assets/img/ingresantes/fiorella-marca-medina.webp" },
  { nombre: "Mauricio Chacón Berrocal", carrera: "Ingeniería Civil",     universidad: "UNI",  anio: 2026, foto: "assets/img/ingresantes/mauricio-chacon-berrocal.webp" },
  { nombre: "Hans Borja Huayanay",      carrera: "Ingeniería Estadística", universidad: "UNI", anio: 2026, foto: "assets/img/ingresantes/hans-borja-huayanay.webp" },
  { nombre: "Dylan Rodríguez",          carrera: "Ingeniería Eléctrica", universidad: "UNAC", anio: 2026, foto: "assets/img/ingresantes/dylan-rodriguez.webp" },
  { nombre: "Fabrizio Aira Odar",       carrera: "Ingeniería de Sistemas", universidad: "UNAC", anio: 2026, foto: "assets/img/ingresantes/fabrizio-aira-odar.webp" }
];

/* Nombre completo que se muestra al pasar el mouse sobre la sigla */
window.CV_UNIVERSIDADES = {
  UNI:   "Universidad Nacional de Ingeniería",
  UNMSM: "Universidad Nacional Mayor de San Marcos",
  UNAC:  "Universidad Nacional del Callao",
  UNFV:  "Universidad Nacional Federico Villarreal",
  UNALM: "Universidad Nacional Agraria La Molina"
};
