const { 
  Client, 
  GatewayIntentBits, 
  MessageFlags, 
  ContainerBuilder, 
  TextDisplayBuilder, 
  SectionBuilder, 
  ThumbnailBuilder, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle, 
  SeparatorBuilder,
  SeparatorSpacingSize,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder
} = require('discord.js');
const config = require('./config.json');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

function createWelcomeContainer(member) {
  const header = new SectionBuilder()
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(`# Welcome To ${member.guild.name}`),
      new TextDisplayBuilder().setContent(`Welcome <@${member.id}>!`),
      new TextDisplayBuilder().setContent(`> [Anc](https://discord.com/channels/1390723374191218830/1392876899105243209) | [Chat](https://discord.com/channels/1390723374191218830/1415701798106435656)`)
    )
    .setThumbnailAccessory(
      new ThumbnailBuilder().setURL(member.user.displayAvatarURL({ extension: 'png' }))
    );

  const stats = new TextDisplayBuilder()
    .setContent(`**Now we got ${member.guild.memberCount} member**`);

  const welcomeGif = new MediaGalleryBuilder()
    .addItems(
      new MediaGalleryItemBuilder()
        .setURL('https://s13.gifyu.com/images/b7EV2.gif')
        .setDescription('Welcome GIF')
    );

  const buttons = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setLabel('Voice Now!').setStyle(ButtonStyle.Link).setURL('https://discord.com/channels/1390723374191218830/1392008556793954345'),
    new ButtonBuilder().setLabel('Me').setStyle(ButtonStyle.Link).setURL('https://dollhouse.indevs.in/')
  );

  const container = new ContainerBuilder()
    .addSectionComponents(header)
    .addSeparatorComponents(
      new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small)
    )
    .addTextDisplayComponents(stats)
    .addSeparatorComponents(
      new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small)
    )
    .addMediaGalleryComponents(welcomeGif)
    .addActionRowComponents(buttons);
    
  return container;
}

client.on('guildMemberAdd', async (member) => {
  const channel = member.guild.channels.cache.get(config.channelId);
  if (!channel) return;

  const welcomeCard = createWelcomeContainer(member);

  channel.send({
    components: [welcomeCard],
    flags: MessageFlags.IsComponentsV2
  }).catch(console.error);
});

client.login(config.token);