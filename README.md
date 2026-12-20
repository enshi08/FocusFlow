# FocusFlow
study pomodoro timer+ to do list
# plan your way — Track Your Day

A lightweight front-end study to-do list and countdown timer built with HTML, CSS, and JavaScript. It combines `#026B5C` task cards with Pacific Ocean (`#38BDF8`) border highlights on a dark `#0B1215` backdrop, multi-state task tracking (`incomplete`, `midway`, `complete`), `localStorage` persistence, and an hours-and-minutes timer with a pluggable audio alert.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Features

- **Task Management**: Add tasks, remove tasks, and switch each item between `incomplete`, `midway`, and `complete`.
- **Persistence**: Saves tasks automatically in browser `localStorage` under `pacific_queen_tasks_v1` (with default starter tasks if empty or unavailable).
- **Pacific Ocean Styling**: `#026B5C` task boxes, `#38BDF8` Pacific highlight borders, glow shadows, and status-specific border/button accents (`incomplete`, `midway`, `complete`).
- **Hours & Minutes Timer**: Centered beneath the task bar inside `.task-box`, with user-defined hours (`0-99`) and minutes (`0-59`), `Start`, `Pause`, and `Stop` controls, and a finished highlight state (`.is-finished`).
- **Audio Hook**: Includes an `<audio id="timer-beep">` element and `playTimerBeep()` / `stopTimerBeep()` helpers so stopping the timer pauses and rewinds playback.

## Project Structure

```text
.
├── index.html     # App shell, task form, centered HH:MM timer, audio slot, task list
├── style1.css     # Theme tokens, obsidian backdrop, task cards, timer & status styles
├── script1.js     # Task CRUD + localStorage persistence + timer & audio controls
└── beep.mp3       # Optional: your audio file (referenced by #timer-beep)
