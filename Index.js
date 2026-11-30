const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log('✨ Hinata-chan. MD está lista! ✨');
  client.user.setActivity('con Isa y sus amigos 💜', { type: 'PLAYING' });
});

client.on('messageCreate', message => {
  if (message.author.bot) return;
  
  if (message.content === '!hola') {
    message.reply(`¡Holaaa ${message.author}! ✨💜 Soy **Hinata-chan. MD** ¡Qué gusto verte! ✨`);
  }
  
  if (message.content === '!ayuda') {
    const embed = new EmbedBuilder()
      .setColor('#b48ead')
      .setTitle('🌸 Comandos de Hinata-chan. MD')
      .setDescription('¡Estos son mis comandos! ✨')
      .addFields(
        { name: '!hola', value: 'Te saludo con cariño 💜' },
        { name: '!ayuda', value: 'Muestra esta lista 📜' },
        { name: '!suerte', value: 'Te desea buena suerte 🍀' }
      );
    message.channel.send({ embeds: [embed] });
  }
  
  if (message.content === '!suerte') {
    message.reply('✨ ¡Mucha suerte! Que todo te salga hermoso ✨🍀💜');
  }
});

client.login(process.env.DISCORD_TOKEN);
