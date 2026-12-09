# DreamSleeve walkthrough — voiceover script

Total runtime: **1:48 (108s)**. Each block below is one scene; the timecode is
when that scene begins on screen. The animation is driven by the same timecodes
(see `components/Walkthrough.tsx` → `SCENES`), so if you keep each line inside
its window, the narration, captions, and motion stay locked together.

**How sync works**

- The `<audio>` element at `/walkthrough-vo.mp3` is the master clock. Scenes
  advance off `audio.currentTime`.
- Record/generate one continuous MP3 and drop it at
  `public/walkthrough-vo.mp3`. No code change needed — the player picks it up.
- If your final read drifts from a window, either add a beat of silence to push
  the next line later, or edit that scene's `start` value in `SCENES`.

**Voice direction (ElevenLabs)**

- Tone: warm, calm, quietly confident — a trusted clinician, not a hype ad.
- Pace: ~145 words/min (measured). Let the lines breathe; the windows have slack.
- Use ellipses / em dashes for natural micro-pauses. If you use the API, you can
  force gaps with `<break time="0.6s" />`.
- Suggested settings: Stability ~45–55, Similarity ~75, a touch of Style. Pick a
  mid-range, unhurried voice.

---

### 1 · INTRO **[0:00]**

> Meet DreamSleeve. A wearable that changes what a needle feels like — before it ever touches the skin.

### 2 · THE PROBLEM **[0:08]**

> Every other comfort tool leans on a single trick. A buzz. A cartoon. A little current. The nervous system sees right through it.

### 3 · TWO SIGNALS CONVERGE **[0:17]**

> DreamSleeve runs two signals at once — a gentle electrical current, and fine piezo texture. Watch them lock together under a single clock… until the brain can't tell the blend from reality.

### 4 · GATE THE PAIN **[0:31]**

> First, it gates the pain. The current wakes your large sensory nerves and quietly closes the gate on sharp pain — before the signal can even arrive.

### 5 · RENDER THE TEXTURE **[0:41]**

> Then it renders texture. Layered piezo actuators paint pressure and movement onto the skin — a real, felt surface, at a resolution a buzzer could never reach.

### 6 · BIND THEM IN TIME **[0:51]**

> And it binds them in time. Sight, current, and texture agree within four milliseconds — and the body commits to the illusion. That's embodiment.

### 7 · PLAY THE PATHOGEN **[1:00]**

> For kids, every session becomes a game. The vaccine's own pathogen shows up as the boss — Flu-Zilla, Corona Crusher — and the shot becomes the winning strike, landed right across the injection window.

### 8 · HOME → CLINIC **[1:15]**

> They practice the game free at home. Then they log into the same account at the clinic for the real boss fight. A steady hold scores… and climbs the leaderboard, locally and worldwide.

### 9 · WHY NOW **[1:29]**

> Sixteen billion injections a year. One in four young adults have a fear of needles. DreamSleeve turns every one of them into a session worth coming back for.

### 10 · CLOSE **[1:40]**

> DreamSleeve. Two signals. One nervous system. No gap.

---

### Timecode summary

| #   | Scene                | In   | Out  | Length |
| --- | -------------------- | ---- | ---- | ------ |
| 1   | Intro                | 0:00 | 0:08 | 8s     |
| 2   | The problem          | 0:08 | 0:17 | 9s     |
| 3   | Two signals converge | 0:17 | 0:31 | 14s    |
| 4   | Gate the pain        | 0:31 | 0:41 | 10s    |
| 5   | Render the texture   | 0:41 | 0:51 | 10s    |
| 6   | Bind them in time    | 0:51 | 1:00 | 9s     |
| 7   | Play the pathogen    | 1:00 | 1:15 | 15s    |
| 8   | Home → clinic        | 1:15 | 1:29 | 14s    |
| 9   | Why now              | 1:29 | 1:40 | 11s    |
| 10  | Close                | 1:40 | 1:48 | 8s     |

> Tip: if you add light background music, duck it ~-18dB under the voice and let
> the last few seconds of the Close scene play out on music alone.
