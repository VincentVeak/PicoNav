---
layout: page
title: User Manual
nav_order: 2
icon: fas fa-book
order: 2
---

# PicoNav User Manual

Complete guide to using your PicoNav device. Up to date with firmware v2.1.1.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Status Screen](#status-screen)
3. [Notification LED](#notification-led)
4. [Petting your Pico](#petting-your-pico)
5. [Natures and Thoughts](#natures-and-thoughts)
6. [Random Events](#random-events)
7. [Inventory](#inventory)
8. [Deck](#deck)
9. [Venture](#venture)
10. [Battle](#battle)
11. [Deep Dungeon](#deep-dungeon)
12. [Activities](#activities)
13. [Shop](#shop)
14. [Wardrobe](#wardrobe)
15. [Sleep](#sleep)
16. [Options](#options)
17. [PicoNav Update Tool (PNUT)](#piconav-update-tool-pnut)

---

## Getting Started

Welcome, Navigator. Thank you for guiding your Pico in a brand new journey together!

To turn your PicoNav on, hold the A button for 2 seconds.

### Buttons

The PicoNav has only two buttons, A and B. They work the same way in almost every menu:

<div class="pn-buttons" role="img" aria-label="A drawing of the PicoNav. The A button is on top and the B button is below it"><img src="/assets/images/brand/piconav-flat.svg" alt=""><span>A Button</span><span>B Button</span></div>

| Button | What it does |
|--------|--------------|
| **Press A** | Move to the next option |
| **Press B** | Select |
| **Hold A** | Go back |
| **Hold B** | Show more information |

_Left-handed? Turn on **LEFT HAND** in the [Options](#options) menu to flip the screen upside down and swap the A and B buttons._

### The Main Menu

This is where you can find your Pico idling or adventuring. Every other menu returns here.

<img src="/assets/images/manual/MainMenuNotes.png" alt="The Main Menu with numbered icons" style="width: 33%;">

1. Your Pico's current HP
2. Crops available to harvest in the Farm
3. Do Not Disturb activated
4. Current battery level
5. Your Pico's current mood/emotion
6. Navigation text through the Main Menu

From here:

- **Press A** to cycle through the menus
- **Press B** to open the [Status Screen](#status-screen)
- **Hold B** to [pet your Pico](#petting-your-pico)
- **Hold A and B** to turn Do Not Disturb on or off, which silences the LED

### Charging

Standard USB and 5V charging is recommended for the PicoNav. While there is a basic charging IC built into the device to prevent overcharging, avoid fast charging and USB C Power Delivery devices wherever possible.

## Status Screen

Press B in the Main Menu to see your Pico's name and status meters. These meters are directly tied to your Pico's stats in battle.

<img src="/assets/images/manual/Status1.png" alt="Status Screen with the MOOD, FOOD and STAM meters" style="width: 33%;">

| Meter | Stat | Decreases | Increases |
|-------|------|-----------|---------|
| **MOOD** | Attack | Venturing, or losing a battle | Sleeping, petting, Hide & Seek, Tasty Cake |
| **FOOD** | Defense | Slowly over time | Sweet Fruit, Tasty Cake |
| **STAM** | Speed | Slowly while awake, or starting a venture | Sleeping, Energy Drink |

The fuller the meter, the stronger the stat:

| Meter | Multiplier |
|-------|------------|
| 91% - 100% | 1.25x |
| 71% - 90% | 1.10x |
| 51% - 70% | 1.00x |
| 31% - 50% | 0.90x |
| 0% - 30% | 0.75x |

HP slowly recovers on its own as long as FOOD is above 25%. If FOOD runs out completely, your Pico loses health over time until it hits 1 HP. If STAM runs out, MOOD starts to drop instead.

Press A to see your Pico's stat points, your progress, and your credits:

<img src="/assets/images/manual/Status2.png" alt="Stat points, floor and credits" style="width: 33%;">

Progress is shown with an **F** for normal Venture floors and a **D** in the Deep Dungeon. During a Deep Dungeon run, press A again to see your gem, merits, and afflictions. Press B to browse the list and hold B to read what each one does.

## Notification LED

The LED on the top right of the system lets you know when your Pico needs you:

| LED Color | Meaning |
|-----------|---------|
| <span class="pn-led" style="--c: #FF9A2E">**Orange**</span> | Your Pico is hungry (FOOD is 25% or lower) |
| <span class="pn-led" style="--c: #A970FF">**Purple**</span> | Your Pico is tired (STAM is 25% or lower) |
| <span class="pn-led" style="--c: #FF6FB5">**Pink**</span> | Your Pico is both hungry and tired |
| <span class="pn-led" style="--c: #30D5C8">**Turquoise**</span> | Planted crops are ready for harvest |
| <span class="pn-led" style="--c: #FFFFFF">**White**</span> | Random event is active |
| <span class="pn-led" style="--c: #FF4545">**Red**</span> | Your injured Pico is ready to revive |
| <span class="pn-led rainbow">**Rainbow**</span> | Your venture battle is ready |
| <span class="pn-led" style="--c: #FF4545">**Red (Blinking)**</span> | Low battery |
| <span class="pn-led" style="--c: #4CD964">**Green (One Pulse)**</span> | Battery is charging |

LED brightness and how long it stays on can be changed in the [Options](#options) menu.

## Petting your Pico

<img src="/assets/images/manual/Petting1.png" alt="Petting your Pico with the bar filling up" style="width: 33%;">

Hold B on the Main Menu to pet your Pico. It walks over (press B to skip the walk), and then each press of B gives it a pat. 10 pats fill the meter. Hold A to stop at any time.

Once every 2 hours, petting also rewards you with:

- **MOOD +20**
- **SELF ATK +1** at the start of your next battle

Your Pico flashes a heart every so often when the reward is ready. You can still pet your Pico whenever you like, just without the reward.

## Natures and Thoughts

### Natures

How you raise your Pico slowly shapes who it becomes. Every Pico starts out **NEUTRAL** and takes about 3 days to earn a nature. It can change again later if you start treating it differently. You'll see a message when it happens. Paused time doesn't count.

| Nature | What brings it out | What changes |
|--------|--------------------|--------------|
| **CHEERFUL** | Keeping every meter at 50% or higher | FOOD and STAM drop slower |
| **PLAYFUL** | Hide & Seek, Slots, and Blackjack | Runs around more |
| **GLUTTON** | Eating lots of Sweet Fruit, especially when nearly full | Sweet Fruit fills more, but FOOD drops faster |
| **LAZY** | Resting with plenty of STAM and skipping ventures | Recovers STAM faster asleep, but loses more MOOD on ventures and doesn't like waking up |
| **BRAVE** | Winning when things look bad, beating bosses, and setting Deep Dungeon records | Recovers from injuries faster |
| **GREEDY** | Gambling and saving up 2000 credits or more | Finds a few credits now and then, but loses a little MOOD on purchases of 100 or more |
| **TIMID** | Losing battles, injuries, and bad events | Fewer bad events, but ventures take a little longer |
| **GRUMPY** | Letting FOOD or MOOD drop below 30% | Meters drop slower when they're low, but Tasty Cake only gives half the MOOD |

### Thoughts and Dreams

Every so often a thought bubble appears over your Pico, even while it sleeps. Press B to see what's on its mind. It's just for fun and has no effect on the game.

## Random Events

Sometimes your Pico runs into something on its own. The LED pulses white and the Main Menu shows **???**. Press B to see what happened.

Events can be good or bad. You might find credits or a free item, have your crops ripen early, or get robbed. Some only appear in the Deep Dungeon, where they can offer you a choice or start a battle.

## Inventory

This is where your items are kept. You can carry up to 9 of each item, but only 1 Med Kit. Press B on an item to use it, or on the page number to see the next page.

| Item | What it does |
|------|--------------|
| **Sweet Fruit** | FOOD +40 |
| **Energy Drink** | STAM +40 |
| **Health Potion** | Heals 50% of max HP |
| **Tasty Cake** | MOOD +40 and FOOD +10 |
| **Scry Glass** | Doubles the drop chance of your next battle |
| **Floor Map** | Skips the wait for a venture |
| **Med Kit** | Revives an injured Pico with full HP. In Deep Dungeon, this also prevents getting kicked from your current run |

## Deck

Decks are fundamental components of battles within dungeons. Build up to 3 decks and choose which one to take into battle. Each deck has 10 cards, with up to 2 copies of the same card.

### Choosing a deck

<img src="/assets/images/manual/Deck Select1.png" alt="Choosing between three decks" style="width: 33%;">

- **Press B** to edit the deck. It's outlined while you edit
- **Hold B** to equip the deck. The equipped deck changes color

<img src="/assets/images/manual/Deck Select2.png" alt="The outlined deck is being edited" style="width: 33%;">

### Editing a deck

<img src="/assets/images/manual/Deck Edit1.png" alt="Editing a deck, one card at a time" style="width: 33%;">

Each square at the bottom of the screen is a card in your deck, and the lighter one is the card you're looking at. The pips under the card show how many copies are in the deck.

- **Press A** to move through your cards
- **Press B** to swap the card for another one in your collection
- **Hold B** to read what the card does

<img src="/assets/images/manual/Deck Edit2.png" alt="Picking a replacement card from your collection" style="width: 33%;">

You can find every card in the [Card Reference Database]({% link docs/CardList.md %}).

## Venture

Ventures are how you battle, earn credits, and find new cards and gear. The Venture Menu shows your next opponent and the first two cards in its deck. Hold B to read the first card.

<img src="/assets/images/manual/Venture1.png" alt="The Venture Menu with the next opponent" style="width: 33%;">

1. Press B to set off. This costs 5 STAM.
2. Your Pico travels for 30 minutes.
3. When the timer runs out, the Main Menu shows **BATTLE** and the LED glows rainbow. Press B to begin.

Your Pico can't sleep while venturing. To cancel, open the Venture Menu again and press B. The STAM isn't refunded.

There are 30 main floors. Clearing all of them unlocks the [Deep Dungeon](#deep-dungeon) and Backgrounds. After that, you can keep venturing against random opponents for double credits.

## Battle

<img src="/assets/images/manual/Battle1.png" alt="The battle screen with numbered parts" style="width: 33%;">

1. Player Counter (if available)
2. Arena Counter (if available)
3. Opponent Counter (if available)
4. Player Hand (Card Selection)
5. Card/Counter Name

Many cards place, remove, or replace counters on the field as well as deal damage or change stats.

- **Press A** to cycle through your cards or the counters
- **Press B** to play the card
- **Hold A** to switch between cards and counters
- **Hold B** to read what the card or counter does
- **Hold A and B** to concede

Each turn plays out in this order:

1. The faster Pico (P1) attacks first. Cards with priority usually go first
2. The slower Pico (P2) attacks second
3. P1's counter activates
4. P2's counter activates
5. The Arena counter activates

Bonuses you earned beforehand, like **SELF ATK +1** from petting, are used up at the start of the battle. They all stack with each other.

### Winning

You earn 1-10 credits, with a 10% chance to also find a piece of gear. Each of the 30 main floors also rewards you with a card. HP doesn't recover after a battle, so staying healthy is key!

### Losing

You lose 50 MOOD and 10% of your credits, and your Pico is injured for one hour. When the hour is up, press B on the Main Menu to revive it with 1 HP. A Med Kit skips the wait and restores full HP.

Conceding costs the same MOOD and credits, but your Pico isn't injured.

## Deep Dungeon

The Deep Dungeon unlocks after floor 30. Every run starts fresh with a small deck, and the goal is to get as deep as you can before you're knocked out. Find it by pressing A in the Venture Menu.

### Starting a run

<img src="/assets/images/manual/DeepDungeon1.png" alt="Drafting 1 of 3 cards for a Deep Dungeon run" style="width: 33%;">

A run costs **50 credits**.

1. **Pick a gem.** You're offered 3, and the one you choose changes how your whole run plays.
2. **Pick 1 of the 3 randomly drafted Merits. Merits are perks that will help you along your DD run**
3. **Draft your cards.** Choose 1 of 3 cards, three times. The cards Pierce and Block are always included in new DD runs

Your regular cards and decks are safe and come back when the run ends. Your items and outfits stay with you the whole time.

### During a run

- Each floor costs 5 STAM and takes 30 minutes, just like a regular venture.
- Each win has a 20% chance to drop a card and a 20% chance to drop gear. Cards you find join your run and unlock in your main collection too.
- Every 10th floor is a **boss** with higher stats. Regular opponents get stronger after each one.

### Merits and Afflictions

Beat a boss and you'll get two things:

- **Merits** help you for the rest of the run. Choose 1 of 3 after every boss.
- **Afflictions** make the run harder by buffing enemies or debuffing your Pico, and one is added after every boss.

You can have up to 6 of each. After that, a new merit has to replace an old one, and your afflictions level up instead, up to level 3.

See the [full list of merits, afflictions, and gems]({% link docs/MeritsAfflictionsGems.md %}).

### How a run ends

- **Getting knocked out** ends the run, along with the usual penalties for losing. If you're carrying a Med Kit, it's used automatically and you retry the same floor with full HP. The Revive gem does the same once, with half HP.
- **Forfeiting** from the Venture Menu ends the run early.
- **Clearing floor 60** earns 150 credits and a new background, if you have any left to unlock. You can end the run there or keep going just for fun.

## Activities

Minigames and other things to do with your Pico. A **\*** next to ACTIVITIES means a reward is waiting.

### Farm

<img src="/assets/images/manual/Farm1.png" alt="Three pots with a ripe, a growing and a newly planted crop" style="width: 33%;">

Plant a crop in each of your three pots: Sweet Fruit, Energy Drink, or Health Potion. Crops take 6 hours to grow and give 1-3 of the item randomly. You'll see an icon on the Main Menu when something is ready.

### Hide & Seek

<img src="/assets/images/manual/HideSeek1.png" alt="Finding your Pico in the grass" style="width: 33%;">

Your Pico hides in one of eight grass patches, and you have two tries to find it. If you pick a patch right next to your Pico, you'll see a **!** as a hint. Finding it gives you:

- **MOOD +20**
- **SELF SPD +1** at the start of your next battle

After you find your Pico, you can play again in 2 hours. If you don't, you can try again right away. Every so often there's an item hiding, too!

### Slots

<img src="/assets/images/manual/Slots1.png" alt="A winning diagonal of hearts on the slot machine" style="width: 33%;">

Each spin costs 1 credit. Press B to stop each reel. Rows and diagonals pay 2, 3, 5, 10, or 50 credits depending on the symbol, and a jackpot also gives you a random item.

### Blackjack

<img src="/assets/images/manual/Blackjack1.png" alt="A hand of blackjack against the dealer" style="width: 33%;">

Bet 1, 5, or 10 credits. A win pays 2x your bet, a natural blackjack pays 3x, and a tie gives your bet back. The dealer draws to 17.

### Training

<img src="/assets/images/manual/Training1.png" alt="A training battle against the dummy" style="width: 33%;">

A practice battle for trying out cards and decks. The dummy never attacks, both Picos heal to full every turn, and nothing is gained or lost. Hold A and B to leave.

### Backgrounds

<img src="/assets/images/manual/Backgrounds1.png" alt="Choosing the Forest background" style="width: 33%;">

Choose the scene behind your Pico. This unlocks along with the Deep Dungeon, and you can earn more by clearing floor 60.

## Shop

Spend the credits you've earned here. The first six items are always in stock. The shop also carries 4 uncommon items and 1 rare item, which change every 3 battles and at the start of a Deep Dungeon run. **SHOP\*** means there's something new.

<img src="/assets/images/manual/Shop1.png" alt="The shop showing an item and its price" style="width: 33%;">

| Item | Credits | What it does |
|------|---------|--------------|
| **Sweet Fruit** | 10 | Always in stock |
| **Health Potion** | 15 | Always in stock |
| **Energy Drink** | 20 | Always in stock |
| **Floor Map** | 25 | Always in stock |
| **Tasty Cake** | 30 | Always in stock |
| **Scry Glass** | 30 | Always in stock |
| **Charms** | 3-6 | Uncommon. Start your next battle with a counter on you or your opponent |
| **ATK, DEF and SPD Badges** | 8 | Uncommon. +2 to that stat at the start of your next battle |
| **Card Pack** | 25 | Uncommon. A random new card |
| **Lucky Coin** | 3 | Rare. Doubles the credits from your next win |
| **Med Kit** | 40 | Rare. Revives your Pico |
| **Draft Pack** | 60 | Rare. Pick 1 of 3 new cards |
| **Gear Drop** | 100 | Rare. A random new piece of gear |
| **Purify Pill** | 50 | Rare, Deep Dungeon only. Removes one affliction |
| **Merit Orb** | 60 | Rare, Deep Dungeon only. Draft one merit |

Only one charm or badge can be active at a time.

## Wardrobe

Dress up your Pico with the gear you've found. You can save three outfits, each with a head and a body piece. Gear is purely cosmetic and doesn't affect your stats.

<img src="/assets/images/manual/Wardrobe1.png" alt="The Wardrobe with an outfit being edited" style="width: 33%;">

- **Press B** to edit the outfit
- **Hold B** to equip the outfit

See all of the [head gear]({% link docs/HeadGearList.md %}) and [body gear]({% link docs/BodyGearList.md %}).

## Sleep

Sleeping is the main way to recover STAM and MOOD, and your Pico gets hungry slower too. A full night takes about 8 hours, and then your Pico wakes up on its own. You can wake it sooner by choosing **WAKE**.

You can't use items or go on ventures while your Pico is asleep.

## Options

| Option | What it does |
|--------|--------------|
| **PAUSE** | Stops all time and progress until you choose RESUME. Useful while travelling |
| **BACKLIGHT** | Screen brightness: Low, Medium, or High |
| **SCRN TIME** | How long before the screen turns off: 15, 30, 45, or 60 seconds |
| **LED** | LED brightness: Low, Medium, High, or Off |
| **LED TIME** | How long a notification keeps the LED on: 1, 5, 10, or 15 minutes, or Always |
| **BATTERY %** | Shows an estimated battery percentage on the Main Menu |
| **LEFT HAND** | Flips the screen and swaps the A and B buttons everywhere. To power on, hold whichever button is A |
| **BACKUP** | Gets your save ready to copy to your PC with [PNUT](#piconav-update-tool-pnut) |
| **RESTORE** | Gets your PicoNav ready to load a save from [PNUT](#piconav-update-tool-pnut) |
| **POWER OFF** | Turns the PicoNav off |
| **RESET ALL** | Resets everything to factory settings. **THIS DELETES YOUR SAVE DATA** |
| **ABOUT** | Shows your firmware version |

## PicoNav Update Tool (PNUT)

PNUT is a Windows app that updates your PicoNav, backs up your save, and more. Get it from the [Downloads]({% link docs/downloads.md %}) page and connect your PicoNav with a USB data cable. PNUT shows when it's been detected.

![The main screen of PNUT](/assets/images/updates/2026-10-04/PNUT1.png)

### Back up your save

1. On your PicoNav, go to **OPTIONS > BACKUP** and confirm. The screen shows **USE PNUT**.
2. In PNUT, click **Backup save** and choose where to keep the file.
3. Hold A on your PicoNav to leave the screen.

### Restore a save

1. In PNUT, click **...** and choose your save file.
2. On your PicoNav, go to **OPTIONS > RESTORE** and confirm.
3. In PNUT, click **Restore save**. It loads the next time your PicoNav starts.

PNUT warns you if the save came from a different firmware version. Restoring it anyway can corrupt your data.

### Update your firmware

1. **Back up your save first.**
2. In PNUT, open the **Firmware** section and pick a channel. **Stable** is recommended. **Beta** gets new features early, but may have bugs.
3. Pick a version and click **Flash to device**. Your PicoNav restarts when it's done.

### Other features

- **Save data:** edit your Pico, cards, decks, gear, and Deep Dungeon run.
- **Colors:** change the four colors your PicoNav uses. They're saved with your save file.
- **Screenshots:** save a picture of your PicoNav's screen.
