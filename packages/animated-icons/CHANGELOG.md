# @kovenlabs/animated-icons

## 1.0.0

### Major Changes

- 1b60b59: The first stable release: 789 animated icons, each with 3 moves of its own.
  
  From here on the package follows semver. Icon names, variant names, props and the CSS variables only change in a major version. Nothing breaks coming from the last alpha: every icon, variant and prop in it is still here.
  
  Install it without a tag: `npm install @kovenlabs/animated-icons motion`.

### Minor Changes

- 1b60b59: Every icon was audited, drawing and motion, against the rest of the set. No icon or variant was renamed or removed.
  
  - **Every icon now has 3 variants.** 91 had only two; each got a third idea of its own.
  - **Bolder moves.** About 80 moves too faint to notice at 40px were rebuilt bolder, many of them defaults (`castle`, `factory`, `watch`, `video`, `home`, `trophy`).
  - **Look-alikes are now distinct.** `tree` is a leafy tree (`tree-pine` is the pine), `circle-slash` a short bar, `receipt` shows a dollar sign, `brush` is a flat brush, `wand` throws rays, and `bolt`, `hexagon`, `moon`, `shield`, `key`, `volleyball`, `radar`, `lollipop`, `mailbox`, `film`, `footprints`, `flashlight` and `file-spreadsheet` were redrawn to read at a glance.
  - **Sizes line up.** `star`, `clock`, `ban`, `coins`, `magnet` and `siren` now fill the frame like their neighbours.
  - **Moves stay in the frame.** Around 45 jumps and spins that left it by up to 6 units were reined in.
  - `dollar` and `git-commit` now paint two colors, like the rest of their families.
- 1b60b59: 130 new icons (789 in total), each with 3 variants of its own:
  
  - **Text editing:** underline, heading, align-center, align-right, align-justify, indent, outdent, superscript, subscript, spell-check, text-cursor
  - **Arrows & layout:** arrow-down-left, arrow-down-right, arrow-up-left, arrow-left-to-line, arrow-up-to-line, arrow-down-to-line, corner-down-left, corner-up-left, chevrons-up, chevrons-down, chevrons-left-right, panel-bottom, grip-horizontal, layout-dashboard, split
  - **Actions & status:** circle-minus, circle-arrow-right, circle-user, square-plus, square-minus, bookmark-plus, bookmark-check, heart-crack, heart-off, star-half, star-off, bell-plus, search-check, cloud-download, cloud-off, loader-circle
  - **Users, files & folders:** user-x, user-cog, user-pen, file-minus, file-x, file-check, file-lock, folder-minus, folder-x, folder-lock, git-pull-request-closed, package-check, package-x, bug-off
  - **Devices & dev:** circuit-board, square-code, brain-circuit, bot-off, gpu, ethernet-port, hdmi-port, smartphone-charging, smartphone-nfc, battery-low, battery-full, battery-warning, bluetooth-searching, camera-off, scan-text, scan-line, scan-search, database-backup, monitor-check
  - **Food:** avocado, strawberry, watermelon, pineapple, lemon, mushroom, hamburger, hotdog, donut, pretzel, sushi, taco, teapot, martini, blender, cupcake, corn, eggplant, cheese
  - **Animals & space:** butterfly, bee, frog, owl, penguin, elephant, whale, octopus, crab, duck, fox, spider, ladybug, jellyfish, planet, comet, ufo, volcano, island
  - **Sports, travel & home:** basketball, soccer-ball, baseball, bowling, golf, ping-pong, whistle, helicopter, hot-air-balloon, scooter, submarine, shower-head, toilet, candle, vacuum, potted-plant, tooth

### Patch Changes

- 1b60b59: Lines that draw themselves on now finish whole: browsers measure curves slightly short, which left arcs with a small gap at the end of the move (`rainbow`, `podcast`, `at-sign`, `webhook` and others).

## 0.1.0-alpha.9

### Minor Changes

- 7ec266d: 59 new icons (659 in total): side panels and layouts (`panel-left`, `panel-right` and their open/close forms, `layout`, `layout-panel-top`, `app-window`, `rows`), rich-text controls (`italic`, `strikethrough`, `heading-1`–`heading-3`, `pilcrow`, `case-sensitive`, `remove-formatting`, `wrap-text`, `text-select`, `list-ordered`), and more: `list-checks`, `list-filter`, `square`, `circle-dashed`, `circle-off`, `circle-stop`, `ellipsis-vertical`, `corner-down-right`, `corner-left-up`, `rotate-cw`, `files`, `file-image`, `file-question`, `file-type`, `folder-kanban`, `folder-search`, `folder-tree`, `clipboard`, `archive-x`, `pen-line`, `wifi-off`, `server-off`, `timer-off`, `image-off`, `image-plus`, `unplug`, `signal-high`, `search-x`, `shield-x`, `life-buoy`, `user-minus`, `user-check`, `mail-plus`, `envelope` (a plain envelope without `mail`'s badge), `message-x`, `calendar-x`, `calendar-days` and `dices`.
  
  `hoverTarget: "control"` plays a hover icon from the button, link, menu item or tab around it, and on keyboard focus, instead of only when the pointer is over the icon itself. `reducedMotion: "always"` keeps every icon still, for apps with their own reduce-motion setting. `motion` 14 is now supported alongside 13.

## 0.1.0-alpha.8

### Minor Changes

- 1b5b26e: Seven new categories so the catalog is easier to browse: `food`, `home`, `health`, `sports`, `tools`, `animals` and `buildings`. 94 icons move into them from the categories they had been parked in (food from `commerce` and `nature`, tools from `development`, furniture from `navigation`, medical icons from `education`, and so on). If you filter by `meta.category`, check the icons you rely on.

### Patch Changes

- 1b5b26e: Every new icon was watched frame by frame, and about 75 got motion fixes: parts that left the frame (wine, fan, refrigerator, cactus, swords, sticker and more), parts that ran into each other (drama, variable, nfc, panda, grape, plug), a drone that vanished mid-turn, an earth that wobbled out of view, a notebook pen that never touched its line, and sharp-corner artifacts.

## 0.1.0-alpha.7

### Minor Changes

- 6211947: 199 new icons (600 in total), each with 2–3 bold variants:
  
  - **Food & drink:** banana, grape, croissant, soup, wine, beer, popcorn, lollipop
  - **Home & appliances:** bath, bed, lamp, sofa, fan, refrigerator, microwave, washing-machine
  - **Sports & play:** dumbbell, volleyball, medal, target, swords, castle, crown, drama
  - **Health & science:** syringe, bandage, brain, heart-pulse, bone, radiation, magnet, hospital
  - **Tech & hardware:** power, plug, cable, memory-stick, radar, cctv, nfc, toggle
  - **Nature & animals:** cactus, tree-palm, shrub, worm, squirrel, rat, panda, egg
  - **Commerce & wear:** shopping-basket, shirt, glasses, handbag, backpack, scan-barcode, package-open, footprints
  - **Tools & construction:** axe, anvil, drill, shovel, hard-hat, pickaxe, bolt, construction
  - **Music & audio:** album, audio-lines, boom-box, headset, radio-receiver, list-music, monitor-speaker, voicemail
  - **Communication & social:** mailbox, phone-incoming, phone-missed, vote, hand-heart, heart-handshake, smile-plus, sticker
  - **Travel & places:** luggage, plane-takeoff, plane-landing, hotel, ferris-wheel, signpost, caravan, parking-meter
  - **Transport:** cable-car, forklift, car-front, bus-front, train-track, ship-wheel, drone, motorbike
  - **Weather & space:** cloud-hail, cloud-sun-rain, haze, sun-snow, moon-star, thermometer-sun, earth, satellite-dish
  - **Office & productivity:** presentation, kanban, notebook-pen, book-marked, archive-restore, file-spreadsheet, list-todo, signature
  - **Security & alerts:** scan-eye, user-lock, eye-closed, fire-extinguisher, badge-alert, ban, octagon-alert, shield-ban
  - **Kids & fun:** baby, balloon, candy, ice-cream-bowl, origami, toy-brick, wand-sparkles, dessert
  - **Kitchen & food:** chef-hat, cooking-pot, utensils, salad, sandwich, egg-fried, milk, cup-soda
  - **Garden & outdoors:** fence, flame-kindling, leafy-green, bean, nut, wheat, tent-tree, birdhouse
  - **Fitness & body:** biceps-flexed, weight, accessibility, pill-bottle, ear, cross, hand-metal, scan-heart
  - **Dev & data:** git-compare, regex, variable, bug-play, database-zap, server-cog, workflow, network
  - **UI & actions:** pointer, move, expand, shrink, bell-dot, loader-pinwheel, redo, clipboard-paste
  - **Finance & business:** badge-dollar-sign, wallet-cards, pound-sterling, japanese-yen, indian-rupee, currency, briefcase-business, receipt-text
  - **Buildings & city:** church, warehouse, tower-control, university, lamp-floor, house-plug, brick-wall, utility-pole
  - **Games & hobbies:** spade, club, joystick, paintbrush, pencil-ruler, tickets, chess-knight, skateboard
  - **And:** flashlight, binoculars, rocking-chair, mic-vocal, lamp-desk, candy-cane, bubbles
  
  New families: `shopping` (shopping-bag, shopping-basket), `hard` (hard-drive, hard-hat), `ice` (ice-cream-cone, ice-cream-bowl) and `cable` (cable, cable-car).

## 0.1.0-alpha.6

### Minor Changes

- 9521a8a: `strokeWidth` is now a setting like `size`: set it globally in `config.ts`, per subtree on `<AnimatedIconsProvider>`, per icon under `icons`, or on the instance. It's in 24-grid units (default `2`), and variants receive it as `strokeWidth`, so `bold` thickens relative to your weight.

## 0.1.0-alpha.5

### Minor Changes

- d5a42e6: 174 new icons (401 in total), each with 2–3 animation variants. The newest go bold: coin spins, card
  flips, turning solids, parallax and depth, squash-and-stretch.
  
  - **Weather & nature:** `cloud-rain`, `cloud-snow`, `cloud-drizzle`, `cloud-fog`, `cloud-sun`, `cloud-moon`,
    `sunrise`, `sunset`, `sun-moon`, `rainbow`, `waves`, `thermometer`, `tornado`, `sprout`, `flower`, `clover`,
    `feather`, `tree-pine`, `mountain-snow`, `tent`, `shell`, `anchor`
  - **Animals & food:** `cat`, `dog`, `bird`, `fish`, `rabbit`, `turtle`, `snail`, `paw-print`, `coffee`, `pizza`,
    `apple`, `cherry`, `carrot`, `cookie`, `cake`, `ice-cream-cone`
  - **Devices & connectivity:** `laptop`, `keyboard`, `watch`, `tv`, `tablet`, `mouse`, `mouse-pointer-click`,
    `speaker`, `radio`, `radio-tower`, `router`, `hard-drive`, `usb`, `webcam`, `battery-charging`, `bluetooth`,
    `cast`, `airplay`, `satellite`, `antenna`, `signal`, `rss`
  - **Media:** `skip-forward`, `skip-back`, `fast-forward`, `rewind`, `shuffle`, `volume-x`, `mic-off`, `podcast`,
    `disc`, `cassette-tape`, `film`, `clapperboard`, `guitar`, `drum`, `piano`, `projector`
  - **3D & shapes:** `box`, `cuboid`, `cylinder`, `cone`, `pyramid`, `torus`, `rotate-3d`, `axis-3d`, `diamond`,
    `hexagon`, `shapes`, `blend`, `aperture`, `contrast`, `gem`, `dice`, `puzzle`
  - **Design & development:** `eraser`, `highlighter`, `paint-bucket`, `paint-roller`, `spray-can`, `stamp`,
    `frame`, `scan`, `binary`, `git-pull-request`, `git-fork`, `container`, `command`, `component`, `blocks`,
    `webhook`, `wrench`, `hammer`, `lightbulb`
  - **Security:** `lock-open`, `lock-keyhole`, `key-round`, `scan-face`, `shield-alert`, `siren`, `bomb`,
    `alarm-smoke`, `vault`
  - **Commerce & finance:** `shopping-bag`, `store`, `ticket`, `calculator`, `barcode`, `qr-code`, `bitcoin`,
    `euro`, `hand-coins`, `handshake`, `landmark`, `badge-percent`, `candlestick-chart`, `area-chart`
  - **Communication & social:** `at-sign`, `inbox`, `megaphone`, `share`, `phone-call`, `bell-ring`,
    `party-popper`, `thumbs-down`, `hand`, `ghost`, `skull`, `laugh`
  - **Transport & navigation:** `ambulance`, `sailboat`, `tram-front`, `tractor`, `fuel`, `traffic-cone`, `map`,
    `navigation`, `log-in`
  - **Time, files, UI & science:** `alarm-clock`, `timer`, `folder-open`, `file-plus`, `archive`, `sticky-note`,
    `zoom-in`, `zoom-out`, `minimize`, `rotate-ccw`, `atom`, `dna`, `microscope`, `telescope`, `test-tube`, `orbit`,
    `stethoscope`, `pill`
  
  They join their families, including new ones: `log`, `thumbs`, `badge`, `skip`, `zoom`, `rotate`, `paint`,
  `alarm`, `hand`, `map`, `mouse` and `radio`.
  
  New in the authoring kit: `turntable` (real 3D turns of simple solids by crossfading projected poses, and
  marks sliding round round solids) and `spin` (keyframes for a flat object spinning on its edge, with a rim).
  `parts` gains `ROSETTE`, the scalloped badge outline.

## 0.1.0-alpha.4

### Minor Changes

- 0a3e576: 20 new icons (227 in total), each with 2–3 animation variants: `briefcase`, `newspaper`, `printer`,
  `save`, `fingerprint`, `video` and `video-off`, `user-search`, `circle-help`, `circle-play` and
  `circle-pause` (a matching pair), `square-check` and `square-x`, `arrow-right-to-line`,
  `filter-x`, `folder-up`, `link-off`, `shield-off`, `mail-warning` and `factory`. They join their families
  (`circle`, `user`, `filter`, `folder`, `link`, `shield`, `mail`, `arrow`, `video`, and a new `square`).
  
  New in the authoring kit: `snap`, an easing that holds and then jumps on the last frame, for
  returning a look-alike end pose to rest unseen (`times: [0, 0.999, 1], ease: ["easeInOut", snap]`).

### Patch Changes

- 0a3e576: Fixed icons flickering mid-animation and as they finish. Fades (run by the browser) and moves or
  redraws (run on motion's frame loop) keyed to the same `times` drifted apart, because a single `ease`
  eased the whole fade but every segment of the move. Lines flashed back at full length before
  redrawing (`file-text`, `notebook`, `table`, `newspaper`, …), and parts could show as they jumped
  across the frame. Every variant now eases per segment, so its tracks stay in step. `list` (`push`),
  `percent` (`spin`) and `ship` (`bob`) also snap back to rest on a single frame with the new `snap`
  easing.

## 0.1.0-alpha.3

### Minor Changes

- 80e0870: Ship `catalog.json` (`@kovenlabs/animated-icons/catalog.json`): every icon's name, component, category, keywords, color slots, variants and family, for agents and tooling to search. The `find-animated-icon` skill (`npx skills add kovenlabs/animated-icons --skill find-animated-icon`) uses it to pick an icon, a variant and a trigger for a use case. Registry item descriptions no longer include source code from earlier comments in the icon file.

## 0.1.0-alpha.2

### Minor Changes

- 9a36d47: Icons are now exported by their plain name: `import { Bell } from "@kovenlabs/animated-icons"` and
  `<Bell />` (was `BellIcon`). The package root still exports every icon with the `Icon` suffix as an alias
  (`BellIcon === Bell`), for names that collide with something else in your code, like shadcn/ui's
  `Calendar` or next/link's `Link`; existing imports keep working. Files added with the shadcn registry
  export the plain name.
- 7db1b80: 70 new icons (207 in total), each with 2–3 animation variants, and a new `education` category:
  
  - School and scheduling: `graduation-cap`, `school`, `book-open`, `book-open-check`, `notebook`, `library`, `flask`, `bus`, `building`, `door-open`, `armchair`, `calendar-check`, `calendar-clock`, `calendar-cog`, `calendar-off`, `calendar-range`, `clipboard-check`, `clipboard-list`, `clipboard-pen`, `gantt-chart`, `history`, `route`
  - Status: `info`, `circle`, `circle-alert`, `circle-check`, `circle-dot`, `circle-plus`, `circle-slash`, `circle-x`, `check-check`, `badge-check`, `file-warning`
  - Arrows: `arrow-up`, `arrow-down`, `arrow-left`, `arrow-down-up`, `arrow-right-left`, `chevron-up`, `chevron-left`, `chevron-right`, `chevrons-left`, `chevrons-right`, `chevrons-up-down`, `repeat`, `undo`, `reply`
  - Interface: `minus`, `ellipsis`, `grip-vertical`, `maximize`, `sliders`, `table`, `hash`, `pin`, `pin-off`, `paperclip`, `eye-off`, `message-off`, `languages`, `pipette`, `scale`, `bot`
  - Files and goods: `file-archive`, `file-audio`, `file-code`, `file-cog`, `file-video`, `package`, `boxes`
  
  They join the `arrow`, `calendar`, `check`, `circle`, `clipboard`, `eye`, `file` and `message` families, and start
  `chevron` (with `chevron-down` and the `chevrons-*`), `book` and `pin`.
  
  `size` is now a global setting: set it in `config.ts`, on `<AnimatedIconsProvider size={20}>`, or per icon
  (`icons: { bell: { size: 16 } }`). It takes px or any CSS length; the `size` prop still wins, and a CSS size such
  as `className="size-6"` overrides it either way. A blank, negative or non-finite size is ignored.

## 0.1.0-alpha.1

### Minor Changes

- ea02ff0: 67 new icons (137 in total) and 10 new categories: charts, design, development, finance, gaming,
  layout, nature, social, text and transport. Among them `bar-chart`, `line-chart`, `pie-chart`, `gauge`,
  `code`, `terminal`, `git-branch`, `bug`, `cpu`, `server`, `database`, `palette`, `brush`, `layers`,
  `scissors`, `car`, `plane`, `ship`, `globe`, `compass`, `leaf`, `flame`, `snowflake`, `umbrella`,
  `wallet`, `coins`, `piggy-bank`, `receipt`, `trophy`, `thumbs-up`, `music`, `headphones` and
  `gamepad`, each with 2–3 animation variants. Related shapes are linked into families (`trending`,
  `git`, `arrow`, and `cloud-lightning` joins `cloud`).

### Patch Changes

- d584bfd: `FilterIcon` `drip` is easier to see: the funnel gives a small squeeze and the drop falls out through the bottom of the icon (the variant now clips to the 24px box) before a new one swells at the spout.

## 0.1.0-alpha.0

### Minor Changes

- First alpha: 70 animated icons with 1–3 theme color slots and per-icon variants; triggers (hover, click, auto, inView, manual, none); global, scoped and per-instance configuration; round, bevel and sharp corner geometry; interruptible playback; a shadcn registry (per icon or `@kovenlabs/all`).
