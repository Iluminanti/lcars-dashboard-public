# COM BADGE · My Apple Watch Ultra 2 communicator

I couldn’t get a real Starfleet communicator. So I started playing with my Apple Watch Ultra 2. 😄

[**Browse all 24 backgrounds**](com-badge/README.md) · **[Download ZIP](https://raw.githubusercontent.com/Iluminanti/lcars-dashboard-public/main/docs/com-badge/com-badge-v3.13.zip)** · 471 KB · v3.13

**Design your own watch background** using a fixed frame and a changing instrument. This guide includes the measurements and examples I used, so you can adapt the idea to another screen.

**[Watch colours](#watch-colours)** · [See the grid](#start-with-the-controls) · [Build your own](#build-your-own-grid) · [Apple Watch measurements](#apple-watch-ultra-2-measurements)

<p align="center"><a href="com-badge-047.png"><img src="com-badge-047.png" width="602" alt="Three simulated faces showing the same frame around LUNA Computer, Subspace Link and Stellar Cartography"></a></p>

*Three of 24 static backgrounds. The preview simulates the clock, date and Assist shortcut. The actual watch draws those separately. The pictures can appear in any order.*

What I like about the second glance is that it feels like time has passed on the same instrument. A channel opens, a signal appears, then there’s a star chart. Your eye goes straight to the change.

## Watch colours

Save the PNGs to Photos and select them in the Watch app. Keep the same centred crop and zoom for each picture.

On my Apple Watch Ultra 2 I use the **Photos** face. I picked **Sunflower** for the time, then matched the artwork to it. That’s why the clock, LCARS title and Assist look like they belong together.

| In the Watch app | My setting |
| --- | --- |
| Style | Natural |
| Photo Colour | No filter |
| Time Colour | Sunflower |
| Time | Medium, at the top |
| Complications | Today’s Date above, Home Assistant Assist below |

**Making your own background?** Pick Sunflower by name on the watch. The numbers below are for drawing the artwork. I sampled the accent from the iPhone colour picker. The same hex digits in sRGB can look different.

| Part | Colour | Colour space |
| --- | --- | --- |
| LCARS, crest and highlights | Sunflower · `#F1A53A` · RGB 241, 165, 58 | Display P3 |
| Background and dark lettering | `#08070B` · `#100D1C` | sRGB |
| Elbow and page number tab | Salmon `#D88479` · Peach `#F8C49F` | sRGB |
| Header segments | Lilac `#CAA4D6` · Lavender `#BAA4E5` | sRGB |
| Upper and lower side keys | Lavender `#BAA4E5` · Blue `#8899FF` | sRGB |

Export the background in Display P3 and compare it with the native clock after import. On another watch, start with a colour its clock already offers.

## Start with the controls

On my [Xiaomi Redmi Pad running LCARS](../README.md), I give live readings and alerts a permanent home. During a [LUNA conversation](https://github.com/Iluminanti/luna-voice-skin-public), the question and reply have their own places. On a wrist, the two things I need to find immediately are the time and the way to call Assist. Everything else fits around them.

<p align="center"><a href="com-badge-grid.svg"><img src="com-badge-grid.svg" width="800" alt="The frame stays fixed. The plot changes. The title, plot, caption and native Assist shortcut align at x = 157 pixels."></a></p>

*047-B · Subspace Link. This preview simulates the Photos crop, date, time and Assist. On the watch, watchOS adds those controls over the artwork. The measurements below refer to the original background before cropping.*

| Keep still | Let it change |
| --- | --- |
| Clock clearance and shortcut position | Time and date supplied by the watch |
| Outer contour, elbow, rail and gaps | Page number and subsystem codes |
| Left edge of title, plot, caption and Assist | Instrument, signal or small visual joke |
| Warm emphasis and lavender labels | Which part of the drawing gets the accent |

## Build your own grid

1. **Start on your device.** Pick a face that accepts a background. Set the largest clock you use and add a real assistant shortcut if supported. Capture the face with a plain background. Mark the clock, date, shortcut and areas clipped by the bezel.
2. **Draw one vertical guide** through the left edge of the shortcut label. Align the heading, instrument and caption to it. If the shortcut is centred or absent, choose a guide inside the usable width. Leave a quiet band above the shortcut.
3. **Fit the frame around the free area.** On a round display, use the narrowest available width across the instrument's height. Shorten the rail or drop a side key before shrinking the type. Let the corner radius follow the screen.
4. **Make two backgrounds with the same frame.** Try a quiet waveform and a reply with two warm peaks. Flip between them at wrist size. If the title jumps or the clock touches the frame, fix the shared guide first.
5. **Export only the artwork.** Check the crop after import and try the real shortcut. If your device only supports a picture, leave the action label out. A painted button cannot launch Assist.

### Apple Watch Ultra 2 measurements

These are source pixels on a 410 × 502 canvas before Photos crops the image. Coordinates start at the upper left. Use the relationships when adapting to another screen.

| Part | Reference geometry | Reason |
| --- | --- | --- |
| Date and time | Reserved above y = 217 | Keep large system digits clear |
| Header and rail | Header 19 px high, rail x = 21–123, gaps 6 px | Keep the frame aligned across pages |
| Last tab | x = 360, y = 217, width 29, height 19 | Flat left edge. Only the right end has a 9.5 px radius. |
| Instrument | x = 157, y = 283, width 197, height 69 | Swap the drawing in one box |
| Caption | x = 157, y = 370, height 20 | Leave 29 px before Assist |
| Assist | Preview starts at x = 157, y = 419 | Align to the real complication after import |

For example, if your usable plot width is 150 px, a first pass at its height is 150 × 69 / 197 ≈ 53 px. Measure the clock and shortcut independently. A change in the system font can move both.

On my watch, tapping Assist starts a separate Home Assistant conversation. LUNA stays on the tablet.

[LCARS · The wall](https://github.com/Iluminanti/lcars-dashboard-public) · [LUNA · The voice](https://github.com/Iluminanti/luna-voice-skin-public) · [COM BADGE · The wrist](https://github.com/Iluminanti/lcars-dashboard-public/blob/main/docs/com-badge.md)

*P.S. We’re living in the future. I just wanted mine to look a little more like Star Trek. 🖖*

[Marko Polasek · Iluminanti](https://github.com/Iluminanti) · [Guide and artwork · CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Reuse details](../README.md#credit-and-reuse)
