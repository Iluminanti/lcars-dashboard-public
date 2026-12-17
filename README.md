<div align="center">

# LCARS · Home Assistant

**A little piece of Starfleet, built for a real home.**

A personal love project inspired by the interfaces of Star Trek — shared in the hope that it helps someone build, learn, or dream up something of their own.

`HOME ASSISTANT` · `LCARS` · `PERSONAL PROJECT`

</div>

![LCARS dashboard preview](docs/lcars-dashboard-preview.png)

*This image was sanitized with AI to protect privacy. The date, clock, astronomical times and outdoor conditions are fictional; the image is an edited representation of the original dashboard.*

This portrait console brings animated LCARS frames, environmental readings, a terminal, system status and alerts to Home Assistant. It was designed around a wall-mounted tablet, with reduced-motion support and responsive layout.

This is the actual custom console source, shared as inspiration and a starting point. It is an anonymized snapshot, not a finished plug-and-play integration: entity IDs are examples, the original private dashboard configuration and automations are not included, and the controls depend on cards and integrations in the original setup. Adapting it takes Home Assistant and JavaScript experience.

## Life aboard

- **Yellow alert** signals a monitoring problem or CO₂ at or above 1,000 ppm. The frame pulses and the terminal describes the issue.
- **Red alert** takes priority for serious problems, such as a critical watchdog fault.
- **Acknowledge** an alert by tapping the frame: it quiets the visual alert without resolving the underlying incident. A changed set of problems brings the alert back. If monitoring is unavailable or unverified, the console can show an unknown status.
- **The terminal** cycles through live system and connection information, reveals its rows in sequence, and has a little Starfleet easter egg behind LCARS ACCESS.
- **The frame** runs a subtle ambient communication animation, responds to a tap, and wakes through a staged boot sequence. Reduced-motion preferences are respected.
- **The rest of the bridge** brings together climate, lighting, media, weather and lunar information through a mix of the console and native dashboard cards.

The shared source has example entity IDs and needs adaptation to your own installation. Alert rules depend on the monitoring entities and configuration you supply; they are not a replacement for independent safety controls.

## Take a look

- [`www/lcars-console-v2.6.js`](www/lcars-console-v2.6.js) — custom card source, based on the v2.7.22 snapshot.
- [Try the live dashboard preview](https://iluminanti.github.io/lcars-dashboard-public/tests/boot-sequence.html?preview) — a fixture with fictional data and placeholder slots rather than the original native control cards. The [fixture source](tests/boot-sequence.html) also runs locally with `?preview`.

To experiment in Home Assistant, serve the JavaScript as a Lovelace module and use `custom:lcars-console-v26r22` in a dashboard. Read the source and replace example entity IDs with your own; provide your own slot cards and review every action before connecting real devices. Some features expect system monitor, kiosk, weather, ZHA and a Butler-style monitoring setup. Missing integrations can show unavailable data.

## The story

I’m Marko, a photographer and technical director. My work sits at the intersection of photography, technology and visual production. I’m interested in how things look, how they work and how they could work better.

LCARS is my personal project combining smart home technology, Star Trek, design and experimentation with AI.

I’m not a software developer. I develop the concept, visual direction and functional requirements, and I experiment and test. AI helps me turn my ideas into working code.

## Inspiration & credits

- **Star Trek and LCARS** — the fictional interface and the spirit behind this fan project.
- [TheLCARS color reference](https://www.thelcars.com/colors.php) — a visual palette reference.
- [HA LCARS](https://github.com/th3jesta/ha-lcars) — a community Home Assistant theme used as a reference while exploring the look. This project has its own custom console.
- **Home Assistant and its community** — the platform that makes a personal bridge possible.
- **OpenAI Codex** — AI assistance throughout the development and refinement.

LCARS and Star Trek are the property of their respective rights holders. This independent fan project is not affiliated with or endorsed by them.

No open-source license has been specified for this snapshot.
