const urls = [
    'https://shickat.online',
    'https://shickat.blog',
    'https://wikishickat.pages.dev/',
    'https://shickat20920.pages.dev',
    'https://shickatblog.pages.dev/',
    'https://shickat.netlify.app/',
    'https://769f70c6.shickat20920.pages.dev',
    'https://e65b91e6.wikishickat.pages.dev',
    'https://81512b32.shickatblog.pages.dev'
];

const timeout = 5000; // 5 segundos de timeout

// Función para verificar disponibilidad de una URL
async function checkURL(url) {
    try {
        const response = await Promise.race([
            fetch(url, { 
                method: 'HEAD',
                mode: 'no-cors',
                cache: 'no-store',
                credentials: 'omit'
            }),
            new Promise((_, reject) => 
                setTimeout(() => reject(new Error('Timeout')), timeout)
            )
        ]);
        return true;
    } catch (error) {
        return false;
    }
}

const card = document.querySelector('.card');
const title = document.getElementById('access-title');
const message = document.getElementById('status');

async function findAvailableURL() {
    card.classList.add('searching');
    for (const [index, url] of urls.entries()) {
        message.textContent = `Comprobando servidor ${index + 1} de ${urls.length}`;
        if (await checkURL(url)) {
            card.classList.add('ready');
            title.textContent = 'Conexión encontrada';
            message.textContent = 'Redirigiendo…';
            setTimeout(() => {
                window.location.href = url;
            }, 500);
            return;
        }
    }

    document.querySelector('.loading-bar').hidden = true;
    title.textContent = 'No hay servidores disponibles';
    message.textContent = 'Puedes probar estos enlaces manualmente.';
    setTimeout(showAvailableServers, 3000);
}

function showAvailableServers() {
    const serverList = document.createElement('nav');
    serverList.className = 'servers';
    serverList.setAttribute('aria-label', 'Servidores alternativos');
    for (const url of urls) {
        const link = document.createElement('a');
        link.href = url;
        link.textContent = new URL(url).hostname;
        serverList.appendChild(link);
    }
    card.appendChild(serverList);
}

findAvailableURL();

// Al volver desde el historial, descartar el estado de la búsqueda anterior.
window.addEventListener('pageshow', event => {
    if (event.persisted) window.location.reload();
});
