# Lab pages

`/labs`, `/labs/week-1` to `week-8`, `/setup`, `/fix` and `/learning-path`.

The text is not written here. `scripts/labs/build_content.py` makes `content/*.json` from
[is459_labs](https://github.com/maruthiprithivi/is459_labs): the READMEs, step docstrings and docs,
plus the blanked sample output, diagrams and moving figures in its `site/` folder. The figures become
`figures.gen.js`.

    pip install -r scripts/labs/requirements.txt
    python scripts/labs/build_content.py ../is459_labs

The checkout needs `site/`, which arrives with is459_labs pull request 4 (commit 1646bd4 or later).
Do not edit `content/` or `figures.gen.js` by hand.
The script stops if a page names the institution, shows a line that `site/withhold.json` hides, has a
broken link or has a macOS command with no Windows version.
