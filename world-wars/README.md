# World War History Index

A static website: plain HTML, CSS and JavaScript, with nothing to build. Open `index.html` in a browser to see it, or publish the folder with GitHub Pages.

## Where things are

| File | What it holds |
| --- | --- |
| `data/events-1-road-to-war.js` to `data/events-5-nuremberg.js` | The events, one file for each period |
| `data/backstories.js` | The longer articles |
| `data/sources.js` | Sources that several events share |
| `assets/` | The design and the code that draws the pages |

The timeline, index, counts and links are all drawn from the data files, so you never edit a page to add an event.

## Add an event

Use the form on the site's "Add an event" page and paste what it gives you, or copy an existing entry and change it.

```js
{
  id: "short-name",              // unique, used in the web address
  date: "1916-07-01",            // or "1916-07", or "1916"
  end: "1916-11-18",             // optional
  title: "Battle of the Somme",
  era: "ww1",                    // road, ww1, peace, ww2 or trials
  place: "Western Front",
  topics: ["Battle"],
  summary: "What happened.",
  why: "Why it happened.",
  result: "What came of it.",
  more: [{ h: "Optional heading" }, "Optional extra paragraph."],
  sources: ["iwm-somme", { title: "A book", publisher: "Its author", url: "https://..." }],
  check: "open",                 // checked, partly or open
  uncertain: "Optional note on what is disputed.",
  related: ["verdun"]            // ids of connected events
}
```

Put a comma between entries. If a page loses all the events of one period after an edit, that period's file probably has a missing comma or quotation mark.

## Add a backstory

Copy an entry in `data/backstories.js`. The comment at the top explains the parts.
