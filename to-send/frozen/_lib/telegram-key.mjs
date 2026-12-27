// What the Telegram webhook trusts. Nothing here is a secret, and the bot's token is never here.
// Run "Set up the Telegram bot" in mhoydich/officenoun. Its log prints the two lines to copy in.

// SHA-256 (hex) of the webhook secret: the "hook:" line. Empty means everything is refused.
export const HOOKS = [];

// The bot's username without the @, from the "bot:" line. Until it's here, commands with @name,
// replies and mentions in groups are not taken as ours.
export const BOT = '';

// The desk's public key, the same one scripts/discord-read.mjs in officenoun seals to.
export const READER_KEY = 'MCowBQYDK2VuAyEAJAgJ8rSm9IkvM+xJzf1ssfL5pitcmn79x1AR7pUKtmM=';
