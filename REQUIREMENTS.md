# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings (5 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |
| Social Butterfly | Cappuccino | "Coffee is better with company" |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |

## Result Display

- **Single recommendation** - Show only the top personality match
- Example: "You're a Night Owl! Your coffee: Red Eye."

## Visual Style

- **Warm & Cozy base** (Style 4) with **pops of color from Playful** (Style 1)
- Earth tones, soft gradients, coffee-shop feel
- Serif headings (Lora), clean body text
- But with colorful accents to keep it lively and fun
- Rounded cards, inviting hover effects

## Images

- Yes - one image per personality result
- Located in `/public/` folder:
  - `artisan-snob.jpg` - Pour-over coffee
  - `social-butterfly.jpg` - Cappuccino with latte art
  - `night-owl.jpg` - Dark espresso
  - `health-nut.jpg` - Clean americano
  - `practical-pragmatist.jpg` - Simple coffee mug

## Icons

- No icons - clean text-only answer options

## Quiz Questions (6 questions, lifestyle & preferences style)

### Q1: Your ideal weekend trip?
- A wine region with a curated tasting tour → Artisan Snob
- A big group trip to a fun city → Social Butterfly
- An overnight road trip, leaving at midnight → Night Owl
- A wellness retreat in the mountains → Health Nut
- Wherever's easy and affordable → Practical Pragmatist

### Q2: It's Friday night. What are you doing?
- Cooking something new from a recipe I've been saving → Artisan Snob
- Out with friends - the more the merrier → Social Butterfly
- Just getting started - my best hours are after 10pm → Night Owl
- Early evening yoga, then a light dinner → Health Nut
- Couch, takeout, no apologies → Practical Pragmatist

### Q3: How do you pick a restaurant?
- I research reviews, menus, and the chef's background → Artisan Snob
- Wherever the group wants to go → Social Butterfly
- The late-night spot that's open past midnight → Night Owl
- Somewhere with fresh, whole ingredients → Health Nut
- Close, fast, and reliable → Practical Pragmatist

### Q4: What's your grocery shopping style?
- Farmer's market, seasonal picks, specific brands → Artisan Snob
- I make it social - grab a friend and browse together → Social Butterfly
- Late-night grocery runs hit different → Night Owl
- Organic aisle first, label-reader always → Health Nut
- In and out in 15 minutes with a list → Practical Pragmatist

### Q5: What's your morning routine like?
- Carefully timed pour-over while reading the news → Artisan Snob
- Call a friend while getting ready → Social Butterfly
- Morning? I just went to bed → Night Owl
- Meditation, smoothie, journal → Health Nut
- Alarm, shower, out the door → Practical Pragmatist

### Q6: What's your travel packing style?
- Curated capsule wardrobe, nothing random → Artisan Snob
- Overpack because you never know who you'll meet → Social Butterfly
- Throw it in a bag at 2am before the flight → Night Owl
- Reusable everything, minimal footprint → Health Nut
- One bag, done in 10 minutes → Practical Pragmatist

## Quiz Logic

- Each answer maps to one personality
- Tally up which personality was selected most across all 6 questions
- Display the winning personality with its coffee recommendation and image
- In case of a tie, pick the first one that reached the highest count
