const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys");

const reminders = [
    { time: "07:00", text: "🌅 Selamat pagi! Jangan lupa semangat hari ini!" },
    { time: "12:00", text: "☀️ Istirahat dulu ya, jangan lupa makan siang!" },
    { time: "19:00", text: "🌙 Malam sudah tiba, jangan lupa evaluasi hari ini!" }
];

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState("auth");

    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: true
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", (update) => {
        console.log("Bot aktif...");
    });

    setInterval(async () => {
        const now = new Date();
        const time = now.toTimeString().slice(0,5);

        for (let r of reminders) {
            if (r.time === time) {
                // GANTI "GROUP_ID" nanti setelah kamu ambil ID grup
                await sock.sendMessage("GROUP_ID", { text: r.text });
                console.log("Sent:", r.text);
            }
        }
    }, 60000);
}

startBot();