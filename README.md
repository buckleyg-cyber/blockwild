# Blockwild

A 3D block world adventure for the browser that sneaks in spelling, reading, maths, telling the time, science, maps and simple coding. Made for tablets.

There is nothing to install or build. The files are served as they are, for example with GitHub Pages (Settings, Pages, Deploy from a branch, `main`, `/ (root)`).

## Playing without internet

Open the game once with internet and wait for "Saved on this device" on the title screen. After that it opens and plays with no internet, in every land. Only playing together needs a connection. When there is a new version, the game fetches it next time it is opened with internet.

## Music

Each land has its own tune and background sounds, worked out by the game as it plays, so there are no sound files. **Menu**, then **Music** switches between on, quiet and off. In a shared world only the device that opened it plays the music, unless someone else turns theirs on.

## Keeping progress safe

Progress is stored on the device. Tap **For parents** on the title screen, answer the sum, then **Save a copy** to put a small file somewhere safe. **Open a saved copy** brings it back, on the same device or a new one. The game also keeps a copy on the device for each of the last seven days played, and puts the newest one back by itself if the main save goes missing. The title screen shows a reminder after a few days of play without a saved copy.

## Playing together

1. Everyone opens the same web address on their own device.
2. One player taps **Play together**, then **Open my world**. They get a code such as `frog moon 47`.
3. The others tap **Play together**, then **Join with a code**.
4. The first player taps **Yes, let them in**. Each device is only asked about once.

Up to six can play. The world belongs to the player who opened it and is saved on their device, so they need to keep the game open. Everyone keeps their own words, gems, level and jobs.

## Privacy

- No accounts, no typed chat and no names. Players are shown as colours and can only send ready-made phrases.
- Progress is stored on each device only.
- Devices connect to each other using [PeerJS](https://peerjs.com). Its free public service introduces them to each other, and relays the game if they cannot connect directly. It sees the world code and the devices' internet addresses.

## Files

`game.js` is the game, `words.js` holds the words, notes, conversations and puzzle facts, and `index.html` holds the page and its styles. `sw.js` keeps the copy for playing without internet. `lib` and `fonts` hold three.js, PeerJS, Andika and Pixelify Sans with their licences.
