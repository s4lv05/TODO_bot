const { SlashCommandBuilder } = require('discord.js');
const { loadTodos, saveTodos } = require('../utils/todoStore');
const { updateTodoMessage } = require('../utils/todoUpdater');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('donetodo')
    .setDescription('Segna un task come completato')
    .addIntegerOption(option =>
      option.setName('numero')
        .setDescription('Numero del task completato')
        .setRequired(true)),

  async execute(interaction, client) {
    //await interaction.deferReply({ flags: 64 });

    const index = interaction.options.getInteger('numero') - 1;
    const guildId = interaction.guild.id;

    const todos = loadTodos();
    if (!todos[guildId] || !todos[guildId].tasks[index]) {
      return interaction.editReply('❌ Task non trovato.');
    }

    const removed = todos[guildId].tasks.splice(index, 1);
    saveTodos(todos);
    await updateTodoMessage(client, guildId);

    //await interaction.editReply(`✅ Task completato: **${removed[0]}**`);
    interaction.reply({ content: '✅ Task completato!', fetchReply: true }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 3000));
  }
};
