// Importar el módulo
import mysql from 'mysql2';

// Crear la conexión
const connection = mysql.createConnection({
  host: 'localhost',      // Cambia si es un servidor remoto
  user: 'root',           // Tu usuario
  password: '',           // Tu contraseña (si tiene)
  database: 'agropecuarialuz' // Nombre de la base de datos
});

// Probar la conexión
connection.connect((error) => {
  if (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
  } else {
    console.log('✅ Conexión exitosa a la base de datos agropecuarialuz');
  }
});

export default connection;
