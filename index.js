// Load environment variables
require("dotenv").config();

// Import discord.js and SAMP query
const { Client, GatewayIntentBits } = require("discord.js");
const SAMPQuery = require("samp-query");
const express = require("express"); // For web server

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// ----------------- Web server (keep bot alive) -----------------
const app = express();

app.get("/", (req, res) => {
    res.send("✅ Bot is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Web server running on port ${PORT}`));

// ----------------- Discord bot events -----------------
client.once("ready", () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
    client.user.setActivity("Type /help when you need help");

    // Get your staff channel by ID
    const staffChannelId = process.env.STAFF_CHANNEL_ID; // add STAFF_CHANNEL_ID in your .env
    const staffChannel = client.channels.cache.get(staffChannelId);

    if (!staffChannel) {
        console.error("❌ Staff channel not found!");
        return;
    }

    // Roles message with emojis
    const rolesMessage = `
👑 Ownership   
⚜️ Founder  
🛡️ Over Lord  
🌌 Void Sovereign  
🔹 Discord Moderator  
🗡️ Shadow Commander  
👻 Spectral Manager  
🌙 Void Moderator  
🔥 Ember Senior Admin  
💀 Phantom Head Admin  
🛡️ Sentinel Admin
`;

    // Send roles message every 30 minutes (1800000 ms)
    setInterval(() => {
        staffChannel.send(rolesMessage);
    }, 1800000);
});


client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith("/")) return;

    const command = message.content.slice(1).toLowerCase();

    if (command === "staff") {
        const staffChannelId = process.env.STAFF_CHANNEL_ID;
        const staffChannel = client.channels.cache.get(staffChannelId);
        if (staffChannel) {
            staffChannel.send("📝 Staff message triggered manually!");
        } else {
            message.reply("❌ Staff channel not found!");
        }
    }
});

// Login the bot
client.login(process.env.DISCORD_TOKEN)
    .then(() => console.log("Login successful!"))
    .catch(console.error);
