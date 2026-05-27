// 1. Reemplaza ESTO con la clave que copiaste de tu panel de apifootball.com
const API_KEY = '283a264f6d7281890eafa2a764d202c8393c3691954265e3ac72eeffdd27d3db'; 

// Función para obtener la fecha de hoy en formato YYYY-MM-DD
const hoy = new Date().toISOString().split('T')[0];

// Construimos la URL con los parámetros que exige la API
const url = `https://apiv3.apifootball.com/?action=get_events&from=${hoy}&to=${hoy}&APIkey=${API_KEY}`;

async function probarConexion() {
    try {
        console.log(' Conectando directamente con apifootball.com...');
        
        const respuesta = await fetch(url);
        
        // Si el servidor responde con 403, saltará directo al bloque catch de abajo
        if (!respuesta.ok) {
            throw new Error(`Código de estado HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        // Esta API a veces devuelve el error dentro del JSON en vez de romper la petición
        if (datos.error) {
            console.log('\n La API recibió la petición pero denegó el acceso:');
            console.log(` Mensaje del servidor: "${datos.message}"`);
            return;
        }

        console.clear();
        console.log('==================================================');
        console.log(` PARTIDOS DE HOY (${hoy}) ⚽`);
        console.log('==================================================\n');

        if (!Array.isArray(datos) || datos.length === 0) {
            console.log('No hay partidos programados para hoy (o estás en el plan gratis con ligas limitadas).');
            return;
        }

        // Mostramos los primeros 10 partidos que vengan en la lista
        datos.slice(0, 20).forEach((partido, indice) => {
            console.log(`${indice + 1}. [${partido.league_name} - ${partido.country_name}]`);
            console.log(`${partido.match_hometeam_name} vs ${partido.match_awayteam_name}`);
            console.log(`Hora: ${partido.match_time} | Estado: ${partido.match_status}`);
            console.log('--------------------------------------------------');
        });

    } catch (error) {
        console.log('\nError al intentar conectar:');
        console.log(`${error.message}`);
        
        if (error.message.includes('403')) {
            console.log('\nTip de ayuda: El 403 significa que la API Key es inválida o tu cuenta aún no está verificada por correo.');
        }
    }
}

probarConexion();