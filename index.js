const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys')
const qrcode = require('qrcode-terminal')

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info')

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false, // ← turn OFF Baileys' default QR
  })

  sock.ev.on('connection.update', ({ qr, connection }) => {
    if (qr) {
      // small: true makes the QR compact and Railway-friendly
      qrcode.generate(qr, { small: true })
    }
    if (connection === 'open') {
      console.log('✅ WhatsApp connected!')
    }
  })

  sock.ev.on('creds.update', saveCreds)
}

startBot()