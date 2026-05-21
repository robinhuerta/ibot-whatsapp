import * as groupFunctions from './group.functions.commands.js'

const groupCommands = {
    grupo: {
        guide: `Ex: *{$p}grupo* - Muestra los datos actuales del grupo.\n`,
        msgs: {
            reply_title: "👥 *Datos generales del grupo* \n\n"+
            "*Nombre*: {$1}\n"+
            "*Participantes*: {$2}\n"+
            "*Admins*: {$3} \n"+
            "*Descripción/Reglas*: {$4}\n\n"+
            "*Comandos ejecutados*: {$5} \n\n",
            reply_resource_title: '🧰 *RECURSOS DEL GRUPO* \n\n',
            reply_item_welcome_on: "*Bienvenida*: ✅\n",
            reply_item_welcome_off: "*Bienvenida*: ❌\n",
            reply_item_mute_on: "*Silenciar*: ✅\n",
            reply_item_mute_off: "*Silenciar*: ❌\n",
            reply_item_autosticker_on: "*Auto-Sticker*: ✅\n",
            reply_item_autosticker_off: "*Auto-Sticker*: ❌\n",
            reply_item_antilink_on: "*Anti-Link*: ✅\n"+
            "- *Excepciones*: {$1}\n",
            reply_item_antilink_off: "*Anti-Link*: ❌\n",
            reply_item_antifake_on: "*Anti-Fake*: ✅\n"+
            "- *Prefixos permitidos*: {$1}\n"+
            "- *Números permitidos*: {$2}\n",
            reply_item_antifake_off: "*Anti-Fake*: ❌\n",
            reply_item_antiflood_on: "*Anti-Flood*: ✅\n"+
            "- Máx: *{$1}* msgs / *{$2}* s \n",
            reply_item_antiflood_off: "*Anti-Flood*: ❌\n",
            reply_item_autoreply_off: "*Respuesta automática*: ❌\n",
            reply_item_autoreply_on: "*Respuesta automática*: ✅\n"+
            `- Ver en *{$p}respostas*\n`,
            reply_item_counter_on: "*Contador*: ✅\n"+
            "- {$1}\n",
            reply_item_counter_off: "*Contador*: ❌\n",
            reply_item_blockcmds_on: "*Bloqueo de comandos*: ✅\n"+
            "- *{$1}*\n",
            reply_item_blockcmds_off: "*Bloqueo de comandos*: ❌\n",
            reply_item_filter_on: "*Filtro de palabras*: ✅\n"+
            "- *{$1}*\n",
            reply_item_filter_off: "*Filtro de palabras*: ❌\n",
            reply_item_blacklist: "*Lista Negra*: *{$1}*\n"
        },
        function: groupFunctions.grupoCommand
    },
    fotogrupo: {
        guide: `Ex: Envía/responde a una *imagen* con *{$p}fotogrupo* - Cambia la foto del grupo.\n\n`,
        msgs: {
            reply: "✅ La foto del GRUPO ha sido cambiada con éxito.",
        },
        function: groupFunctions.fotogrupoCommand
    },
    aviso:{
        guide: `Ex: Responde a alguien con *{$p}aviso* - Añade una advertencia al miembro respondido.\n`+
        `Ex: Menciona a alguien con *{$p}aviso* - Añade una advertencia al miembro mencionado.\n\n`+
        `*Obs*: Si el miembro llega a 3 advertencias, será añadido automáticamente a la lista negra del grupo.\n`,
        msgs: {
            reply: '‼️ Advertencia\n\n'+
            "@{$1}, has recibido una advertencia del administrador, si llegas a 3 advertencias serás añadido a la lista negra del grupo.\n\n"+
            'Actualmente tienes {$2} advertencias.',
            reply_max_warning: '‼️ Advertencia\n\n'+
            '@{$1}, has recibido tu 3° advertencia y serás añadido a la lista negra del grupo.',
            error_not_registered: 'El miembro del grupo aún no ha sido registrado por el bot.',
            error_warning_bot: 'No es posible dar una advertencia al bot.',
            error_warning_admin: 'No es posible dar una advertencia a un administrador del grupo.'
        },
        function: groupFunctions.avisoCommand
    },
    rmaviso:{
        guide: `Ex: Responde a alguien con *{$p}rmaviso* - Elimina una advertencia del miembro respondido.\n`+
        `Ex: Menciona a alguien con *{$p}rmaviso* - Elimina una advertencia del miembro mencionado.\n\n`,
        msgs: {
            reply: '‼️ Advertencia eliminada\n\n'+
            "@{$1}, se te ha retirado una advertencia por parte del administrador.\n\n"+
            'Actualmente tienes {$2} advertencias.',
            error_no_warning: 'Este miembro no tiene ninguna advertencia para eliminar.',
            error_not_registered: 'El miembro del grupo aún no ha sido registrado por el bot.',
        },
        function: groupFunctions.rmavisoCommand
    },
    zeraravisos:{
        guide: `Ex: *{$p}zeraravisos* - Elimina todas las advertencias de los miembros del grupo.\n`,
        msgs: {
            reply: '‼️ Reiniciar advertencias\n\n'+
            "Todas las advertencias de los miembros han sido reiniciadas.",
        },
        function: groupFunctions.zeraravisosCommand
    },
    addfiltros: {
        guide: `Ex: *{$p}addfiltros* palabra1 palabra2 - Añade las palabras indicadas al filtro de palabras.\n\n`+
        '*Obs*: Si algún miembro envía un mensaje que contenga una palabra del filtro, su mensaje será eliminado automáticamente.',
        msgs: {
            reply_title: '🚫 Filtro de palabras\n\n',
            reply_item_success: 'La palabra *{$1}* ha sido añadida al filtro.\n',
            reply_item_error: 'La palabra *{$1}* ya existe en el filtro.\n',
        },
        function: groupFunctions.addfiltrosCommand
    },
    rmfiltros: {
        guide: `Ex: *{$p}rmfiltros* palabra1 palabra2 - Elimina las palabras indicadas del filtro de palabras.`,
        msgs: {
            reply_title: '🚫 Filtro de palabras\n\n',
            reply_item_success: 'La palabra *{$1}* ha sido eliminada del filtro.\n',
            reply_item_error: 'La palabra *{$1}* no existe en el filtro.\n',
        },
        function: groupFunctions.rmfiltrosCommand
    },
    addlista: {
        guide: `Ex: Responde a alguien con *{$p}addlista* - Añade el número del respondido a la lista negra y lo expulsa.\n\n`+
        `Ex: Menciona a alguien con *{$p}addlista* - Añade el número del mencionado a la lista negra y lo expulsa.\n\n`+
        `Ex: *{$p}addlista* +55219xxxx-xxxx - Añade el número ingresado a la lista negra del grupo y lo expulsa.\n.`,
        msgs: {
            reply: "✅ El número de este usuario ha sido añadido a la lista negra y será expulsado del grupo si aún se encuentra aquí.",
            error_add_bot: "El *bot* no puede ser añadido a la lista negra.",
            error_add_admin: "El *administrador del grupo* no puede ser añadido a la lista negra.",
            error_already_listed: "Este usuario ya está en la lista negra.",
        },
        function: groupFunctions.addlistaCommand
    },
    rmlista: {
        guide: `Ex: Digita *{$p}rmlista 1* - Elimina al usuario seleccionado de la lista negra.\n\n`+
        `*Obs*: Para ver el ID de los usuarios es necesario revisar el comando *{$p}listanegra*\n\n`+
        `También puedes eliminar de la lista negra de la siguiente forma: \n\n`+
        `Ex: *{$p}rmlista* +55219xxxx-xxxx - Elimina el número ingresado de la lista negra del grupo.\n`,
        msgs: {
            reply: "✅ El número de este usuario ha sido eliminado de la lista negra.",
            error_not_listed: "Este usuario no está en la lista negra.",
        },
        function: groupFunctions.rmlistaCommand
    },
    listanegra: {
        guide: `Ex: *{$p}listanegra* - Muestra la lista negra del grupo.\n`,
        msgs: {
            error_empty_list: "No hay usuarios en la lista negra de este grupo.",
            reply_title: "❌ *Lista negra*\n\n"+
            "*Usuarios en la lista negra*: {$1}\n\n",
            reply_item: '- *ID*: {$1}\n'+
            '- *Nombre*: {$2}\n'+
            '- *Contacto*: +{$3}\n\n'
        },
        function: groupFunctions.listanegraCommand
    },
    add: {
        guide: `Ex: *{$p}add* +5219xxxx-xxxx - Ingresa el número con el código de país para añadir a la persona.\n\n`+
        `Ex: *{$p}add* +5219xxxx-xxxx, +52119xxxx-xxxx - Ingresa los números con el código de país (añade a más de una persona).\n`,
        msgs: {
            reply: '✅ El número +{$1} ha sido añadido al grupo con éxito.',
            error_add: "El número +{$1} no pudo ser añadido. Probablemente tiene la privacidad activada, ya está en el grupo o el grupo está lleno.",
            error_input: "Se encontró texto en el número ingresado, escribe correctamente el número de quien deseas añadir.",
            error_invalid_number: "Hubo un error al añadir el número +{$1}, verifica si el número existe.",
        },
        function: groupFunctions.addCommand
    },
    ban: {
        guide: `Ex: *{$p}ban* @miembro - Para expulsar a un miembro mencionándolo.\n\n`+
        `Ex: Responde a alguien con *{$p}ban* - Expulsa al miembro que respondiste.\n`,
        msgs: {
            reply_title: '🚷 *Expulsión de miembros*\n\n',
            reply_item_success: "+{$1} ha sido expulsado del grupo con éxito.\n",
            reply_item_ban_admin: "+{$1} no puede ser expulsado, el bot no puede expulsar a un administrador.\n",
            reply_item_not_found: "+{$1} no puede ser expulsado, probablemente ya salió del grupo.\n",
        },
        function: groupFunctions.banCommand
    },
    promover: {
        guide: `Ex: *{$p}promover* @miembro - Promueve al miembro mencionado a *administrador*.\n\n`+
        `Ex: Responde con *{$p}promover* - Promueve al usuario respondido a *administrador*.\n`,
        msgs: {
            error: "El bot no puede promoverse a sí mismo.",
            reply_title: "⬆️ *Promover miembros*\n\n",
            reply_item_success: "@{$1} ha sido promovido a *ADMINISTRADOR*.\n",
            reply_item_error: "@{$1} ya es un *ADMINISTRADOR*.\n",
        },
        function: groupFunctions.promoverCommand
    },
    rebaixar: {
        guide: `Ex: *{$p}rebaixar* @admin - Quita los privilegios de administrador al mencionado.\n\n`+
        `Ex: Responde con *{$p}rebaixar* - Quita los privilegios de administrador al respondido.\n`,
        msgs: {
            error: "El bot no puede quitarse sus propios privilegios.",
            reply_title: "⬇️ *Degradar miembros*\n\n",
            reply_item_success: "@{$1} ahora es un *MIEMBRO* común.\n",
            reply_item_error_is_member: "@{$1} ya es un *MIEMBRO* común.\n",
            reply_item_error: "@{$1} no puede ser degradado.\n"
        },
        function: groupFunctions.rebaixarCommand
    },
    mt: {
        guide: `Ex: *{$p}mt* - Menciona a todos los *miembros/admins* del grupo.\n\n`+
        `Ex: *{$p}mt* mensaje - Menciona a todos los *miembros/admins* del grupo con un mensaje.\n`,
        msgs: {
            reply: "❕ Mencioné a los {$1} *miembros/admins*.",
            reply_with_message: "❕ Mencioné a los {$1} *miembros/admins*.\n\n"+
            "*Mensaje*: {$2}\n"
        },
        function: groupFunctions.mtCommand
    },
    mm: {
        guide: `Ex: *{$p}mm* - Menciona a todos los *MIEMBROS* comunes del grupo.\n\n`+
        `Ex: *{$p}mm* mensaje - Menciona a todos los *MIEMBROS* comunes del grupo con un mensaje.\n`,
        msgs: {
            reply: "❕ Mencioné a los {$1} *miembros*.",
            reply_with_message: "❕ Mencioné a los {$1} *miembros*.\n\n"+
            "*Mensaje*: {$2}\n",
            error_no_members: "No hay miembros comunes para mencionar.",
        },
        function: groupFunctions.mmCommand
    },
    adms: {
        guide: `Ex: Responde con *{$p}adms* - Menciona a todos los *ADMINISTRADORES* en una publicación.\n\n`+
        `Ex: *{$p}adms* - Menciona a los *ADMINISTRADORES* del grupo.\n`,
        msgs: {
            reply: "🤖❕ Mencioné a los *{$1}* admins.",
            reply_with_message: "❕ Mencioné a los {$1} *admins*.\n\n"+
            "*Mensaje*: {$2}\n",
        },
        function: groupFunctions.admsCommand
    },
    dono: {
        guide: `Ex: *{$p}dono* - Muestra quién es el dueño del grupo.\n`,
        msgs: {
            reply: "🤖 El dueño del grupo es: +{$1}",
            error: "No fue posible mostrar al dueño del grupo, el número podría estar baneado o cancelado."
        },
        function: groupFunctions.donoCommand
    },
    mutar: {
        guide: `Ex: *{$p}mutar* - Activa/desactiva la ejecución de comandos para miembros comunes.\n`,
        msgs: {
            reply_on: "✅ El recurso de *SILENCIAR GRUPO* ha sido activado con éxito",
            reply_off: "✅ El recurso de *SILENCIAR GRUPO* ha sido desactivado con éxito"
        },
        function: groupFunctions.mutarCommand
    },
    link: {
        guide: `Ex: *{$p}link* - Muestra el enlace del grupo.\n`,
        msgs: {
            reply: "👥 *Enlace del grupo*\n\n"+
            "*Nombre del grupo*: {$1}\n"+
            "*Enlace del grupo*: {$2}"
        },
        function: groupFunctions.linkCommand
    },
    rlink: {
        guide: `Ex: *{$p}rlink* - Restablece el enlace del grupo.\n`,
        msgs: {
            error: "Hubo un error al restablecer el enlace",
            reply: "✅ El enlace del grupo ha sido restablecido con éxito."
        },
        function: groupFunctions.rlinkCommand
    },
    restrito: {
        guide: `Ex: *{$p}restrito* - Abre/cierra el grupo para que solo los administradores puedan hablar.\n`,
        msgs: {
            reply_on: "✅ El grupo ha sido restringido, ahora solo los *ADMINISTRADORES* pueden hablar.",
            reply_off: '✅ El grupo ha sido liberado, ahora todos los *MIEMBROS* pueden hablar.'
        },
        function: groupFunctions.restritoCommand
    },
    autoresp: {
        guide: `Ex: *{$p}autoresp* - Activa/desactiva la respuesta automática en el grupo.\n\n`+
        `*Obs*: Configura las respuestas con los comandos *{$p}addresp* y *{$p}rmresp*, y consulta `+
        `la configuración actual con *{$p}respostas*`,
        msgs: {
            reply_on: "✅ El recurso de *RESPUESTA AUTOMÁTICA* ha sido activado.",
            reply_off: "✅ El recurso de *RESPUESTA AUTOMÁTICA* ha sido desactivado."
        },
        function: groupFunctions.autorespCommand
    },
    addresp: {
        guide: `Ex: *{$p}addresp* hola ¿Cómo estás? - Añade una respuesta automática para la palabra *hola*.\n`,
        msgs: {
            reply_added: '✅ La respuesta automática para *{$1}* ha sido añadida.\n\n'+
            'Respuesta configurada: {$2}',
            error_already_added: 'Ya existe una respuesta para *{$1}*, usa *!rmresp* {$1} para eliminarla primero.'
        },
        function: groupFunctions.addrespCommand
    },
    rmresp: {
        guide: `Ex: *{$p}rmresp* hola - Elimina la respuesta automática para la palabra *hola*.\n`,
        msgs: {
            reply_removed: '✅ La respuesta automática para *{$1}* ha sido eliminada.',
            error_not_exist: 'No existe una respuesta configurada para *{$1}*',
            reply_title: '🤖 Respuesta automática\n\n',
            reply_item_success: 'La respuesta para *{$1}* ha sido eliminada.\n',
            reply_item_error: 'No existe respuesta para *{$1}*\n',
        },
        function: groupFunctions.rmrespCommand
    },
    respostas: {
        guide: `Ex: *{$p}respostas* - Muestra todas las respuestas automáticas configuradas.\n`,
        msgs: {
            reply_title: '✉️ Respuestas automáticas\n\n',
            reply_item: '*Palabra*: {$1}\n'+
            '*Respuesta*: {$2}\n\n',
            error_empty: `No hay respuestas automáticas configuradas, usa *{$p}addresp* para añadir una.`
        },
        function: groupFunctions.respostasCommand
    },
    antilink: {
        guide: `Ex: *{$p}antilink* - Activa/desactiva el Anti-Link en el grupo.\n`,
        msgs: {
            reply_on: "✅ El recurso de *ANTI-LINK* ha sido activado.",
            reply_off: "✅ El recurso de *ANTI-LINK* ha sido desactivado."
        },
        function: groupFunctions.antilinkCommand
    },
    addexlink: {
        guide: `Ex: *{$p}addexlink* google.com youtube.com - Añade enlaces a las excepciones del Anti-Link.\n`,
        msgs: {
            reply_title: '✅ Excepciones del Anti-Link\n\n',
            reply_item_added: "El enlace *{$1}* ha sido añadido a las excepciones.\n",
            reply_item_already_added: "El enlace *{$1}* ya está en las excepciones.\n"
        },
        function: groupFunctions.addexlinkCommand
    },
    rmexlink: {
        guide: `Ex: *{$p}rmexlink* google.com youtube.com - Elimina enlaces de las excepciones del Anti-Link.\n`,
        msgs: {
            reply_title: '✅ Excepciones del Anti-Link\n\n',
            reply_item_removed: "El enlace *{$1}* ha sido eliminado de las excepciones.\n",
            reply_item_not_exist: "El enlace *{$1}* no está en las excepciones.\n"
        },
        function: groupFunctions.rmexlinkCommand
    },
    autosticker: {
        guide: `Ex: *{$p}autosticker* - Activa/desactiva la creación automática de stickers.\n`,
        msgs: {
            reply_on: "✅ El recurso de *AUTO-STICKER* ha sido activado.",
            reply_off: "✅ El recurso de *AUTO-STICKER* ha sido desactivado."
        },
        function: groupFunctions.autostickerCommand
    },
    bemvindo: {
        guide: `Ex: *{$p}bemvindo* - Activa/desactiva el mensaje de bienvenida.\n\n`+
        `Ex: *{$p}bemvindo* mensaje - Activa la bienvenida con un mensaje personalizado.\n`,
        msgs: {
            reply_on: "✅ El recurso de *BIENVENIDA* ha sido activado.",
            reply_off: "✅ El recurso de *BIENVENIDA* ha sido desactivado.",
        },
        function: groupFunctions.bemvindoCommand
    },
    antifake: {
        guide: `Ex: *{$p}antifake* - Activa/desactiva el Anti-Fake en el grupo.\n\n`+
        `*Obs*: Al activar el anti-fake se expulsará a personas con números extranjeros (que no sean de tu país, por defecto +55).\n`,
        msgs: {
            reply_on: "✅ El recurso de *ANTI-FAKE* ha sido activado.",
            reply_off: "✅ El recurso de *ANTI-FAKE* ha sido desactivado."
        },
        function: groupFunctions.antifakeCommand
    },
    addexfake: {
        guide: `Ex: *{$p}addexfake 1, 34, +1 282 254 224* - Añade prefijos o números a las excepciones del Anti-Fake.\n`,
        msgs: {
            reply_title: '✅ Excepciones del Anti-Fake\n\n',
            reply_item_added_prefix: "El prefijo *{$1}* ha sido añadido a las excepciones.\n",
            reply_item_added_number: "El número *{$1}* ha sido añadido a las excepciones.\n",
            reply_prefix_already_added: "El prefijo *{$1}* ya está en las excepciones.\n",
            reply_number_already_added: "El número *{$1}* ya está en las excepciones.\n"
        },
        function: groupFunctions.addexfakeCommand
    },
    rmexfake: {
        guide: `Ex: *{$p}rmexfake 1, 34, +1 282 254 224* - Elimina prefijos o números de las excepciones del Anti-Fake.\n`,
        msgs: {
            reply_title: '✅ Excepciones del Anti-Fake\n\n',
            reply_item_removed_prefix: "El prefijo *{$1}* ha sido eliminado de las excepciones.\n",
            reply_item_removed_number: "El número *{$1}* ha sido eliminado de las excepciones.\n",
            reply_prefix_not_exist: "El prefijo *{$1}* no está en las excepciones.\n",
            reply_number_not_exist: "El número *{$1}* no está en las excepciones.\n",
            reply_not_removable: 'El prefijo *55* no puede ser eliminado por seguridad.\n'
        },
        function: groupFunctions.rmexfakeCommand
    },
    antiflood: {
        guide: `Ex: *{$p}antiflood* - Activa/desactiva el Anti-Flood en el grupo.\n\n`+
        `Ex: *{$p}antiflood* 5 15 - Máximo de 5 mensajes cada 15 segundos.\n`,
        msgs: {
            error_value_message: "El valor de mensajes es inválido, elige entre 5 y 20.",
            error_value_interval: "El intervalo es inválido, elige entre 10 y 60 segundos.",
            reply_on: "✅ El recurso de *ANTI-FLOOD* ha sido activado: *{$1}* msgs cada *{$2}* s.",
            reply_off: "✅ El recurso de *ANTI-FLOOD* ha sido desactivado."
        },
        function: groupFunctions.antifloodCommand
    },
    apg: {
        guide: `Ex: Responde a un mensaje con *{$p}apg* - Elimina el mensaje respondido.\n\n`+
        `*Obs*: El bot debe ser administrador.\n`,
        function: groupFunctions.apgCommand
    },
    topativos: {
        guide: `Ex: *{$p}topativos* - Menciona a los 10 miembros con más mensajes.\n`+
        `Ex: *{$p}topativos* 15 - Menciona a los 15 miembros con más mensajes.\n`,
        msgs: {
            error_value_invalid: "La cantidad de personas no es un número válido.",
            error_value_limit: "La cantidad de personas debe estar entre 1 y 50.",
            reply_title: "🏆 *Top {$1} - Miembros activos*\n\n",
            reply_item: "{$1} *{$2}° Lugar* @{$3} - {$4} msgs\n"
        },
        function: groupFunctions.topativosCommand
    },
    membro: {
        guide: `Ex: *{$p}membro* @miembro - Muestra los datos del miembro mencionado.\n\n`+
        `Ex: Responde con *{$p}membro* - Muestra los datos del miembro respondido.\n`,
        msgs: {
            error_not_member: "No es posible obtener datos de alguien que no está en el grupo.",
            reply: "📖 *Datos del miembro*:\n\n"+
            "👤 *Nombre*: {$1}\n"+
            "📲 *Número*: +{$2}\n"+
            "‼️ *Advertencias*: {$3}\n"+
            "📆 *Registrado en*: \n- {$4}\n\n"+
            "📊 *Actividad*:\n"+
            "- 🤖 *Comandos usados*: {$5}\n"+
            "- ✉️ *Mensajes*: {$6}\n"+
            "- 🔤 *Textos*: {$7}\n"+
            "- 📸 *Imágenes*: {$8}\n"+
            "- 🎥 *Videos*: {$9}\n"+
            "- 🖼️ *Stickers*: {$10}\n"+
            "- 🎧 *Audios*: {$11}\n"+
            "- 🧩 *Otros*: {$12}\n"
        },
        function: groupFunctions.membroCommand
    },
    inativos: {
        guide: `Ex: *{$p}inativos* 5 - Menciona a todos los miembros con menos de 5 mensajes.\n`,
        msgs: {
            error_value_invalid: "La cantidad mínima de mensajes no es válida.",
            error_value_limit: "La cantidad mínima de mensajes debe ser al menos 1.",
            error_no_inactives: "No hay miembros inactivos en este grupo.",
            reply_title: "💤 *Miembros inactivos*:\n\n"+
            "👤 *Cantidad de inactivos*: {$1}\n"+
            'Mencionando a quienes tienen menos de *{$2}* mensajes:\n\n',
            reply_item: "@{$1} - {$2} msgs\n"
        },
        function: groupFunctions.inativosCommand
    },
    bcmd: {
        guide: `Ex: *{$p}bcmd* {$p}s {$p}play - Bloquea los comandos especificados en este grupo.\n\n`+
        `Ex: *{$p}bcmd* sticker - Bloquea toda la categoría de STICKERS.\n\n`+
        `*Obs*: No puedes bloquear comandos de administración.\n`,
        msgs: {
            reply_title: "🔒 *Bloquear comandos - Grupo*\n\n",
            reply_item_already_blocked: "El comando *{$1}* ya está bloqueado.\n",
            reply_item_blocked: "El comando *{$1}* ha sido bloqueado con éxito.\n",
            reply_item_error: "El comando *{$1}* no puede ser bloqueado.\n",
            reply_item_not_exist: "El comando *{$1}* no existe.\n",
        },
        function: groupFunctions.bcmdCommand
    },
    dcmd: {
        guide: `Ex: *{$p}dcmd* {$p}s {$p}play - Desbloquea los comandos especificados en este grupo.\n\n`+
        `Ex: *{$p}dcmd* todos - Desbloquea todos los comandos.\n\n`+
        `*Obs*: Consulta los comandos bloqueados con *{$p}status*.\n`,
        msgs: {
            reply_title: "🔓 *Desbloquear comandos - Grupo*\n\n",
            reply_item_unblocked: "El comando *{$1}* ha sido desbloqueado.\n",
            reply_item_not_blocked: "El comando *{$1}* ya estaba desbloqueado.\n"
        },
        function: groupFunctions.dcmdCommand
    }
}

export default groupCommands