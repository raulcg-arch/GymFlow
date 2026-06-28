// ======================================
// MOSTRAR TARJETAS DE HORARIOS
// ======================================

function mostrarHorarios(horarios){

    const chat = document.getElementById("chat");

    horarios.forEach(horario=>{

        chat.innerHTML += `

            <div class="tarjeta">

                <h3>${horario.Clase}</h3>

                <p>📅 ${horario.Día}</p>

                <p>🕒 ${horario.Hora}</p>

                <p>👤 ${horario.Instructor}</p>

            </div>

        `;

    });

    // Baja automáticamente al último mensaje
    chat.scrollTop = chat.scrollHeight;

}

// ======================================
// MOSTRAR COSTOS
// ======================================

function mostrarCostos(costos){

    const chat = document.getElementById("chat");

    costos.forEach(costo=>{

        chat.innerHTML += `

        <div class="tarjeta">

            <h3>💰 ${costo.Plan}</h3>

            <p>Precio: $${costo.Precio}</p>

            <p>Duración: ${costo.Duración}</p>

        </div>

        `;

    });

    chat.scrollTop = chat.scrollHeight;

}
// ======================================
// MOSTRAR PROMOCIONES
// ======================================

function mostrarPromociones(promos){

    const chat = document.getElementById("chat");

    promos.forEach(promo=>{

        chat.innerHTML += `

        <div class="tarjeta">

            <h3>🎉 ${promo.Título}</h3>

            <p>${promo.Descripción}</p>

        </div>

        `;

    });

    chat.scrollTop = chat.scrollHeight;

}
// ======================================
// MENSAJE DEL BOT
// ======================================

function agregarMensajeBot(texto){

    const chat = document.getElementById("chat");

    chat.innerHTML += `

        <div class="mensaje bot">

            🤖 ${texto}

        </div>

    `;

    chat.scrollTop = chat.scrollHeight;

}


// ======================================
// MENSAJE DEL USUARIO
// ======================================

function agregarMensajeUsuario(texto){

    const chat = document.getElementById("chat");

    chat.innerHTML += `

        <div class="mensaje usuario">

            👤 ${texto}

        </div>

    `;

    chat.scrollTop = chat.scrollHeight;

}
// ======================================
// MOSTRAR MEMBRESÍA
// ======================================

function mostrarMembresia(cliente){

    const chat = document.getElementById("chat");

    const colorEstado =
        cliente.estado.toLowerCase()=="activa"
        ? "#57F287"
        : "#FF6B6B";

    chat.innerHTML += `

        <div class="tarjeta membresia">

            <div class="badge">

                ⭐ PREMIUM MEMBER

            </div>

            <h2>

                👤 ${cliente.nombre}

            </h2>

            <p>

                <strong>Membresía:</strong>

                ${cliente.membresia}

            </p>

            <p>

                <strong>Estado:</strong>

                <span style="color:${colorEstado}">

                    ● ${cliente.estado}

                </span>

            </p>

            <p>

                <strong>Vence:</strong>

                ${cliente.vence}

            </p>

        </div>

    `;

    chat.scrollTop = chat.scrollHeight;

}
// =====================================
// MOSTRAR LOADER
// =====================================

function mostrarLoader(){

    const chat = document.getElementById("chat");

    chat.innerHTML += `

        <div class="loader" id="loader">

            <span></span>

            <span></span>

            <span></span>

        </div>

    `;

    chat.scrollTop = chat.scrollHeight;

}



// =====================================
// OCULTAR LOADER
// =====================================

function ocultarLoader(){

    const loader = document.getElementById("loader");

    if(loader){

        loader.remove();

    }

}