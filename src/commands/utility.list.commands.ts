import * as utilityFunctions from './utility.functions.commands.js'

const utilityCommands = {
    ouvir: {
        guide: `Ex: Responde a un audio con *{$p}ouvir* para transformarlo en texto.\n`,
        msgs: {
            error_audio_limit: "Hubo un error en la transcripción, el audio supera los *1m30s*",
            reply: "🔤 *Transcripción de audio*\n\n"+
            "*Texto*: {$1}"
        },
        function: utilityFunctions.ouvirCommand
    },
    qualmusica: {
        guide: `Ex: Envía/responde a un audio/video con *{$p}qualmusica* - Busca la canción que suena en el audio/video.\n\n`+
        `*Obs*: Este comando funciona solo con *AUDIO/VIDEO*.\n`,
        msgs: {
            error_message: "Hubo un error al obtener los datos del mensaje.",
            wait: "⏳ En curso, estoy buscando tu canción.",
            reply: "💿 *Reconocimiento de música*\n\n"+
            "*Título*: {$1}\n"+
            "*Productora*: {$2}\n"+
            "*Duración*: {$3}\n"+
            "*Lanzamiento*: {$4}\n"+
            "*Álbum*: {$5}\n"+
            "*Artistas*: {$6}\n",
            error_not_found: 'No se encontró ninguna canción compatible'
        },
        function: utilityFunctions.qualmusicaCommand
    },
    steamverde: {
        guide: `Ex: *{$p}steamverde GTA* - Muestra las descargas disponibles del juego GTA.\n`,
        msgs: {
            reply_title: '🏴‍☠️ *STEAM VERDE*\n\n',
            reply_item: '*{$1}*\n'+
            '- *Enviado por*: {$2}\n'+
            '- *Fecha de envío*: {$3}\n'+
            '{$4}'+
            '- *Tamaño*: {$5}\n\n',
            link_torrent: '- *Torrent*: {$1}\n',
            link_direct: '- *Enlace directo*: {$1}\n',
            error_not_found: 'No se encontró ningún juego, intenta buscar de nuevo con otros términos.'
        },
        function: utilityFunctions.steamverdeCommand
    },
    animes:{
        guide: `Ex: *{$p}animes* - Muestra los últimos lanzamientos de episodios de anime.\n`,
        msgs: {
            reply_title: '🇯🇵 *Lanzamiento de animes*\n\n',
            reply_item: '*{$1}*\n'+
            '- *Episodio*: {$2} \n'+
            '- *Enlace*: {$3} \n\n'
        },
        function: utilityFunctions.animesCommand
    },
    mangas:{
        guide: `Ex: *{$p}mangas* - Muestra los últimos lanzamientos de capítulos de manga.\n`,
        msgs: {
            reply_title: '🇯🇵 *Lanzamiento de mangas*\n\n',
            reply_item: '*{$1}*\n'+
            '- *Capítulo*: {$2} \n'+
            '- *Enlace*: {$3} \n\n',
        },
        function: utilityFunctions.mangasCommand
    },
    brasileirao:{
        guide: `Ex: *{$p}brasileirao* - Muestra la tabla y la jornada actual del Brasileirão Serie A.\n`+
        `Ex: *{$p}brasileirao* B - Muestra la tabla y la jornada actual del Brasileirão Serie B.\n`,
        msgs: {
            error: '[❗] La serie ingresada no es compatible, actualmente solo se admiten A y B.',
            error_rounds_not_found: 'No se encontraron jornadas para este campeonato',
            reply_title: '⚽ *Brasileirão serie {$1}*\n\n',
            reply_table_title: '🗒️ *Tabla*:\n\n',
            reply_table_item: '- {$1}° {$2} - P:{$3} J:{$4} V:{$5}\n',
            reply_round_title: '\n📆 *Jornada Actual*:\n\n',
            reply_match_item:'- Partido: {$1} x {$2}\n'+
            '- Fecha: {$3}\n'+
            '- Lugar: {$4}\n'+
            '- Resultado: {$5}\n\n'
        },
        function: utilityFunctions.brasileiraoCommand
    },
    encurtar: {
        guide: `Ex: *{$p}encurtar* enlace - Acorta el enlace ingresado.\n`,
        msgs: {
            reply: "✂️ *Acortador de enlaces*\n\n"+
            "*Enlace*: {$1}\n",
            error: "No fue posible acortar este enlace, intenta de nuevo con otro."
        },
        function: utilityFunctions.encurtarCommand
    },
    upimg: {
        guide: `Ex: Envía/responde a una *imagen* con *{$p}upimg* - Sube la imagen y devuelve el enlace.\n`,
        msgs: {
            reply: "🖼️ *Subida de imagen*\n\n"+
            "*Enlace*: {$1}\n"
        },
        function: utilityFunctions.upimgCommand
    },
    filmes: {
        guide: `Ex: *{$p}filmes* - Muestra las tendencias actuales de películas.\n`,
        msgs: {
            reply: "🎬 *Tendencias de películas*\n\n"+
            "{$1}\n"
        },
        function: utilityFunctions.filmesCommand
    },
    series: {
        guide: `Ex: *{$p}series* - Muestra las tendencias actuales de series.\n`,
        msgs: {
            reply: "📺 *Tendencias de series*\n\n"+
            "{$1}\n"
        },
        function: utilityFunctions.seriesCommand
    },
    tabela: {
        guide: `Ex: *{$p}tabela* - Muestra la tabla de caracteres para creación de nicks.\n`,
        msgs: {
            reply: "🔠 *Tabla de caracteres*\n\n"+
            "{$1}"
        },
        function: utilityFunctions.tabelaCommand
    },
    rbg: {
        guide: `Ex: Envía/responde a una *imagen* con *{$p}rbg* - Quita el fondo de la imagen.\n`,
        msgs: {
            error_message: "Hubo un error al obtener los datos del mensaje.",
            error_only_image: "Este comando solo funciona con *IMÁGENES*.",
            wait: "[ESPERA] 📸 Se está eliminando el fondo de la imagen.",
        },
        function: utilityFunctions.rbgCommand
    },
    audio: {
        guide: 'Ex: Envía/responde a un video con *{$p}audio* - Extrae el audio del video y lo envía.\n',
        msgs: {
            error_message: "Hubo un error al obtener los datos del mensaje.",
            error_only_video: 'Este comando funciona solo con *VÍDEOS*.'
        },
        function: utilityFunctions.audioCommand
    },
    efeitoaudio: {
        guide: `Responde a un audio con uno de estos comandos:\n\n`+
        `Ex: *{$p}efeitoaudio* grave - Hace el audio más grave y lento\n\n`+
        `Ex: *{$p}efeitoaudio* agudo - Hace el audio más agudo y rápido\n\n`+
        `Ex: *{$p}efeitoaudio* estourar - Distorsiona el audio\n\n`+
        `Ex: *{$p}efeitoaudio* volume  - Aumenta el volumen 4 veces\n\n`+
        `Ex: *{$p}efeitoaudio* x2 - Acelera el audio 2 veces\n\n`+
        `Ex: *{$p}efeitoaudio* reverso - Revierte el audio\n\n`+
        `*Obs*: Este comando funciona solo con *AUDIOS*.\n`,
        msgs: {
            error: "[❗] Hubo un error en la conversión de audio"
        },
        function: utilityFunctions.efeitoaudioCommand
    },
    traduz: {
        guide: `Ex: *{$p}traduz* es texto - Traduce el texto ingresado al *Español*.\n\n`+
        `Ex: *{$p}traduz* en texto - Traduce el texto ingresado al *Inglés*.\n\n`+
        `Ex: Responde a un *texto* con *{$p}traduz* es - Traduce el texto respondido al *Español*.\n\n`+
        `Ex: Responde a un *texto* con *{$p}traduz* en - Traduce el texto respondido al *Inglés*.\n\n`+
        `Idiomas soportados: \n`+
        `- 🇧🇷 Portugués (pt)\n`+
        `- 🇺🇸 Inglés (en)\n`+
        `- 🇯🇵 Japonés (ja)\n`+
        `- 🇮🇹 Italiano (it)\n`+
        `- 🇪🇸 Español (es)\n`+
        `- 🇷🇺 Ruso (ru)\n`+
        `- 🇰🇷 Coreano (ko)\n`,
        msgs: {
            error: "Sin datos del idioma o idioma no soportado. Actualmente soportamos:\n\n"+
            `- 🇧🇷 Portugués - {$p}traduz pt\n`+
            `- 🇺🇸 Inglés - {$p}traduz en\n`+
            `- 🇯🇵 Japonés - {$p}traduz ja\n`+
            `- 🇮🇹 Italiano - {$p}traduz it\n`+
            `- 🇪🇸 Español - {$p}traduz es\n`+
            `- 🇷🇺 Ruso - {$p}traduz ru\n`+
            `- 🇰🇷 Coreano - {$p}traduz ko\n`,
            reply: "🔠 *Traducción* 🔠:\n\n"+
            "*Texto*: {$1}\n"+
            "*Traducción*: {$2}"
        },
        function: utilityFunctions.traduzCommand
    },
    voz: {
        guide: `Ex: *{$p}voz* es texto - Envía un audio con el texto ingresado con la voz de Google en Español.\n\n`+
        `Ex: Responde a un texto con *{$p}voz* es - Envía un audio con el texto respondido con la voz de Google en Español.\n\n`+
        `Idiomas soportados: \n`+
        `- 🇧🇷 Portugués (pt)\n`+
        `- 🇺🇸 Inglés (en)\n`+
        `- 🇯🇵 Japonés (jp)\n`+
        `- 🇮🇹 Italiano (it)\n`+
        `- 🇪🇸 Español (es)\n`+
        `- 🇷🇺 Ruso (ru)\n`+
        `- 🇰🇷 Coreano (ko)\n`+
        `- 🇸🇪 Sueco (sv)\n`,
        msgs: {
            error_text: 'El texto para transformar en audio está vacío.',
            error_text_long: 'El texto es muy largo, hay un límite de 500 caracteres.',
            error_not_supported: "El idioma elegido no es compatible. Actualmente soportamos:\n\n"+
            `- 🇧🇷 Portugués - {$p}voz pt\n`+
            `- 🇺🇸 Inglés - {$p}voz en\n`+
            `- 🇯🇵 Japonés - {$p}voz ja\n`+
            `- 🇮🇹 Italiano - {$p}voz it\n`+
            `- 🇪🇸 Español - {$p}voz es\n`+
            `- 🇷🇺 Ruso - {$p}voz ru\n`+
            `- 🇰🇷 Coreano - {$p}voz ko\n`+
            `- 🇸🇪 Sueco - {$p}voz sv\n`
        },
        function: utilityFunctions.vozCommand
    },
    letra: {
        guide: `Ex: *{$p}letra* nombre-cancion - Muestra la letra de la canción que ingresaste.\n`,
        msgs: {
            reply: "🎼 *Letra de canción*\n\n"+
            "*Canción*: {$1}\n"+
            "*Artista*: {$2}\n"+
            "*Letra*:\n"+
            "{$3}",
            error_not_found: 'No se encontró la letra de esta canción'
        },
        function: utilityFunctions.letraCommand
    },
    noticias: {
        guide: `Ex: *{$p}noticias* - Muestra las noticias actuales.\n`,
        msgs: {
            reply_title: "🗞️ *Últimas noticias*\n\n",
            reply_item: "*{$1}*\n"+
            "- *Publicado por*: {$2} hace {$3}\n"+
            "- *Enlace*: {$4}\n\n"
        },
        function: utilityFunctions.noticiasCommand
    },
    calc: {
        guide: `Ex: *{$p}calc* 8x8 - Muestra el resultado del cálculo.\n\n`+
        `Ex: *{$p}calc* 1mm en 1km - Muestra el resultado de la conversión de medidas.\n`,
        msgs: {
            reply: "🧮 *Calculadora*\n\n"+
            "*Resultado*: {$1}",
            error_invalid_result: 'El cálculo no pudo realizarse porque dio un valor inválido, verifica que no hayas ingresado caracteres inválidos.'
        },
        function: utilityFunctions.calcCommand
    },
    pesquisa: {
        guide: `Ex: *{$p}pesquisa* tema - Realiza una búsqueda con el tema que ingreses.\n`,
        msgs: {
            reply_title: "🔎 *Búsqueda*\n\n"+
            "*Buscaste*: {$1}\n\n",
            reply_item: "*{$1}*\n"+
            "- *Enlace*: {$2}\n\n",
            error_not_found: "No se encontraron resultados para esta búsqueda"
        },
        function: utilityFunctions.pesquisaCommand
    },
    wiki: {
        guide: `Ex: *{$p}wiki* tema - Realiza una búsqueda rápida en internet.\n`,
        msgs: {
            reply_title: "🔎 *Wikipedia/Búsqueda*\n\n"+
            "*Buscaste*: {$1}\n\n",
            reply_item: "*{$1}*\n"+
            "- *Enlace*: {$2}\n\n",
            error_not_found: "No se encontraron resultados para esta búsqueda"
        },
        function: utilityFunctions.wikiCommand
    },
    moeda: {
        guide: `Ex: *{$p}moeda* real 20 - Convierte 20 reales a otras monedas\n`+
        `Ex: *{$p}moeda* dolar 20 - Convierte 20 dólares a otras monedas.\n`+
        `Ex: *{$p}moeda* euro 20 - Convierte 20 euros a otras monedas.\n`,
        msgs: {
            reply_title: "💵 *Conversión de moneda*\n\n"+
            "*Tipo de moneda*: {$1}\n"+
            "*Valor*: {$2}\n\n",
            reply_item: "- *Conversión*: {$1}\n"+
            "- *Valor convertido*: *{$2}* {$3}\n"+
            "- *Última actualización*: {$4}\n\n",
            error_invalid_value: "El valor ingresado no es un número válido"
        },
        function: utilityFunctions.moedaCommand
    },
    clima: {
        guide: `Ex: *{$p}clima* Madrid - Muestra el clima actual y de los próximos días para Madrid.\n`,
        msgs: {
            reply: "☀️ *Clima actual*\n\n"+
            '*Lugar elegido*: {$1}\n\n'+
            "- *Nombre*: {$2}\n"+
            "- *Estado*: {$3}\n"+
            "- *País*: {$4}\n"+
            "- *Horario actual*: {$5}\n"+
            "- *Temperatura actual*: {$6}\n"+
            "- *Sensación térmica*: {$7}\n"+
            "- *Condición*: {$8}\n"+
            "- *Vento*: {$9}\n"+
            "- *Humedad*: {$10}\n"+
            "- *Nubes*: {$11}\n\n",
            reply_forecast: "🗓️ Previsión *{$1}*\n"+
            "- *Máx*: {$2}\n"+
            "- *Mín*: {$3}\n"+
            "- *Condición*: {$4}\n"+
            "- *Vento máximo*: {$5}\n"+
            "- *¿Lluvia?* {$6} de probabilidad\n"+
            "- *¿Nieve?* {$7} de probabilidad\n"+
            "- *Nivel UV*: {$8}\n\n"
        },
        function: utilityFunctions.climaCommand
    },
    ddd: {
        guide: `Ex: *{$p}ddd* 21 - Muestra a qué estado y región pertenece el DDD 21.\n\n`+
        `Ex: Responde con *{$p}ddd* - Muestra a qué estado y región pertenece el miembro respondido.\n`,
        msgs: {
            error: "Este comando solo se acepta con números brasileños.",
            reply: "📱 *Información del DDD*\n\n"+
            "*Estado*: {$1}\n"+ 
            "*Región*: {$2}\n",
            error_not_found: 'No se encontró ningún resultado para ese DDD'
        },
        function: utilityFunctions.dddCommand
    },
    qualanime: {
        guide: `Ex: Envía/responde a una imagen con *{$p}qualanime* - Busca el anime por la imagen.\n\n`+
        `*Obs*: Este comando funciona solo con *IMÁGENES* y debe ser una *ESCENA VÁLIDA DE ANIME*, *NO* pudiendo ser imágenes de *baja calidad*, *fondos de pantalla*, *imágenes editadas/recortadas*.\n`,
        msgs: {
            wait: "⏳ Estoy procesando la imagen y buscando el anime.",
            error_similarity: "El nivel de similitud es muy bajo, asegúrate de enviar una escena VÁLIDA de anime (No funciona con imágenes no oficiales, fondos de pantalla o imágenes recortadas y/o de baja calidad).",
            error_message: "Hubo un error al obtener los datos del mensaje",
            reply: "🔎 *Reconocimiento de anime*\n\n"+
            "*Título*: {$1}\n"+
            "*Episodio*: {$2}\n"+
            "*Tiempo de la escena*: {$3} - {$4}\n"+
            "*Similitud*: {$5}%\n"+
            "*Vista previa*: {$6}",
            error_not_found: 'No se encontró ningún anime compatible'
        },
        function: utilityFunctions.qualanimeCommand
    }
}

export default utilityCommands