const CDN_BASE =
  "https://cdn.jsdelivr.net/gh/mll-enh/diesmosfilehost@8679c0fe47a99f5657f04958fd06c5abdaa4a6b9/MM/"

export interface Song {
  id: string
  title: string
  category: string
  src: string
}

export const songs: Song[] = [
  // --- Music ---
  {
    id: "credits-finale",
    title: "Credits Finale",
    category: "Music",
    src: `${CDN_BASE}assets/music/creditsFinale.mp3`,
  },
  {
    id: "credits-menu",
    title: "Credits Menu",
    category: "Music",
    src: `${CDN_BASE}assets/music/creditsmenu.mp3`,
  },
  {
    id: "freaky-menu",
    title: "Freaky Menu",
    category: "Music",
    src: `${CDN_BASE}assets/music/freakyMenu.mp3`,
  },
  {
    id: "options",
    title: "Options",
    category: "Music",
    src: `${CDN_BASE}assets/music/options.mp3`,
  },
  {
    id: "warp-theme",
    title: "Warp Theme",
    category: "Music",
    src: `${CDN_BASE}assets/music/warp%20theme.mp3`,
  },

  // --- Warp Zone ---
  {
    id: "warpzone-0",
    title: "Warp Zone 0",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/0.mp3`,
  },
  {
    id: "warpzone-1",
    title: "Warp Zone 1",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/1.mp3`,
  },
  {
    id: "warpzone-2",
    title: "Warp Zone 2",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/2.mp3`,
  },
  {
    id: "warpzone-2b",
    title: "Warp Zone 2B",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/2B.mp3`,
  },
  {
    id: "warpzone-3",
    title: "Warp Zone 3",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/3.mp3`,
  },
  {
    id: "warpzone-4",
    title: "Warp Zone 4",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/4.mp3`,
  },
  {
    id: "warpzone-5",
    title: "Warp Zone 5",
    category: "Warp Zone",
    src: `${CDN_BASE}assets/music/warpzone/5.mp3`,
  },

  // --- Sound Effects ---
  {
    id: "freeplay-start",
    title: "Freeplay Start",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/FREEPLAY_START.mp3`,
  },
  {
    id: "gb-spawn",
    title: "GB Spawn",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/GBSpawn.mp3`,
  },
  {
    id: "restart",
    title: "Restart",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/RESTART.mp3`,
  },
  {
    id: "abrirsm",
    title: "Abrir SM",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/abrirsm.mp3`,
  },
  {
    id: "accept",
    title: "Accept",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/accept.mp3`,
  },
  {
    id: "bros3pass",
    title: "Bros 3 Pass",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/bros3pass.mp3`,
  },
  {
    id: "cancel-menu",
    title: "Cancel Menu",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/cancelMenu.mp3`,
  },
  {
    id: "confirm-menu",
    title: "Confirm Menu",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/confirmMenu.mp3`,
  },
  {
    id: "fire-portal",
    title: "Fire Portal",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/fire_portal.mp3`,
  },
  {
    id: "flauta",
    title: "Flauta",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/flauta.mp3`,
  },
  {
    id: "gotolevel",
    title: "Go To Level",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/gotolevel.mp3`,
  },
  {
    id: "intro1-pixel",
    title: "Intro 1",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/intro1-pixel.mp3`,
  },
  {
    id: "intro2-pixel",
    title: "Intro 2",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/intro2-pixel.mp3`,
  },
  {
    id: "intro3-pixel",
    title: "Intro 3",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/intro3-pixel.mp3`,
  },
  {
    id: "intro-go-pixel",
    title: "Intro Go",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/introGo-pixel.mp3`,
  },
  {
    id: "message",
    title: "Message",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/message.mp3`,
  },
  {
    id: "mix-countdown",
    title: "Mix Countdown",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mixcountdown.mp3`,
  },
  {
    id: "mix-countdown-end",
    title: "Mix Countdown End",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mixcountdownend.mp3`,
  },
  {
    id: "mpds-confirm",
    title: "MPDS Confirm",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mpds-confirm.mp3`,
  },
  {
    id: "mpds-intro",
    title: "MPDS Intro",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mpds-intro.mp3`,
  },
  {
    id: "mpds-minigame",
    title: "MPDS Minigame",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mpds-minigame.mp3`,
  },
  {
    id: "mpds-start",
    title: "MPDS Start",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mpds-start.mp3`,
  },
  {
    id: "mpds-switch",
    title: "MPDS Switch",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/mpds-switch.mp3`,
  },
  {
    id: "pauseb",
    title: "Pause",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/pauseb.mp3`,
  },
  {
    id: "refill",
    title: "Refill",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/refill.mp3`,
  },
  {
    id: "riser",
    title: "Riser",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/riser.mp3`,
  },
  {
    id: "scroll-menu",
    title: "Scroll Menu",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/scrollMenu.mp3`,
  },
  {
    id: "secret-sound",
    title: "Secret Sound",
    category: "Sounds",
    src: `${CDN_BASE}assets/sounds/secretSound.mp3`,
  },
]
