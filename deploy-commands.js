require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const token = process.env.TOKEN;
if(!token) {
  return;
} else {
  console.log("TOKEN: ✅")
}
const clientId = process.env.CLIENT_ID;
if(!clientId) {
  return;
} else {
  console.log("CLIENTID: ✅")
}


const guildId = process.env.GUILD_ID;
if(!guildId) {
  return;
} else {
  console.log("GUILDID: ✅");
}

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

async function deployCommands() {
  const commands = [];

  for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    if ('data' in command && 'execute' in command) {
      commands.push(command.data.toJSON());
    } else {
      console.log(`[WARNING] The command at ${file} is missing a required "data" or "execute" property.`);
    }
  }

  const rest = new REST().setToken(token);

  try {
    console.log(`Started refreshing ${commands.length} global application (/) commands.`);

    await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands }
    );

    await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands }
    );

    console.log('Successfully reloaded global application (/) commands.');
  } catch (error) {
    console.error(error);
  }
}

module.exports = deployCommands;
