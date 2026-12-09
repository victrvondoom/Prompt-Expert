# Prompt Expert

Turn one to three sentences into a detailed, structured AI prompt you can edit and copy.

Choose an automatically detected or manual prompt type: general, coding, writing, design, or research. Set the detail level and optionally add an audience or constraints. Prompt Expert preserves your brief and adds a goal, requirements, a deliverable, and a quality checklist.

**Example brief:** “Build a habit tracker website for college students. It should work offline and show weekly streaks.”

The result preserves those requirements and asks for runnable code, setup instructions, and concrete tests. The app expands prompts with deterministic local templates; it does not call a model, send prompts to a server, or need an API key.

## Run locally

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. On Windows, use `py -m http.server 8000` if `python3` is unavailable.

## Test

```sh
node --test engine.test.mjs
```
