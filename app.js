// 1. Pon tu API Key aquí
const API_KEY = '283a264f6d7281890eafa2a764d202c8393c3691954265e3ac72eeffdd27d3db'; 

const hoy = new Date().toISOString().split('T')[0];
const url = `https://apiv3.apifootball.com/?action=get_events&from=${hoy}&to=${hoy}&APIkey=${API_KEY}`;

// Variables para almacenar los datos globalmente
let partidosGlobales = [];

// Mostrar la fecha en el header
document.getElementById('fecha-actual').innerText = new Date().toLocaleDateString('es-CL', {
    weekday: 'long', day: 'numeric', month: 'long'
});

// FUNCIÓN PRINCIPAL: Conecta a la API y guarda los datos
async function cargarDatos() {
    const loadingIndicator = document.getElementById('loading');
    const contenedor = document.getElementById('contenedor-partidos');

    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
        
        const datos = await respuesta.json();
        loadingIndicator.classList.add('hidden');

        if (datos.error) {
            contenedor.innerHTML = `<p class="text-red-400 text-center col-span-full">❌ Error de la API: ${datos.message}</p>`;
            return;
        }

        // Guardamos los partidos en nuestra variable global
        partidosGlobales = Array.isArray(datos) ? datos : [];
        
        // Renderizamos todos los partidos por primera vez
        renderizarPartidos(partidosGlobales);

    } catch (error) {
        loadingIndicator.classList.add('hidden');
        contenedor.innerHTML = `<p class="text-red-400 text-center col-span-full">🚨 Error: ${error.message}</p>`;
    }
}

// FUNCIÓN DE PINTADO: Se encarga de dibujar las tarjetas que reciba
function renderizarPartidos(listaDePartidos) {
    const contenedor = document.getElementById('contenedor-partidos');
    contenedor.innerHTML = ''; // Limpiar lo anterior

    if (listaDePartidos.length === 0) {
        contenedor.innerHTML = `
            <div class="col-span-full text-center p-8 bg-slate-800 rounded-xl border border-slate-700">
                <p class="text-slate-400">No se encontraron partidos que coincidan con la búsqueda.</p>
            </div>
        `;
        return;
    }

    listaDePartidos.forEach(partido => {
        let estadoBadge = '';
        if (partido.match_status === 'Finished') {
            estadoBadge = `<span class="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">Finalizado</span>`;
        } else if (partido.match_status === 'Live') {
            estadoBadge = `<span class="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded animate-pulse font-bold">EN VIVO</span>`;
        } else {
            estadoBadge = `<span class="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded">Prog: ${partido.match_time}</span>`;
        }

        const tarjetaHtml = `
            <div class="bg-slate-800 border border-slate-700/60 rounded-xl p-5 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between">
                <div>
                    <div class="flex justify-between items-start gap-2 mb-4">
                        <div class="overflow-hidden">
                            <p class="text-xs font-semibold text-emerald-400 truncate uppercase tracking-wider">${partido.league_name}</p>
                            <p class="text-[10px] text-slate-400 truncate">${partido.country_name}</p>
                        </div>
                        ${estadoBadge}
                    </div>
                    <div class="space-y-3 my-4">
                        <div class="flex justify-between items-center">
                            <span class="font-medium text-slate-200 truncate pr-4">${partido.match_hometeam_name}</span>
                            <span class="font-bold text-lg text-white bg-slate-900/50 px-2.5 py-0.5 rounded border border-slate-700/40">${partido.match_hometeam_score || '0'}</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="font-medium text-slate-200 truncate pr-4">${partido.match_awayteam_name}</span>
                            <span class="font-bold text-lg text-white bg-slate-900/50 px-2.5 py-0.5 rounded border border-slate-700/40">${partido.match_awayteam_score || '0'}</span>
                        </div>
                    </div>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-700/50">
                    <button class="w-full bg-slate-700/50 hover:bg-emerald-600 hover:text-white text-slate-300 text-xs font-semibold py-2 px-4 rounded-lg transition-colors duration-200 cursor-pointer">
                        Ver Análisis Estadístico
                    </button>
                </div>
            </div>
        `;
        contenedor.innerHTML += tarjetaHtml;
    });
}

// ESCUCHADOR DEL BUSCADOR: Filtra la lista global en tiempo real
document.getElementById('buscador').addEventListener('input', (evento) => {
    const textoBusqueda = evento.target.value.toLowerCase();

    // Filtramos si el nombre de la liga o el país contienen lo que escribió el usuario
    const partidosFiltrados = partidosGlobales.filter(partido => {
        const liga = partido.league_name.toLowerCase();
        const pais = partido.country_name.toLowerCase();
        return liga.includes(textoBusqueda) || pais.includes(textoBusqueda);
    });

    // Volvemos a pintar las tarjetas pero solo con los filtrados
    renderizarPartidos(partidosFiltrados);
});

// Inicializar la carga al abrir la página
cargarDatos();