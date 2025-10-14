document.getElementById('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;
    const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, contrasena })
    });
    const data = await response.json();
    if (data.exito) {
        if (data.categoria === 'administrador') {
            window.location.href = '../admin/index.html';
        } else if (data.categoria === 'empleado') {
            window.location.href = '../empleado/index.html';
        } else {
            window.location.href = '../user/inicio.html';
        }
    } else {
        alert('❌ Correo o contraseña incorrectos.');
    }
});