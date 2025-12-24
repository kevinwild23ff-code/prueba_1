// 1. Seleccionamos los elementos del HTML
const formulario = document.getElementById('formulario-contacto');
const nombreInput = document.getElementById('nombre');
const mensajeBienvenida = document.getElementById('mensaje-bienvenida');
const mensajeFormulario = document.getElementById('mensaje') 

// 2. Escuchamos el evento "submit" (cuando se envía el formulario)
formulario.addEventListener('submit', function(event) {
    // Evitamos que la página se recargue (comportamiento por defecto)
    event.preventDefault();

    // Obtenemos el valor que escribió el usuario
    const nombreUsuario = nombreInput.value;

    // 3. Cambiamos el texto de bienvenida dinámicamente
    mensajeBienvenida.innerText = "¡Gracias por contactar, " + nombreUsuario + "!";
    mensajeBienvenida.style.color = "#27ae60"; // Cambia el color a verde

    // 4. Mostramos una alerta y limpiamos el formulario
    alert("Mensaje enviado con éxito. ¡Hola " + nombreUsuario + "!");
    formulario.reset(); 
});