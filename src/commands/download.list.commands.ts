import * as downloadFunctions from './download.functions.commands.js'

const downloadCommands = {
    play: {
        guide: `Ex: *{$p}play* musica - Descarga una canción de Youtube y la envía como audio.\n`,
        msgs: {
            wait: "[ESPERA] 🎧 Tu música se está descargando y procesando.\n\n"+
            "*Título*: {$1}\n"+
            "*Duración*: {$2}",
            error_limit: "El vídeo debe tener un máximo de *20 minutos*",
            error_live: "Este vídeo no puede ser convertido en audio, no se aceptan transmisiones en vivo.",
            error_not_found: "No se encontró ningún audio"
        },
        function: downloadFunctions.playCommand
    },
    yt: {
        guide: `Ex: *{$p}yt* titulo - Descarga un video de Youtube con el título ingresado.\n`,
        msgs: {
            wait: "[ESPERA] 🎥 Tu video se está descargando y procesando.\n\n"+
            "*Título*: {$1}\n"+
            "*Duración*: {$2}",
            error_limit: "El vídeo debe tener un máximo de *20 minutos*",
            error_live: "Hubo un error de descarga, el bot no acepta descargas de transmisiones en vivo.",
            error_not_found: "No se encontró ningún video"
        },
        function: downloadFunctions.ytCommand
    },
    fb: {
        guide: `Ex: *{$p}fb* enlace - Descarga un video de Facebook por el enlace ingresado.\n`,
        msgs: {
            wait: "[ESPERA] 🎬 Tu contenido se está descargando y procesando.\n\n"+
            "*Título*: {$1}\n"+
            "*Duración*: {$2}",
            error_limit: "El vídeo debe tener un máximo de *20 minutos*"
        },
        function: downloadFunctions.fbCommand
    },
    ig: {
        guide: `Ex: *{$p}ig* enlace - Descarga videos/fotos de Instagram por el enlace ingresado.\n`,
        msgs: {
            wait: "[ESPERA] 🎬 Tu contenido se está descargando y procesando.\n\n"+
            "*Autor*: {$1} (@{$2})\n"+
            "*Descripción*: {$3}\n"+
            "*Likes*: {$4}",
        },
        function: downloadFunctions.igCommand
    },
    x: {
        guide: `Ex: *{$p}x* enlace - Descarga un video/imagen de X por el enlace ingresado.\n`,
        msgs: {
            wait: "[ESPERA] 🎬 Tu contenido se está descargando y procesando.\n\n"+
            "*Publicación*: {$1}",
            error_not_found: 'No se encontró ningún contenido, verifica el enlace'
        },
        function: downloadFunctions.xCommand
    },
    tk: {
        guide: `Ex: *{$p}tk* enlace - Descarga un video de Tiktok por el enlace ingresado.\n`,
        msgs: {
            wait: "[ESPERA] 🎬 Tu contenido se está descargando y procesando.\n\n"+
            "*Perfil*: @{$1}\n"+
            "*Descripción*: {$2}",
            error_not_found: 'No se encontró ningún contenido, verifica el enlace'
        },
        function: downloadFunctions.tkCommand
    },
    img: {
        guide: `Ex: *{$p}img* tema - Envía una imagen con el tema que busques.\n`,
        msgs: {
            error: 'No fue posible obtener ninguna imagen, intenta de nuevo con otra búsqueda.',
        },
        function: downloadFunctions.imgCommand
    }
}

export default downloadCommands