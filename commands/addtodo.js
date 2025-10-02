const { SlashCommandBuilder } = require('discord.js');
const { loadTodos, saveTodos } = require('../utils/todoStore');
const { updateTodoMessage } = require('../utils/todoUpdater');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('addtodo')
    .setDescription('Aggiunge un task alla TODO list')
    .addStringOption(option =>
      option.setName('task')
        .setDescription('Il task da aggiungere')
        .setRequired(true)),

  async execute(interaction, client) {
    //await interaction.deferReply({ flags: 64 });

    const task = interaction.options.getString('task');
    const guildId = interaction.guild.id;

    const todos = loadTodos();
    if (!todos[guildId]) todos[guildId] = { tasks: [] };
    todos[guildId].tasks.push(task);

    saveTodos(todos);
    await updateTodoMessage(client, guildId);

    //await interaction.editReply(`✅ Task aggiunto: **${task}**`);
    interaction.reply({ content: '✅ Task aggiunto!', fetchReply: true }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 3000));

  }
};
