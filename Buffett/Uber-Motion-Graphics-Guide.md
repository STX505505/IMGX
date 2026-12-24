# Build a Thai motion explainer in the Uber style

Use the prompt below to brief a video agent. Use the build instructions to recreate the reference or adapt the local project yourself. The examples assume Windows PowerShell and the project folder `C:\Code\Me\Buffett`.

**Reference cut** · [Watch the finished Short](./Uber-TH-v2.mp4) · [See 24 selected frames](./uber-th/review.png) · [Open the drawing code](./uber-th/film.js)

**Quick route** · For a new brief, copy section 1. For hands-on practice, make a working copy in section 5, build the parcel in section 6 and render it with section 8. Section 7 covers the soundtrack and a separate optional effects pass.

## 1. Copy this prompt

Replace the bracketed inputs. If you have the project, attach the reference MP4 and point the agent to the `uber-th` folder. The art and motion directions also work as a standalone brief.

```text
Make a finished vertical animated business explainer about [COMPANY OR TOPIC].
Audience: a Thai-speaking family, from a school-age child to a grandparent.
Opening question: [A QUESTION SOMEONE WOULD ASK IN EVERYDAY LIFE]
Recurring object: [ONE THING A CUSTOMER TOUCHES, ORDERS OR PAYS FOR]
Evidence: [FILINGS, DATES, FIGURES, LINKS AND ANY REQUIRED TOPICS]
Brand asset: [LOCAL LOGO FILE OR OFFICIAL SOURCE]
Length: [TARGET, DEFAULT 90–115 SECONDS] at 1080 × 1920, 30 fps.
Audio: [INSTRUMENTAL ONLY BY DEFAULT / INSTRUMENTAL WITH SPARSE EFFECTS].
Review: [SHOW A MOTION PREVIEW FIRST / FINISH AND EXPORT THE MP4].

Write all explanatory copy in natural Thai. Keep official product names recognizable.
Use short lines that a family can read in one pass. Let the moving objects explain
the idea even with the sound off. Skip narration unless I ask for it.

Start on an action in frame one. Follow the same recognizable object from an
ordinary customer decision through the business and back to the customer.
Show who pays whom, why the company earns a fee, and where the costs go.
Give each required service an action, a name and a payer.
For an investment story, show the size of the opportunity, actual adoption,
growth, the moat and what could weaken it. Show one management decision.
Close on a question an owner would ask. Attribute opinions to the analysis.

Draw a playful 2D illustrated world with bold dark outlines, simple faces,
rounded silhouettes, flat color, warm shadows and bright yellow as the focal color.
Use mint skies, cream paper, coral accents and deep green streets. Let the palette
change with the location. Keep the logo in the upper-left corner through every cut.
Build every object in layers, with separately moving parts. Make the wheels turn,
passengers board, items change hands, and routes follow the street geometry.
Give the foreground, storefronts and skyline different speeds.

Every shot must change something the viewer understands. A waiting rider finds
a car, coins leave a group, or a sponsored shop moves into a more visible position.
Use one main action at a time. Carry a shape, movement or object across cuts.
Avoid slide decks, static bullet lists, repeated title cards, dashboard grids,
stock transitions and slow zooms on still pictures.

Animate quantities with countable objects. Show the unit, period and denominator.
Separate customer spending, company revenue and operating profit. Label estimates,
hypothetical examples and rounding. Check the facts against the supplied sources.
Keep captions readable while objects move behind them.

Use a time-driven Canvas 2D renderer, a paused GSAP timeline for HyperFrames
preview, and Node.js with FFmpeg for export. Use Sound for original music and
any requested effects. Save the editable source and local assets. Review the
opening, action peaks, handoffs, all numerical reveals and final frame at phone
size. Check the actual MP4 for timing, legibility, logo coverage and audio.
Deliver the requested Thai version with a link to the MP4 and editable project.
```

**A filled-in alternative.** For a parcel carrier, begin with “ค่าส่งหนึ่งกล่อง ใครได้เท่าไหร่?” Follow a taped box from a shop to a sorting belt. Pull back to show two vans covering the same distance with different numbers of deliveries. Count the packages each van delivers before discussing cost per stop. Return to the original doorstep. Label the van example as illustrative unless you have measured route data.

## 2. How the reference was built

| Tool | Its job in the finished video |
| --- | --- |
| JavaScript and Canvas 2D | Draw the characters, vehicles, streets, money and captions from shapes at any given time. |
| GSAP 3.13.0 and HyperFrames 0.10.67 | Drive the browser preview, seek to specific moments, inspect frames and check the composition. |
| Node.js 24.18.0 and `@napi-rs/canvas` 1.2.1 | Run the same drawing function offline and send raw RGBA frames to FFmpeg. |
| FFmpeg 8.1.1 and FFprobe | Edit the instrumental bed, encode H.264 video and AAC audio, then verify the streams. |
| Sound (AudioGen) | Generate the original instrumental. The finished Uber cut uses music only. Section 7 adds optional effects. |
| World Atlas 2.0.2 and local assets | Supply globe geometry, the Uber SVG wordmark and fonts. |

The core of the project is [film.js](./uber-th/film.js). [index.html](./uber-th/index.html) drives the browser preview and [render.cjs](./uber-th/render.cjs) exports the MP4. Both call `drawFilm(context, seconds, logo)`. A change made only to the HTML wrapper will be missing from the Node export. Put visible animation in the shared drawing function.

## 3. Plan the scenes around actions

Plan each beat as a **question → visible action → result → handoff**. Before drawing, cover the planned text. If the viewer cannot tell what changed, give the main object a clearer job.

| Time in the finished cut | Motion to study | What the viewer learns |
| --- | --- | --- |
| 0–8.7 s | A car approaches a waving rider, stops, then leaves with a passenger. | The platform matches two people and earns a fee. |
| 8.7–18.5 s | A scooter and a truck take the car’s place on the same road. | Uber Eats and Uber Freight have different customers and payments. |
| 18.5–25.5 s | A calendar flips while the car and scooter circle it. | Uber One is a recurring membership across services. |
| 25.5–32 s | A burger shop rises in a mock listing and gains an ad label. A coin fills the frame. | A merchant can pay for visibility. |
| 32–46 s | The coin becomes a 10 × 10 grid. Coins fall away in two passes. | Compare total bookings, reported revenue and operating profit. |
| 46–61 s | A yellow car rides along a rotating globe. | Separate reach, active customers, usage frequency and growth. |
| 61–76 s | Illustrated traffic gives way to ten people, one highlighted. | A broad market estimate and actual adoption answer different questions. |
| 76–94 s | Look down on a street. A closer car arrives and takes a second job. A rival appears. | Local density helps riders and drivers. Switching apps limits that advantage. |
| 94–108 s | A conveyor carries coins under the operating results and two spending decisions. | Show the CEO’s operating record and how management allocates cash. |
| 108–113 s | The opening car returns at night. | Ask whether more activity leaves more cash per share. |

**Make the arithmetic visible.** The film treats company-wide bookings as 100 coins. From the [2025 annual filing](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm), revenue divided by bookings is 52,017 ÷ 193,454 ≈ 27%. Operating profit divided by bookings is 5,565 ÷ 193,454 ≈ 3%. Keep the same 100-coin base throughout. These are rounded company totals across different accounting arrangements. An individual ride can have a different fee. For another business, recalculate the ratios and update the object counts together.

## 4. Draw the world

Use the values from the render code. They are in pixels at 1080 × 1920.

| Element | Reference settings |
| --- | --- |
| Palette | Ink `#202038`, cream `#FFF5D9`, yellow `#FFCC36`, coral `#EB493B`, green `#087764`, mint `#9EE3DB`. |
| Logo | White rounded backing at (63, 65), 209 × 102. Uber artwork at (85, 87), 165 × 57.3. Fit a new logo proportionally inside this area. Draw it last. |
| Thai type | IBM Plex Sans Thai, loaded as `P`. Two typical headline baselines at y = 300 and 430. Start at 94 and 115 px. Use the local `N` face for bold numbers or Latin labels. |
| Main action | Typically y = 500–1300. Center attention around x = 540. Allow vehicles and scenery to enter from outside the frame. |
| Captions | 58 px, one or two lines, baselines at y = 1370 and 1456. Cream first line and yellow second line on dark rounded strips. Check Thai vowels and tone marks at 360 px wide. |
| Sources | Short period and source just below the captions. Move important text up if platform controls overlap it. |

### Direct one shot at a time

Use this follow-up prompt when a shot feels like a slide. Give the animator the last pose from the preceding shot.

```text
Rebuild [START–END] as one continuous action. The audience should understand
[ONE IDEA]. Begin with [OBJECT, POSITION, DIRECTION AND SPEED]. At [TIME],
[CAUSE] changes [VISIBLE RESULT]. Show [THAI CAPTION] once the viewer can
see the result. Keep it stable for a comfortable read. Leave [OBJECT] at
[END POSITION AND SCALE] so the next shot can pick it up. Describe what
moves behind it, what overlaps it and which parts move independently.
If effects are enabled, sync [SOUND] to [FIRST CONTACT FRAME].
```

For example, let a single coin grow until its yellow face fills the frame. Cut while the edges are out of view. Begin the next shot with a matching yellow circle and pull back until the audience can count ten rows of ten. The transition itself introduces the unit of the calculation.

### Object recipe

1. Choose the pivot. Place a wheel’s origin at the axle, a hand’s at the wrist, and a calendar page’s at the top binding.
2. Draw a recognizable silhouette with `rect`, `oval`, `dot` and `path`. A scooter needs two wheels, a low body, a rider and a square delivery box.
3. Put the contact shadow on the road. Draw the object body, details and movable parts in separate groups. Keep the shadow on the ground when the object lifts.
4. Give the object one identifying detail, such as the tape on a parcel. Preserve that detail through scale and camera changes.
5. Draw background, distant scenery, moving subjects, foreground, captions, then logo. Use `save()`, `clip()` and `restore()` to stop data graphics at the caption boundary.

### Motion recipe

- **Drive by time.** At 30 fps, frame 75 is 2.5 seconds. Calculate each pose from time so seeking backward gives the same result. Use local time for each new scene.
- **Make objects obey their surroundings.** Wheel angle in radians equals distance traveled divided by wheel radius. Stop the rotation when the vehicle stops. Let a rider disappear behind the car door before appearing in the window.
- **Create depth.** In `city()`, the skyline moves at 0.21× road distance, storefronts at 0.55×, lane marks at 1.2× and foreground trees at 1.9×. Wrap the repeating scenery beyond the edges.
- **Change the picture when the idea changes.** Give an arrival roughly 12–20 frames, then let the action settle. Hold the copy while the world continues moving. Stagger exits by row to reveal a count.
- **Connect shots.** Follow the advertising coin toward the lens, then pull out to the field of 100 coins. Carry the yellow car from street level to the globe and back to the night street.

## 5. Build a working copy

The following commands use the existing project on this computer. The Markdown file is a guide. To move the working example to another machine, take the `uber-th` folder and the sibling `design/package.json` and `design/package-lock.json` files too. Adjust `$root` for that machine. Install Node.js and an FFmpeg build with `libx264` available on PATH.

**Check the tools** in PowerShell.

```powershell
node --version
ffmpeg -version
ffprobe -version
```

**Create a separate episode.** The original encoder uses a fixed output name and FFmpeg’s overwrite flag. This copy redirects exports to `my-episode/episode.mp4`. Re-running the movie command replaces that working output.

```powershell
$root = 'C:\Code\Me\Buffett'
Set-Location -LiteralPath $root
if (-not (Test-Path -LiteralPath 'design\node_modules\@napi-rs\canvas')) {
    npm.cmd ci --prefix .\design
    if ($LASTEXITCODE -ne 0) { throw 'Canvas installation failed.' }
}
$episode = Join-Path $root 'my-episode'
if (Test-Path -LiteralPath $episode) { throw 'Choose an unused episode folder.' }
New-Item -ItemType Directory -Path $episode | Out-Null
Copy-Item -Path 'uber-th\*.js','uber-th\*.cjs','uber-th\index.html' -Destination $episode
Copy-Item -LiteralPath 'uber-th\assets' -Destination $episode -Recurse
Set-Location -LiteralPath $episode
$source = [IO.File]::ReadAllText((Resolve-Path 'render.cjs'))
$source = $source.Replace('../Uber-TH-v2.mp4', './episode.mp4')
[IO.File]::WriteAllText((Resolve-Path 'render.cjs'), $source)
node render.cjs
```

Open `review.png` in the new folder. You should see 24 frames. The relative path `../design/node_modules/@napi-rs/canvas` in both Node scripts is why the two folders sit side by side. Keep the same PowerShell window for the remaining commands.

**Adapt the episode.** Replace the example business, names, dates and numbers in `film.js`. Point both `index.html` and `render.cjs` to your local logo and finished WAV. Keep `land.js` if reusing the globe. Run `node globe.cjs` only when rebuilding it from `assets/land.json`.

## 6. Build a six-second scene

Try this exercise in the copy. Paste the following **inside** `drawFilm()` in `film.js`, directly above `if(seconds<18.5)street()`. It reuses the project’s drawing helpers. The parcel travels 600 pixels, the rollers turn with the belt, and the label changes at delivery.

```js
  function parcel(x, y, angle) {
    group(x, y, 1, angle, () => {
      rect(-101, -84, 202, 168, ink, 14)
      rect(-93, -76, 186, 152, '#dd8c50', 9)
      rect(-16, -76, 32, 152, lemon)
      rect(8, -20, 70, 49, paper, 5)
      rect(18, -9, 45, 6, ink)
      rect(18, 5, 33, 6, ink)
    })
  }

  function parcelScene(local) {
    base(paper)
    const progress = ease((local - 0.3) / 3.2)
    const distance = 600 * progress
    const x = 218 + distance
    const landing = Math.sin(Math.PI * ease((local - 3.5) / 0.32))
    const label = local < 3.5 ? 'จากร้านค้า' : 'ถึงมือลูกค้า'
    text(label, 345, 108, green)
    rect(0, 999, 1080, 113, ink)
    for (let i = 0; i < 9; i++) {
      wheel(44 + i * 124, 1055, 50, distance / 50)
    }
    oval(x, 994, 114, 13, '#20203840')
    parcel(x, 915 - 15 * landing, 0.06 * landing)
    if (local < 3.5) subtitle('ร้านมีของที่ต้องส่ง')
    else subtitle('ใครเป็นคนหารถให้ร้าน?')
  }
```

Replace the single line `if(seconds<18.5)street()` with these two lines. Keep the following `else if` branches and final logo draw in place.

```js
  if (seconds < 6) parcelScene(seconds)
  else if (seconds < 18.5) street()
```

In `render.cjs`, change the **first six** values of the proof’s `times` array to `0, 1, 2, 3, 3.65, 5`. Run `node render.cjs` again. Check that the box lands just as the text changes. This exercise swaps the opening only. For a complete parcel episode, replace the later Uber beats with the same parcel’s journey.

**Timing trap in the reference.** The Uber revision inserted new scenes. Its global clock is `seconds`, but the old scenes use `t = seconds - 16` from 32 seconds and `t = seconds - 23` from 94 seconds. Use the global clock for audio and cuts. For a new scene starting at 40 seconds, call `parcelScene(seconds - 40)` and use `local` inside it. The existing `step()` reads the legacy clock.

**Changing runtime.** Update all three `data-duration` values in `index.html`, both time values in its GSAP tween, the scene boundaries in `film.js`, the frame limit and proof times in `render.cjs`, and the WAV length. A 75-second film at 30 fps has 2,250 frames, indexed from 0 to 2,249.

## 7. Add music and optional effects

The reference uses [the 113-second instrumental mix](./uber-th/assets/score-113.wav). Its original 90-second Sound track was extended by crossfading matching passages and fading out over the last 1.3 seconds. To reuse the existing mix, keep the copied WAV. To make a fresh track, use the Sound plugin’s `generate_audio` tool with the final duration. Set `seconds` to the runtime, put the prompt in `caption.description` and save the WAV and matching `.dat` continuation file together. Reference the WAV in both render paths.

**Copy-ready music prompt**

```text
Generate an original 113-second instrumental for a curious Thai business
explainer set in a miniature city. Light, bouncy, about 104 BPM. Muted plucked
bass, pizzicato strings, warm electric piano and soft wooden percussion.
Open with two bright plucks. Build a walking groove as traffic moves.
Thin the arrangement around 32 seconds for the coin reveal. Bring back
the groove at 46 seconds for the globe and add momentum at 76 seconds
for the street network. Resolve gently by 111 seconds with a clean tail.
Keep the dynamics even and leave space for visual surprises. No vocals.
```

**Optional sound design.** Pick two or three actions the viewer should notice. Put the first audible impact on the frame where something changes. Trim leading silence before measuring the delay. Skip a cue if it distracts from reading.

| Cue in the Uber cut | Separate Sound prompt | Target |
| --- | --- | --- |
| Courier enters | A single light bicycle bell, close and dry, immediate strike, natural 1.1-second decay, isolated, no music or voices. | 9.5 s · frame 285 |
| Calendar turns | A single soft paper page turning, crisp start, short tail, 0.5 seconds, isolated, no music or voices. | 21.45 s · about frame 644 |
| Coins leave the grid | A small handful of metal coins pattering on a wooden counter, first impact immediately, sparse natural decay, 1.8 seconds, no music or voices. | 37 s · frame 1,110 |

**Mix after export.** First run section 8 to create `episode.mp4`. Save the bell and coin takes as `assets/bell.wav` and `assets/coins.wav`. This two-effect example keeps the encoded video and writes a second MP4. The delays are in milliseconds. The volume settings are starting points. For another cut, match them to its own timeline.

```powershell
$mix = @'
[0:a]volume=0.85[bed];
[1:a]atrim=duration=1.1,asetpts=PTS-STARTPTS,afade=t=out:st=0.92:d=0.18,volume=0.30,adelay=9500:all=1[bell];
[2:a]atrim=duration=1.8,asetpts=PTS-STARTPTS,afade=t=out:st=1.5:d=0.3,volume=0.28,adelay=37000:all=1[coins];
[bed][bell][coins]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.89:latency=1[a]
'@
ffmpeg -v error -n -i episode.mp4 -i assets/bell.wav -i assets/coins.wav `
  -filter_complex $mix -map 0:v:0 -map '[a]' -c:v copy -c:a aac -b:a 192k `
  -ar 48000 -ac 2 -movflags +faststart episode-sfx.mp4
```

Listen on a phone and headphones. For a loud bell, reduce its `volume` value. For a late hit, trim silence or reduce `adelay`. The optional mix uses the first audio input’s duration. The music-only export stays available for comparison.

## 8. Preview, render and verify

Run from the working episode folder. The first two commands make a proof and inspect the browser composition. The next two capture representative moments and the transition from the sponsored listing to coins. Change the timestamps for your episode.

```powershell
node render.cjs
npx.cmd --yes hyperframes@0.10.67 check --json
npx.cmd --yes hyperframes@0.10.67 snapshot --at 1,10,16,20,28.7,38,44,55,78,89,103,111
npx.cmd --yes hyperframes@0.10.67 snapshot --range 31.2,33.5 --frames 8
```

For a browser timeline, use `npx.cmd --yes hyperframes@0.10.67 preview --background` and open the address it prints. Stop it with `npx.cmd --yes hyperframes@0.10.67 preview --stop` after review. If preview approval was requested, share the motion preview at this point.

**Export the reviewed cut.** Run these commands in the new episode folder. The unmodified original renderer writes directly to `../Uber-TH-v2.mp4`.

```powershell
node render.cjs --movie
ffprobe -v error -show_entries stream=codec_name,width,height,avg_frame_rate,duration,nb_frames,sample_rate,channels -of json episode.mp4
```

The reference reports H.264, 1080 × 1920, 30/1 fps, 3,390 video frames, and 48 kHz stereo AAC over 113 seconds. For the optional mix, run the same probe on `episode-sfx.mp4` and allow for AAC padding.

**Review once at normal speed.** Watch muted to check whether an unfamiliar viewer can explain what happened. Then listen through the music joins, cue impacts and ending. Inspect the actual export for Thai marks, cropped text, overlapping art, logo continuity through transitions and a readable final question. Check each business claim against a dated source. Keep the final MP4, the editable episode folder and the source notes together.
