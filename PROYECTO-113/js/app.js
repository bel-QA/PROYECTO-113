
// Validacion del formulario
document.getElementById('formularioAymara').addEventListener('submit', function(e) {
    e.preventDefault(); 
    const nombreInput = document.getElementById('nombre');
    const nombre = nombreInput.value.trim();
    const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (nombre === '') {
        alert('Por favor, ingresa tu nombre');
        nombreInput.focus();
        return;
    }
    if (!regexSoloLetras.test(nombre)) {
        alert('El nombre debe contener solo letras');
        nombreInput.focus();
        return;
    }
    const nombreMayusculas = nombre.toUpperCase();
    alert('Waliki! \n\nMuchas gracias ' + nombreMayusculas + ', formulario llenado correctamente');
    this.reset();
});

// Convertir a mayuscula
document.getElementById('nombre').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
});

// Convertir a mayuscula
document.getElementById('nombre').addEventListener('blur', function(e) {
    this.value = this.value.toUpperCase();
});



// Efecto scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
// Efecto aparicion de la tarjeta
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

 // LISTA DE PALABRAS
        var palabras = [
            { esp: "Hola", aym: "Kamisaki" },
            { esp: "Agua", aym: "Uma" },
            { esp: "Gracias", aym: "Yuspagara" },
            { esp: "Persona", aym: "Jaqi" },
            { esp: "Perro", aym: "Anu" },
            { esp: "Gato", aym: "Phisi" },
            { esp: "Casa", aym: "Uta" },
            { esp: "Fuego", aym: "Nina" },
            { esp: "Sol", aym: "Inti" },
            { esp: "Luna", aym: "Paxsi" }
        ];

        var preguntasHechas = []; 
        var contadorBuenas = 0;  
        var preguntaActual = null;
        var respondio = false;

        //  INICIAR JUEGO 
        function iniciar() {
            preguntasHechas = [];
            contadorBuenas = 0;
            document.getElementById("resultado-final").style.display = "none";
            document.getElementById("opciones").style.display = "block";
            siguientePregunta();
        }

        //  ELEGIR UNA PREGUNTA AL AZAR 
        function siguientePregunta() {
            if (preguntasHechas.length >= 10) {
                terminarJuego();
                return;
            }

            var indice;
            do {
                indice = Math.floor(Math.random() * palabras.length);
            } while (preguntasHechas.includes(indice));

            preguntasHechas.push(indice);
            preguntaActual = palabras[indice];
            respondio = false;
            document.getElementById("pregunta-texto").innerText = preguntaActual.esp;
            cargarOpciones();
        }

        //  CREAR BOTONES DE RESPUESTAS
        function cargarOpciones() {
            var contenedor = document.getElementById("opciones");
            contenedor.innerHTML = ""; 
            var opciones = [preguntaActual.aym];   
            while (opciones.length < 4) {
                var aleatoria = palabras[Math.floor(Math.random() * palabras.length)].aym;
                if (!opciones.includes(aleatoria)) {
                    opciones.push(aleatoria);
                }
            }

            // Mezclar las opciones 
            opciones.sort(function() { return Math.random() - 0.5 });

            // Crear botones
            for (var i = 0; i < opciones.length; i++) {
                var btn = document.createElement("button");
                btn.className = "opcion-btn";
                btn.innerText = opciones[i];
                btn.onclick = function() { verificar(this.innerText, this); };
                contenedor.appendChild(btn);
            }
        }

        //  VERIFICAR
        function verificar(respuesta, boton) {
            if (respondio) return; 
            respondio = true;

            var esCorrecta = (respuesta === preguntaActual.aym);

            if (esCorrecta) {
                boton.classList.add("correcto");
                boton.innerText = " ¡Correcto!";
                contadorBuenas++;
            } else {
                boton.classList.add("incorrecto");
                boton.innerText = " Incorrecto";
            }
            setTimeout(function() {
                siguientePregunta();
            }, 1000);
        }

        // MOSTRAR RESULTADO FINAL 
        function terminarJuego() {
            document.getElementById("opciones").style.display = "none";
            document.getElementById("pregunta-texto").innerText = "¡Terminaste!";
            document.getElementById("resultado-final").style.display = "block";
            
            var texto = "Acertaste: " + contadorBuenas + " / 10";
            document.getElementById("texto-resultado").innerText = texto;
        }

        // REINICIAR JUEGO 
        function reiniciar() {
            iniciar();
        }
        iniciar();

