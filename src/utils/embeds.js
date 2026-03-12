const { EmbedBuilder } = require('discord.js');
const { colors } = require('../config/constants');

function successEmbed(description) {
  return new EmbedBuilder()
    .setColor(colors.success)
    .setDescription(description);
}

function errorEmbed(description) {
  return new EmbedBuilder()
    .setColor(colors.error)
    .setDescription(`\u274C ${description}`);
}

function infoEmbed(description) {
  return new EmbedBuilder()
    .setColor(colors.info)
    .setDescription(description);
}

function warnEmbed(description) {
  return new EmbedBuilder()
    .setColor(colors.warning)
    .setDescription(`\u26A0\uFE0F ${description}`);
}

module.exports = { successEmbed, errorEmbed, infoEmbed, warnEmbed };
