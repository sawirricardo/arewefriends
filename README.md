# Are We Friends?

Interactive social graph explorer that visualizes who follows whom across a group of tracked accounts on X (Twitter).

**Live:** [arewefriends.sawirstudio.com](https://arewefriends.sawirstudio.com)

## Visualizations

| Page | Description |
|---|---|
| **Network** | Force-directed graph showing shared followees as connecting nodes |
| **Heatmap** | 22x22 grid of shared followee counts between every pair |
| **Chord** | Chord diagram with arc thickness proportional to shared followees |
| **Rankings** | Top 50 most-followed accounts across all tracked profiles |
| **Venn** | Pick 2-3 accounts and compare exclusive vs. shared followees |
| **Clusters** | Dendrogram clustering accounts by Jaccard similarity |
| **Bubbles** | Bubble chart with each followee sized by how many tracked accounts follow them |

## Add more data

The more accounts we track, the more interesting the graph gets. Here's how to contribute:

### 1. Get the following list

1. Go to any X profile's **Following** page (e.g. `x.com/username/following`)
2. Open browser DevTools (F12 or Cmd+Shift+J)
3. Paste the contents of `getfollowings.js` into the Console and press Enter
4. The script will auto-scroll the page and collect all followed accounts
5. The output is automatically copied to your clipboard in CSV format

### 2. Add to the dataset

Append the copied output to `followers.csv`. The format is:

```
name,follower
@account_being_followed,@the_person_following
@account_being_followed,@the_person_following
```

Each row means: `follower` follows `name`.

### 3. Open the visualizations

Just open `index.html` in your browser. No build step, no dependencies — it's all vanilla HTML/CSS/JS.

> **Note:** Because the pages load `followers.csv` via `fetch()`, you need to serve the files over HTTP. A simple `python3 -m http.server 8787` in this directory works, then visit `http://localhost:8787`.

## How the scraper works

`getfollowings.js` is meant to be run in the browser console while on a user's `/following` page on X. It:

1. Detects the current username from the URL
2. Auto-scrolls the page to load all followed accounts
3. Collects usernames from the rendered user cells
4. Outputs CSV lines in the format `@followed_account,@current_user`
5. Copies the result to your clipboard

No API keys or authentication tokens needed — it reads directly from the rendered page.

## Project structure

```
followers.csv        # The dataset (name,follower pairs)
getfollowings.js     # Browser console script to scrape following lists
index.html           # Network graph (main page)
heatmap.html         # Mutual follows heatmap
chord.html           # Chord diagram
rankings.html        # Most followed bar chart
venn.html            # Overlap explorer
clusters.html        # Similarity dendrogram
bubbles.html         # Bubble map
```

## Credits

Built by [Ricardo Sawir](https://x.com/RicardoSawir)
