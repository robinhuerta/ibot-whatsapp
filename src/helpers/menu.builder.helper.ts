import { Bot } from "../interfaces/bot.interface.js"

// MENU PRINCIPAL
export const mainMenu  = (botInfo : Bot)=> { 
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━ ✦ 🔎 *MENÚ PRINCIPAL* ✦
*|*► *${prefix}menu* 0   ❓ Información
*|*► *${prefix}menu* 1   🖼️ Stickers
*|*► *${prefix}menu* 2   ⚒️ Utilidades
*|*► *${prefix}menu* 3   📥 Descargas
*|*► *${prefix}menu* 4   🧩 Variados
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU PRINCIPAL (GRUPO)
export const mainMenuGroup  = (botInfo : Bot)=> { 
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━ ✦ 🔎 *MENÚ PRINCIPAL* ✦
*|*► *${prefix}menu* 0   ❓ Información
*|*► *${prefix}menu* 1   🖼️ Stickers
*|*► *${prefix}menu* 2   ⚒️ Utilidades
*|*► *${prefix}menu* 3   📥 Descargas
*|*► *${prefix}menu* 4   🧩 Variados
*|*► *${prefix}menu* 5   👨‍👩‍👧‍👦 Grupo
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - STICKER
export const stickerMenu = (botInfo : Bot)=>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|* 
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|* 
*|*━━━━ ✦ 🖼️ *STICKERS* ✦
*|*► *${prefix}s* - Imagen/vídeo a sticker
*|*► *${prefix}s* 1 - Imagen a sticker (circular)
*|*► *${prefix}s* 2 - Imagen a sticker (sin corte)
*|*► *${prefix}snome* pack, autor - Renombrar sticker
*|*► *${prefix}simg* - Sticker a imagen
*|*► *${prefix}ssf* - Imagen a sticker (sin fondo)
*|*► *${prefix}emojimix* 💩+😀 - Emoji a sticker
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - INFO
export const infoMenu = (botInfo : Bot)=>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|* 
*|*━━━━ Guia ❔: *${prefix}comando* guia
*|* 
*|*━━━━ ✦ ❓ *INFO/SOPORTE* ✦
*|*► *${prefix}info* - Información del bot
*|*► *${prefix}reportar* texto - Reportar un problema
*|*► *${prefix}meusdados* - Muestra tus datos de uso
*|* 
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - DOWNLOAD
export const downloadMenu = (botInfo : Bot)=>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━━━ ✦ 📥 *DESCARGAS* ✦
*|*► *${prefix}play* nombre - Audio de Youtube
*|*► *${prefix}yt* nombre - Vídeo de Youtube
*|*► *${prefix}fb* enlace - Vídeo de Facebook
*|*► *${prefix}ig* enlace - Videos/imágenes de Instagram
*|*► *${prefix}x* enlace - Videos/imágenes de X
*|*► *${prefix}tk* enlace - Vídeo de Tiktok
*|*► *${prefix}img* tema - Imágenes de Google
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - UTILIDADE
export const utilityMenu = (botInfo : Bot)=>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━━━ ✦ ⚒️ *UTILIDADES* ✦
*|*
*|*━━ ✦ 🔎 *CONSULTAS/TEXTO* ✦
*|*► *${prefix}steamverde* juego - Búsqueda de juegos "alternativos"
*|*► *${prefix}brasileirao* - Tabla del Brasileirão
*|*► *${prefix}animes* - Últimos lanzamientos de animes
*|*► *${prefix}mangas* - Últimos lanzamientos de mangás
*|*► *${prefix}filmes* - Tendencias actuales de películas
*|*► *${prefix}series* - Tendencias actuales de series
*|*► *${prefix}encurtar* enlace - Acortador de enlaces
*|*► *${prefix}letra* musica - Letra de canción
*|*► *${prefix}traduz* idioma texto - Traductor de texto
*|*► *${prefix}pesquisa* texto - Búsqueda en Google
*|*► *${prefix}clima* ciudad - Pronóstico del tiempo
*|*► *${prefix}noticias* - Noticias actuales
*|*► *${prefix}moeda* tipo valor - Conversor de moneda
*|*► *${prefix}calc* expresion - Calculadora
*|*► *${prefix}ddd* - Información de código de área (Brasil)
*|*► *${prefix}tabela* - Tabla de caracteres
*|*
*|*━━ ✦ 🔊 *AUDIO* ✦
*|*► *${prefix}ouvir* - Audio a texto
*|*► *${prefix}audio* - Extraer audio de un video
*|*► *${prefix}efeitoaudio* tipo - Añadir efecto al audio
*|*► *${prefix}voz* es texto - Texto a voz
*|*
*|*━━ ✦ 🖼️ *IMÁGENES* ✦
*|*► *${prefix}upimg* - Subir imagen
*|*► *${prefix}rbg* - Eliminador de fondo
*|*
*|*━━ ✦ ❔ *RECONOCIMIENTO* ✦
*|*► *${prefix}qualmusica* - Reconocimiento de música
*|*► *${prefix}qualanime* - Reconocimiento de anime
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - GRUPO
export const groupMenu = (botInfo : Bot) =>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━━━ ✦ 👨‍👩‍👧‍👦 *GRUPO* ✦
*|*
*|*━━ ✦ 🛠️ *GENERAL* ✦
*|*► *${prefix}grupo* - Datos del grupo
*|*► *${prefix}adms* - Lista de administradores
*|*► *${prefix}dono* - Dueño del grupo
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - GRUPO (ADMINISTRADOR)
export const groupAdminMenu = (botInfo : Bot)=>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━━━ ✦ 👨‍👩‍👧‍👦 *GRUPO* ✦
*|*
*|*━━ ✦ 🛠️ *GENERAL* ✦
*|*► *${prefix}grupo* - Datos del grupo
*|*► *${prefix}adms* - Lista de administradores
*|*► *${prefix}fotogrupo* - Cambiar foto del grupo
*|*► *${prefix}mt* texto - Mencionar a todos con un mensaje
*|*► *${prefix}mm* texto - Mencionar miembros con un mensaje
*|*► *${prefix}dono* - Dueño del grupo
*|*
*|*━━ ✦ 👤 *MIEMBROS* ✦
*|*► *${prefix}membro* @miembro - Mostrar datos del miembro
*|*► *${prefix}topativos* - Mencionar a los 10 más activos
*|*► *${prefix}inativos* numero - Mencionar miembros con pocas mensajes
*|*
*|*━━ ✦ ⌨️ *ADMINISTRATIVO* ✦
*|*► *${prefix}add* +34 6xxxxxxxx - Añadir al grupo
*|*► *${prefix}ban* @miembro - Banear del grupo
*|*► *${prefix}aviso* @miembro - Añadir una advertencia
*|*► *${prefix}rmaviso* @miembro - Quitar una advertencia
*|*► *${prefix}zeraravisos* - Reiniciar advertencias de todos
*|*► *${prefix}restrito* - Abrir/cerrar grupo solo para admins
*|*► *${prefix}promover* @miembro - Promover a admin
*|*► *${prefix}rebaixar* @admin - Degradación a miembro
*|*► *${prefix}link* - Enlace del grupo
*|*► *${prefix}rlink* - Restablecer enlace del grupo
*|*► *${prefix}apg* - Borrar mensaje
*|*
*|*━━━━  ✦ 🧰 *RECURSOS* ✦ 
*|*
*|*━━ ✦ ✉️ *BIENVENIDA* ✦ 
*|*► *${prefix}bemvindo* - Activar/desactivar bienvenida
*|*
*|*━━ ✦ 🤫 *SILENCIAR GRUPO* ✦ 
*|*► *${prefix}mutar* - Activar/desactivar comandos solo para admins
*|*
*|*━━ ✦ 🏞️ *STICKER AUTOMÁTICO* ✦ 
*|*► *${prefix}autosticker* - Activar/desactivar auto-sticker
*|*
*|*━━ ✦ 🚫 *ANTI-LINK* ✦ 
*|*► *${prefix}antilink* - Activar/desactivar anti-link
*|*► *${prefix}addexlink* - Añadir excepciones al anti-link
*|*► *${prefix}rmexlink* - Quitar excepciones al anti-link
*|*
*|*━━ ✦ 🚫 *ANTI-FAKE* ✦ 
*|*► *${prefix}antifake* - Activar/desactivar anti-fake
*|*► *${prefix}addexfake* - Añadir excepciones al anti-fake
*|*► *${prefix}rmexfake* - Quitar excepciones al anti-fake
*|*
*|*━━ ✦ 🚫 *ANTI-FLOOD* ✦ 
*|*► *${prefix}antiflood* - Activar/desactivar anti-flood
*|*
*|*━━ ✦ 🤖 *RESPUESTA AUTOMÁTICA* ✦
*|*► *${prefix}autoresp* - Activar/desactivar respuestas automáticas
*|*► *${prefix}respostas* - Mostrar respuestas configuradas
*|*► *${prefix}addresp* palabra respuesta - Añadir respuesta automática
*|*► *${prefix}rmresp* palabra - Quitar respuesta automática
*|*
*|*━━ ✦ 🔒 *BLOQUEO DE COMANDOS* ✦
*|*► *${prefix}bcmd* !cmd1 !cmd2 - Bloquear comandos
*|*► *${prefix}dcmd* !cmd1 !cmd2 - Desbloquear comandos
*|*
*|*━━ ✦ 🗒️ *LISTA NEGRA* ✦
*|*► *${prefix}listanegra* - Mostrar lista negra
*|*► *${prefix}addlista* +34 6xxxxxxxx - Añadir a lista negra
*|*► *${prefix}rmlista* +34 6xxxxxxxx - Quitar de lista negra
*|*
*|*━━ ✦ 🚫 *FILTRO DE PALABRAS* ✦
*|*► *${prefix}addfiltros* palabra - Añadir palabras al filtro
*|*► *${prefix}rmfiltros* palabra - Quitar palabras del filtro
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - VARIADO
export const miscMenu = (botInfo : Bot) =>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━ ✦ 🕹️ *JUEGOS* ✦
*|*► *${prefix}ppt* opción - Jugar piedra, papel o tijera
*|*► *${prefix}caracoroa* - Jugar cara o cruz
*|*► *${prefix}roletarussa* - Jugar ruleta rusa
*|*
*|*━━ ✦ 🎲 *SORTEO* ✦
*|*► *${prefix}sorteio* numero - Sortea un número hasta ese valor
*|*
*|*━━ ✦ 🧩 *ENTRETENIMIENTO* ✦
*|*► *${prefix}mascote* - Onipotente y onipresente WhatsApp Jr
*|*► *${prefix}frase* - Frase dudosa de WhatsApp Jr
*|*► *${prefix}chance* texto - Probabilidad de que algo pase
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - VARIADO (GRUPO)
export const miscGroupMenu = (botInfo : Bot) =>{
    let {name, prefix} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━ ✦ 🕹️ *JUEGOS* ✦
*|*► *${prefix}ppt* opción - Jugar piedra, papel o tijera
*|*► *${prefix}caracoroa* - Jugar cara o cruz
*|*► *${prefix}roletarussa* - Jugar ruleta rusa
*|*
*|*━━ ✦ 🎲 *SORTEO* ✦
*|*► *${prefix}sorteio* numero - Sortea un número hasta ese valor
*|*► *${prefix}sorteiomembro* - Sortea un miembro del grupo
*|*
*|*━━ ✦ 🧩 *ENTRETENIMIENTO* ✦
*|*► *${prefix}mascote* - Onipotente y onipresente WhatsApp Jr
*|*► *${prefix}frase* - Frase dudosa de WhatsApp Jr
*|*► *${prefix}viadometro* - Nivel de "viadagem"
*|*► *${prefix}detector* - Detector de mentiras
*|*► *${prefix}casal* - Elegir una pareja
*|*► *${prefix}gadometro* - Nivel de "gado"
*|*► *${prefix}chance* texto - Probabilidad de que algo pase
*|*► *${prefix}bafometro* - Nivel de alcohol
*|*► *${prefix}top5* tema - Ranking top 5
*|*► *${prefix}par* @persona1 @persona2 - Nivel de compatibilidad
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}

// MENU - ADMIN
export const adminMenu = (botInfo : Bot)=>{
    let {prefix, name} = botInfo
    return `*|*━━━ ✦ *🤖 ${name?.trim()}* ✦
*|*
*|*━━━━ Guía ❔: *${prefix}comando* guia
*|*
*|*━━━━ ✦ ⚙️ *ADMINISTRACIÓN* ✦
*|*
*|*━━ ✦ 🛠️ *GENERAL* ✦
*|*► *${prefix}info* - Información del bot
*|*► *${prefix}ping* - Información del sistema
*|*► *${prefix}bloquear* @usuario  - Bloquear usuario
*|*► *${prefix}desbloquear* @usuario  - Desbloquear usuario
*|*► *${prefix}listablock*  - Lista de usuarios bloqueados
*|*► *${prefix}bcgrupos* texto - Mensaje a todos los grupos
*|*► *${prefix}desligar* - Apagar el bot
*|*
*|*━━ ✦ 🎨 *PERSONALIZACIÓN* ✦
*|*► *${prefix}nomebot* nombre - Cambiar nombre del bot
*|*► *${prefix}prefixo* simbolo - Cambiar prefijo de comandos
*|*► *${prefix}fotobot* - Cambiar foto del bot
*|*► *${prefix}recado* texto - Cambiar estado/info
*|*
*|*━━ ✦ 👨‍👩‍👧‍👦 *GRUPOS* ✦
*|*► *${prefix}grupos* - Datos de los grupos actuales
*|*► *${prefix}entrargrupo* enlace - Entrar a un grupo
*|*
*|*━━ ✦ 👤 *USUARIOS* ✦
*|*► *${prefix}usuario* @usuario - Datos del usuario
*|*
*|*━━ ✦ ⭐ *ADMINS* ✦
*|*► *${prefix}admins* - Administradores del bot
*|*► *${prefix}addadmin* - Promover a admin del bot
*|*► *${prefix}rmadmin* - Degradación a usuario del bot
*|*
*|*━━━━ ✦ 🧰  *RECURSOS* ✦
*|*
*|*━ ✦ 🏞️  *AUTO-STICKER PRIVADO* ✦
*|*► *${prefix}autostickerpv* - Activar/desactivar auto-sticker en privado
*|*
*|*━ ✦ 🔒 *BLOQUEO DE COMANDOS* ✦
*|*► *${prefix}bcmdglobal* !cmd1 !cmd2 - Bloquear comandos globalmente
*|*► *${prefix}dcmdglobal* !cmd1 !cmd2 - Desbloquear comandos globalmente
*|*
*|*━ ✦ ⭐ *MODO ADMIN* ✦
*|*► *${prefix}modoadmin* - Activar/desactivar modo solo admins
*|*
*|*━ ✦ ⏳ *TASA DE COMANDOS* ✦
*|*► *${prefix}taxacomandos* numero - Activar/desactivar tasa de comandos
*|*
*|*━ ✦ 📩 *MENSAJES PRIVADOS* ✦
*|*► *${prefix}comandospv* - Activar/desactivar comandos en privado
*|*
*|*━━✦༻ _*Hecho por: Leal*_ ༺✦`
}


