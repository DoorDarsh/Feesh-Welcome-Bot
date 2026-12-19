import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver

const app = new App({
 token: process.env.SLACK_BOT_TOKEN!,
 signingSecret: process.env.SIGNING_SECRET!,
});

const factsByCategory: Record<string, string[]> = {
  fish: [
    "Clownfish are all born male, and the dominant one can switch to female if the group loses its breeding female. 🐠",
    "Seahorses are the only animals where the male gets pregnant and gives birth. 🐴",
    "Parrotfish sleep inside a transparent mucus bubble they blow from their mouths to hide their scent from predators. 🐟",
    "Flying fish don't actually fly-they launch themselves out of the water and glide up to 650 feet using wing-like fins. ✈️",
    "Goldfish don't have a 3-second memory; they can actually remember things for months and recognize human faces. 🐡",
  ],
  shark: [
    "Sharks have been on Earth for over 400 million years-older than dinosaurs, trees, and even the rings of Saturn. 🦈",
    "Sharks don't have a single bone in their bodies; their skeletons are made entirely of lightweight cartilage. 🦴",
    "Greenland sharks are the longest-living vertebrates known, with some living between 250 and 500 years. ⏳",
    "A shark can lose over 30,000 teeth in its lifetime and continuously grows new ones on a conveyor-belt system. 🦷",
    "Hammerhead sharks have 360-degree vision thanks to the wide placement of their eyes. 👀",
  ],
  whale: [
    "A blue whale's heart is roughly the size of a small golf cart and weighs about 400 pounds. 🐋",
    "Sperm whales sleep vertically in the water in short 10-to-15-minute naps. 💤",
    "Dolphins give themselves unique 'signature whistles' that act just like names so they can call out to each other. 🐬",
    "Narwhal tusks are actually an overgrown, spiral-shaped canine tooth packed with millions of nerve endings. 🦄",
    "Humpback whales compose complex songs that evolve every year and spread across entire ocean basins. 🎶",
  ],
  cephalopod: [
    "Octopuses have three hearts, nine brains (one central brain and one in each arm), and blue, copper-based blood. 🐙",
    "Cuttlefish are colorblind, yet they can change both their skin color and texture in milliseconds to match any background. 🎨",
    "Squid have donut-shaped brains, and their esophagus passes right through the middle of it. 🦑",
    "Mimic octopuses can impersonate over 15 different marine species, including sea snakes, lionfish, and flatfish. 🎭",
  ],
  crustacean: [
    "Mantis shrimp punch with the speed of a .22 caliber bullet—fast enough to boil the water around their claws. 🦐",
    "Lobsters taste with their legs and chew with teeth located inside their stomachs. 🦞",
    "Pistol shrimp snap their claw so fast it creates a cavitation bubble that reaches temperatures nearly as hot as the sun. 💥",
    "Decorator crabs stick living anemones, sponges, and seaweed onto their shells as living camouflage. 🦀",
  ],
  deepsea: [
    "More people have walked on the Moon than have visited the deepest part of the ocean, the Mariana Trench. 🌑",
    "Deep-sea anglerfish females are huge compared to males-when a male finds a mate, he bites onto her and permanently fuses into her body. 🏮",
    "Vampire squids don't actually drink blood; they eat 'marine snow' (bits of dead plankton and organic debris drifting down from above). ❄️",
    "Many deep-sea creatures produce bioluminescence-light made through chemical reactions-to hunt, hide, or attract mates in total darkness. ✨",
  ],
};

const allFacts = Object.values(factsByCategory).flat();

const fishyWords = /\b(salmon|cod|whale|shark|dolphin|tuna|trout|clownfish|goldfish|bass|tilapia|halibut|mackerel|sardine|anchovy|eel|octopus|squid|jellyfish|starfish|crab|lobster|shrimp|fish)s?\b/i;

(async () => {
    app.event("member_joined_channel", async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`A new fish has joined La Ocean. Everybody give <@${event.user}> a fishy welcome.`)
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');

    app.message(fishyWords, async ({ message, say }) => {
    if ("subtype" in message && message.subtype) return; // Prevents bot loops
    if (message.channel === process.env.CHANNEL_ID) {
      await say("something smells fishy");
    }
  });

   app.command("/fishfact", async ({ command, ack, say }) => {
    await ack();

    const topic = command.text.trim().toLowerCase();
    const chosenList = factsByCategory[topic] || allFacts;
    const fact = chosenList[Math.floor(Math.random() * chosenList.length)];

    const label = factsByCategory[topic]
      ? topic.charAt(0).toUpperCase() + topic.slice(1)
      : "Ocean";

    await say(`🌊 *${label} Fact:* ${fact}`);
  });

})();

