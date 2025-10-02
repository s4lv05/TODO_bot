const { SlashCommandBuilder } = require('discord.js');
const { loadTodos } = require('../utils/todoStore');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('listtodo')
    .setDescription('Mostra i task attuali'),

  async execute(interaction) {
    //await interaction.deferReply({ flags: 64 });

    const guildId = interaction.guild.id;
    const todos = loadTodos();

    if (!todos[guildId] || todos[guildId].tasks.length === 0) {
      //return interaction.editReply('📋 Nessun task presente.');
      return interaction.reply({ content: '📋 Nessun task presente.', fetchReply: true }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 3000));
    }

    const list = todos[guildId].tasks.map((t, i) => `**${i + 1}.** ${t}`).join('\n');
    //await interaction.editReply(`📋 TODO attuali:\n${list}`);
    interaction.reply({ content: '📋 TODO attuali:\n${list}', fetchReply: true }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 3000));
  }
};
