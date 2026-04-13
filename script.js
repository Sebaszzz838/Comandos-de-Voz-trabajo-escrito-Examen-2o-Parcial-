(script.js)
const btnStart = document.getElementById('btn-start');
const status = document.getElementById('status');
const transcriptResult = document.getElementById('transcript-result');

// Configuración de Reconocimiento de Voz
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
    alert("Tu navegador no soporta la Web Speech API. Intenta con Chrome o Edge.");
}

const recognition = new SpeechRecognition();
recognition.lang = 'es-MX';
recognition.continuous = true;
recognition.interimResults = false;

// Función para que la web hable
function responder(mensaje) {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(mensaje);
    utterance.lang = 'es-MX';
    synth.speak(utterance);
}

btnStart.addEventListener('click', () => {
    recognition.start();
    status.innerText = "Escuchando...";
    status.style.color = "red";
    responder("Sistema de asistencia activado. ¿En qué puedo ayudarte?");
});

recognition.onresult = (event) => {
    const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
    transcriptResult.innerText = command;

    // Lógica de navegación por comandos
    if (command.includes("servicios")) {
        showSection('servicios');
        responder("Cargando sección de servicios.");
    } 
    else if (command.includes("inicio")) {
        showSection('inicio');
        responder("Regresando al inicio.");
    }
    else if (command.includes("ayuda")) {
        showSection('ayuda');
        responder("Abriendo el panel de ayuda.");
    }
    else if (command.includes("oscuro")) {
        document.body.classList.add('dark-mode');
        responder("Modo oscuro activado.");
    }
    else if (command.includes("claro")) {
        document.body.classList.remove('dark-mode');
        responder("Modo claro activado.");
    }
};

function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

recognition.onerror = () => {
    status.innerText = "Error en reconocimiento";
    status.style.color = "gray";
};