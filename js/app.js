const btnHorarios = document.getElementById("btnHorarios");

btnHorarios.addEventListener("click", async () => {

    console.log("Consultando API...");

    const respuesta = await fetch("https://script.google.com/macros/s/AKfycbymeEgAM8T-WUbUV1ep5PriBRZwyURAMQBBKaFsYlKZ3HUq_Torh7VAM4bTE40T3nij5g/exec?action=horarios");

    console.log(respuesta);

    const datos = await respuesta.text();

    console.log(datos);

});