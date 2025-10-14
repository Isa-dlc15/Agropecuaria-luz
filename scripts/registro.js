document.getElementById('btn-registro').addEventListener('click', function() {
    // Obtener valores manteniendo tus nombres originales
    const email = document.getElementById('email').value;
    const confirmEmail = document.getElementById('confirm-email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const phone = document.getElementById('phone').value;
    const firstname = document.getElementById('firstname').value;
    const lastname = document.getElementById('lastname').value;
    const username = document.getElementById('username').value;
    const address = document.getElementById('address').value;
    const gender = document.getElementById('gender').value;
    const terminos = document.getElementById('terminos-y-condiciones').checked;

    const mensajeDiv = document.getElementById('mensaje');

    // Validaciones
    if (!terminos) {
        mostrarMensaje('Debe aceptar los términos y condiciones', 'error');
        return;
    }

    if (email !== confirmEmail) {
        mostrarMensaje('Los correos electrónicos no coinciden', 'error');
        return;
    }

    if (password !== confirmPassword) {
        mostrarMensaje('Las contraseñas no coinciden', 'error');
        return;
    }

    if (password.length < 6) {
        mostrarMensaje('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }

    // Preparar datos para enviar
    const usuario = {
        nombre: firstname,
        apellido: lastname,
        nombre_user: username,
        correo: email,
        contrasena: password,
        direccion: address,
        numero: phone,
        genero: gender,
        categoria: "usuario"
    };

    // Enviar a backend (alternativas abajo)
    registrarUsuario(usuario);
});

function mostrarMensaje(mensaje, tipo) {
    const mensajeDiv = document.getElementById('mensaje');
    mensajeDiv.textContent = mensaje;
    mensajeDiv.style.display = 'block';
    mensajeDiv.style.color = tipo === 'error' ? 'red' : 'green';
    mensajeDiv.style.padding = '10px';
    mensajeDiv.style.marginTop = '10px';
    mensajeDiv.style.borderRadius = '5px';
    mensajeDiv.style.backgroundColor = tipo === 'error' ? '#ffe6e6' : '#e6ffe6';
}

async function registrarUsuario(usuario) {
    try {
        // Alternativa 1: Usando Fetch API con Node.js/Express
        const response = await fetch('http://localhost:3000/registrar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(usuario)
        });

        const resultado = await response.json();

        if (resultado.success) {
            mostrarMensaje('¡Registro exitoso! Redirigiendo...', 'success');
            setTimeout(() => {
                window.location.href = 'inicio.html';
            }, 2000);
        } else {
            mostrarMensaje('Error: ' + resultado.message, 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error de conexión', 'error');
    }
}