const { SlashCommandBuilder } = require('discord.js');
const { loadTodos, saveTodos } = require('../utils/todoStore');
const { updateTodoMessage } = require('../utils/todoUpdater');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('settodo')
    .setDescription('Imposta il canale per la TODO list')
    .addChannelOption(option =>
      option.setName('channel')
        .setDescription('Canale dove mostrare la TODO list')
        .setRequired(true)),

  async execute(interaction, client) {
    await interaction.deferReply({ flags: 64 });

    const channel = interaction.options.getChannel('channel');
    const guildId = interaction.guild.id;

    const todos = loadTodos();
    if (!todos[guildId]) todos[guildId] = { tasks: [] };
    todos[guildId].channelId = channel.id;
    todos[guildId].messageId = null;

    saveTodos(todos);
    await updateTodoMessage(client, guildId);

    await interaction.editReply(`✅ TODO list impostata su ${channel}`);
  }
};
