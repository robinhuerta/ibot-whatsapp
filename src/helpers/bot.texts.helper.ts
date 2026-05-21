const botTexts = {
    starting: "  _____     ______      ___    _________  \r\n |_   _|   |_   _ \\   .'   `. |  _   _  | \r\n   | |       | |_) | /  .-.  \\|_/ | | \\_| \r\n   | |   _   |  __'. | |   | |    | |     \r\n  _| |__/ | _| |__) |\\  `-'  /   _| |_    \r\n |________||_______/  `.___.'   |_____|   \r\n" + "\n  Iniciando en la versión {$1}\n",
    connecting: '⏱ Conectando... El bot se está conectando y sincronizando las conversaciones si es necesario (Esto puede llevar algo de tiempo)',
    bot_data: "✓ Datos del BOT obtenidos",
    no_update_available: '✓ No hay actualizaciones disponibles, tu bot está en la versión más reciente.',
    update_available: '! Se ha encontrado una nueva actualización, espera a que termine la actualización...',
    error_check_update: 'No fue posible verificar si hay actualizaciones disponibles, el bot se iniciará.',
    bot_updated: 'Tu bot se ha actualizado con éxito y se apagará, inícialo de nuevo.',
    not_connected: '! Parece que no tienes un dispositivo conectado.\n',
    input_connection_method: '¿Qué método prefieres usar para conectarte?\n\n' +
        '1 - Código QR\n' +
        '2 - Código de Emparejamiento\n\n',
    input_phone_number: '\nEscribe aquí el número en el que estará el bot, el número debe tener el código internacional' +
        '(Ej: 34612345678) -> ',
    show_pairing_code: 'Tu código de emparejamiento es {$1}',
    server_started: '✓ ¡Servidor iniciado!',
    groups_loaded: '✓ Todos los grupos han sido cargados y actualizados.',
    admin_registered: `✅ Tu número ha sido registrado como DUEÑO, ahora puedes usar los comandos de {$p}admin`,
    new_user: "🤖 Bienvenido(a) a {$1}\n\n" +
        `👋 Hola {$2}, veo que eres un usuario nuevo. Para abrir el menú de comandos escribe *{$p}menu*`,
    new_group: "Saludos *{$1}*, si tienen alguna duda solo escriban " + `*{$p}menu*`,
    guide_header_text: '❔ USO DEL COMANDO ❔\n\n',
    no_guide_found: 'No se encontró una guía para este comando.',
    error_command_usage: "Parece que has usado el comando *{$1}* incorrectamente o no sabes cómo usarlo.\n\n" +
        "{$2}",
    error_command: "❗ No fue posible realizar el comando *{$1}*.\n\n" +
        "*Motivo* : {$2}\n",
    library_error: 'Hubo un error interno al realizar este comando, inténtalo de nuevo más tarde.',
    command_rate_limited_message: "No puedes enviar comandos por *{$1}* segundos, relájate un poco.",
    group_blocked_command: "El comando *{$1}* está temporalmente bloqueado en este grupo por el administrador.",
    globally_blocked_command: "El comando *{$1}* no está disponible en este momento por orden del administrador, inténtalo de nuevo más tarde.",
    detected_link: "🤖 Oye @{$1}, el ANTI-LINK está activado y se detectó un posible enlace en tu mensaje, ha sido borrado por seguridad.",
    group_welcome_message: "👋 Hola, @{$1}\n" +
        "Bienvenido(a) al grupo *{$2}*\n\n" +
        "{$3}" +
        `Escribe *{$p}menu* para ver los comandos.`,
    ban_message: "✅ Entendido, +{$1} será baneado.\n\n" +
        "*Tipo*: BAN MANUAL\n" +
        "*Quién baneó*: {$2}",
    blacklist_ban_message: "✅ Entendido, +{$1} será baneado.\n\n" +
        "*Tipo*: LISTA NEGRA\n" +
        "*Quién baneó*: {$2}",
    antifake_ban_message: "✅ Entendido, +{$1} será baneado.\n\n" +
        "*Motivo*: ANTI-FAKE\n" +
        "*Quién baneó*: {$2}",
    antiflood_ban_messages: "✅ Entendido, +{$1} será baneado.\n\n" +
        "*Motivo*: ANTI-FLOOD\n" +
        "*Quién baneó*: {$2}",
    sync_blacklist: '✅ Se han baneado {$1} miembros en la sincronización de la LISTA NEGRA',
    sync_antifake: '✅ Se han baneado {$1} miembros en la sincronización del ANTI-FAKE',
    sync_antiflood: '✅ Se han baneado {$1} miembros en la sincronización del ANTI-FLOOD',
    owner_registered: '✓ Número del DUEÑO configurado.',
    owner_not_found: 'El número del DUEÑO aún no ha sido configurado, escribe !admin para registrar tu número como dueño del bot.',
    migrating_database: '! La base de datos está siendo migrada, por favor espera...',
    user_types: {
        owner: '💻 Dueño',
        admin: '⭐ Admin',
        user: '👤 Usuario',
    },
    disconnected: {
        command: "La conexión con WhatsApp fue cerrada por comando del Administrador.",
        fatal_error: "La conexión con WhatsApp fue cerrada debido a un fallo grave en el código.",
        logout: "Tu sesión con WhatsApp ha sido cerrada, conéctate de nuevo.",
        restart: "Tu conexión con WhatsApp necesita ser reiniciada, intentando reconectar...",
        bad_connection: "Tu conexión con WhatsApp fue cerrada, intentando reconectar... Motivo: {$1} - {$2}"
    },
    permission: {
        group: 'Este comando solo puede ser usado en *grupos*.',
        bot_group_admin: 'Este comando solo puede realizarse si el bot es *administrador del grupo*.',
        ban_admin: 'El bot no tiene permiso para *banear a un administrador*.',
        admin_group_only: 'Solo los *administradores del grupo* pueden usar este comando.',
        admin_bot_only: 'Solo los *administradores del bot* pueden usar este comando.',
        owner_bot_only: 'Solo el *dueño del bot* puede usar este comando.',
        owner_group_only: 'Solo el *dueño del grupo* puede usar este comando.',
    }
}

export default botTexts
