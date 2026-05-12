document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formularioSatisfacción');
    const contenedorErrores = document.getElementById('contenedorErrores');
    const contenedorResultado = document.getElementById('contenedorResultado');
    const sumaPesosDisplay = document.getElementById('sumaPesosActual');

    
    for(let i = 1; i <= 5; i++) {
        document.getElementById(`peso${i}`).addEventListener('input', actualizarSumaPesosVisual);
    }

    function actualizarSumaPesosVisual() {
        let suma = 0;
        for(let i = 1; i <= 5; i++) {
            const valor = parseFloat(document.getElementById(`peso${i}`).value) || 0;
            suma += valor;
        }
        sumaPesosDisplay.textContent = suma + '%';
    }

    formulario.addEventListener('submit', function(evento) {
        evento.preventDefault();

        contenedorErrores.innerHTML = '';
        contenedorErrores.classList.add('oculto');
        contenedorResultado.classList.add('oculto');
        
        let errores = [];
        let datosAspectos = [];
        let sumaPesos = 0;

    
        const nombre = document.getElementById('nombre').value.trim();
        const sucursalVisitada = document.getElementById('sucursalVisitada').value.trim();

        if (nombre === '') errores.push('El nombre del cliente es obligatorio.');
        if (sucursalVisitada === '') errores.push('La sucursal visitada es obligatoria.');

    
        for (let i = 1; i <= 5; i++) {
            const puntajeInput = document.getElementById(`puntaje${i}`).value;
            const pesoInput = document.getElementById(`peso${i}`).value;

            const puntaje = parseFloat(puntajeInput);
            const peso = parseFloat(pesoInput);

            if (isNaN(puntaje) || puntaje < 1 || puntaje > 5) {
                errores.push(`El puntaje del aspecto ${i} debe estar entre 1 y 5.`);
            }


            if (isNaN(peso) || peso < 0 || peso > 100) {
                errores.push(`El peso del aspecto ${i} debe estar entre 0 y 100.`);
            } else {
                sumaPesos += peso;
            }

           
            if (!isNaN(puntaje) && !isNaN(peso)) {
                datosAspectos.push({ puntaje, peso });
            }
        }


        if (sumaPesos !== 100) {
            errores.push(`Los pesos deben sumar 100% (actual: ${sumaPesos}%).`);
        }

        if (errores.length > 0) {
            mostrarErrores(errores);
        } else {
            calcularYMostrarResultado(nombre, datosAspectos);
        }
    });

    function mostrarErrores(listaErrores) {
        const titulo = document.createElement('strong');
        titulo.textContent = 'Corrige los siguientes errores:';
        
        const ul = document.createElement('ul');
        listaErrores.forEach(error => {
            const li = document.createElement('li');
            li.textContent = error;
            ul.appendChild(li);
        });

        contenedorErrores.appendChild(titulo);
        contenedorErrores.appendChild(ul);
        contenedorErrores.classList.remove('oculto');
    }

    function calcularYMostrarResultado(nombre, aspectos) {

        let satisfaccionFinal = 0;
        aspectos.forEach(aspecto => {
            satisfaccionFinal += (aspecto.puntaje * aspecto.peso) / 100;
        });

        satisfaccionFinal = satisfaccionFinal.toFixed(2);
    
        const satisfaccionNum = parseFloat(satisfaccionFinal);
        let categoria = '';
        let claseColor = '';

        if (satisfaccionNum >= 4.5 && satisfaccionNum <= 5.0) {
            categoria = 'Cliente Promotor';
            claseColor = 'bg-Cliente-Promotor';
        } else if (satisfaccionNum >= 3.5 && satisfaccionNum <= 4.49) {
            categoria = 'Cliente Satisfecho';
            claseColor = 'bg-Cliente-Satisfecho';
        } else if (satisfaccionNum >= 2.5 && satisfaccionNum <= 3.49) {
            categoria = 'Cliente Neutral';
            claseColor = 'bg-Cliente-Neutral';
        } else {
            categoria = 'Cliente Detractor';
            claseColor = 'bg-Cliente-Detractor';
        }

        document.getElementById('resultadoNombre').textContent = `Satisfacción de: ${nombre}`;
        document.getElementById('resultadoSatisfaccion').textContent = satisfaccionFinal;
        document.getElementById('resultadoCategoria').textContent = categoria;

        contenedorResultado.className = ''; 
        contenedorResultado.classList.add(claseColor);

        contenedorResultado.classList.remove('oculto');
    }
});