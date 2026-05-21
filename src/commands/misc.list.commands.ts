import * as miscFunctions from './misc.functions.commands.js'

const miscCommands = {
    sorteio: {
        guide: `Ex: *{$p}sorteio* 100 - Sortea un número aleatorio del 1 al 100.\n`,
        msgs: {
            reply: `🎲 *Sorteo (Número)*: \n\n`+
            `El número sorteado fue *{$1}*`,
            error_invalid_value: 'El valor del número ingresado es inválido, elige un número mayor que 1.'
        },
        function: miscFunctions.sorteioCommand
    },
    sorteiomembro: {
        guide: `Ex: *{$p}sorteiomembro* - Sortea un miembro aleatorio del grupo.\n`,
        msgs: {
            reply: `🎲 *Sorteo (Miembro)*: \n\n`+
            `El miembro sorteado fue @{$1}`,
        },
        function: miscFunctions.sorteiomembroCommand
    },
    mascote: {
        guide: `Ex: *{$p}mascote* - Muestra al inigualable y omnipotente WhatsApp Jr.\n`,
        msgs: {
            reply: 'WhatsApp Jr.'
        },
        function: miscFunctions.mascoteCommand
    },
    viadometro: {
        guide: `Ex: *{$p}viadometro* @miembro - Mide el nivel de gay del miembro mencionado.\n\n`+
        `Ex: Responde con *{$p}viadometro* - Mide el nivel de gay del miembro respondido.\n`,
        msgs: {
            error_mention: "Solo se debe mencionar a un miembro a la vez.",
            error_message: "Hubo un error al obtener los datos del mensaje.",
            reply: "🏳️‍🌈 *Gaymetro*\n\n"+
            'Se detectó un nivel de gay de *{$1}%*'
        },
        function: miscFunctions.viadometroCommand
    },
    detector: {
        guide: `Ex: Responde con *{$p}detector* - Muestra el resultado de la máquina de la verdad.\n`,
        msgs: {
            wait: "⏳ Calibrando la máquina de la verdad",
            error_message: "Hubo un error al obtener los datos del mensaje."
        },
        function: miscFunctions.detectorCommand
    },
    roletarussa: {
        guide: `Ex: *{$p}roletarussa* - Prueba tu suerte en la ruleta rusa.\n\n`,
        msgs: {
            reply_alive: '🔫 *Ruleta rusa*\n\n'+
            "😁 El arma no disparó, sobreviviste a la ruleta rusa.",
            reply_dead: '🔫 *Ruleta rusa*\n\n'+
            "💀 El arma disparó, moriste.",
        },
        function: miscFunctions.roletarussaCommand
    },
    casal: {
        guide: `Ex: *{$p}casal* - Elige a 2 personas aleatorias del grupo para formar una pareja.\n`,
        msgs: {
            error: "Este comando necesita al menos 2 miembros en el grupo.",
            reply: '👩‍❤️‍👨 *Pareja*\n\n'+
            "💕 Hay mucha química entre @{$1} y @{$2}"
        },
        function: miscFunctions.casalCommand
    },
    caracoroa: {
        guide: `Ex: *{$p}caracoroa* cara - Eliges cara y lanzas la moneda.\n\n`+
        `Ex: *{$p}caracoroa* cruz - Eliges cruz y lanzas la moneda.\n`,
        msgs: {
            wait: "🪙 Lanzando la moneda ",
            reply_victory: "😁 *¡Victoria!*\n\n"+
            "El resultado fue *{$1}*\n",
            reply_defeat: "😭 *¡Derrota!*\n\n"+
            "El resultado fue *{$1}*\n"
        },
        function: miscFunctions.caracoroaCommand
    },
    ppt: {
        guide: `Ex: *{$p}ppt* piedra - Eliges piedra para jugar piedra, papel o tijera.\n\n`+
        `Ex: *{$p}ppt* papel - Eliges papel para jugar piedra, papel o tijera.\n\n`+
        `Ex: *{$p}ppt* tijera - Eliges tijera para jugar piedra, papel o tijera.\n`,
        msgs: {
            error: "[❗] Debes elegir entre *piedra*, *papel* o *tijera*",
            reply_victory: "😁 *¡Victoria!*\n\n"+
            "Elegiste {$1} y el bot eligió {$2}\n",
            reply_defeat: "😭 *¡Derrota!*\n\n"+
            "Elegiste {$1} y el bot eligió {$2}\n",
            reply_draw: "😐 *¡Empate!*\n\n"+
            "Elegiste {$1} y el bot eligió {$2}\n"
        },
        function: miscFunctions.pptCommand
    },
    gadometro: {
        guide: `Ex: *{$p}gadometro* @miembro - Mide el nivel de gado/simp del miembro mencionado.\n\n`+
        `Ex: Responde con *{$p}gadometro* - Mide el nivel de gado/simp del miembro respondido.\n`,
        msgs: {
            error_mention: "Solo se debe mencionar a un miembro a la vez.",
            error_message: "Hubo un error al obtener los datos del mensaje.",
            reply: "🐃 *Gadómetro*\n\n"+
            'Se detectó un nivel de gado de *{$1}%*'
        },
        function: miscFunctions.gadometroCommand
    },
    bafometro: {
        guide: `Ex: *{$p}bafometro* @miembro - Mide el nivel de alcohol del miembro mencionado.\n\n`+
        `Ex: Responde con *{$p}bafometro* - Mide el nivel de alcohol del miembro respondido.\n`,
        msgs: {
            reply: "🍺 *Alcoholímetro*\n\n"+
            'Se detectó un nivel de alcohol de *{$1}%*',
            error_mention: "Solo se debe mencionar a un miembro a la vez.",
            error_message: "Hubo un error al obtener los datos del mensaje.",
        },
        function: miscFunctions.bafometroCommand
    },
    top5: {
        guide: `Ex: *{$p}top5* tema - Muestra un ranking de 5 miembros aleatorios con el tema que elijas.\n`,
        msgs: {
            error_members: "El grupo debe tener al menos 5 miembros para usar este comando.",
            reply_title: "🏆 *TOP 5 {$1}*\n\n",
            reply_item: "{$1} {$2}° Lugar - @{$3}\n"
        },
        function: miscFunctions.top5Command
    },
    par: {
        guide: `Ex: *{$p}par* @miembro1 @miembro2 - Mide el nivel de compatibilidad entre los 2 miembros.\n`,
        msgs: {
            reply: "👩‍❤️‍👨 *Compatibilidad*\n\n"+
            'La probabilidad de éxito entre @{$1} y @{$2} es de *{$3}%*'
        },
        function: miscFunctions.parCommand
    },
    chance: {
        guide: `Ex: *{$p}chance ser rico* - Calcula tu probabilidad sobre un tema aleatorio.\n`,
        msgs: {
            reply: "📊 *Probabilidad*\n\n"+
            'Tienes un *{$1}%* de probabilidad de *{$2}*',
        },
        function: miscFunctions.chanceCommand
    }, 
    frase: {
        guide: `Ex: *{$p}frase* - Muestra una frase aleatoria armada con las cartas de Cartas contra la Humanidad.\n`,
        msgs: {
            reply: "🙊 *Frases de WhatsApp Jr.*\n\n"+
            '{$1}'
        },
        function: miscFunctions.fraseCommand
    },
    simi: {
        guide: `Ex: *{$p}simi* mensaje - Chatea con la inteligencia artificial del bot.\n`,
        msgs: {
            reply: "🤖 *Simi IA*:\n\n"+
            "{$1}"
        },
        function: miscFunctions.simiCommand
    },
    ia: {
        guide: `Ex: *{$p}ia* mensaje - Chatea con la inteligencia artificial del bot.\n`,
        msgs: {
            reply: "🤖 *IA*:\n\n"+
            "{$1}"
        },
        function: miscFunctions.simiCommand
    }
}

export default miscCommands