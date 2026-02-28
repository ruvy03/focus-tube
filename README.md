# Focus Tube

A Chrome extension that removes distractions from YouTube.

## What it hides

- Home feed
- Sidebar recommendations
- Comments
- Shorts
- End screen cards
- Notifications
- Autoplay

Each feature can be toggled individually.

## Install

1. Clone or download this repo
2. Open `chrome://extensions/`
3. Enable **Developer mode** (top-right)
4. Click **Load unpacked** → select the project folder
5. Pin the extension in your toolbar

## If something breaks

YouTube occasionally changes its HTML structure. Inspect the element that's no longer being hidden, grab the new selector, and update `content.css`.
