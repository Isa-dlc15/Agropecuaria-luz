// servidor.js
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';



const app = express();
app.use(express.json());

app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500'],
  methods: ['GET', 'POST'],
  credentials: true
}));

// Conexión a MySQL
const db = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'agropecuarialuz'
});

console.log('✅ Conectado a la base de datos');

// Ruta de login
app.post('/login', async (req, res) => {
  const { correo, contrasena } = req.body;

  try {
    const [rows] = await db.execute(
      'SELECT categoria FROM tbl_usuarios WHERE correo = ? AND contrasena = ?',
      [correo, contrasena]
    );

    if (rows.length > 0) {
      res.json({ exito: true, categoria: rows[0].categoria });
    } else {
      res.json({ exito: false });
    }
  } catch (error) {
    console.error('❌ Error en el servidor:', error);
    res.status(500).json({ exito: false, error: 'Error interno del servidor' });
  }
});

app.listen(3000, () => {
  console.log('🚀 Servidor ejecutándose en http://localhost:3000');
});
