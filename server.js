const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// conexión a la base de datos
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "proyecto_sql"
});

db.connect(err => {
  if (err) {
    console.log("Error de conexión:", err);
  } else {
    console.log("Conectado a la BD");
  }
});

// ruta formulario
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/form.html");
});

// LOGIN VULNERABLE 
// 
/*
app.post("/login", (req, res) => {
  const user = req.body.user;
  const pass = req.body.pass;

  const query = `SELECT * FROM usuarios WHERE usuario = '${user}' AND password = '${pass}'`;

 db.query(query, (err, result) => {
  console.log("Resultado:", result); 

  if (err) {
    console.log(err);
    res.send("Error en consulta");
  } else if (result.length > 0) {
    res.send("Login exitoso");
  } else {
    res.send("Usuario o contraseña incorrectos");
  }
});
});*/
// 👈 login seguro
app.post("/login", (req, res) => {
  const user = req.body.user;
  const pass = req.body.pass;

  const query = "SELECT * FROM usuarios WHERE usuario = ? AND password = ?";

  db.query(query, [user, pass], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error en consulta");
    } else if (result.length > 0) {
      res.send("Login exitoso");
    } else {
      res.send("Usuario o contraseña incorrectos");
    }
  });
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});