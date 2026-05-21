import * as stickerFunctions from './sticker.functions.commands.js'

const stickerCommands = {
    s: {
        guide: `Ex: Envía/responde a una *IMAGEN/VIDEO* con *{$p}s* - Lo convierte en sticker.\n`+
        `Ex: Envía/responde a una *IMAGEN* con *{$p}s 1* - Lo convierte en sticker circular.\n`+
        `Ex: Envía/responde a una *IMAGEN* con *{$p}s 2* - Lo convierte en sticker sin perder la proporción.\n`,
        msgs: {
            error_limit: 'El video/gif debe tener un máximo de 8 segundos.',
            error_message: "Hubo un error al obtener los datos del mensaje.",
            author_text: 'Solicitado por: {$1}'
        },
        function: stickerFunctions.sCommand
    },
    simg: {
        guide: `Ex: Responde a un sticker con *{$p}simg* - Convierte el sticker en imagen.\n\n`+
        `*Obs*: Este comando funciona solo con *STICKERS NO ANIMADOS*.\n`,
        msgs: {
            error_sticker: `Este comando solo se puede usar respondiendo a stickers.`
        },
        function: stickerFunctions.simgCommand
    },
    ssf: {
        guide: `Ex: Envía/responde a una *imagen* con *{$p}ssf* - Quita el fondo de la imagen y la convierte en sticker.\n\n`+
        `*Obs*: Este comando funciona solo con *IMÁGENES*.\n`,
        msgs: {
            wait: `[ESPERA] 📸 El fondo de la imagen se está eliminando y el sticker se enviará pronto.`,
            error_image: `Este comando solo es válido para imágenes.`,
            error_message: "Hubo un error al obtener los datos del mensaje.",
            author_text: 'Solicitado por: {$1}'
        },
        function: stickerFunctions.ssfCommand
    },
    emojimix: {
        guide: `Ex: *{$p}emojimix* 💩+😀 - Une los dos emojis y los convierte en sticker.\n\n`+
        `*Obs*: No todos los emojis son compatibles, así que ve probando diferentes combinaciones.\n`,
        msgs: {
            error_emoji: "El emoji {$1} no es compatible para esta unión",
            error_emojis: "Los emojis {$1} y {$2} no son compatibles para la unión",
            error_not_found: "No se encontró una unión válida para estos emojis",
            author_text: 'Solicitado por: {$1}'
        },
        function: stickerFunctions.emojimixCommand
    },
    snome: {
        guide: `Ex: Responde a un *STICKER* con *{$p}snome* pack, autor - Cambia el nombre del pack y del autor del sticker.`,
        msgs: {
            error_message: "Hubo un error al obtener los datos del mensaje."
        },
        function: stickerFunctions.snomeCommand
    }
}

export default stickerCommands