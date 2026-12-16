# Streaming Auto Pause/Resume

Switch tabs or apps while watching **Netflix** or **Prime Video** in Chrome.
Your video pauses until you come back. **If you paused it yourself, it stays paused.**

[![Install from the Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-e50914?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/streaming-auto-pauseresum/nafnjeielmlkeinkmbfppfecpfebgcbl)

## Try it

1. [Add the extension to Chrome](https://chromewebstore.google.com/detail/streaming-auto-pauseresum/nafnjeielmlkeinkmbfppfecpfebgcbl). Reload any streaming tabs you already had open.
2. Play a title, switch to another tab for a few seconds, then come back. Playback should pick up where you left off.
3. Pause the video yourself and switch tabs again. This time, press **Play** when you're ready.

## Choose what happens when you return

Open **Streaming Auto Pause/Resume** from Chrome's Extensions menu (the puzzle
piece). Pin it for quick access. Both switches start on, and changes apply immediately.

| Enabled | Auto-resume when I return | When you switch away | When you return |
| --- | --- | --- | --- |
| On | On | Video pauses | Playback resumes if the extension paused it |
| On | Off | Video pauses | You press Play |
| Off | Either | No action | No action |

<img src="store-assets/screenshot-1-hero-1280x800.png" width="560" alt="Chrome Web Store artwork showing the extension popup with the Enabled and Auto-resume when I return switches">

## Site access and privacy

The extension runs on `netflix.com`, `primevideo.com`, and `amazon.com/gp/video/*`,
including their subdomains. Playback controls run locally. The extension makes
no network requests and keeps no watch history. Chrome stores the two switches
in `chrome.storage.sync` and can sync them across devices. [Privacy policy](PRIVACY.md)

## How it detects a switch

[The playback script](content.js) listens for tab visibility changes and window
focus changes. That lets it handle app switches and macOS Space swipes even
when the video tab is still visible. Screen locking also works when Chrome
reports a hidden tab or a loss of focus. If a Space swipe goes undetected,
try minimizing the window with **⌘M**.

On pages with several HTML5 `<video>` elements, the script prefers the first
one already playing and otherwise picks the largest by display area.

## Load from source

```sh
git clone https://github.com/apoorvdarshan/streaming-autopause.git
```

Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**,
and select the cloned folder containing [manifest.json](manifest.json).
No build step is required. Reload the video tab and try the steps above.

<details>
<summary>Add a regional Amazon domain to your local copy</summary>

If you watch through `amazon.in` or `amazon.co.uk`, check the path in your
address bar. For an `amazon.in/gp/video/` page, add this pattern to both
`host_permissions` and `content_scripts[0].matches` in [manifest.json](manifest.json):

```json
"*://*.amazon.in/gp/video/*"
```

Reload the unpacked extension at `chrome://extensions`, then refresh the video
tab. You can use the same approach to try other sites with HTML5 players.
Check both automatic and manual pauses, since players handle playback differently.

</details>

The [extension icons](icons/) are 16, 32, 48, and 128 px versions of the same logo.

## License and support

[MIT license](LICENSE) · [Report an issue](https://github.com/apoorvdarshan/streaming-autopause/issues)

Support development on [GitHub Sponsors](https://github.com/sponsors/apoorvdarshan)
or [Ko-fi](https://ko-fi.com/apoorvdarshan).
