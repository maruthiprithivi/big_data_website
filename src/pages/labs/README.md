# Lab pages

`/labs`, `/labs/week-1` to `week-8`, `/setup`, `/fix` and `/learning-path`.

`/labs` is picture cards (`LabsHome.jsx`). On the other pages only what a student needs next is open: commands, one step at
a time, and closed boxes for the rest.

The text is not written here. `scripts/labs/build_content.py` makes `content/*.json` from
[is459_labs](https://github.com/maruthiprithivi/is459_labs): the READMEs, step docstrings and docs,
plus the blanked sample output and diagrams in its `site/` folder.
The moving figure at the top of each week is `../motion/Figure.jsx`.

    pip install -r scripts/labs/requirements.txt
    python scripts/labs/build_content.py ../is459_labs

The checkout needs `site/`, which arrives with is459_labs pull request 4 . Do not edit `content/` by hand.
The script stops if a page names the institution, shows a line that `site/withhold.json` hides, has a
broken link or has a macOS command with no Windows version.
