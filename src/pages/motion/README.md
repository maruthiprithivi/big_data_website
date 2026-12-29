# Animated figures

Import the one file you need, so a page loads only that figure. Each brings its own CSS and is a full-width block
with its own blue ground, so put it in a page column, not inside a card.

```jsx
import Figure from '../motion/Figure.jsx'

<Figure name="week-7" />
```

| `name` | For |
| --- | --- |
| `week-1` … `week-8` | The lab page of that week |
| `batch`, `streaming`, `lambda`, `kappa`, `star-schema`, `snowflake-schema`, `mapreduce`, `spark` | Architecture and concept pages |
| `lifecycle`, `two-databases`, `normalise`, `sql`, `python`, `airflow`, `docker`, `iac`, `dbt`, `contract` | Curriculum topics |
| `story` | The film's story (also exported as `SquaresStory.jsx` for home) |

`Figure` plays once when it comes on screen, pauses when it leaves, and has Play, a time bar and chapters.
`<Figure name="sql" steps />` shows only numbered steps and Play.
With reduced motion it shows the finished state and never plays by itself. Add a figure in `figures.js`.

Small figures the reader operates:

| File | Shows |
| --- | --- |
| `Partitions.jsx` | Send an event, see which partition its key picks |
| `Replicas.jsx` | Stop a machine, watch its blocks copied again |
| `Commits.jsx` | Read, commit, crash, read again |
| `Film.jsx` | The 29 second film and transcript. Pass `youtubeId` once it is uploaded |
