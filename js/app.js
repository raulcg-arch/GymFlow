let esperandoTelefono = false;
const btnHorarios = document.getElementById("btnHorarios");

btnHorarios.addEventListener("click", async () => {

    agregarMensajeUsuario("🕒 Horarios");

    agregarMensajeBot("Espera un momento...");

    const chat = document.getElementById("chat");

    chat.scrollTop = chat.scrollHeight;

    await new Promise(resolve => setTimeout(resolve,1000));

    document.querySelector(".bot:last-child").remove();

    const horarios = await obtenerHorarios();

    agregarMensajeBot("Estos son nuestros horarios:");

    mostrarHorarios(horarios);

    chat.scrollTop = chat.scrollHeight;

});
const btnCostos = document.getElementById("btnCostos");

btnCostos.addEventListener("click", async ()=>{

    agregarMensajeUsuario("💰 Planes y costos");

    agregarMensajeBot("Consultando nuestros planes...");

    await new Promise(resolve=>setTimeout(resolve,800));

    document.querySelector(".bot:last-child").remove();

    const costos = await obtenerCostos();

    agregarMensajeBot("Estos son nuestros planes:");

    mostrarCostos(costos);

});
const btnPromos = document.getElementById("btnPromos");

btnPromos.addEventListener("click", async ()=>{

    agregarMensajeUsuario("🎉 Promociones");

    agregarMensajeBot("Buscando promociones...");

    await new Promise(resolve=>setTimeout(resolve,800));

    document.querySelector(".bot:last-child").remove();

    const promociones = await obtenerPromociones();

    agregarMensajeBot("Estas son nuestras promociones:");

    mostrarPromociones(promociones);

});
const btnMembresia = document.getElementById("btnMembresia");

btnMembresia.addEventListener("click", ()=>{

    esperandoTelefono = true;

    agregarMensajeUsuario("💪 Mi membresía");

    agregarMensajeBot("Escribe el número de teléfono con el que te registraste.");

});
const input = document.getElementById("mensaje");
const btnEnviar = document.getElementById("btnEnviar");

btnEnviar.addEventListener("click", enviarMensaje);

input.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        enviarMensaje();

    }

});

async function enviarMensaje(){

    const mensaje = input.value.trim();

    if(mensaje === "") return;

    agregarMensajeUsuario(mensaje);

    input.value = "";

    // =====================================
    // CONSULTA DE MEMBRESÍA
    // =====================================

    if(esperandoTelefono){

        esperandoTelefono = false;

        // Mostrar animación
        mostrarLoader();

        // Consultar API mientras se muestra el loader
        const cliente = await obtenerCliente(mensaje);

        // Esperar un poquito para que se vea la animación
        await new Promise(resolve => setTimeout(resolve,1200));

        // Ocultar loader
        ocultarLoader();

        // Mostrar resultado
        if(cliente.encontrado){

            mostrarMembresia(cliente);

        }else{

            agregarMensajeBot("❌ No encontramos una membresía asociada a ese número.");

        }

        return;

    }

    // =====================================
    // MENSAJE POR DEFECTO
    // =====================================

    agregarMensajeBot("Todavía estoy aprendiendo 😊");

}