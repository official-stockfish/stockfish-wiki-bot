const {
	ContextMenuCommandBuilder,
	ApplicationCommandType,
} = require("discord.js");

const { chessify } = require("../app/chessify");

const data = new ContextMenuCommandBuilder()
	.setName("chessify")
	.setType(ApplicationCommandType.Message);

module.exports = {
	data: data,
	async execute(interaction) {
		const formatted = chessify(interaction.targetMessage.content);

		if (!formatted || formatted === "error") {
			await interaction.reply({
				content: "Could not format message",
				ephemeral: true,
			});
			return;
		}

		await interaction.reply(formatted);
	},
};
