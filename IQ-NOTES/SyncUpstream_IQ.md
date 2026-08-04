# Sync Upstream Repo — Reusable Prompt

> Use this prompt anytime you want to pull new folders/files from an upstream repo into your fork/local copy.

---

## Prompt

```
Add upstream remote and fetch new data from {UPSTREAM_REPO_URL} into my current repo at {YOUR_REPO_PATH}. 
Then take only the new folders and files (not modified/deleted/renamed ones) from upstream, 
check them into my working tree, stage them, commit with a descriptive message, 
and push to my origin remote. 

Also give me a summary of what was new and what got synced.
```

### Quick Replacements

| Placeholder | Example |
|---|---|
| `{UPSTREAM_REPO_URL}` | `https://github.com/PramodDutta/LearningPlaywright3x.git` |
| `{YOUR_REPO_PATH}` | `D:\Playwrite\LEARNINGPLAYWRITE3X` |

---

## What This Does

1. Adds a remote named `upstream` pointing to the source repo
2. Fetches all branches from upstream
3. Identifies **only new (Added)** files — ignores modified, deleted, renamed
4. Checks those new files into your working tree
5. Stages, commits, and pushes to your `origin`

## Key Commands (Manual Reference)

```bash
# Add upstream remote (one-time)
git remote add upstream {UPSTREAM_REPO_URL}

# Fetch latest from upstream
git fetch upstream

# See what's new vs your branch
git diff --diff-filter=A --name-status HEAD..upstream/main

# Checkout only new files
git checkout upstream/main -- {list of new file paths}

# Stage, commit, push
git add {new folders/files}
git commit -m "Synced new files from upstream"
git push origin master
```
