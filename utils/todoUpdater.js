const { EmbedBuilder } = require('discord.js');
const { loadTodos, saveTodos } = require('./todoStore');

async function updateTodoMessage(client, guildId) {
  if (!client) {
    console.error("❌ updateTodoMessage ha ricevuto un client undefined!");
    return;
  }

  const todos = loadTodos();
  const guildData = todos[guildId];
  if (!guildData || !guildData.channelId) return;

  const channel = await client.channels.fetch(guildData.channelId).catch(() => null);
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setTitle('📋 TODO List')
    .setDescription(
      guildData.tasks.length > 0
        ? guildData.tasks.map((t, i) => `**${i + 1}.** ${t}`).join('\n')
        : '_Nessun task_'
    )
    .setColor('Blue')
    .setTimestamp();

  let message;
  if (guildData.messageId) {
    message = await channel.messages.fetch(guildData.messageId).catch(() => null);
  }

  if (message) {
    await message.edit({ embeds: [embed] });
  } else {
    const newMessage = await channel.send({ embeds: [embed] });
    guildData.messageId = newMessage.id;
    saveTodos(todos);
  }
}

module.exports = { updateTodoMessage };
