import * as infoFunctions from "./info.functions.commands.js"

const infoCommands = {
    menu: {
        guide: `Ex: *{$p}menu* - Muestra el menú de comandos generales.\n`,
        msgs: {
            reply: "Hola, *{$1}*\n"+
            "Tipo de Usuario: *{$2}*\n"+
            "Comandos realizados: *{$3}*\n"+
            '────────────────────────\n',
            error_user_not_found: "Usuario no encontrado en la base de datos.",
            error_invalid_option: "La opción seleccionada no existe en el menú.",
        },
        function: infoFunctions.menuCommand
    },
    reportar: {
        guide: `Ex: *{$p}reportar* mensaje - Reporta un problema a la administración del Bot.\n`,
        msgs: {
            reply: `✅ Gracias, tu problema ha sido reportado con éxito y será analizado por el dueño.`,
            error: 'No fue posible enviar el mensaje al dueño, ya que aún no está registrado.',
            reply_admin: "‼️ *Reporte*\n\n"+
            "*Usuario*: {$1}\n"+
            "*Contacto*: http://wa.me/{$2}\n"+
            "*Problema*: {$3}\n"
        },
        function: infoFunctions.reportarCommand
    },
    meusdados: {
        guide: `Ex: *{$p}meusdados* - Muestra tus datos generales como comandos, mensajes, tipo de usuario, etc.\n`,
        msgs: {
            reply: "📊 *Tus datos de uso*\n\n"+
            "*Tipo de usuario*: {$1}\n"+
            "*Nombre*: {$2}\n"+
            "*Comandos usados*: {$3} comandos\n",
            error_not_found: 'Usuario no encontrado.'
        },
        function: infoFunctions.meusdadosCommand
    },
    info: {
        guide: `Ex: *{$p}info* - Muestra la información completa del bot, incluyendo las configuraciones actuales.\n`,
        msgs: {
            reply_title:"*Nombre del bot*: {$1}\n"+
            "*En línea desde*: {$2}\n"+
            "*Versión*: {$3}\n"+
            "*GitHub*: https://github.com/victorsouzaleal/lbot-whatsapp\n"+
            "*Comandos ejecutados*: *{$4}*\n"+
            "*Contacto de los administradores*:\n{$5}\n",
            reply_title_resources: '🤖 *Recursos del bot*\n\n',
            reply_item_adminmode_on: "*Modo ADMIN*: ✅\n",
            reply_item_adminmode_off: "*Modo ADMIN*: ❌\n",
            reply_item_autosticker_on: "*Auto-Sticker PV*: ✅\n",
            reply_item_autosticker_off: "*Auto-Sticker PV*: ❌\n",
            reply_item_commandspv_on: "*Comandos PV*: ✅\n",
            reply_item_commandspv_off: "*Comandos PV*: ❌\n",
            reply_item_commandsrate_on: "*Tasa de comandos*: ✅\n"+
            "- *{$1}* cmds/minuto\n"+
            "- Bloqueeo: *{$2}s*\n",
            reply_item_commandsrate_off: "*Tasa de comandos*: ❌\n",
            reply_item_blockcmds_on: "*Bloqueo de comandos*: ✅\n"+
            "- Bloqueados: *{$1}*\n",
            reply_item_blockcmds_off: "*Bloqueo de comandos*: ❌\n",
            reply_item_blocked_count: "*Usuarios bloqueados*: *{$1}*\n",
        },
        function: infoFunctions.infoCommand
    }
}

export default infoCommands