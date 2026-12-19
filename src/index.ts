import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
 token: process.env.SLACK_BOT_TOKEN!,
 signingSecret: process.env.SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`A new fish has joined La Ocean. Everybody give <@${event.user}> a fishy welcome.`)
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();

