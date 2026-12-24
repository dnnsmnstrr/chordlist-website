import type { BlogTag } from "@/lib/blog-tags"
import { siteConfig } from "@/lib/site-config"
import type { AppScreenshot, PhotographFile } from "@/lib/visual-assets"

export const locale = {
  htmlLang: "en",
  openGraph: "en_US",
  dateLocale: "en-GB",
} as const

const launchDate = new Intl.DateTimeFormat(locale.dateLocale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${siteConfig.launchDate}T00:00:00Z`))

const isEvening = new Date().getTime() >= new Date().setHours(18, 0, 0, 0) || new Date().getTime() < new Date().setHours(2, 0, 0, 0)

export const commonCopy = {
  appName: siteConfig.name,
  appDescription:
    "A local-first songbook for iPhone and iPad that keeps lyrics and chords in portable Markdown files you control.",
  tagline: "Your lyrics and chords, as files in your pocket.",
  navigation: {
    homeLabel: `${siteConfig.name} home`,
    languageLabel: "Language",
    features: "Features",
    footerLabel: "Footer",
    docs: "Docs",
    blog: "Blog",
    admin: "Admin",
    faq: "FAQ",
    support: "Support",
    beta: "Beta",
    press: "Press",
    screens: "Screens",
    socialPosts: "Social posts",
    privacy: "Privacy",
    imprint: "Imprint",
    x: "X",
    instagram: "Instagram",
    tipJar: "Tip Jar",
  },
  appCta: {
    download: "Download",
    testFlight: "Join TestFlight",
    preorder: "Pre-order",
    comingSoon: "Coming soon",
    largeSuffix: "on iOS",
    // Apple's official badge, shown in the hero once there is a store listing. The alt text is the
    // badge's own wording; `locale` picks the matching artwork from Apple's marketing tools.
    storeBadge: {
      locale: "en-us",
      alt: "Download on the App Store",
    },
    // Product Hunt's featured badge, beside the store badge in the hero. The alt text is the one
    // Product Hunt's embed snippet ships with.
    productHuntBadge: {
      alt: "chordlist - Your lyrics and chords, as files in your pocket! | Product Hunt",
    },
    // One note per CTA state, so the line under the button always describes the
    // link that is actually configured. See components/app-cta.tsx.
    note: {
      testFlight: `Free public beta for iPhone and iPad. Needs Apple's TestFlight app and iOS ${siteConfig.minimumOSVersion} or later.`,
      download: `Free download for iPhone and iPad. Needs iOS ${siteConfig.minimumOSVersion} or later.`,
      preorder: `Pre-order for iPhone and iPad. Needs iOS ${siteConfig.minimumOSVersion} or later.`,
      comingSoon: `Coming to iPhone and iPad, for iOS ${siteConfig.minimumOSVersion} or later.`,
    },
    // Appended to the pre-order note while the beta is still open, so someone who
    // does not want to wait for the release has somewhere to go. See
    // components/app-cta.tsx.
    betaAside: {
      prefix: `Want it before the official release?`,
      link: "Join the TestFlight beta",
      suffix: ".",
    },
  },
  // The question search on /faq and /support. Chrome rather than page copy: the same widget, the
  // same words, whichever list it is filtering.
  faqSearch: {
    label: "Search the questions",
    placeholder: "Search",
    clear: "Clear the search",
    resultCount: (count: number) => (count === 1 ? "1 question" : `${count} questions`),
    empty: "No question matches that search.",
  },
  /** The results from the rest of the site, under a page's own. See lib/site-search.ts. */
  siteSearch: {
    title: `Elsewhere on ${siteConfig.name}`,
    /** Beside a docs or blog result on a translated page, which are English only. */
    inEnglish: "In English",
  },
  skipToContent: "Skip to content",
  notFound: {
    title: "Page not found",
    description: "This page has moved or never existed. The songbook is still here.",
    backHome: "Back to the home page",
  },
} as const

export const metadataCopy = {
  defaultTitle: `${siteConfig.name} — Local-first songbook for lyrics and chords`,
  titleTemplate: `%s — ${siteConfig.name}`,
  category: "Music",
  /**
   * The home page's meta description, and the sentence a search engine or an AI
   * summary is most likely to quote. Aimed at 120–160 characters: shorter and
   * Google pads it with copy scraped from the page, longer and it truncates.
   * It leads with what the product is, so the first clause survives either way.
   */
  defaultDescription:
    `${siteConfig.name} is a local-first songbook for iPhone and iPad. Every song stays a plain Markdown ` +
    "file in a folder you choose — offline, with no account.",
  // Share cards crop far harder than search results do. The title stays near 30
  // characters and the description near 60, so neither is cut mid-word in a
  // Slack, iMessage, or Facebook preview.
  socialTitle: `${siteConfig.name} — lyrics and chords`,
  socialDescription: "A local-first songbook for iPhone and iPad, in Markdown.",
  // X shows a longer summary than the Open Graph card does, so it gets its own.
  // Longer means room for a second sentence, not room for a feature list.
  twitterDescription:
    `A songbook made of files you own. ${siteConfig.name} keeps every song as a plain Markdown file on ` +
    "iPhone and iPad, so your lyrics and chords stay readable, portable, and available offline.",
  socialImageAlt: `${siteConfig.name}: ${commonCopy.tagline}`,
  // Search engines have ignored meta keywords for years; these are here for the
  // assistants and site auditors that still read them, and for nothing else. Keep
  // them to terms the site can actually back up — see the content accuracy rules.
  keywords: [
    "songbook app",
    "lyrics and chords",
    "chord charts",
    "markdown songbook",
    "plain text songbook",
    "local-first",
    "offline songbook",
    "transpose chords",
    "iPhone songbook app",
    "iPad songbook app",
    "Obsidian",
  ],
} as const

export const homeCopy = {
  chordlinkBanner: {
    eyebrow: "New · chordlink",
    title: "Tap your instrument and open chordlist.",
    action: "Meet chordlink",
  },
  hero: {
    eyebrow: "Local-first songbook for iOS",
    // Says plainly what the product is, so the tagline above it does not have to
    // carry that job on its own.
    subheadline: "An offline songbook for musicians who want portable charts on iPhone and iPad.",
    description: `${siteConfig.name} keeps every song as a Markdown file in a folder you choose. \nNo logins or cloud sync. Your files remain portable and under your control.`,
  },
  showcase: {
    eyebrow: "Made for the set list",
    title: "Find a song, play it, keep moving.",
    description:
      "Search and filter your library, transpose as you play, and keep related songs close without giving up the simplicity of ordinary files.",
    video: {
      title: "chordlist in motion",
      description:
        "A short tour through the library, search, autoscroll, transposition, and theme customization.",
      alt: "Play a short chordlist product video",
    },
    screenshots: [
      {
        title: "Song library",
        description: "Browse a song library grouped by artist, with chord progressions and tags visible at a glance.",
      },
      {
        title: "Song detail",
        description:
          "Read lyrics and chords, transpose while playing, and find suggestions with matching progressions.",
      },
      {
        title: "Song editor",
        description: "Create a portable song file with title, artist, chord progression, tags, and lyrics.",
      },
    ],
  },
  features: {
    title: "Built around files you own.",
    items: [
      {
        title: "Plain markdown",
        body: "Every song is a readable .md file. Write lyrics and chords with nothing but text you already understand.",
      },
      {
        title: "Works offline",
        body: "Browse, edit, search, and transpose your existing library without a connection. Online import runs only when you request it.",
      },
      {
        title: "Your files stay yours",
        body: `${siteConfig.name} does not upload your song library. Choose where the files live and share them only when you decide to.`,
      },
      {
        title: "Matching progressions",
        body: "Finish a song and see what else you can already play. Songs sharing a chord progression are automatically recognized and suggested.",
      },
    ],
  },
  lyricPreview: {
    title: "One song, one file.",
    description:
      "Chords sit right above the words, so you can read and play at a glance. This is a real file — download it and open it anywhere.",
    download: "Download",
    downloadLabel: "Download sample song",
    openInApp: `Open this song in ${siteConfig.name}`,
    frontmatterHelp:
      "Frontmatter: metadata about the song stored at the top of the file. Used by the app to track chord progressions and other song details.",
    frontmatterHelpLabel: "What is frontmatter?",
  },
  closingCta: {
    title: `Start your songbook ${isEvening ? 'tonight' : 'today'}.`,
    description: `Point ${siteConfig.name} at a folder and your first song is already a file you own — readable, portable, and yours to move anywhere.`,
  },
} as const

export const docsCopy = {
  metadata: {
    title: "Documentation",
    description: `Learn how to use ${siteConfig.name}: set up a songs folder, play and transpose songs, write chords in Markdown, and keep your library in sync with Obsidian, iCloud, and other apps.`,
  },
  title: "Documentation",
  introduction: `${siteConfig.name} is a songbook built on ordinary Markdown files. Start with the quick start to get your first song on screen, then come back to the rest of this guide whenever you want to write chords, organize files, or sync your library.`,
  onThisPage: "On this page",
  annotatedFigureHint: "Numbers on the screenshot match the list. Tap one to jump between them.",
  search: {
    label: "Search the documentation",
    placeholder: "Search the docs",
    clear: "Clear the search",
    resultCount: (count: number) => (count === 1 ? "1 result" : `${count} results`),
    showingFirst: (shown: number, count: number) => `Showing the first ${shown} of ${count} results. Add a word to narrow them down.`,
    empty: "Nothing in the documentation matches that search. Try fewer words, or ask in the FAQ.",
    shortcutHint: "Press / to search",
  },
  markers: {
    toCallout: (number: number, title: string) => `${number}: ${title}. Show its explanation`,
    toMarker: (number: number) => `Show ${number} on the screenshot`,
  },
  tableOfContents: [
    {
      label: "Songs, lyrics & chords",
      items: [
        { href: "#getting-started", label: "Quick start" },
        { href: "#library", label: "Find songs" },
        { href: "#playing", label: "Play a song" },
        { href: "#adding-songs", label: "Add and import songs" },
        { href: "#chords", label: "Write chords" },
        { href: "#chordpro", label: "ChordPro files" },
      ],
    },
    {
      label: "File management",
      items: [
        { href: "#file-format", label: "Files and folders" },
        { href: "#other-apps", label: "Manage files with other apps" },
        { href: "#obsidian", label: "Use chordlist with Obsidian" },
        { href: "#offline", label: "Keep an iCloud folder offline" },
      ],
    },
    {
      label: "Other",
      items: [
        { href: "#unlimited", label: `${siteConfig.name} unlimited` },
        { href: "#troubleshooting", label: "Troubleshooting" },
      ],
    },
  ],
  sections: {
    gettingStarted: {
      title: "Quick start",
      keywords: searchAliases("setup", "set up", "first steps", "begin", "install", "folder", "choose folder", "onboarding"),
      introduction: "Three steps take you from a fresh install to a song on your music stand.",
      steps: [
        {
          title: "Choose a songs folder",
          body: `The first time you open ${siteConfig.name}, pick where your library lives. <code>Use chordlist Folder</code> keeps your songs on this device. <code>Select Songs Folder</code> lets you choose any folder instead, such as one in iCloud Drive to sync between your iPhone and iPad.`,
          alt: `The ${siteConfig.name} song list, grouped by artist, with tags across the top and a search field at the bottom.`,
        },
        {
          title: "Add a song",
          body: "Tap <code>+</code> on the song list, enter a title, artist, and lyrics, and add chords if you have them. Tap <code>Save</code> and the song is written to a Markdown file in its artist's folder.",
          alt: "The New Song editor with fields for title and artist, a chord progression, and lyrics, above the chord keyboard.",
        },
        {
          title: "Open it and play",
          body: "Tap the song to open it. Press play to start hands-free scrolling, and tap the chord progression to change key.",
          alt: "A song open in chordlist, showing section headings with their chords, lyrics with chords above them, and playback controls.",
        },
      ],
      notes: [
        `You can switch folders at any time — choose <code>Select Songs Folder</code> from the <code>⋯</code> menu on the song list, or open <code>⋯ → Settings → Songs Folder</code>. ${siteConfig.name} remembers its permission to the folder and checks it for changes whenever you return to the app.`,
        "Changed something in another app? Pull down on the song list to refresh straight away.",
      ],
    },
    library: {
      title: "Find songs",
      keywords: searchAliases("filter", "sort", "order", "random", "find", "look up", "apple music", "tags"),
      introduction:
        "The song list shows every song in your folder, grouped by artist. None of these tools move or rename your files — they only change what you see.",
      features: [
        {
          title: "Search",
          body: "Type in the search field at the bottom of the list to match titles, artists, and tags at the same time.",
        },
        {
          title: "Filter by tag",
          body: "Tap a tag above the list to show only songs with that tag. Select several to see songs with any of them, and tap a tag again to clear it.",
        },
        {
          title: "Sort",
          body: "Open the <code>⋯</code> menu to sort by <code>Artist</code>, <code>Title</code>, <code>Last Played</code>, or <code>Play Count</code>.",
        },
        {
          title: "Shuffle",
          body: "Tap the shuffle button in the top-left corner to open a random song from the songs currently shown — handy for practice or building a set.",
        },
        {
          title: "Now Playing",
          body: `Connect Apple Music in Settings and ${siteConfig.name} matches the track that is playing to a song already in your library.`,
        },
        {
          title: "Tidy up your tags",
          body: "Scroll to the end of the tag row and tap the pencil to hide tags you rarely use or put the important ones first.",
        },
      ],
      figures: [
        {
          caption: "Searching for a song by its title.",
          alt: "The song list filtered by the search “Never gonna give”, showing one matching song.",
        },
        {
          caption: "Showing only songs tagged “piano”.",
          alt: "The song list with the piano tag selected, showing two songs.",
        },
      ],
    },
    playing: {
      title: "Play a song",
      keywords: searchAliases("key", "capo", "change key", "scroll", "speed", "hands-free", "statistics", "play count", "medley"),
      introduction:
        "Open any song to see its lyrics and chords. Everything you need while playing sits on this one screen.",
      callouts: [
        {
          title: "Play history",
          body: "How many times you have played the song, and when you last did. The share button next to it sends the song file to another app or person.",
        },
        {
          title: "Chords for each section",
          body: "Chords written after a section heading appear beside it, so the progression for every part is visible at a glance.",
        },
        {
          title: "Transpose",
          body: "Tap the chord progression to move every chord on the sheet up or down by semitones. This only changes what you see: it resets when you leave the song and never rewrites the file.",
        },
        {
          title: "Autoscroll",
          body: "Start and pause hands-free scrolling. While it runs, a speed button appears; for a different pace across all songs, change <code>Autoscroll</code> under <code>Settings → Behavior</code> (0.5× to 1.25×).",
        },
        {
          title: "Next song",
          body: "Jump to another random song without going back to the library. Once you have moved on, a back button retraces the songs from this session.",
        },
        {
          title: "Mark as played",
          body: "At the end of the song, tap <code>Mark as played</code> to add one to its play count and record today’s date. Both are saved in the song file, so they travel with it.",
        },
        {
          title: "Matching songs",
          body: "Songs with the same chord progression are listed below — useful for finding medleys, mashups, and smooth transitions between songs.",
        },
      ],
      figures: [
        {
          alt: "A song open in chordlist, numbered: 1 the play history at the top, 2 a section heading with its chords, 3 the chord progression at the bottom, 4 the play button, 5 the next-song button.",
        },
        {
          alt: "The end of a song in chordlist, numbered: 6 the Mark as played button, 7 the list of matching songs.",
        },
      ],
      tip: "To make lyrics easier to read on a music stand, change <code>Song Text Size</code> under <code>⋯ → Settings → Appearance</code>.",
    },
    addingSongs: {
      title: "Add and import songs",
      keywords: searchAliases("new song", "create", "paste", "url", "link", "website", "ultimate guitar", "share sheet", "edit", "minor"),
      introduction:
        "Tap <code>+</code> on the song list to open the editor. Only the title, artist, and lyrics are required — everything else can be added later with the edit button on the song.",
      callouts: [
        {
          title: "Import",
          body: "Paste a link to a lyrics or tab page and chordlist fills in the song from it. Always review what comes in before saving.",
        },
        {
          title: "Title and artist",
          body: "These become the file name and the artist folder. The search button looks the song up on the web so you can copy its lyrics.",
        },
        {
          title: "Chords",
          body: "Type a progression, then use the <code>Section</code> picker to assign it to a part such as Verse or Chorus — it is placed beside that heading in the lyrics. Tap <code>Add chords</code> for another part.",
        },
        {
          title: "Chord keyboard",
          body: "Tap a key to type that chord. Touch and hold a key for its minor version.",
        },
        {
          title: "Lyrics",
          body: "Paste or type the lyrics. Headings like <code>[Verse]</code> and <code>[Chorus]</code> divide the song into parts; see Write chords below.",
        },
      ],
      figure: {
        alt: "The New Song editor, numbered: 1 the Import button, 2 the title and artist fields, 3 a chord progression with its section picker, 4 the chord keyboard, 5 the lyrics field.",
      },
      otherWaysTitle: "Other ways to add songs",
      otherWays: [
        {
          title: "Share from Safari",
          body: `On a lyrics or tab page, tap the share button and choose ${siteConfig.name}. Check the title, artist, and lyrics, then tap <code>Import to ${siteConfig.name}</code>. If anything still needs filling in, the app finishes the import when you next open it.`,
        },
        {
          title: "From Apple Music",
          body: "With Apple Music connected, start a new song from the track that is currently playing.",
        },
        {
          title: "Add a file directly",
          body: "Copy a Markdown file into an artist folder with Files, Finder, or another app — see Files and folders below.",
        },
      ],
      note: "Make sure you have the right to use any lyrics or chords you import.",
    },
    chords: {
      title: "Write chords",
      keywords: searchAliases("chord sheet", "chordpro", "notation", "syntax", "brackets", "verse", "chorus", "bridge", "progression", "align"),
      introduction:
        "Lyrics are plain text, so chords are too. chordlist understands three ways of writing them, and you can mix them in the same song.",
      examples: [
        {
          title: "Above the lyrics",
          body: "Put chords on their own line, directly above the words. Use spaces to line each chord up with the syllable where it changes. A line only counts as chords when every word on it is a chord, so lyrics are never transposed by accident.",
          label: "Chord line",
          code: "C                G\nHold the morning light\nD            Em\nSlow it down awhile",
        },
        {
          title: "After a section heading",
          body: "Write a progression after a heading to show the chords for that whole part. Separate several progressions with a comma.",
          label: "Section chords",
          code: "[Verse] G D Em C\n\n[Chorus] C G D Em, C G D",
        },
        {
          title: "Inside a line",
          body: "Put a chord in brackets exactly where it falls in the lyrics. Brackets that hold anything other than chords stay as lyrics.",
          label: "Inline chords",
          code: "Hold the (C) morning light (G)\nSlow it down awhile (D) (oh)",
        },
      ],
      headingsTitle: "Section headings",
      headingsIntroduction:
        "A heading is a section name in square brackets on its own line. Capitals don’t matter, and you can number them — <code>[Verse 2]</code>, <code>[Part II]</code> — or write <code>[Final Chorus]</code>. These names are recognized:",
      headings: [
        "Intro",
        "Verse",
        "Pre-Chorus",
        "Pre-Hook",
        "Chorus",
        "Hook",
        "Refrain",
        "Part",
        "Bridge",
        "Solo",
        "Instrumental",
        "Interlude",
        "Breakdown",
        "Outro",
      ],
      headingsNote: "Use a different name? Add your own under <code>⋯ → Settings → Behavior → Section Markers</code>.",
      progressionNote:
        "The <code>chords</code> field at the top of the file holds the song’s main progression. It is what the song list shows under each title, what you tap to transpose, and what Matching songs compares.",
    },
    chordPro: {
      title: "ChordPro files",
      keywords: searchAliases("chordpro", "cho", "chopro", "crd", "tabdown", "convert", "converter", "ozbcoz", "chord sheet", "directive"),
      introduction:
        "ChordPro is the format most chord-sheet collections and songbook apps use: chords in square brackets inside the lyrics, and directives in curly braces. chordlist reads it as written. A ChordPro song shows its sections, puts its chords above the words, and transposes like any other song, and the file itself is never rewritten.",
      items: [
        {
          title: "Open a ChordPro file",
          body: "Open a <code>.cho</code>, <code>.chopro</code>, <code>.chordpro</code>, <code>.crd</code>, or <code>.pro</code> file in chordlist, or import a link that points straight at a ChordPro text file. The title and artist come from <code>{title:}</code> and <code>{artist:}</code>.",
        },
        {
          title: "Sections and comments",
          body: "<code>{start_of_chorus}</code> … <code>{end_of_chorus}</code> and the other section directives, long or short, become section headings. <code>{chorus}</code> marks where the chorus repeats, and <code>{comment:}</code> shows its text.",
        },
        {
          title: "Song details",
          body: "<code>{key:}</code>, <code>{capo:}</code>, <code>{tempo:}</code>, and the other metadata directives appear in the song’s details instead of in the lyrics.",
        },
        {
          title: "Mixed with chordlist’s own notation",
          body: "ChordPro lines work inside any song file, next to headings like <code>[Verse]</code> and ordinary chord lines. Tabdown sheets — <code>%capo: 2</code> metadata and <code># Verse</code> headings — are read the same way.",
        },
      ],
      exampleLabel: "ChordPro",
      example: "{title: Morning Light}\n{key: G}\n\n{start_of_verse}\n[G]Coffee on the counter [D]going cold\n[Em]Radio is humming [C]something old\n{end_of_verse}",
      converterTitle: "Convert a ChordPro song for good",
      converterBody:
        "To turn a ChordPro song into a plain chordlist file, so that Obsidian and other Markdown editors show chord lines too, paste it into the ChordPro converter. It runs in your browser, and nothing is uploaded.",
      converterLink: "Open the ChordPro converter",
    },
    fileFormat: {
      title: "Files and folders",
      keywords: searchAliases("markdown", "yaml", "frontmatter", "metadata", "structure", "rename", "subfolder", "nested", "md file"),
      introduction:
        "Your library is just a folder. Inside it, each artist has a folder, and each song is a Markdown file in its artist’s folder. The names on disk are what you see in the app.",
      diagram: {
        label: "How a file path becomes a song",
        parts: [
          { value: "Songs/", meaning: "Your songs folder" },
          { value: "The Beatles/", meaning: "Artist" },
          { value: "Let It Be", meaning: "Song title" },
          { value: ".md", meaning: "Markdown file" },
        ],
      },
      fileTreeLabel: "Example folder structure",
      fileTree: "Songs/\n├── The Beatles/\n│   └── Let It Be.md\n└── Tracy Chapman/\n    └── Fast Car.md",
      songFile: {
        label: "Example song file",
        fileName: "chordlist/Morning Light.md",
        parts: [
          {
            title: "Frontmatter",
            body: "The block between the two <code>---</code> lines holds details about the song. It is optional — a file with only lyrics works too.",
            code: "---\nchords: G D Em C\ntags:\n  - practice\n  - piano\nplayCount: 3\nlastPlay: 2026-10-03T19:30:00Z\n---",
          },
          {
            title: "Body",
            body: "Everything after the frontmatter: section headings, chords, and lyrics, written however you like.",
            code: "[Verse] G D Em C\nG                           D\nCoffee on the counter going cold",
          },
        ],
      },
      fieldsTitle: "Frontmatter fields",
      fieldsColumns: { field: "Field", purpose: "What it does", example: "Example" },
      fields: [
        {
          field: "chords",
          purpose: "The song’s main chord progression, shown in the song list. Separate several progressions with a comma.",
          example: "G D Em C",
        },
        {
          field: "tags",
          purpose: "Labels you can filter by, written as a list.",
          example: "- practice",
        },
        {
          field: "playCount",
          purpose: "How many times you have marked the song as played. Updated by the app.",
          example: "3",
        },
        {
          field: "lastPlay",
          purpose: "When you last marked it as played. Updated by the app.",
          example: "2026-10-03T19:30:00Z",
        },
        {
          field: "title, artist",
          purpose:
            "Written by the app when it creates a song, so a name with a character a file name can’t hold, such as / or :, keeps its original spelling. Otherwise the file and folder names win.",
          example: "Morning Light",
        },
        {
          field: "chordlistSongId",
          purpose: "An identifier the app adds to new songs. Leave it as it is.",
          example: "—",
        },
      ],
      notes: [
        "Only <code>.md</code> files are read, and only one level deep: <code>Songs/Artist/Song.md</code>. Files in deeper subfolders are ignored.",
        "A file placed directly in the songs folder, outside an artist folder, appears only if its frontmatter has an <code>artist</code> field.",
        "Renaming a file renames the song. Moving it to another artist folder changes its artist.",
        "Files and folders whose names start with a dot are hidden, and skipped.",
        "Any other frontmatter is kept when chordlist saves a song, so details added by another tool live safely alongside the app’s fields.",
      ],
    },
    otherApps: {
      title: "Manage files with other apps",
      keywords: searchAliases("finder", "files app", "mac", "computer", "git", "backup", "text editor", "sync"),
      introduction:
        "Because the library is made of folders and text files, chordlist is not the only way to work with it. Close the song editor before changing the same file elsewhere, then pull down on the song list when you return.",
      options: [
        {
          title: "Files and Finder",
          body: "Rename, move, duplicate, share, or back up songs with Apple’s Files app or Finder. Remember that renaming a file or moving it to another folder changes its title or artist.",
        },
        {
          title: "Markdown editors",
          body: "Open a song in any editor that saves plain Markdown. Keep the <code>Artist/Song.md</code> structure, and save as UTF-8 for the most predictable results.",
        },
        {
          title: "Backups and version control",
          body: "Copy the whole songs folder to another drive or backup service. On a computer, you can also use Git to keep a history of every change.",
        },
      ],
    },
    obsidian: {
      title: `Use ${siteConfig.name} with Obsidian`,
      keywords: searchAliases("vault", "notes", "icloud", "mac"),
      introduction:
        "An Obsidian vault is also a folder of Markdown files, so the same folder can be both an Obsidian vault and a chordlist library.",
      steps: [
        "On iPhone or iPad, create an Obsidian vault with <code>Store in iCloud</code> turned on. Obsidian keeps iCloud vaults in <code>iCloud Drive/Obsidian/[Vault Name]</code>.",
        `In ${siteConfig.name}, open <code>⋯ → Settings → Songs Folder</code> and select that vault folder.`,
        "Inside the vault, create one folder per artist and keep each song as <code>Artist/Song Title.md</code>. Obsidian’s hidden <code>.obsidian</code> settings folder is ignored by chordlist.",
        "Edit lyrics and frontmatter in either app. Back in chordlist, pull down on the song list if an edit hasn’t appeared yet.",
      ],
      exampleLabel: "Example vault",
      example:
        "iCloud Drive/\n└── Obsidian/\n    └── Songbook/          ← select this folder in chordlist\n        ├── .obsidian/     ← ignored\n        ├── Adele/\n        │   └── Someone Like You.md\n        └── Bob Marley/\n            └── No Woman No Cry.md",
      note: "On a Mac, Obsidian can open an existing chordlist folder directly as a vault. On iPhone and iPad, the vault has to be inside Obsidian’s own iCloud Drive folder, so it is usually easiest to create or move the vault there first and then select it in chordlist.",
      helpLink: "Read Obsidian’s iCloud setup guide",
    },
    offline: {
      title: "Keep an iCloud folder available offline",
      keywords: searchAliases("no internet", "airplane mode", "download", "gig", "rehearsal", "cloud", "sync"),
      introduction:
        "A folder in iCloud Drive can appear in Files while some of its songs are stored only in the cloud. Before a rehearsal, trip, or gig without a reliable connection, tell your device to keep the whole songs folder downloaded.",
      steps: [
        "Open the Files app on the iPhone or iPad you will play from.",
        "Tap <code>Browse</code>, then open <code>iCloud Drive</code>.",
        "Find your songs folder — or the Obsidian vault folder, if you use Obsidian — and touch and hold it.",
        "Choose <code>Keep Downloaded</code>. Files downloads everything in the folder and keeps it on that device.",
        "Wait until the cloud download icons are gone, then open chordlist once to check every song is there.",
      ],
      notes: [
        "Repeat this on every iPhone or iPad that needs offline access; the setting applies to one device only.",
        "If <code>Keep Downloaded</code> isn’t offered, the folder may already be stored on the device.",
        "Changes made offline sync back to iCloud once the device reconnects. Avoid editing the same song on two offline devices at once, or iCloud may keep both versions as a conflict.",
        "Keep Downloaded makes songs available, but it is not a backup. Keep a separate copy of a library you care about.",
      ],
      appleLink: "Read Apple’s Keep Downloaded instructions",
    },
    unlimited: {
      title: `${siteConfig.name} unlimited`,
      keywords: searchAliases("price", "pricing", "cost", "buy", "purchase", "in-app purchase", "iap", "pay", "paid", "free", "limit", "subscription", "upgrade", "pro", "premium", "restore", "refund", "money back", "receipt", "offer code", "promo code", "redeem", "ads", "advert", "family", "apple account", "screen time"),
      introduction: `${siteConfig.name} is free for your first ${siteConfig.freeSongLimit} songs. <strong>${siteConfig.name} unlimited</strong> is a one-time in-app purchase that removes that limit for good and supports the app’s development.`,
      includesTitle: "What it includes",
      includes: [
        {
          title: "Unlimited songs",
          body: "Add as many songs as you like, forever.",
        },
        {
          title: "No ads",
          body: "The small advert for another independent app, shown at the end of the song list and of each song, goes away. Those adverts come from Kickstart Exchange, where independent apps promote one another.",
          link: { href: "https://exchange.kickstart.tools/", label: "About Kickstart Exchange" },
        },
        {
          title: "Pay once",
          body: "It is a single purchase, not a subscription. Nothing renews and nothing is charged again.",
        },
        {
          title: "All your devices",
          body: `The unlock belongs to your Apple Account, so it works on every iPhone and iPad signed in with it. There is no ${siteConfig.name} account to create.`,
        },
        {
          title: "Family Sharing",
          body: "If you use Family Sharing, the members of your family group can use the unlock too.",
        },
      ],
      freeTitle: "How the free version works",
      free: [
        `Once your library has ${siteConfig.unlockPromptSongCount} songs, adding another first shows the unlock screen. Tap <code>Continue Free</code> to carry on.`,
        `At ${siteConfig.freeSongLimit} songs, adding a song in the app needs the unlock.`,
        "Reaching the limit never locks the songs you already have: you can still open, play, edit, and share every one of them.",
      ],
      figure: {
        alt: "The Support chordlist screen, numbered: 1 what the unlock includes, 2 the button that buys it, with its one-time price, 3 Continue Free, 4 Restore Purchases.",
      },
      callouts: [
        {
          title: "What you get",
          body: "Unlimited songs and no ads.",
        },
        {
          title: "Unlock",
          body: "Shows the price in your own currency. Confirming opens Apple’s payment sheet.",
        },
        {
          title: "Continue Free",
          body: `Closes the screen and keeps going. It is offered until you reach ${siteConfig.freeSongLimit} songs.`,
        },
        {
          title: "Restore Purchases",
          body: "Brings back an unlock you already bought — on a new device, or after reinstalling.",
        },
      ],
      buyTitle: "How to buy it",
      buySteps: [
        `Open <code>⋯ → Settings</code> and tap <code>Unlock Unlimited Songs</code> under <code>${siteConfig.name} unlimited</code>. The same screen also appears on its own when you add a song past the free limit.`,
        "Tap the unlock button and confirm the purchase with Face ID, Touch ID, or your Apple Account password.",
        `That’s it. The lock beside <code>${siteConfig.name} unlimited</code> in Settings opens, and you can add songs straight away.`,
      ],
      offerCode: `Have an offer code — for example, one that came with a chordlink? Tap <code>Redeem it here</code> on the unlock screen and enter the code in the sheet that opens. Redeemed codes unlock exactly the same purchase.`,
      problemsTitle: "If something goes wrong",
      problems: [
        {
          question: "I paid, but it’s still locked",
          answer: `Open <code>⋯ → Settings → ${siteConfig.name} unlimited → Unlock Unlimited Songs</code> and tap <code>Restore Purchases</code>. If that doesn’t help, check that the device is signed in to the App Store with the Apple Account that made the purchase, under <code>Settings → [your name] → Media & Purchases</code>. Still locked? Email ${siteConfig.contact.support} with the receipt Apple sent you, and we’ll sort it out.`,
        },
        {
          question: "I got a new iPhone or reinstalled the app",
          answer:
            "You don’t need to buy it again. Sign in with the same Apple Account, open the unlock screen, and tap <code>Restore Purchases</code>.",
        },
        {
          question: "“The purchase completed, but Unlimited Songs wasn’t unlocked”",
          answer: `Apple took the payment, but the app couldn’t confirm it yet. Tap <code>Restore Purchases</code>, ideally on a stable connection. If the message keeps appearing, email ${siteConfig.contact.support}.`,
        },
        {
          question: "The unlock button doesn’t work, or no price is shown",
          answer:
            "The App Store couldn’t be reached. Check your internet connection and try again later. If in-app purchases are turned off in Screen Time, under <code>Settings → Screen Time → Content & Privacy Restrictions</code>, the purchase can’t go through until they are allowed.",
        },
        {
          question: "I want a refund, or was charged twice",
          answer: `Purchases are made through the App Store, so only Apple can refund them: request one at reportaproblem.apple.com with the Apple Account that paid. If something isn’t working, email ${siteConfig.contact.support} first — a fix usually arrives sooner than a refund does.`,
        },
      ],
      refundLink: "Request a refund from Apple",
      privacy: `Apple processes the payment, and ${siteConfig.name} never sees your card or bank details. How purchases are verified is described in the`,
      privacyLink: "privacy policy",
    },
    troubleshooting: {
      title: "Troubleshooting",
      keywords: searchAliases("help", "problem", "bug", "broken", "missing", "not showing", "not working", "error", "support"),
      introduction: "Most problems come down to where a file is or what it is called. Start here.",
      items: [
        {
          question: "A song doesn’t appear in the library",
          answer:
            "Check that it is a <code>.md</code> file directly inside an artist folder — not in a deeper subfolder — and that its name doesn’t start with a dot. Then pull down on the song list to refresh. If the folder is in iCloud Drive, the song may not have downloaded to this device yet; see Keep an iCloud folder available offline.",
        },
        {
          question: "A song has the wrong title or artist",
          answer:
            "The file name is the title and the folder is the artist. Rename the file, or move it to the right artist folder, in Files or Finder, then refresh.",
        },
        {
          question: "An edit from another app hasn’t shown up",
          answer:
            "Pull down on the song list. If the song was open in chordlist’s editor while you changed it elsewhere, tap <code>Cancel</code> and open the song again.",
        },
        {
          question: "“No Songs Found” or “No Folder Selected”",
          answer:
            "chordlist can’t find song files in the folder, or no longer has permission to open it. Choose <code>Select Songs Folder</code> from the <code>⋯</code> menu and pick the folder again.",
        },
        {
          question: "My transposition didn’t stick",
          answer:
            "That’s by design: transposing only changes what you see, and resets when you leave the song. To change the key for good, edit the chords in the song itself.",
        },
        {
          question: "Chords in my lyrics aren’t treated as chords",
          answer:
            "A chord line has to contain nothing but chords — one word of lyrics turns it back into text. For a section heading, make sure the name is one chordlist recognizes, or add it under Section Markers.",
        },
      ],
      moreHelp: "Still stuck?",
      faqLink: "Read the FAQ",
      supportLink: "Contact support",
    },
  },
} as const

/** /tools/chordpro: English only, and linked from the docs rather than the navigation. */
export const chordProCopy = {
  metadata: {
    title: "ChordPro to chordlist Converter",
    description: `Turn a ChordPro chord sheet into a ${siteConfig.name} song file: Markdown with section headings, chords above the lyrics, and the main progression up front. Runs in your browser.`,
  },
  eyebrow: "Tools",
  title: "Convert ChordPro to chordlist",
  introduction: `Paste a ChordPro song or open a file, and get the same song as a ${siteConfig.name} Markdown file: section headings, chords above the words, and the song’s main progression in the frontmatter.`,
  privacy: "Everything happens in your browser. Nothing you paste or open is uploaded.",
  docsLink: "How chordlist reads ChordPro",
  input: {
    label: "ChordPro",
    placeholder: "{title: Song Title}\n{artist: Artist}\n\n[G]Words with [D]chords in them",
    openFile: "Open file",
    sample: "Try an example",
    clear: "Clear",
    dropHint: "Drop a .cho, .pro, or .txt file anywhere on this box.",
    tooLarge: "That file is larger than 1 MB, which is more than a song needs.",
    unreadable: "That file could not be read as text.",
  },
  mode: {
    label: "Output",
    song: "Full song",
    songHint: "Chords above the lyrics",
    progressions: "Progressions only",
    progressionsHint: "One line per section",
  },
  output: {
    label: "chordlist Markdown",
    empty: "The converted song appears here.",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Select the text to copy it",
    download: "Download",
    saveAs: (path: string) => `Save it as <code>${path}</code> in your songs folder.`,
  },
  summary: {
    sections: (count: number) => (count === 1 ? "1 section" : `${count} sections`),
    progressions: (count: number) => (count === 1 ? "1 distinct progression" : `${count} distinct progressions`),
    annotations: (count: number) =>
      count === 1 ? "1 bracketed note kept as text" : `${count} bracketed notes kept as text`,
    noChords: "No chords found yet. ChordPro writes chords in square brackets, like <code>[Am]</code>.",
    noArtist: "No artist found. Add <code>{artist: …}</code>, or save the song in its artist’s folder.",
  },
} as const

export const faqCopy = {
  metadata: {
    title: "Frequently Asked Questions",
    description: `Answers about files, privacy, pricing, compatibility, and availability for ${siteConfig.name}.`,
  },
  title: "Frequently Asked Questions",
  introduction: "The practical details about your files, privacy, compatibility, and launch.",
  questions: [
    {
      question: "Where are my songs stored?",
      keywords: searchAliases(
        "storage",
        "location",
        "where are my files",
        "path",
        "on my iphone",
        "icloud drive",
        "file provider",
        "local",
        "backup",
        "sync",
      ),
      answer: `In a folder you choose through the Files picker. ${siteConfig.name} reads and writes the Markdown files in that folder and does not upload or sync your library. If you select a folder managed by iCloud Drive or another file provider, that provider may sync it according to your settings.`,
    },
    {
      question: `Can I open my songs without ${siteConfig.name}?`,
      keywords: searchAliases(
        "export",
        "portable",
        "lock-in",
        "other apps",
        "markdown editor",
        "text editor",
        "obsidian",
        "plain text",
        "open elsewhere",
        "leave the app",
      ),
      answer:
        "Yes. Each song is an ordinary Markdown file containing its title, artist, chord progression, tags, and lyrics. You can open, copy, move, back up, or edit those files with other compatible apps.",
    },
    {
      question: "Does it work offline?",
      keywords: searchAliases(
        "offline",
        "no internet",
        "no signal",
        "airplane mode",
        "without wifi",
        "on a flight",
        "rehearsal",
        "gig",
      ),
      answer:
        "Yes. Browsing, editing, searching, transposing, and playing from your local library work offline. Importing a song from a website requires a connection to retrieve the page you requested.",
    },
    {
      question: `Does ${siteConfig.name} collect analytics?`,
      keywords: searchAliases(
        "privacy",
        "tracking",
        "telemetry",
        "telemetrydeck",
        "data collection",
        "gdpr",
        "opt out",
        "disable analytics",
        "personal data",
        "chord sharing",
      ),
      answer:
        "Only if you allow it. Analytics are off until you say yes to the question the app asks after onboarding, and the choice can be changed at any time in Settings. When they are on, anonymous usage and device information is sent through TelemetryDeck. Sharing song titles, artists, and chord progressions is a separate opt-in; lyrics and tags are never included.",
    },
    {
      question: "When is it out?",
      keywords: searchAliases(
        "release date",
        "launch",
        "available",
        "availability",
        "out now",
        "pre-order",
        "preorder",
        "testflight",
        "beta",
        "waiting list",
      ),
      answer: `${siteConfig.name} is available on the App Store from ${launchDate}, as a free download for iPhone and iPad.`,
    },
    {
      question: "How much will it cost?",
      keywords: searchAliases(
        "price",
        "pricing",
        "cost",
        "free",
        "paid",
        "in-app purchase",
        "one-time",
        "subscription",
        "unlimited songs",
        "song limit",
        "trial",
      ),
      answer: `The app is planned as a free download for libraries of up to ${siteConfig.freeSongLimit} songs, with an optional one-time purchase for unlimited songs.`,
    },
    {
      question: "What is chordlink?",
      keywords: searchAliases(
        "chordlink",
        "nfc",
        "tag",
        "sticker",
        "accessory",
        "hardware",
        "3d print",
        "diy",
        "gift",
        "buy",
      ),
      answer: `A numbered, 3D-printed NFC tag you attach to an instrument or its case. Scanning it the first time is where you choose what it does — open the library, shuffle, or add a song — and every later tap goes straight there. The first edition is ${siteConfig.chordlink.price.display} including postage within Germany and comes with ${siteConfig.name} unlimited. If you have a 3D printer of your own, the model generator and the instructions for programming a tag are free.`,
      link: { href: "/chordlink", label: "See chordlink" },
    },
    {
      question: "Is a DIY chordlink actually free?",
      keywords: searchAliases(
        "diy",
        "free",
        "3d print",
        "print my own",
        "make my own",
        "stl",
        "model generator",
        "nfc tag",
        "diy price",
        "unlimited",
      ),
      answer: `Yes. The model generator, its STL files, and the instructions for programming a tag cost nothing for a personal chordlink; you only pay for your own filament and NFC tag. A home-made chordlink works with the app just like the first edition. It does not include ${siteConfig.name} unlimited, but once the app has read your tag through the iOS notification, it offers you unlimited at a lower DIY price. Selling chordlinks made from the model, or using it commercially in any other way, is not allowed.`,
      link: { href: "/chordlink/diy", label: "DIY instructions" },
    },
    {
      question: "Which devices are supported?",
      keywords: searchAliases(
        "compatibility",
        "requirements",
        "iphone",
        "ipad",
        "ipados",
        "minimum ios",
        "old iphone",
        "mac",
        "supported devices",
      ),
      answer: `${siteConfig.name} is built for iPhone and iPad and requires iOS or iPadOS ${siteConfig.minimumOSVersion} or later.`,
    },
    {
      question: "Will there be an Android version?",
      keywords: searchAliases(
        "android",
        "samsung",
        "pixel",
        "google play",
        "windows",
        "web version",
        "browser",
        "desktop",
      ),
      answer: "An Android version is not currently planned.",
    },
  ],
  contactPrefix: "Still have a question? Email",
} as const

/**
 * Extra words a support question should match in the search, and that nothing renders.
 *
 * Widened to `string[]` on purpose: `as const` would make each list a tuple, and `Localized` maps a
 * tuple element by element, which would force every translation to invent exactly as many aliases
 * as English has. Synonyms do not translate one for one.
 */
function searchAliases(...values: string[]): readonly string[] {
  return values
}

export const supportCopy = {
  metadata: {
    title: "Support",
    description: `Help with ${siteConfig.name}: adding songs, failed purchases, refunds, and how to reach someone.`,
  },
  title: "Support",
  introduction:
    "Start by checking if your question is answered below. Should none of them fit, this address reaches a person who can look at it.",
  contact: {
    label: "Email support",
    hint: `Mention what you expected and what happened instead. Please include your device, its iOS version, and the app version shown at the bottom of Settings. <code>Settings → Send Feedback</code> opens a message with those details already filled in.`,
  },
  questionsTitle: "Common questions",
  // Added under the shared empty state, where this page has somewhere better to send a reader.
  searchEmptyHint: "The address above still reaches a person.",
  questions: [
    {
      question: "How do I get my songs into chordlist?",
      keywords: searchAliases(
        "import",
        "importing",
        "add a song",
        "new song",
        "create a song",
        "move my library",
        "transfer",
        "migrate",
        "share sheet",
        "share extension",
        "paste a link",
        "url",
        "ultimate guitar",
        "genius",
        "azlyrics",
        "tab",
        "getting started",
        "first launch",
        "choose a folder",
      ),
      answer: `Choose the folder your library lives in when you first open the app. It can be changed later under <code>Settings → Songs Folder</code>. Then add songs whichever way suits: write your own in the app, paste a lyrics or tab URL, share a supported page to ${siteConfig.name} from another app, or copy <code>Artist/Song Title.md</code> files into the folder with Files or Finder and pull down on the library to rescan.`,
      link: { href: "/docs#adding-songs", label: "How adding and importing songs works" },
    },
    {
      question: "My songs are not showing up.",
      keywords: searchAliases(
        "missing",
        "disappeared",
        "empty library",
        "not listed",
        "cannot find my songs",
        "nothing shows",
        "sync",
        "syncing",
        "icloud",
        "offline",
        "download",
        "refresh",
        "reload",
        "subfolder",
        "nested",
        "folder structure",
        "obsidian",
        "vault",
      ),
      answer: `${siteConfig.name} reads Markdown files one level below the songs folder, so a song has to sit in an artist folder as <code>Artist/Song Title.md</code> — a file directly in the folder, or nested deeper, is not listed. Pull down on the library to rescan after editing files elsewhere. If the folder is in iCloud Drive, its contents can still be in the cloud rather than on the device; mark it <code>Keep Downloaded</code> in Files before a rehearsal.`,
      link: { href: "/docs#offline", label: "Keep an iCloud folder available offline" },
    },
    {
      question: "I paid and Unlimited Songs did not unlock.",
      keywords: searchAliases(
        "unlock",
        "locked",
        "purchase",
        "bought",
        "paid",
        "restore",
        "in-app purchase",
        "iap",
        "subscription",
        "upgrade",
        "pro",
        "premium",
        "unlimited",
        "song limit",
        "apple account",
        "wrong account",
        "another device",
        "new iphone",
      ),
      answer: `Open <code>Settings → ${siteConfig.name} unlimited → Unlock Unlimited Songs</code>, then tap <code>Restore Purchases</code> on the screen that appears. The unlock belongs to the App Store account that bought it rather than to a device, so restoring works anywhere that account is signed in — check the device is signed in with the right one. If it stays locked, email ${siteConfig.contact.support} with the App Store receipt and we will look into it.`,
    },
    {
      question: "I want a refund.",
      keywords: searchAliases(
        "refund",
        "money back",
        "cancel",
        "cancellation",
        "charged",
        "charged twice",
        "billing",
        "invoice",
        "receipt",
        "report a problem",
        "apple support",
      ),
      answer: `Purchases in the app are made through the App Store, and only Apple can refund them: ask at reportaproblem.apple.com with the Apple Account that made the purchase. If something is not working, email ${siteConfig.contact.support} first — a fix usually arrives sooner than a refund does.`,
      link: { href: "https://reportaproblem.apple.com", label: "Request a refund from Apple" },
    },
    {
      question: "I have a question about a chordlink order.",
      keywords: searchAliases(
        "order",
        "shipping",
        "delivery",
        "tracking",
        "parcel",
        "not arrived",
        "return",
        "withdrawal",
        "stripe",
        "redeem",
        "redemption link",
        "nfc",
        "tag",
        "sticker",
      ),
      answer: `chordlink is a physical product bought through Stripe and delivered to addresses in Germany, so its orders, deliveries, returns, and refunds are handled by email rather than by Apple — including the redemption link for ${siteConfig.name} unlimited that arrives after an order. Write to ${siteConfig.contact.support} from the address you ordered with.`,
      link: { href: "/chordlink/terms", label: "chordlink terms, withdrawal, and returns" },
    },
    {
      question: "How do I report a bug or ask for a feature?",
      keywords: searchAliases(
        "bug",
        "crash",
        "crashing",
        "freeze",
        "broken",
        "not working",
        "feature request",
        "suggestion",
        "idea",
        "feedback",
        "beta",
        "testflight",
        "contact the developer",
      ),
      answer: `<code>Settings → Send Feedback</code> opens an email to ${siteConfig.contact.feedback} with your app version and iOS version already filled in. From a TestFlight build you can also use <code>Send Beta Feedback</code> in the TestFlight app, which attaches a screenshot and the device details for you.`,
      link: { href: `mailto:${siteConfig.contact.feedback}`, label: "Send feedback by email" },
    },
  ],
  faq: {
    prefix: "Looking for product details rather than help? The",
    link: "frequently asked questions",
    suffix: " cover files, privacy, pricing, compatibility, and availability.",
  },
} as const

export const pressCopy = {
  metadata: {
    title: "Press Kit",
    description: `Product details, screenshots, and press information for ${siteConfig.name}.`,
  },
  title: "Press Kit",
  introduction: "Product details and current, reproducible app screenshots for press, reviewers, and creators.",
  downloadArchive: "Download press kit",
  archiveComingSoon: "Archive coming soon",
  screenshots: {
    sectionTitle: "Screenshots",
    count: (count: number) => `${count} images`,
    introductionBeforeLink:
      "These images come from the app's automated screenshot tests. Select one to inspect or download the full-resolution PNG. For composed, upload-ready artwork, browse the ",
    screensLink: "App Store screenshots",
    introductionAfterLink: ".",
    items: [
      {
        title: "Song library",
        description:
          "A searchable song library grouped by artist, with chord progressions and tags visible at a glance.",
      },
      {
        title: "Song detail",
        description: "A distraction-free song view with playback controls and suggestions based on matching chords.",
      },
      {
        title: "Chord keyboard",
        description: "Enter a song's chord progression quickly with a purpose-built musical keyboard.",
      },
      {
        title: "Search results",
        description: "Search across songs, artists, and tags while keeping the matching library in view.",
      },
      {
        title: "Tag filter",
        description: "Narrow the library to the songs that share a selected tag.",
      },
      {
        title: "Settings",
        description: "Choose the app's accent color and preferred light, dark, or system appearance.",
      },
      {
        title: "Matching songs",
        description:
          "Finish a song and see which others in the library share its chord progression, ready to play next.",
      },
    ],
  },
  availability: {
    sectionTitle: "Availability and pricing",
    body: `${siteConfig.name} is available on the App Store from ${launchDate}. It is a free download with a library of up to ${siteConfig.freeSongLimit} songs and an optional one-time purchase for unlimited songs.`,
  },
  details: {
    sectionTitle: "App details",
    labels: {
      name: "Name",
      developer: "Developer",
      platforms: "Platforms",
      requirements: "Requirements",
      category: "Category",
      website: "Website",
      pressContact: "Press contact",
      appStoreLink: "App Store"
    },
    platforms: "iPhone and iPad",
    requirements: `iOS or iPadOS ${siteConfig.minimumOSVersion} or later`,
    category: "Music",
    website: "chordlist.app",
    appStoreLink: siteConfig.appStoreId
  },
  boilerplate: {
    sectionTitle: "Boilerplate description",
    paragraphs: [
      `${siteConfig.name} is a local-first songbook for iPhone and iPad that stores lyrics and chords as plain Markdown files in a folder chosen by the user.`,
      "Musicians can search and filter songs, transpose chords, use automatic scrolling, and find songs with matching chord progressions. The app does not upload or sync the song library, and the files remain readable outside the app.",
    ],
  },
} as const

export const screensCopy = {
  metadata: {
    title: "App Store Screenshots",
    description: `View and download the current App Store screenshot sets for ${siteConfig.name}.`,
  },
  eyebrow: "App Store assets",
  title: "App Store screenshot sets",
  introduction:
    "Review the current iPhone, iPad, and iPhone Duo images, folded and unfolded, in each language the listing ships in. Download an individual full-resolution PNG or take a complete, upload-ready set as a ZIP archive.",
  variants: {
    classic: {
      title: "Classic",
      description: "Product screenshots framed by chordlist's colored gradient treatment.",
    },
    analog: {
      title: "Analog",
      description: "The same product story set against atmospheric black-and-white rehearsal photography.",
    },
  },
  /// The App Store locales a set can be built for. The manifest carries the code, so a language
  /// added to the generator before its name reaches this map still lists, under its code.
  languages: {
    en: "English",
    de: "German",
  },
  languageToggle: {
    label: "Screenshot language",
    optionLabel: (language: string) => `Show the ${language} screenshot sets`,
  },
  setTitle: (language: string, variant: string, device: string) => `${language} · ${variant} · ${device}`,
  setMeta: (count: number, width: number, height: number) => `${count} PNGs · ${width} × ${height}`,
  screenshotTitle: (index: number, headline: string) => `${String(index).padStart(2, "0")} · ${headline}`,
  screenshotAlt: (title: string, language: string, variant: string, device: string) =>
    `${title}, from the ${language} ${variant.toLowerCase()} ${device} App Store screenshot set.`,
  downloadSet: "Download set (.zip)",
  creative: {
    title: "Creative assets",
    description:
      "The product page header, the search results asset, the universal asset that can serve as either, and In-App Event media, for iOS 27 and iPadOS 27, plus a header and event media that show the app on iPhone Duo. Each is drawn at the size of Apple's template, with its words and devices inside the centered safe area Apple crops around.",
    setTitle: (language: string, variant: string) => `${language} · ${variant}`,
    meta: (width: number, height: number) => `${width} × ${height} PNG`,
    download: "Download PNG",
    alt: (label: string, language: string, variant: string) =>
      `${label} App Store creative asset, ${language}, ${variant.toLowerCase()} treatment.`,
  },
} as const

/**
 * /beta — the public TestFlight beta. Everything here about TestFlight is Apple's behavior, not
 * ours: the 90-day build expiry, test-environment purchases, and the feedback and stop-testing
 * controls all live in the TestFlight app.
 */
export const betaCopy = {
  metadata: {
    title: "Beta",
    description: `Try the next version of ${siteConfig.name} early through TestFlight, and help shape what ships.`,
  },
  eyebrow: "TestFlight",
  title: "Test the next version first",
  introduction: `${siteConfig.name} is on the App Store, and the next version is already in TestFlight. Join the public beta to try new features before they ship, and tell us what works and what does not.`,
  join: "Join the beta on TestFlight",
  closed: "The beta is closed right now",
  requirements: `Free, for iPhone and iPad on iOS ${siteConfig.minimumOSVersion} or later. Needs Apple's TestFlight app.`,
  // The phone beside the heading. The badge is decoration; the alt text says what the capture shows.
  visual: {
    alt: `A song open in ${siteConfig.name}, showing section headings with their chords, lyrics with chords above them, and playback controls.`,
    badge: "Beta",
  },
  storeAside: {
    prefix: "Prefer the release version?",
    link: "Get it on the App Store",
    suffix: ".",
  },
  steps: {
    title: "How to join",
    items: [
      "Install Apple's <strong>TestFlight</strong> app from the App Store on the iPhone or iPad you want to test on.",
      "Open the beta link on that device, then tap <code>Accept</code> and <code>Install</code> in TestFlight.",
      "The beta replaces the App Store version on that device. Your songs stay where they are: they are files in your songs folder, not inside the app.",
    ],
  },
  expectations: {
    title: "What to expect",
    items: [
      "Beta builds are unfinished, so expect rough edges. If you rely on your library, keep a copy of the songs folder — that is the whole backup.",
      "TestFlight tells you when a new build is ready. Each build stops working 90 days after it was uploaded, so keep updating.",
      "In-app purchases in a beta build use Apple's test environment: you are not charged, and nothing unlocked there carries over to the App Store version.",
    ],
  },
  feedback: {
    title: "Sending feedback",
    paragraphs: [
      "Take a screenshot while using the beta and TestFlight offers to send it with a note and your device details. If the app crashes, TestFlight asks whether to share the crash report — please say yes.",
      `For anything longer, <code>Settings → Send Feedback</code> in ${siteConfig.name} opens an email to ${siteConfig.contact.feedback} with your app and iOS versions already filled in.`,
    ],
    email: "Email feedback",
  },
  leaving: {
    title: "Leaving the beta",
    body: `Open the TestFlight app, choose ${siteConfig.name}, and tap <code>Stop Testing</code>. Then install ${siteConfig.name} from the App Store to go back to the release version.`,
  },
} as const

export const christmasCopy = {
  metadata: {
    title: "Christmas carols",
    description: `A free set of public-domain Christmas carols with lyrics and chords, as song files ready for ${siteConfig.name}.`,
  },
  eyebrow: "Free download",
  title: "Christmas carols, ready to play",
  introduction: `A set of well-known carols with their words and chords, as plain song files. Drop them into your songs folder and they open in ${siteConfig.name} like any other song: transpose them, scroll through them, and change whatever you like.`,
  download: "Download the carols",
  size: (count: number) => `${count} songs · a .zip of Markdown files`,
  songs: {
    title: "What's inside",
    key: (key: string) => `Key of ${key}`,
  },
  steps: {
    title: "How to add them",
    items: [
      "Download the .zip on your iPhone or iPad, then tap it in the <strong>Files</strong> app to unzip it.",
      "Open the unzipped folder. It holds one folder per artist, each with its songs inside.",
      `Move those artist folders into your songs folder, then return to ${siteConfig.name} and pull down on the song list.`,
    ],
  },
  rights: {
    title: "Why these songs",
    body: "Every song here is in the public domain in both the US and the EU. The words, the English translations, and the melodies all date from long enough ago that nobody holds the rights anymore, so you can print, share, and play them anywhere.",
  },
  app: {
    title: `New to ${siteConfig.name}?`,
    body: `${siteConfig.name} is a songbook for iPhone and iPad that keeps every song as a Markdown file in a folder you choose. It is free for your first ${siteConfig.freeSongLimit} songs.`,
  },
  // Shown, in this language, on the other languages' pages to a visitor whose browser prefers it.
  languageHint: {
    text: "Prefer carols in English?",
    link: "Get the English collection",
  },
} as const

export const privacyCopy = {
  metadata: {
    title: "Privacy Policy",
    description: `How ${siteConfig.name} handles song files, optional analytics, adverts, imports, feature requests, purchases, chordlink orders, and website visits.`,
  },
  title: "Privacy Policy",
  lastUpdated: "Last updated: 14 October 2026",
  sections: {
    shortVersion: {
      title: "The short version",
      paragraphs: [
        `Your song library is made of files in a folder you choose. ${siteConfig.name} does not upload that library to a developer-operated account, server, or sync service. Optional analytics and chord contributions, adverts shown to free users, explicit website imports, feature requests, purchases, chordlink orders and notifications, support emails, and visits to this website are handled as described below, together with the legal basis for each and how long the data is kept.`,
      ],
    },
    operator: {
      title: `Who operates ${siteConfig.name}`,
      beforeEmail: `${siteConfig.name} is operated by ${siteConfig.operator}, the controller responsible for the processing described here. Privacy questions can be sent to`,
      imprintPrefix: "The postal address is listed in the",
      imprintLabel: "imprint",
    },
    songFiles: {
      title: "Your song files",
      paragraphs: [
        "The app reads and writes Markdown files in a folder you select through Apple's Files interface. Those files can contain titles, artists, chord progressions, tags, lyrics, and play information.",
        `${siteConfig.name} does not automatically upload or sync these files. If you choose a folder managed by iCloud Drive or another file provider, that provider may store or sync the files under its own terms and your device settings.`,
        "Files are retained until you edit or delete them, remove them using another file-management app, or change the selected folder. Deleting the app does not necessarily delete files stored outside its app container.",
      ],
    },
    analytics: {
      title: "Optional app analytics",
      paragraphs: [
        `Analytics are off by default. After onboarding, ${siteConfig.name} asks whether you want to allow usage analytics. No analytics are sent unless you choose “Allow Analytics”. You can change the choice at any time in the app's Settings.`,
        "The app stores your choice and the version of the consent notice on your device. Declining analytics does not limit the app's features.",
        `When enabled, ${siteConfig.name} uses TelemetryDeck to send app interaction events such as viewing the song list, shuffling, transposing, creating, or editing a song. Song files, lyrics, titles, artists, and chord data are not included in usage analytics.`,
        "TelemetryDeck may process an anonymized installation identifier, the event, an hour-level timestamp, and device or app metadata such as device type, operating-system version, app version, and build information. TelemetryDeck states that it does not store IP addresses or personally identifiable information for app analytics.",
        "Analytics are based on your consent (Art. 6(1)(a) GDPR and § 25(1) TDDDG). You can withdraw it at any time by turning analytics off in Settings; this stops all further events and does not affect processing that happened before.",
      ],
      linkPrefix: "Learn more in the",
      linkLabel: "TelemetryDeck privacy FAQ",
    },
    chordContribution: {
      title: "Optional chord-data contribution",
      paragraphs: [
        "A separate setting lets you choose to contribute chord data. It is off by default and works only while anonymous analytics are also enabled.",
        "When you add or change chords with this option enabled, the song title, artist, key, capo, tuning, section names and their chords, a random contribution identifier, a one-way hash of the song's local identifier, and the app version are sent to TelemetryDeck as part of an analytics event. Lyrics, tags, and notes are never included. Turning off anonymous analytics also turns off chord data contribution.",
        `${siteConfig.operator} then copies these contributions from TelemetryDeck into the ${siteConfig.name} chord database, hosted by Supabase in its Ireland region, to compare independent contributions and suggest chords. Before a contribution is stored, TelemetryDeck's anonymized installation identifier is hashed again with a secret key held only by ${siteConfig.operator}, and the original identifier is discarded. Contributions are reviewed and can be removed during moderation.`,
        "Contributions are based on your consent (Art. 6(1)(a) GDPR). You can withdraw it at any time by turning the setting off, which stops all further contributions. Stored contributions are kept for as long as the chord database is operated. Because they cannot be linked back to you, your Apple account, or your device, we cannot find your earlier contributions on request (Art. 11 GDPR).",
      ],
    },
    importing: {
      title: "Importing from a website",
      paragraphs: [
        `If you ask the app to import a song from a URL, your device requests that page from the selected website and processes the returned content to create a song. The website may receive standard request information such as your IP address and device user-agent under its own privacy policy. The import is initiated only when you provide a URL; ${siteConfig.operator} does not receive the fetched page through a separate import server.`,
      ],
    },
    adverts: {
      title: "Adverts for free users",
      paragraphs: [
        `Until the unlimited-song unlock is purchased, ${siteConfig.name} shows a small advert for another independent app at the end of the song list and of each song. Adverts are provided by Kickstart Exchange, operated by Hudson Heavy Industries Ltd in the United Kingdom, which decides independently how it processes this data.`,
        "To show and count adverts, Kickstart Exchange receives your App Store country and records which advert was shown or tapped. According to Kickstart Exchange, it does not collect IP addresses, device identifiers, the advertising identifier, or cookies, does not track you across apps or build profiles, and keeps advert records for about 30 days before keeping only daily totals. Its network provider, Cloudflare, carries the connection; Kickstart Exchange states that it does not retain IP addresses.",
        `${siteConfig.operator} shows these adverts on the basis of its legitimate interest in financing the free version of ${siteConfig.name} (Art. 6(1)(f) GDPR). Buying the unlimited-song unlock removes the adverts. The European Commission has recognized the United Kingdom as providing an adequate level of data protection.`,
      ],
      linkPrefix: "Kickstart Exchange describes its handling of this data in its",
      linkLabel: "privacy notice",
    },
    purchases: {
      title: "Purchases",
      paragraphs: [
        `The optional unlimited-song unlock is processed by Apple through StoreKit. Apple handles the App Store account and payment method. The app receives product and transaction information needed to determine whether the unlock is available; ${siteConfig.operator} does not receive your payment-card or bank-account details.`,
        `${siteConfig.name} uses RevenueCat to manage purchases and verify entitlements. RevenueCat processes an anonymous app user identifier it generates, purchase and receipt information from Apple, and device or app metadata such as platform, app version, and country. It does not receive your payment-card or bank-account details, and ${siteConfig.name} does not send it your song library.`,
        "RevenueCat processes this data on our behalf. It is based in the United States, so the data is transferred outside the European Union under the standard contractual clauses in RevenueCat's data-processing addendum. Purchase processing is necessary to provide what you bought (Art. 6(1)(b) GDPR).",
      ],
      linkPrefix: "Apple's handling of App Store data is covered by the",
      linkLabel: "App Store privacy information",
      revenueCatLinkPrefix: "RevenueCat's handling of that data is described in its",
      revenueCatLinkLabel: "privacy policy",
    },
    chordlinkOrders: {
      title: "chordlink orders",
      paragraphs: [
        `When chordlink sales open, Stripe will process the checkout, buyer email, payment, and German delivery address. ${siteConfig.operator} will use that information to fulfill the physical order and send the individual Apple offer-code redemption link. Payment-card and bank-account details remain with Stripe.`,
        "The private chordlink inventory stores only the Stripe Checkout Session reference, the unit's public number and edition metadata, fulfillment state, an optional operator note, and its assigned Apple offer code. The public NFC number is not used as an entitlement secret. Buyer email and delivery address are not copied into the chordlist database.",
        `That inventory is a Postgres database hosted by Supabase, which stores and processes it as a service provider on behalf of ${siteConfig.operator} and under its instructions. Supabase may also process the connection, request, and security information needed to operate the database and the functions that read it.`,
        "The database is located in Supabase's Ireland region, so these records are stored in the European Union. Supabase is a company based in the United States, and it may access stored data from outside the European Union where that is necessary to operate, secure, and support the service, under the terms and transfer safeguards of its data-processing agreement.",
        `If you use the online chordlink withdrawal function, Brevo sends your declaration to ${siteConfig.operator} and immediately emails you a confirmation containing its content, date, and time. Brevo processes the name, order identifier, confirmation email address, and withdrawal record only to receive and document the withdrawal and to meet legal obligations.`,
        "Individual /link/ URLs redirect to a shared setup page without carrying the unit number into page analytics. Hosting infrastructure may still process the requested URL in ordinary security and delivery logs.",
        `When you scan a chordlink in the app, the app sends the chordlink's public number, the secret setup code stored in the tag, and a random claim identifier created by the app to the ${siteConfig.name} chordlink service at Supabase. The setup code and claim identifier are stored only as one-way hashes, so the same app installation can retrieve its offer again and no other installation can claim it. No name, Apple account, or device identifier is sent.`,
        "Checkout, fulfilment, and offer delivery are necessary to perform the purchase contract (Art. 6(1)(b) GDPR). Withdrawal records and order and invoice records are kept to meet legal obligations (Art. 6(1)(c) GDPR): order, invoice, and accounting records for the periods required by German commercial and tax law, generally up to ten years (§ 147 AO, § 257 HGB), and withdrawal records until the end of the regular three-year limitation period.",
      ],
      stripeLinkPrefix: "Stripe describes its handling of checkout data in its",
      stripeLinkLabel: "privacy policy",
      supabaseLinkPrefix: "Supabase describes its handling of data it stores for its customers in its",
      supabaseLinkLabel: "privacy policy",
    },
    chordlinkNotifications: {
      title: "chordlink availability notifications",
      paragraphs: [
        `While chordlink is not on sale, the product page offers to notify you by email when it becomes available. Giving your address is voluntary and is never required to read the site or use the app. ${siteConfig.operator} uses it for that one purpose and does not sell, rent, or share it for anyone else's marketing.`,
        "The list uses confirmed opt-in: submitting the form sends one confirmation email, and you are added only when you select the link in it. An address that is never confirmed is never written to again. Every message includes an unsubscribe link, and unsubscribing removes you from the list.",
        `The list is operated by Brevo, a company based in France, which sends the confirmation and later messages, records the confirmation as proof of consent, and handles unsubscribes. It stores the email address, the language the form was submitted in, whether you signed up before the first sale or after it sold out, and the technical record of your confirmation. Brevo stores this data on servers in the European Union and processes it as a service provider on behalf of ${siteConfig.operator}.`,
        "The notification list is kept separate from the chordlink order inventory: an address given here is not added to the order database, and buying a chordlink does not add you to this list.",
        `The list is based on your consent (Art. 6(1)(a) GDPR). You can withdraw it at any time through the unsubscribe link in every message or by emailing ${siteConfig.contact.support}; this does not affect messages sent before. After you unsubscribe, Brevo keeps your address only on a suppression list so you are not emailed again, together with the record of your original confirmation as proof of consent. The whole list is deleted once chordlink is no longer offered.`,
      ],
      linkPrefix: "Brevo describes its handling of this data in its",
      linkLabel: "privacy policy",
    },
    support: {
      title: "Support and feedback",
      paragraphs: [
        "Choosing “Send Feedback” opens an email draft. If you send it, the message can include the content you write plus app-version and iOS details included in the draft. Your email provider and ours process that message; our support mailbox is hosted by Apple through iCloud Mail. Support correspondence is retained only as long as reasonably needed to respond, keep support records, or meet legal obligations.",
        "Answering your message is based on our legitimate interest in providing support (Art. 6(1)(f) GDPR), or is necessary for the contract when it concerns a purchase or chordlink order (Art. 6(1)(b) GDPR).",
      ],
    },
    featureRequests: {
      title: "Feature requests",
      paragraphs: [
        `“Feature Requests” in the app's Settings opens a board where you can suggest features, vote for suggestions, and comment on them. The board is provided by Kickstart Signal, operated by Hudson Heavy Industries Ltd in the United Kingdom. Opening and reading the board is anonymous; nothing about you is sent beyond what is needed to load it.`,
        `When you vote, suggest a feature, or comment, Kickstart Signal receives what you write, your vote, and a random installation identifier that the app creates on your device the first time you do so. The identifier is not derived from you, your Apple account, or your device; it only lets your vote be counted once and undone later. To confirm the request comes from a genuine copy of ${siteConfig.name}, the app may send Apple's signed record of the app installation, which Kickstart Signal checks and then discards. ${siteConfig.name} does not tell Kickstart Signal whether you have bought the unlimited-song unlock. According to Kickstart Signal, it uses IP addresses only temporarily to prevent abuse and does not store them, does not use feedback for advertising or tracking, and does not build profiles of app users. Its network provider, Cloudflare, carries the connection.`,
        `Suggestions and comments stay private until ${siteConfig.operator} reviews them. Approved ones are shown to everyone who opens the board in the app, and may be edited for clarity or merged with similar requests, so please do not include personal information. They are kept for as long as the board exists. Because Kickstart Signal cannot tell who wrote a submission, ask us at ${siteConfig.contact.support} if you want one of yours changed or removed.`,
        `The board is based on our legitimate interest in learning which features people want (Art. 6(1)(f) GDPR). Storing the installation identifier on your device is necessary to provide the vote or submission you asked for (§ 25(2) no. 2 TDDDG). The European Commission has recognized the United Kingdom as providing an adequate level of data protection.`,
      ],
      linkPrefix: "Kickstart Signal describes its handling of this data in its",
      linkLabel: "privacy notice",
    },
    website: {
      title: "This website",
      paragraphs: [
        "This website is hosted by Vercel. Like other hosting providers, Vercel may process request and technical information needed to deliver and secure the site.",
        "The production website also uses Vercel Web Analytics for aggregate traffic statistics. Vercel states that Web Analytics does not use third-party cookies, does not associate page views with personal identifiers, and uses a daily-changing hash rather than a persistent cross-site identifier. Data points can include the page visited, referrer, filtered query parameters, approximate location, device type, operating system, browser, and timestamp.",
        "Delivering and securing the site and measuring aggregate traffic are based on our legitimate interest in operating a reliable, secure website and understanding which pages are useful (Art. 6(1)(f) GDPR). Vercel is based in the United States, so this data may be processed outside the European Union.",
      ],
      linkPrefix: "See Vercel's",
      linkLabel: "Web Analytics privacy and compliance information",
    },
    sharing: {
      title: "Sharing and sale of data",
      paragraphs: [
        `${siteConfig.operator} does not sell your song library or personal information. Data is shared only when you initiate an action, enable an optional feature described above, when adverts are shown to free users as described above, or when a service provider needs it to operate the app, website, purchase, or support channel. Information may also be disclosed when required by law or necessary to protect rights, safety, and service integrity.`,
      ],
    },
    rights: {
      title: "Your choices and rights",
      choices: [
        "Disable anonymous analytics in the app's Settings.",
        "Leave optional chord-data contribution disabled or turn it off at any time.",
        "Choose, move, edit, export, or delete your song files using compatible file-management tools.",
        "Unsubscribe from chordlink notifications through the link in any message.",
        "Ask us to change or remove a feature request or comment you submitted.",
        "Withdraw any consent at any time, with effect for the future.",
        "Object to processing based on our legitimate interest, including adverts, for reasons arising from your particular situation (Art. 21 GDPR).",
        "Ask for access to, correction, deletion, restriction, or a portable copy of personal data we hold about you (Art. 15–20 GDPR).",
        "Complain to a data-protection supervisory authority, in particular the one where you live or where we are established.",
      ],
      beforeEmail:
        "Send requests to",
    },
    changes: {
      title: "Changes to this policy",
      paragraphs: [
        "This policy may be updated when the app, website, or service providers change. Material changes will be reflected here with a new “Last updated” date.",
      ],
    },
  },
} as const

export const imprintCopy = {
  metadata: {
    title: "Imprint",
    description: `Provider and contact information for ${siteConfig.name}.`,
  },
  eyebrow: siteConfig.name,
  title: "Imprint",
  provider: {
    title: "Provider information under Section 5 DDG",
    tradingAs: `trading as ${siteConfig.operator}`,
    country: "Germany",
    contactLabel: "Email",
  },
  editorial: {
    title: "Responsibility for editorial content",
    introduction: "Responsible under Section 18(2) of the German State Media Treaty:",
    addressReference: "Address as above.",
  },
} as const

export const blogCopy = {
  metadata: {
    title: "Blog",
    description: `Notes on plain-text songbooks, chord progressions, and building ${siteConfig.name}.`,
    feedTitle: `${siteConfig.name} blog`,
  },
  title: "Blog",
  // Shown when nothing has been published yet — distinct from the filter empty
  // state, which is about a search that matched nothing.
  noPosts: "No posts yet. The first one goes live soon.",
  introduction:
    "Notes on keeping a songbook in plain text, working with the files outside the app, and what is changing in " +
    `${siteConfig.name}.`,
  search: {
    label: "Search posts",
    placeholder: "Search posts",
    clear: "Clear filters",
  },
  feed: {
    label: "RSS",
    // The visible label is two letters, so the accessible name says what
    // subscribing actually gets you. It still contains "RSS", which is what a
    // voice-control user will say to activate the link.
    ariaLabel: `Subscribe to the ${siteConfig.name} blog with RSS`,
  },
  filters: {
    label: "Filter by tag",
    all: "All",
    resultCount: (count: number) => (count === 1 ? "1 post" : `${count} posts`),
    empty: "No posts match that search yet.",
    // Only rendered where unreleased posts are listed — a preview deployment or
    // the dev server. See blogCopy.status.
    liveOnly: "Live only",
    liveOnlyHint: "Hide drafts and scheduled posts to see what production shows",
  },
  // Label for every tag in `blogTags`. Typed against that list, so adding a tag
  // without a label here is a typecheck error.
  tags: {
    markdown: "Markdown",
    workflow: "Workflow",
    ios: "iOS",
    obsidian: "Obsidian",
    offline: "Offline",
    chords: "Chords",
    release: "Release",
  } satisfies Record<BlogTag, string>,
  card: {
    readingTime: (minutes: number) => `${minutes} min read`,
  },
  // Only ever rendered on a preview deployment or the dev server, where posts that
  // are not public yet are shown so they can be reviewed.
  status: {
    draft: "Draft",
    // Approval outranks the date: an unapproved post never goes live, so "Scheduled" would lie.
    unapproved: "Awaiting approval",
    stale: "Changed since approval",
    scheduled: (date: string) => `Scheduled for ${date}`,
  },
  author: {
    byline: (name: string) => `By ${name}`,
    title: "About the author",
    bio: `${siteConfig.author.firstName} is the solo developer behind ${siteConfig.name}. He created the app to help him play his favorite songs on the piano.`,
    contact: "Questions, corrections, or a topic you would like covered?",
    contactLink: `Write to ${siteConfig.contact.feedback}`,
  },
  post: {
    back: "All posts",
    related: "Related posts",
    cta: {
      title: `Keep your songs as files you own.`,
      description: `${siteConfig.name} stores every song as a Markdown file in a folder you choose.`,
    },
  },
} as const

export const screenshotGalleryCopy = {
  viewFullscreen: (title: string) => `View ${title} full screen`,
  download: (title: string) => `Download ${title}`,
  downloadPng: "Download PNG",
  close: "Close full screen view",
  previous: "Previous item",
  next: "Next item",
} as const

export const galleryCopy = {
  metadata: {
    title: "Gallery",
    description: `A hidden collection of imagery and video made for ${siteConfig.name}.`,
  },
  eyebrow: "A hidden corner",
  title: "Gallery",
  introduction:
    "Black-and-white studies and a product film made for chordlist. Open any item to view it full screen or download the original.",
  video: {
    title: "chordlist in motion",
    description: "A short product film following chordlist from song library to hands-free play-through.",
    alt: "Play the chordlist product film",
  },
  images: [
    {
      title: "Between paper and screen",
      description: "A phone resting on an open score, somewhere between a physical songbook and a digital one.",
      alt: "A black phone resting on an open book of sheet music in soft, grainy light.",
    },
    {
      title: "Finding the changes",
      description: "A guitarist caught in motion, with the fretting hand and instrument dissolving into stage light.",
      alt: "A guitarist's fretting hand and instrument blurred by movement under bright stage lights.",
    },
    {
      title: "At the keys",
      description: "A low, unstable view along a piano keyboard towards an open score.",
      alt: "A piano keyboard and open sheet music seen through grain, bloom, and shallow focus.",
    },
    {
      title: "Four chords in motion",
      description: "Piano keys stretched by movement into alternating bands of light and shadow.",
      alt: "Black-and-white piano keys stretching into soft vertical streaks of motion.",
    },
  ],
} as const

/** `/present` — the full-screen card shown on a second display at a stand or a test station. */
export const presentCopy = {
  metadata: {
    title: "Present",
    description: `${siteConfig.name} on a big screen: the logo, a QR code, and the app's screens.`,
  },
  noteLabel: "Note above the logo",
  notePlaceholder: "Add a note, like a station number",
  flipToCode: "Show the QR code",
  flipToLogo: "Show the logo",
  codeAlt: (url: string) => `QR code for ${url}`,
  /** Under the flipped tile, one per QR target — see `?qr=` and `?code=` in app/(en)/present/page.tsx. */
  scanHints: {
    site: (host: string) => `Scan to get the app · ${host}`,
    testFlight: "Scan to join the beta on TestFlight",
    appStore: "Scan to get the app on the App Store",
    offerCode: (code: string) => `Scan to redeem your code · ${code}`,
  },
  showScreens: "Screens",
  hideScreens: "Back",
  screensTitle: "The app",
  enterFullscreen: "Full screen",
  exitFullscreen: "Exit full screen",
} as const

export const editorialCopy = {
  metadata: {
    title: "Editorial",
    description: `Plan, write, and approve ${siteConfig.name} blog posts.`,
  },
  eyebrow: "Internal · blog plan",
  title: "Editorial plan",
  introduction:
    "Every post is written from an outline and goes live only once you have approved its exact words. Editing an approved post withdraws the approval until you approve it again.",
  unavailable: "The editorial tool writes files in this checkout, so it only runs under pnpm dev.",
  calendar: "Calendar",
  summary: {
    live: (count: number) => `${count} live`,
    upcoming: (count: number) => `${count} planned`,
    awaiting: (count: number) => `${count} awaiting approval`,
  },
  status: {
    idea: "Idea",
    writing: "Writing",
    stale: "Changed since approval",
    approved: "Approved",
    live: "Live",
    draft: "Held as draft",
  },
  // Shown under a planned post whose date has passed without an approval. It is not live, and the
  // next change to the plan moves it to the first free slot.
  overdue: "Date passed without approval — not live. Any change to the plan moves it to the next free week.",
  cadence: {
    title: "Release cadence",
    start: "First release",
    everyDays: "Days between posts",
    skip: "Weeks to skip",
    skipHint: "One date per line, YYYY-MM-DD — a holiday, a busy week.",
    save: "Save and reschedule",
    explanation:
      "Changing the cadence or the order reassigns every post that is not live yet to the next free slots, in order. Live posts never move, and approval survives a new date.",
  },
  queue: {
    title: "Planned",
    empty: "Nothing planned. Add an idea below.",
    moveUp: (title: string) => `Move “${title}” a week earlier`,
    moveDown: (title: string) => `Move “${title}” a week later`,
    write: "Write",
    approve: "Approve",
    revoke: "Withdraw approval",
    delete: "Delete",
    words: (count: number) => (count === 1 ? "1 word" : `${count} words`),
    confirmApprove: (title: string, date: string) =>
      `Approve “${title}”?\n\nYou are confirming you have read every word as it is now. It goes live on ${date}.`,
    confirmDelete: (title: string) => `Delete “${title}”? The file is removed from content/blog.`,
  },
  live: {
    title: "Live",
    empty: "Nothing is live yet.",
  },
  add: {
    title: "Add an idea",
    titleLabel: "Working title",
    slugLabel: "Slug — the permanent URL",
    promiseLabel: "Promise — one sentence, becomes the description",
    tagsLabel: "Tags",
    outlineLabel: "Outline — one idea per line",
    submit: "Add to the end of the plan",
  },
  writing: {
    back: "Plan",
    showOutline: "Outline",
    format: {
      label: "Formatting",
      heading: "Heading — cycles through ## and ###",
      bold: "Bold (⌘B)",
      italic: "Italic (⌘I)",
      link: "Link (⌘K)",
      code: "Code (⌘E) — inline within a line, a block across lines",
      codeBlock: "Code block",
      quote: "Quote",
      list: "Bulleted list",
      placeholders: {
        bold: "bold text",
        italic: "italic text",
        code: "code",
        linkText: "link text",
        linkUrl: "https://",
      },
    },
    preview: "Preview",
    saved: "Saved",
    saving: "Saving…",
    unsaved: "Unsaved",
    failed: "Not saved",
    placeholder: "Write it your way. The outline is only a map.",
    outlineTitle: "Outline",
    outlineHint: "One idea per line. Nothing here is published.",
    detailsTitle: "Details",
    titleLabel: "Title",
    promiseLabel: "Promise",
    tagsLabel: "Tags",
    scheduled: (date: string) => `Planned for ${date}`,
    approvedNotice:
      "This post is approved. Any edit withdraws the approval until you approve it again.",
    staleNotice: "Edited since you approved it — it will not go live until you approve this version.",
    approve: "Approve this version",
    revoke: "Withdraw approval",
    images: {
      title: "Images",
      hint: "Drop or paste an image onto the page, or add one here. It is resized to 1600px and saved as WebP in public/blog.",
      add: "Add images",
      empty: "No images for this post yet.",
      use: "Use",
      useLabel: (name: string) => `Use ${name} in the post or as its key visual`,
      uploading: (count: number) => (count === 1 ? "Uploading 1 image…" : `Uploading ${count} images…`),
      size: (kilobytes: number) => `${kilobytes} KB`,
      dialogTitle: "Use image",
      fileNameLabel: "File name",
      fileNameHint:
        "Lowercase words and hyphens, describing the picture. It becomes part of the image's URL, so it cannot change once a post uses it.",
      altLabel: "Alt text",
      altHint: "What matters in the image, for someone who cannot see it. Required.",
      altFromCatalog: "Filled in from the photography catalog. Make it more specific if the post needs it.",
      fromCollection: "From the collection",
      collectionTitle: "Photography collection",
      collectionHint:
        "The black-and-white masters in assets/visual-references. Picking one copies a 1600px WebP into this post's folder, with its alt text from the catalog.",
      collectionLoading: "Loading the collection…",
      collectionEmpty: "The collection is empty.",
      collectionPick: (file: string) => `Add ${file} to this post`,
      collectionNoAlt: "No alt text yet",
      close: "Close",
      captionLabel: "Caption",
      captionHint: "Optional. Shown under the image in the post — say something the alt text does not. Key visuals have none.",
      confirm: "Insert at cursor",
      useAsKeyVisual: "Use as key visual",
      cancel: "Cancel",
      keyVisualTitle: "Key visual",
      keyVisualHint:
        "Shown above the post and on its card in the blog index, cropped to 1200 × 630, and used when the post is shared. Part of what you approve.",
      keyVisualEmpty: "None yet. Pick an image below and choose “Use as key visual”.",
      keyVisualBadge: "Key visual",
      removeKeyVisual: "Remove key visual",
    },
  },
} as const

export const pianoCopy = {
  label: "Interactive piano keyboard",
  playNote: (note: string) => `Play note ${note}`,
  chordModeHint: "Press A–G three times quickly to enter chord mode",
  chordModeActive: "Chord mode · Shift for minor · Esc to exit",
} as const

/** /motion/library: every rendered motion piece, ready to share or download from a phone. */
export const merchCopy = {
  metadata: {
    title: "Merch",
    description: `Print-ready ${siteConfig.name} logos for shirts and other merch, and a builder for new layouts.`,
  },
  eyebrow: "Marketing assets",
  title: "Merch",
  introduction:
    "Print-ready logos for shirts, stickers, and anything else that goes to a print shop. Every file is an SVG sized in millimeters, with each color as one plain outline and the name already turned into shapes, so a print shop can use it as it is. Download one below, or open it in the builder to change its layout, color, or size.",
  library: {
    title: "Ready to print",
    description:
      "Built by <code>pnpm build:merch</code>, each shown on the shirt color it is meant for. The one-color files use pure white or black, because on fabric the color is ink.",
    size: (width: string, height: string) => `${width} × ${height} mm`,
    hairline: (mm: string) => `hairlines ${mm} mm`,
    download: "Download SVG",
    downloadLabel: (title: string) => `Download ${title} as SVG`,
    customize: "Open in builder",
    previewAlt: (title: string) => `${title}, on a shirt-colored background`,
    shirts: { dark: "For dark shirts", light: "For light shirts" },
  },
  variants: {
    "lockup-white": {
      title: "Lockup, white",
      description: "The tile with the keys cut out, and the name beside it. The shirt shows through as the keys.",
    },
    "lockup-black": {
      title: "Lockup, black",
      description:
        "The same in black. The tile reads dark here, unlike the standard logo, because a light tile disappears on a light shirt.",
    },
    "tile-knockout": {
      title: "Tile, cut out",
      description: "The logo in one color: a white tile with the keys and hairlines cut out of it.",
    },
    tile: {
      title: "Standard logo",
      description: "The light tile with the dark keys, in the brand colors, as two pieces that print side by side.",
    },
    "glyph-white": {
      title: "Keys, white",
      description: "The keys and hairlines alone, with no tile.",
    },
    "glyph-black": {
      title: "Keys, black",
      description: "The keys and hairlines alone, in black.",
    },
    "wordmark-white": {
      title: "Name, white",
      description: "The name alone, set in Geist Mono and turned into outlines.",
    },
    "wordmark-black": {
      title: "Name, black",
      description: "The name alone, in black.",
    },
  } as Record<string, { title: string; description: string }>,
  builder: {
    title: "Builder",
    description:
      "Lay out the logo and the name, choose colors and a print size, and download the SVG. The address bar keeps the layout, so a link opens it exactly as you left it.",
    layout: {
      label: "Layout",
      options: { horizontal: "Side by side", stacked: "Stacked", mark: "Logo only", wordmark: "Name only" },
    },
    mark: {
      label: "Logo",
      options: { knockout: "Tile, cut out", glyph: "Keys only", tile: "Two-color tile" },
      hints: {
        knockout: "One color. The shirt shows through as the keys.",
        glyph: "One color. The keys and hairlines, with no tile.",
        tile: "Two colors, printed as two pieces that do not overlap.",
      },
    },
    colors: {
      label: "Colors",
      ink: "Ink",
      inkWithTile: "Name",
      tile: "Tile",
      glyph: "Keys",
      white: "White",
      black: "Black",
      brand: "Brand colors",
      pick: (name: string) => `Choose the ${name.toLowerCase()} color`,
    },
    proportions: {
      label: "Proportions",
      hint: "Both are measured against the logo's height.",
      wordmarkScale: "Name size",
      gap: "Gap",
      percent: (value: number) => `${value}%`,
      reset: "Match the social lockup",
    },
    size: {
      label: "Print size",
      side: { width: "Width", height: "Height" },
      unit: "mm",
    },
    shirt: {
      label: "Shirt color",
      hint: "Only for the preview. The file has no background.",
      options: { black: "Black", white: "White", gray: "Heather gray", navy: "Navy" },
      custom: "Custom shirt color",
    },
    previewLabel: (width: string, height: string) => `Preview of the layout, ${width} × ${height} mm`,
    summary: {
      size: (width: string, height: string) => `${width} × ${height} mm`,
      hairline: (mm: string) => `Hairlines print ${mm} mm wide.`,
      thin: (mm: string, minimum: string) =>
        `Hairlines print ${mm} mm wide, under ${minimum} mm. Print it larger, or ask your print shop what it can hold.`,
    },
    download: "Download SVG",
    copyLink: "Copy link",
    copied: "Link copied",
    reset: "Start over",
  },
} as const

export const motionLibraryCopy = {
  metadata: {
    title: "Motion library",
    description: `Every rendered ${siteConfig.name} motion video, ready to share or download.`,
  },
  eyebrow: "Internal",
  title: "Motion library",
  introduction:
    "Every motion video, ready to post. Pick a format, then <strong>Share</strong> opens your phone's share sheet with the video itself — choose Instagram to post it as a Reel, Story, or feed post. <strong>Download</strong> saves the file.",
  sections: {
    launch: "Launch videos",
    suite: "The motion suite",
    custom: "Made in the editor",
  },
  search: {
    label: "Search the motion library",
    placeholder: "Search videos…",
    clear: "Clear the search",
    resultCount: (count: number) => (count === 1 ? "1 video" : `${count} videos`),
    empty: (query: string) => `No video matches “${query}”.`,
  },
  formats: {
    story: { label: "Story", ratio: "9:16", use: "Reels, Stories, TikTok, Shorts" },
    post: { label: "Post", ratio: "4:5", use: "Feed posts" },
    wide: { label: "Wide", ratio: "16:9", use: "YouTube, the website, X" },
    square: { label: "Square", ratio: "1:1", use: "Mastodon, Bluesky, Threads" },
  },
  formatPicker: "Format",
  seconds: (seconds: number) => `${seconds} s`,
  megabytes: (megabytes: string) => `${megabytes} MB`,
  share: "Share",
  preparing: "Preparing…",
  shareReady: "Tap again to share",
  shareUnsupported: "This browser can't share files, so the video was downloaded instead.",
  shareFailed: "Sharing failed. Try Download instead.",
  download: "Download",
  copyCaption: "Copy caption",
  captionCopied: "Caption copied",
  captionFrom: (slug: string) => `Caption from the ${slug} still`,
  launchCaption: "Caption from the launch share copy",
  play: (title: string) => `Play ${title}`,
  launch: {
    "launch-video": {
      title: "Launch video",
      description:
        "“This is a song. So is this.” The Markdown file, then the app: transpose, hands-free autoscroll, and matching songs, on guitar. The music goes up a key when the chart does.",
    },
    "launch-video-piano": {
      title: "Launch video, piano",
      description: "The same cut scored on piano, where the autoscroll line reads “Hands stay on the keys.”",
    },
  },
  pieces: {
    "logo-sting": {
      title: "Logo sting",
      description: "The mark assembles itself: the keys drop onto the tile, the strings draw down, the wordmark types out, then the tagline.",
    },
    "logo-reveal": {
      title: "Logo reveal",
      description: "The logo assembles itself larger and centered, and the name fades in beneath it.",
    },
    "logo-reveal-badge": {
      title: "Logo reveal with badge",
      description: "The same reveal with Apple's official App Store badge fading in below the name.",
    },
    "plain-text": {
      title: "A song is just a file",
      description: "morning-light.md types itself out, then the app's view of the same song slides in from the edge.",
    },
    transpose: {
      title: "New key, same song",
      description: "Morning Light shifts +2, then +5, then home. Each chord rolls in place and the words never move.",
    },
    "same-chords": {
      title: "Songs with the same progression",
      description: "Seven songs in seven keys fold into one I – V – vi – IV, then flip to C – G – Am – F: the key the app compares them in.",
    },
    "chord-keys": {
      title: "A keyboard that speaks in chords",
      description: "Morning Light played on a keyboard drawn like the mark, the chord name landing on each change.",
    },
    "hands-free": {
      title: "Keep your hands on the instrument",
      description: "The hands-free autoscroll, with a running clock beside a touch count that stays at zero.",
    },
    "theme-spectrum": {
      title: "Many colors",
      description: "The app scrolling through its accent colors, with the swatches beneath it.",
    },
    "feature-reel": {
      title: "Feature reel",
      description: "A 30-second tour in six scenes cut from the real recording, ending on the end card.",
    },
    "screen-wall": {
      title: "Screen wall",
      description: "Every screen drifting past in alternating columns, with the tagline on a solid panel.",
    },
    manifesto: {
      title: "Manifesto",
      description: "Your lyrics. Your chords. Your files. Your songbook. On the beat, closing on the logo and the address.",
    },
    "launch-card": {
      title: "Out now",
      description: "The release line, the free-limit line, and three screens rising into frame.",
    },
    "chordlink-print": {
      title: "chordlink, printed",
      description: "The tag 3D-printed layer by layer: the pocket, a pause for the NFC tag, the lid, and the logo in graphite.",
    },
    "chordlink-spin": {
      title: "chordlink on a turntable",
      description: "The finished chordlink model turning slowly beneath what one tap does.",
    },
    "chordlink-tap": {
      title: "Tap the tag, land in a song",
      description: "The chordlink touched to a locked phone: the NFC read, the unlock, and a shuffle straight into a song.",
    },
    "end-card": {
      title: "End card",
      description: "The promo's end card on its own: the clip every phone edit ends on.",
    },
  },
} as const

export const adminCopy = {
  metadata: {
    title: "Admin",
    description: `The internal tools behind ${siteConfig.name}, in one place.`,
  },
  eyebrow: "Internal",
  title: "Admin",
  introduction:
    "Every internal page of this site, and the way to the admin backend. Tools marked internal need this login; local only ones edit files in the checkout, so they open under pnpm dev and nowhere else; public ones are open to everyone.",
  backend: {
    title: "Admin backend",
    description: "chordlink orders, settings, and everything else that lives in the database.",
    host: siteConfig.adminBackendUrl.replace(/^https?:\/\//, ""),
    label: "Open the admin backend",
  },
  // The quick link bar of third-party dashboards. Each one is only an icon, so its name is the
  // link's label and tooltip.
  dashboards: {
    label: "External dashboards",
    opensInNewTab: (name: string) => `${name} (opens in a new tab)`,
    names: {
      appStoreConnect: "App Store Connect",
      revenueCat: "RevenueCat",
      telemetryDeck: "TelemetryDeck",
      kickstart: "Kickstart Exchange",
      supabase: "Supabase",
      brevo: "Brevo",
    },
  },
  sections: {
    content: "Content",
    marketing: "Marketing assets",
  },
  badges: {
    internal: "Internal",
    localOnly: "Local only",
    public: "Public",
  },
  /** Under a local only tool on the deployed site, where its page 404s. */
  localOnlyHint: "Open it under pnpm dev",
  search: {
    label: "Search the tools",
    placeholder: "Search tools…",
    empty: (query: string) => `No tool matches “${query}”.`,
  },
  tools: {
    editorial: {
      title: "Editorial",
      description: "Plan, write, and approve blog posts.",
    },
    translations: {
      title: "Translations",
      description: "Edit the app's strings and the shared glossary in every language.",
    },
    copy: {
      title: "Copy variants",
      description: "The alternative home page wordings, side by side.",
    },
    screens: {
      title: "App Store assets",
      description: "Screenshot sets and creative assets, ready to upload.",
    },
    socialPosts: {
      title: "Social posts",
      description: "Browse, share, and download ready-to-publish posts.",
    },
    socialEditor: {
      title: "Social post editor",
      description: "Compose, preview, and export social post configurations.",
    },
    motion: {
      title: "Motion editor",
      description: "Write, preview, and render short videos in the social frame.",
    },
    motionLibrary: {
      title: "Motion library",
      description: "Every rendered video, ready to share to Instagram or download from your phone.",
    },
    emails: {
      title: "Email templates",
      description: "Review the built emails before pasting them into Brevo.",
    },
    gallery: {
      title: "Gallery",
      description: "Imagery and video made for the brand.",
    },
    present: {
      title: "Present",
      description: "A full-screen card for a second display: the logo flips to a QR code, with a note above it.",
    },
    merch: {
      title: "Merch",
      description: "Print-ready logos for shirts, and a builder for new layouts, colors, and sizes.",
    },
    modelGenerator: {
      title: "Model generator",
      description: "The chordlink 3D model in the browser: set the tag size and export STL files to print.",
    },
    marketingCopy: {
      title: "Marketing copy",
      description: "Listings, launch posts, and hashtags, ready to copy.",
    },
    banner: {
      title: "Banner builder",
      description:
        "Lay out a header, banner, or release-notes card at any size, with the logo, a headline, and device frames.",
    },
  },
  signOut: "Sign out",
} as const

/// The words a new release card starts with, in the banner builder and the social editor alike.
export const releaseCardCopy = {
  eyebrow: "Update",
  badge: `iPhone & iPad | v1.1`,
  headline: `What’s new\nin ${siteConfig.name}`,
  /** A feature list's placeholder rows, one per line: a name, then `|` and a line on what it does. */
  features: "A new feature | What it does, in one line\nAn improvement | Why it matters\nA fix | What works now",
  alt: (headline: string) => `A ${siteConfig.name} release card reading “${headline}”, beside a black-and-white photograph.`,
} as const

/// The names of the pictures in `lib/visual-assets.ts`, shared by the banner builder and the social editor.
export const visualAssetCopy = {
  photographs: {
    "guitarist-in-motion.png": "Guitarist",
    "phone-on-sheet-music.png": "Phone on sheet music",
    "piano-keys-in-motion.png": "Piano keys",
    "piano-with-sheet-music.png": "Piano with sheet music",
    "studio-microphone-in-motion.png": "Studio microphone",
    "stage-microphone-in-motion.png": "Stage microphone",
    "sampler-and-keyboard-in-motion.png": "Sampler and keyboard",
    "sampler-pads-in-motion.png": "Sampler pads",
    "christmas-tree.png": "Christmas tree",
  } satisfies Record<PhotographFile, string>,
  screenshots: {
    "01-Song-List.png": "Song list",
    "02-Song-Detail.png": "Song",
    "03-Creation-Flow.png": "New song",
    "04-Search.png": "Search",
    "05-Tag-Filter.png": "Tag filter",
    "06-Settings.png": "Settings",
    "07-Song-Suggestions.png": "Song suggestions",
    "08-Paywall.png": "Unlock",
  } satisfies Record<AppScreenshot, string>,
} as const

export const bannerCopy = {
  metadata: {
    title: "Banner builder",
    description: `Lay out ${siteConfig.name} headers, banners, and release-notes cards at any size and export them as PNG.`,
  },
  eyebrow: "Marketing assets",
  title: "Banner builder",
  introduction:
    "Start from a template — a header, or a release-notes card to post with an update — pick a size, choose what appears, and drag it into place on the preview. Arrow keys nudge the selected element by a pixel, or ten with <code>Shift</code>. Your last layout is kept in this browser.",
  previewLabel: (width: number, height: number) => `Banner preview, ${width} × ${height} pixels`,
  previewMeta: (width: number, height: number) => `${width} × ${height} px`,
  handleLabel: (name: string) => `${name} — drag, or use the arrow keys, to move it`,
  templates: {
    title: "Template",
    hint: "Replaces the current layout.",
    options: {
      header: "Header banner",
      releaseNotes: "Release notes",
    },
  },
  canvas: {
    title: "Canvas",
    presets: "Size presets",
    presetLabels: {
      "wide-header": "Wide header · 1072 × 128",
      "x-header": "X header · 1500 × 500",
      linkedin: "LinkedIn banner · 1584 × 396",
      github: "GitHub social preview · 1280 × 640",
      "link-card": "Link card · 1200 × 630",
      "release-card": "Release card · 1080 × 540",
      square: "Square post · 1080 × 1080",
      portrait: "Portrait post · 1080 × 1350",
    },
    width: "Width",
    height: "Height",
    scaleLayout: "Move and scale the elements with the canvas",
  },
  background: {
    title: "Background",
    options: {
      violet: "Violet gradient",
      green: "Green gradient",
      graphite: "Graphite gradient",
      ink: "Ink",
      paper: "Paper",
      blueprint: "Blueprint",
      photo: "Photograph",
    },
    custom: "Custom image",
    upload: "Upload a custom image",
    uploadHint: "Choose an image from this device. It stays in this browser and is included in PNG exports.",
    uploaded: "Custom image added to the background.",
    invalidImage: "Choose a valid image file.",
    photo: "Photograph",
    focusX: "Focus, horizontal (%)",
    focusY: "Focus, vertical (%)",
    scale: "Image scale (%)",
    split: "Split position (%)",
    opacity: "Opacity (%)",
    area: "Placement",
    areas: { full: "Full bleed", right: "Right side, faded" },
  },
  elements: {
    logo: "Logo",
    title: "Title",
    badge: "Badge",
    tagline: "Headline",
  },
  fields: {
    show: "Show",
    text: "Text",
    textHint: "A line break starts a new line.",
    badgeHint: "A | starts a new segment of the pill.",
    x: "X",
    y: "Y",
    size: "Size",
    fontSize: "Font size",
    height: "Height",
    rotation: "Rotation (°)",
    weight: "Weight",
    weights: { 300: "Light", 400: "Regular", 700: "Bold" },
    muted: "Muted color",
    centerHorizontally: "Center horizontally",
    centerVertically: "Center vertically",
  },
  devices: {
    title: "Device frames",
    empty: "No devices yet.",
    add: (kind: string) => `Add ${kind}`,
    kinds: {
      iphone: "iPhone",
      ipad: "iPad",
      "duo-outer": "iPhone Duo (folded)",
      duo: "iPhone Duo (unfolded)",
    },
    label: (kind: string, index: number) => `${kind} ${index}`,
    kind: "Device",
    frame: "Frame",
    frameOptions: { framed: "With bezel", bare: "Bare screen" },
    shadow: "Shadow",
    screenshot: "Screen",
    appearance: "Appearance",
    appearances: { light: "Light", dark: "Dark" },
    forward: "Bring forward",
    backward: "Send backward",
    remove: "Remove",
  },
  export: {
    scale: "Export scale",
    scaleOption: (scale: number) => `@${scale}x`,
    download: "Download PNG",
    reset: "Reset layout",
    openInSocialEditor: "Open in social editor",
    openInSocialEditorHint: "Starts a release post in the social editor with this headline, badge, and photograph.",
    filename: (width: number, height: number, scale: number) =>
      `${siteConfig.name}-banner-${width}x${height}${scale > 1 ? `@${scale}x` : ""}.png`,
  },
  /// A `release` definition opened from a `?config=` link — the release log's — or pasted onto the page.
  importNotice: {
    opened: "Opened the release card from the link. Your previous layout was replaced.",
    pasted: "Applied the pasted release config to the release-notes card.",
  },
  importErrors: {
    frontmatter: "Paste a complete config with opening and closing --- lines.",
    template: (template: string) => `The banner builder opens release configs, not “${template || "missing"}”.`,
  },
} as const

export const motionEditorCopy = {
  metadata: {
    title: "Motion editor",
    description: `Write, preview, and render short ${siteConfig.name} videos in the social frame.`,
  },
  eyebrow: "Internal · local only",
  title: "Motion editor",
  introduction:
    "Make a short video in the same frame as the social stills: pick a template, write the words, choose the media, preview it here, then render it. Each video is saved as a definition in <code>content/motion/</code> and rendered into <code>public/motion/</code>, so it can be rebuilt with <code>pnpm build:motion</code>.",
  steps: {
    start: "Start",
    words: "Words",
    media: "Media",
    look: "Look",
    render: "Render",
  },
  navigation: { back: "Back", next: "Next" },
  start: {
    nameLabel: "Name",
    nameHint: "Lowercase words joined by hyphens. It becomes the file name and the folder the videos land in.",
    namePlaceholder: "learn-one-shape",
    templateHeading: "Start from a template",
    socialHeading: "Or start from a social still",
    socialHint: "Copies the still's eyebrow, headline, footnote, and template, so the video and the image say the same thing.",
    socialPlaceholder: "Choose a still…",
    existingHeading: "Or keep working on a saved video",
    existingEmpty: "Nothing saved yet.",
    edit: "Edit",
  },
  templates: {
    statement: { title: "Statement", description: "One short claim, set large." },
    screen: { title: "Screen", description: "The headline beside the app, as a screenshot or a clip of the screen recording." },
    progression: { title: "Progression", description: "A chord row over its Roman numerals." },
    file: { title: "File", description: "A song as it sits on disk, typed out line by line." },
    photo: { title: "Photo", description: "A photograph from the collection, full bleed, with the type over it." },
    "chordlink-print": {
      title: "chordlink print",
      description: "The tag printed in 3D, layer by layer: the pocket, the NFC tag dropping in, the lid, and the logo in graphite.",
    },
    "chordlink-model": { title: "chordlink model", description: "The finished tag, the site's 3D model, turning once beside your words." },
    "chordlink-tap": {
      title: "chordlink tap",
      description: "A locked phone touched to the tag, unlocked, and shuffling straight into a random song.",
    },
  },
  words: {
    eyebrow: "Label",
    eyebrowHint: "Beside the wordmark, set lowercase: Feature, Launch, Format.",
    headline: "Headline",
    headlineHint: "One line per row, up to four. The line breaks you type are the ones that render.",
    subline: "Second line",
    sublineHint: "Optional, smaller, under the headline.",
    footnote: "Footnote",
    footnoteHint: "Usually the page the post points to. Never a store link.",
    chords: "Chords",
    chordsHint: "Separated by spaces, up to six.",
    numerals: "Numerals",
    filename: "File name",
    fileLines: "File",
    fileLinesHint: "Paste a real excerpt. Spacing is kept, so chords stay over their syllables. Leave empty for Morning Light.",
    caption: "Caption",
    captionHint: "Saved with the definition for whoever posts it. It is not rendered.",
  },
  media: {
    none: "This template has no media.",
    sources: {
      screenshot: "Screenshot",
      recording: "Screen recording",
      colorScroll: "Color scroll",
      photo: "Photography",
      upload: "Your files",
    },
    recordingHint: "Cut from the press-kit recording. The clip stops at the end of its chapter.",
    recordingMissing: "The recording is not synced. Check out the app repository beside this one and run pnpm sync:motion.",
    offset: "Start into the chapter",
    seconds: (value: number) => `${value.toFixed(1)} s`,
    colorScrollHint: "The chart cycling through the app's seven tints.",
    upload: "Add a file",
    uploadHint: "Images are resized and saved as WebP; videos are kept as they are, up to 80 MB. Both are committed with the definition.",
    uploading: "Uploading…",
    uploadsEmpty: "Nothing uploaded for this video yet.",
    nameFirst: "Give the video a name in the first step before adding files.",
    chapters: {
      library: "Song library",
      chordKeyboard: "Chord keyboard",
      search: "Search",
      matchingSongs: "Matching songs",
      matchingSelected: "Matching song opens",
      songOpens: "Song opens",
      transposeControl: "Transpose control",
      transposed: "Transposed up a semitone",
      autoscrollStarts: "Autoscroll starts",
      speedControl: "Speed control",
      speedMax: "Speed at maximum",
      handsFree: "Hands-free autoscroll",
    },
  },
  look: {
    campaign: "Theme",
    campaigns: { ink: "Ink", paper: "Paper", blueprint: "Blueprint", "warm-stage": "Warm stage" },
    appearance: "Captures",
    appearances: { light: "Light", dark: "Dark" },
    formats: "Formats",
    formatNames: { story: "Story · 9:16", post: "Post · 4:5", wide: "Wide · 16:9", square: "Square · 1:1" },
    duration: "Length",
    endCard: "End on the end card",
    endCardHint: "Adds the promo's three-second end card.",
  },
  render: {
    save: "Save",
    saving: "Saving…",
    saved: "Saved to content/motion.",
    render: "Render",
    rendering: (stage: string, percent: number) => `${stage} · ${percent}%`,
    stages: { sync: "Copying media", bundle: "Bundling", render: "Rendering", finished: "Finished" },
    done: "Rendered. The files are in public/motion and ready to commit.",
    failed: "The render failed.",
    outputs: "Rendered videos",
    open: "Open",
    summary: (formats: number, total: number) => `${formats} ${formats === 1 ? "format" : "formats"} · ${total} s`,
    unsaved: "Unsaved changes",
  },
  preview: {
    heading: "Preview",
    format: "Preview format",
  },
  snippets: {
    choose: "Use a snippet…",
    insert: "Insert a snippet…",
    sources: { snippets: "Snippets", vocabulary: "Vocabulary", social: "Social stills" },
    linked: (id: string) => `Linked to the snippet “${id}”`,
    usedBy: (count: number) => (count === 1 ? "Used by 1 saved video" : `Used by ${count} saved videos`),
    readOnly: {
      vocabulary: "Shared wording from VOCABULARY.md in the app repository. Change it there.",
      social: "The wording of a social still. Change it in content/social, and the still and this video change together.",
    },
    edit: "Edit snippet",
    editHint: "Changes this wording in every video linked to it, on their next render.",
    unlink: "Unlink",
    unlinkHint: "Keeps the text here as plain text you can change for this video only.",
    saveAs: "Save as snippet",
    keyLabel: "Snippet name",
    keyPlaceholder: "feature",
    save: "Save snippet",
    cancel: "Cancel",
    saved: "Snippet saved to content/motion/snippets.yml.",
  },
} as const

export const marketingCopyPageCopy = {
  metadata: {
    title: "Marketing copy",
    description: `The text ${siteConfig.name} posts outside its own site, ready to copy.`,
  },
  eyebrow: "Marketing",
  title: "Marketing copy",
  introduction:
    "Every listing and post that goes out without an image of its own. Quoted blocks are ready to paste; the copy button takes the whole block and nothing around it.",
  source: "Edit docs/launch-copy.md to change this page.",
  backToAdmin: "Admin",
  copy: "Copy",
  copied: "Copied",
} as const

export const copyReviewCopy = {
  metadata: {
    title: "Copy variants",
    description: `The alternative home page wordings ${siteConfig.name} can ship, side by side.`,
  },
  eyebrow: "Unlisted · review",
  title: "Home page copy variants",
  introduction:
    "Three wordings of the same home page, held in locales/copy-variants.ts. A variant replaces whole sections rather than single lines, so the page never argues with itself. The headline and the feature order are the same in all three — the headline is the shared tagline, and the feature cards are paired to their icons by position.",
  activeLabel: "Shipping now",
  switchTitle: "Switching",
  switchBody:
    "Set NEXT_PUBLIC_COPY_VARIANT on the deployment and rebuild. Unset ships the default. An unknown value fails the build rather than quietly shipping the default, which would look exactly like a variant that did not work.",
  languageLabel: "Language",
  unchangedLabel: "unchanged",
  unchangedHint: "Gray cells repeat the shipping wording.",
  variants: {
    files: {
      name: "Files",
      role: "Shipping",
      summary:
        "Ownership first: plain Markdown, offline, your files stay yours. Written for someone who has already been burned by a subscription songbook, and the reason the blog and the Obsidian audience work.",
      risk: "Answers four objections a stranger has not raised yet.",
    },
    progressions: {
      name: "Progressions",
      role: "Alternative",
      summary:
        "Leads with the only feature no competitor has, and with the question a stranger actually arrives with: I do not know what to play. The file story moves down into the feature grid, where it is an answer rather than an opening argument.",
      risk: "Spends the hero on one feature, and reads as a learning tool rather than a songbook to anyone with a library already.",
    },
    setlist: {
      name: "Set list",
      role: "Alternative",
      summary:
        "Promotes the strongest sentence on the site out of the carousel header and into the hero, and rewrites the showcase around it so the line is not on the page twice. Aimed at the player about to perform rather than the reader about to be convinced.",
      risk: "Sells speed rather than ownership, which is the part the press and the plain-text audience respond to.",
    },
  },
  fields: {
    heroEyebrow: "Hero · eyebrow",
    heroSubheadline: "Hero · subheadline",
    heroDescription: "Hero · description",
    showcaseEyebrow: "Showcase · eyebrow",
    showcaseTitle: "Showcase · title",
    showcaseDescription: "Showcase · description",
    featuresTitle: "Features · title",
    featureTitle: (position: number) => `Feature ${position} · title`,
    featureBody: (position: number) => `Feature ${position} · body`,
    closingCtaTitle: "Closing CTA · title",
    closingCtaDescription: "Closing CTA · description",
  },
} as const
