# LCARS · Home Assistant

I wanted a Starfleet bridge. I had a Xiaomi Redmi Pad and Home Assistant. So… here we are. 😄

**A portrait dashboard for a wall tablet.** See room conditions, system status and alerts at a glance. The public example uses fictional data and needs adapting to your setup.

**[Try the demo](https://iluminanti.github.io/lcars-dashboard-public/tests/boot-sequence.html?preview)** · [Explore the code](www/lcars-console-v2.6.js) · [Adapt it to your home](#take-a-look)

<p align="center"><a href="docs/lcars-dashboard-preview.png"><img src="docs/lcars-dashboard-preview.png" width="380" alt="Portrait LCARS dashboard with a terminal above the temperature and system panels"></a></p>

*Preview edited with AI for privacy. The date, time, astronomical times and outdoor conditions are fictional.*

## One home, three ways in

[LCARS · The wall](https://github.com/Iluminanti/lcars-dashboard-public) · [LUNA · The voice](https://github.com/Iluminanti/luna-voice-skin-public) · [COM BADGE · The wrist](https://github.com/Iluminanti/lcars-dashboard-public/blob/main/docs/com-badge.md)

“How warm is the atelier?” I ask that a lot. How I get the answer depends on where I am and whether I have a hand free.

| Where I am | What I do |
| --- | --- |
| Across the room | Read the temperature on the **Xiaomi Redmi Pad**. |
| Hands full | Ask aloud. Kiosk Satellite opens **LUNA** for the conversation and returns to the dashboard afterwards. |
| Away from the tablet | Tap Assist on my **Apple Watch Ultra 2** to start a separate conversation. The [watch grid](docs/com-badge.md#build-your-own-grid) also works as a starting point for other displays. |

All three work independently. Home Assistant supplies the live information.

[**COM BADGE · Browse all 24 Apple Watch backgrounds**](docs/com-badge/README.md) · [Download ZIP](https://raw.githubusercontent.com/Iluminanti/lcars-dashboard-public/main/docs/com-badge/com-badge-v3.13.zip)

## Life aboard

- **The terminal** cycles through system and connection information. Try tapping LCARS ACCESS.
- **The frame** lights up in stages when the screen wakes. Reduced motion skips the sequence.
- **Yellow** indicates a monitoring problem or CO₂ at or above 1,000 ppm. **Red** takes priority for serious faults. Unverified monitoring can show an unknown state.
- **Tap the frame** to quiet the visual alert. The underlying problem stays active. A change in the set of problems brings the alert back.

## Take a look

The demo uses placeholders for native controls. The [v2.7.22 source](www/lcars-console-v2.6.js) includes the custom console. You’ll need Home Assistant and JavaScript experience to supply your own cards, integrations and automations.

1. Open [the local demo](tests/boot-sequence.html) in a browser with `?preview` appended to the file URL.
2. Replace the example entity IDs and supply your own slot cards. Review every action before connecting devices.
3. Serve the JavaScript as a Lovelace module and use `custom:lcars-console-v26r22` in your dashboard.

Some readings depend on kiosk, weather, ZHA and system monitoring integrations. Missing sources can show unavailable data. Alerts depend on the monitors you configure. Keep independent safety controls in place.

## The story

I work in **Photography & Technical Research** at [KHS.agency](https://khs.agency/). One habit followed me home from work. I step back and look again. If I have to walk up to the tablet to figure out what changed, I still have work to do.

*P.S. We’re living in the future. I just wanted mine to look a little more like Star Trek. 🖖*

## Inspiration & credits

- **Star Trek and LCARS** — the fictional interface and the spirit behind this fan project.
- [TheLCARS color reference](https://www.thelcars.com/colors.php) — a visual palette reference.
- [HA LCARS](https://github.com/th3jesta/ha-lcars) — a community Home Assistant theme used as a reference while exploring the look. This project has its own custom console.
- **Home Assistant and its community** — the platform that makes a personal bridge possible.

LCARS and Star Trek are the property of their respective rights holders. This independent fan project is not affiliated with or endorsed by them.

## Credit and reuse

Made for fun, shared for inspiration. If you build something with it, I’d love to see it. 😄

**Marko Polasek** · [Iluminanti](https://github.com/Iluminanti)<br>
Code assisted by OpenAI Codex.

*Live long and prosper. 🖖*

[Code · MIT](LICENSE) · [Guides and artwork · CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Citation](CITATION.cff) · [JSON-LD](https://raw.githubusercontent.com/Iluminanti/Iluminanti/main/profile.jsonld)

<details>
<summary>Attribution and licence details</summary>

System concept, interface design and visual direction for LCARS, LUNA and COM BADGE by Marko Polasek (Iluminanti).

- Keep the MIT licence and copyright notice with copies or substantial portions of the code.
- When sharing original guides, diagrams or artwork, credit the author, link to the source and CC BY 4.0 licence, and indicate any changes.

Both licences allow commercial use. Credit for inspiration alone is optional. Third-party names, marks, fonts and other material retain their own terms.

</details>
