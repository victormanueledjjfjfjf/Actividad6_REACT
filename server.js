const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor Express funcionando 🚀");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

const mysql = require("mysql2");

// Configuración de conexión
const db = mysql.createConnection({
  host: "localhost",
  user: "root",   
  password: "0990",    
  database: "tienda"
});

// Verificar conexión
db.connect((err) => {
  if (err) {
    console.error("Error al conectar a MySQL:", err);
    return;
  }
  console.log("Conectado a la base de datos MySQL ✅");
});



app.get("/productos", (req, res) => {
  db.query("SELECT * FROM productos", (err, results) => {
    if (err) {
      console.error("Error al obtener productos:", err);
      res.status(500).send("Error en el servidor");
      return;
    }
    res.json(results);
  });
});

