import * as adminFunctions from './admin.functions.commands.js'

const adminCommands = {
    admin: {
        guide: `Ex: *{$p}admin* - Muestra el menú de administración del bot.\n`,
        function: adminFunctions.adminCommand
    },
    modoadmin: {
        guide: `Ex: *{$p}modoadmin* - Activa/desactiva el MODO ADMIN (solo administradores del bot pueden usar comandos).\n`,
        msgs: {
            reply_off: "✅ El *MODO ADMIN* ha sido desactivado con éxito y ahora todos pueden usar los comandos.",
            reply_on: "✅ El *MODO ADMIN* ha sido activado con éxito y solo los administradores del bot pueden usar los comandos."
        },
        function: adminFunctions.modoadminCommand
    },
    grupos: {
        guide: `Ex: *{$p}grupos* - Muestra los grupos actuales en los que está el bot y su información.\n`,
        msgs: {
            reply_title: "👥 *Grupos actuales ({$1})*\n\n"+
            "*ATENCIÓN*: Si quieres salir de *TODOS* los grupos escribe !sairgrupos\n\n",
            reply_item: "- *ID*: {$1}\n"+
            "- *Nombre*: {$2}\n"+
            "- *Participantes*: {$3}\n"+
            "- *Admins*: {$4}\n"+
            "- *¿El bot es admin?* {$5}\n"+
            `- *Enlace*: {$6}\n\n`+
            `- *¿Deseas salir de este grupo?* Usa {$p}sair {$7}\n\n`,
            error: "El bot no se encuentra en ningún grupo en este momento."
        },
        function: adminFunctions.gruposCommand
    },
    sair: {
        guide: `Ex: Digita *{$p}sair 1* - Hace que el bot salga del grupo seleccionado.\n\n`+
        `*Obs*: Para ver el número de los grupos es necesario revisar el comando *{$p}grupos*\n`,
        msgs: {
            reply: `🤖 *Salir del grupo* - {$1} (Opción n° {$2})\n\n`+
            '✅ He salido con éxito del grupo seleccionado.',
            error: `No fue posible salir de este grupo, no se encontró o el número es inválido. Revisa el comando correcto en *{$p}grupos*`,
        },
        function: adminFunctions.sairCommand
    },
    sairgrupos: {
        guide: `Ex: *{$p}sairgrupos* - Sale de todos los grupos.\n`,
        msgs: {
            reply: `🤖 *Salir de todos los grupos*\n\n`+
            '✅ He salido con éxito de los *{$1}* grupos.',
        },
        function: adminFunctions.sairgruposCommand
    },
    linkgrupo: {
        guide: `Ex: *{$p}linkgrupo* 1 - Muestra el enlace del grupo seleccionado.\n\n`+
        `*Obs*: Para ver el número de los grupos es necesario revisar el comando *{$p}grupos*\n`,
        msgs: {
            reply_group: '🤖 Entendido, te he enviado el enlace por privado.',
            reply_admin: `🤖 *Enlace del grupo* - {$1} (Opción n° {$2})\n\n`+
            '✅ Aquí tienes el enlace del grupo seleccionado: {$3}',
            error_bot_not_admin: 'No fue posible obtener el enlace, el bot no es administrador de este grupo.',
            error_not_found: `No fue posible obtener el enlace, el grupo no se encontró o el número es inválido. Revisa el comando correcto en *{$p}grupos*`,
        },
        function: adminFunctions.linkgrupoCommand
    },
    admins: {
        guide: `Ex: *{$p}admins* - Muestra todos los administradores del bot.\n`,
        msgs: {
            reply_title: `⭐ *Administradores del bot* ({$1})\n\n`,
            reply_item: '- *ID*: {$1}\n'+
            '- *Nombre*: {$2}\n'+
            '- *Contacto*: +{$3}\n'+
            `- *Tipo*: {$4}\n\n`
        },
        function: adminFunctions.adminsCommand
    },
    addadmin: {
        guide: `Ex: Responde a alguien con *{$p}addadmin* - Promueve al usuario respondido a administrador del bot.\n`+
        `Ex: *{$p}addadmin* @miembro - Promueve al miembro mencionado a administrador del bot.\n`+
        `Ex: *{$p}addadmin* +5219xxxx-xxxx - Promueve el número ingresado a administrador del bot.\n`,
        msgs: {
            reply: `✅ El usuario +{$1} ({$2}) ha sido promovido a *ADMINISTRADOR* del bot.`,
            error_user_not_found: 'El usuario aún no está registrado, pídele que interactúe con el bot primero.',
            error_already_admin: "Este usuario ya es *ADMINISTRADOR* del bot.",
        },
        function: adminFunctions.addadminCommand
    },
    rmadmin: {
        guide: `Ex: Digita *{$p}rmadmin 1* - Degrada al administrador seleccionado.\n\n`+
        `*Obs*: Para ver el ID de los administradores es necesario revisar el comando *{$p}veradmins*\n\n`+
        `También puedes degradar administradores de las siguientes formas: \n\n`+
        `Ex: *{$p}rmadmin* +5219xxxx-xxxx - Degrada al administrador por su número.\n`+
        `Ex: Responde con *{$p}rmadmin* - Degrada al administrador respondido.\n`+
        `Ex: *{$p}rmadmin* @miembro - Degrada al administrador mencionado.\n`,
        msgs: {
            reply: `✅ El usuario +{$1} ({$2}) ha sido degradado a *USUARIO* común del bot.`,
            error_not_admin: "Este usuario no es *ADMINISTRADOR* del bot.",
            error_user_not_found: 'El usuario aún no está registrado, pídele que interactúe con el bot primero.',
            error_demote_owner: "No puedes degradar al *DUEÑO* del bot."
        },
        function: adminFunctions.rmadminCommand
    },
    comandospv: {
        guide: `Ex: *{$p}comandospv* - Activa/desactiva los comandos en mensajes privados.\n`,
        msgs: {
            reply_off: "✅ Los *COMANDOS EN PRIVADO* han sido desactivados con éxito.",
            reply_on: "✅ Los *COMANDOS EN PRIVADO* han sido activados con éxito."
        },
        function: adminFunctions.comandospvCommand
    },
    taxacomandos: {
        guide: `Ex: *{$p}taxacomandos* 5 - Activa el límite de 5 comandos por minuto por usuario, con 60 segundos de bloqueo.\n`+
        `Ex: *{$p}taxacomandos* 10 80 - Activa el límite de 10 comandos por minuto por usuario, con 80 segundos de bloqueo.\n\n`+
        `*Obs*: Escribe *{$p}taxacomandos* de nuevo para desactivar el límite.\n`,
        msgs: {
            error_max_commands_invalid: "La cantidad máxima de comandos por minuto es inválida, debe ser un número mayor a 3.",
            error_block_time_invalid: "El tiempo de bloqueo es inválido, debe ser un número mayor a 10.",
            reply_on: "✅ La *TASA DE COMANDOS POR MINUTO* ha sido activada.\n\n"+
            '*Configuración actual*: \n'+
            '- *Comandos por minuto*: {$1}\n'+
            '- *Tiempo de bloqueo*: {$2}s\n',
            reply_off: "✅ La *TASA DE COMANDOS POR MINUTO* ha sido desactivada.",
        },
        function: adminFunctions.taxacomandosCommand
    },
    autostickerpv: {
        guide: `Ex: *{$p}autostickerpv* - Activa/desactiva la creación automática de stickers en privado.\n`,
        msgs: {
            reply_off: "✅ El *AUTO-STICKER* en mensajes privados ha sido desactivado.",
            reply_on: "✅ El *AUTO-STICKER* en mensajes privados ha sido activado.",
        },
        function: adminFunctions.autostickerpvCommand
    },
    bcmdglobal: {
        guide: `Ex: *{$p}bcmdglobal* {$p}s {$p}play - Bloquea los comandos {$p}s y {$p}play de forma global.\n\n`+
        `Ex: *{$p}bcmdglobal* sticker - Bloquea todos los comandos de la categoría STICKER.\n\n`+
        `*Obs*: No puedes bloquear comandos de administración.\n`,
        msgs: {
            reply_title: "🔒 *Bloquear comandos - Global*\n\n",
            reply_item_already_blocked: "El comando *{$1}* ya está bloqueado.\n",
            reply_item_blocked: "El comando *{$1}* ha sido bloqueado con éxito.\n",
            reply_item_error: "El comando *{$1}* no puede ser bloqueado.\n",
            reply_item_not_exist: "El comando *{$1}* no existe.\n",
        },
        function: adminFunctions.bcmdglobalCommand
    },
    dcmdglobal: {
        guide: `Ex: *{$p}dcmdglobal* {$p}s {$p}play - Desbloquea los comandos {$p}s y {$p}play de forma global.\n\n`+
        `Ex: *{$p}dcmdglobal* todos - Desbloquea todos los comandos.\n\n`+
        `*Obs*: Revisa los comandos bloqueados con {$p}info.\n`,
        msgs: {
            reply_title: "🔓 *Desbloquear Comandos - Global* \n\n",
            reply_item_unblocked: "El comando *{$1}* ha sido desbloqueado.\n",
            reply_item_not_blocked: "El comando *{$1}* ya está desbloqueado.\n"
        },
        function: adminFunctions.dcmdglobalCommand
    },
    entrargrupo: {
        guide: `Ex: *{$p}entrargrupo* enlace - Se une a un grupo mediante un enlace de invitación.\n`,
        msgs: {
            error_link_invalid: "Este no es un enlace de grupo válido.",
            error_group: "Hubo un error al unirse al grupo, verifica que el enlace sea correcto.",
            reply_pending: "⏳ He enviado una solicitud para unirme, ahora un administrador debe aceptarla.",
            reply: "✅ Me he unido al grupo mediante el enlace proporcionado."
        },
        function: adminFunctions.entrargrupoCommand
    },
    bcgrupos: {
        guide: `Ex: *{$p}bcgrupos* mensaje - Envía un mensaje a todos los *GRUPOS*.\n`,
        msgs: {
            message: `🤖*{$1} - Mensaje para los grupos*\n\n`+
            "{$2}",
            wait: "⏳ En curso, enviando tu mensaje a {$1} grupos.\n\n"+
            "*Tiempo estimado*: {$1} segundos",
            reply: "✅ Anuncio enviado con éxito."
        },
        function: adminFunctions.bcgruposCommand
    },
    fotobot: {
        guide: `Ex: Envía/responde a una *imagen* con *{$p}fotobot* - Cambia la foto del BOT.\n`,
        msgs: {
            reply: "✅ La foto del bot ha sido cambiada con éxito.",
            error_message: "Hubo un error al obtener los datos del mensaje."
        },
        function: adminFunctions.fotobotCommand
    },
    nomebot: {
        guide: `Ex: *{$p}nomebot* MiBot - Cambia el nombre del *BOT* a *MiBot*.\n`,
        msgs: {
            reply: "✅ El nombre del bot ha sido cambiado con éxito.",
        },
        function: adminFunctions.nomebotCommand
    },
    prefixo: {
        guide: `Ex: *{$p}prefixo* . - Cambia el prefijo de los *COMANDOS* a *.*.\n\n`+
        `Soporta los siguientes prefijos: *!* *#* *.* ***\n`,
        msgs: {
            reply: "✅ El prefijo de los comandos ha sido cambiado con éxito.",
            error_not_supported: "Este símbolo no es compatible, solo se permiten: ! # . *"
        },
        function: adminFunctions.prefixoCommand
    },
    listablock: {
        guide: `Ex: *{$p}listablock* - Muestra la lista de usuarios bloqueados por el bot.\n`,
        msgs: {
            reply_title: "🚷 *Usuarios bloqueados* \n\n"+
            "*Total*: {$1}\n\n",
            reply_item: "- *ID*: {$1}\n"+
            "- *Contacto*: +{$2}\n\n",
            error: "El bot no tiene usuarios bloqueados.",
        },
        function: adminFunctions.listablockCommand
    },
    bloquear: {
        guide: `Ex: *{$p}bloquear* @miembro - Bloquea al miembro mencionado.\n\n`+
        `Ex: Responde a alguien con *{$p}bloquear* - Bloquea al usuario respondido.\n`,
        msgs: {
            error_block_admin_bot: "El usuario +{$1} es *admin* del bot, no se puede bloquear.",
            error_already_blocked: "El usuario +{$1} ya está *bloqueado*.",
            error_block: "Hubo un error al bloquear a este usuario, verifica que el número sea correcto.",
            reply: "✅ El usuario +{$1} ha sido *bloqueado* con éxito"
        },
        function: adminFunctions.bloquearCommand
    },
    desbloquear: {
        guide: `Ex: Digita *{$p}desbloquear 1* - Desbloquea al usuario seleccionado.\n\n`+
        `*Obs*: Para ver el ID de los usuarios es necesario revisar el comando *{$p}listablock*\n`,
        msgs: {
            error_already_unblocked: "El usuario +{$1} ya está *desbloqueado*.",
            error_unblock: "Hubo un error al desbloquear a este usuario.",
            reply: "✅ El usuario +{$1} ha sido *desbloqueado* con éxito."
        },
        function: adminFunctions.desbloquearCommand
    },
    recado: {
        guide: `Ex: *{$p}recado* texto - Cambia el estado/info del bot.\n`,
        msgs: {
            reply: '📝 *Estado/Info*:\n\n'+
            "Tu estado ha sido cambiado con éxito a: {$1}"
        },
        function: adminFunctions.recadoCommand
    },
    usuario: {
        guide: `Ex: *{$p}usuario* @usuario - Muestra los datos del usuario mencionado.\n`,
        msgs: {
            error_user_not_found: "Este usuario aún no está registrado.",
            reply: "👤 *Datos del usuario*\n\n"+
            "*Nombre*: {$1}\n"+
            "*Tipo de usuario*: {$2}\n"+
            "*Número*: +{$3}\n"+
            "*Total de comandos*: {$4} comandos"
        },
        function: adminFunctions.usuarioCommand
    },
    desligar: {
        guide: `Ex: *{$p}desligar* - Apaga el bot.\n`,
        msgs: {
            reply: "✅ Entendido, el bot se apagará."
        },
        function: adminFunctions.desligarCommand
    },
    ping: {
        guide: `Ex: *{$p}ping* - Muestra información del sistema y tiempo de respuesta.\n`,
        msgs: {
            reply: "🖥️ *Información general*\n\n"+
            "*SO*: {$1}\n"+
            "*CPU*: {$2}\n"+
            "*RAM*: {$3}GB/{$4}GB\n"+
            "*Respuesta*: {$5}s\n"+
            "*Usuarios registrados*: {$6}\n"+
            "*Grupos registrados*: {$7}\n"+
            "*Online desde*: {$8}"
        },
        function: adminFunctions.pingCommand
    }
}

export default adminCommands
