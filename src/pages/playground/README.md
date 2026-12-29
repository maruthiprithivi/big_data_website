# Browser exercises

| Route | What it is |
| --- | --- |
| `/exercises/hdfs`, `/exercises/kafka` | Python runs in the tab through [Pyodide](https://pyodide.org), downloaded from cdn.jsdelivr.net |
| `/exercises/mapreduce`, `/exercises/spark` | Walk-throughs of a word count. Plain React, every number is computed from the words on screen |

`public/playground/labs/` and `public/playground/sim/` are unchanged copies of `labs/lesson06/minihdfs.py`, `labs/lesson07/minikafka.py` and `sim/kafka.py` from [is459_labs](https://github.com/maruthiprithivi/is459_labs). Copy them again when the labs change.

Each step shows its `goal`; `text` and `given` sit under "More about this step". To change a step, edit its file in `exercises/` and its check in `public/playground/py/`, then run `python3 src/pages/playground/test_playground.py` (Python 3.12 or later).
