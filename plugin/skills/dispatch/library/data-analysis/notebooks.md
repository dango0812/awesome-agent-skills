# Jupyter notebooks for experiments, analyses and tutorials

How to create, structure, edit and verify Jupyter notebooks (.ipynb) so they run top to bottom for someone else, read as a story, and stay safe to edit as JSON.

Keywords: jupyter, jupyter notebook, ipynb, notebook, jupyterlab, nbformat, nbclient, nbconvert, run all cells, restart and run all, clear outputs, experiment notebook, tutorial notebook, reproducible analysis, random seed, kernel, 주피터, 주피터 노트북, 노트북, 셀 실행, 재현 가능한 분석, 실험 노트북, 튜토리얼 노트북

## When to open this

Open it when asked to create a notebook, turn a script or rough notes into one, clean up an existing notebook, or deliver an analysis or experiment that others will read and rerun. Analysis method itself is in the hub card `data-analysis`; long tuning loops are `experiment-loop`.

## Pick the kind

- Experiment or analysis. Exploratory, analytical or hypothesis-driven work. Use the experiment pattern below.
- Tutorial. Teaching, step by step, written for a named audience. Use the tutorial pattern.
- Existing notebook. Treat it as a refactor. Keep its intent, improve its order and clarity, and change as little as needed.

When the request is ambiguous, pick experiment for data work and tutorial for anything phrased as "teach", "walk through" or "explain", and state the choice.

## Workflow

1. Lock the intent. Write the objective, the audience and what done looks like in the first markdown cell.
2. Scaffold with a library, not by hand-typing JSON (script below).
3. Fill it in small steps. One focused step per code cell, each preceded by a short markdown cell saying what it does and what to expect. Keep outputs short; print a summary, a small table or the key metrics instead of whole data frames.
4. Apply the right pattern (experiment or tutorial).
5. When editing an existing notebook, keep the cell order unless reordering improves the top-to-bottom story, and prefer targeted cell edits over rewrites.
6. Run it top to bottom in a fresh kernel. If it cannot run here (no data, no credentials, no packages), say so plainly and give the exact command to validate it locally.
7. Go through the final checklist.

## Scaffold a notebook

Run with nbformat 5.11 in a lab. It writes notebook format 4.5 and validates the result.

```python
import nbformat
from nbformat.v4 import new_notebook, new_markdown_cell, new_code_cell

nb = new_notebook()
nb.metadata["kernelspec"] = {"name": "python3", "display_name": "Python 3", "language": "python"}
nb.cells = [
    new_markdown_cell("# Weekly churn check\n\n"
                      "Question: did churn change after the price update? "
                      "Done when the rate and its interval are reported."),
    new_code_cell("import numpy as np\nimport pandas as pd\n"
                  "SEED = 42\nrng = np.random.default_rng(SEED)\n"
                  "DATA_PATH = 'data/orders.csv'   # every setting lives in this one cell"),
    new_markdown_cell("## Baseline\nThe smallest version that runs end to end."),
    new_code_cell("df = pd.read_csv(DATA_PATH)\nresults = {'rows': len(df)}\nresults"),
]
nbformat.validate(nb)
nbformat.write(nb, "weekly-churn-check.ipynb")
```

`pip install nbformat` is all it needs. Use stable, descriptive file names such as `ablation-temperature.ipynb`. Put scratch files in a temporary folder and delete them when done; put finished notebooks where the project keeps them.

## The JSON underneath

A notebook is a JSON document with `nbformat`, `nbformat_minor`, `metadata` and an ordered `cells` list. Each cell has `cell_type` (`markdown` or `code`), `metadata` and `source`; code cells also have `execution_count` and `outputs`.

Rules when you must edit the JSON directly
- Keep `nbformat` and `nbformat_minor` as they are.
- Keep `cells` in order; do not reorder by accident.
- New code cells get `"execution_count": null` and `"outputs": []`.
- Markdown cells have `"cell_type": "markdown"` and `"metadata": {}`.
- Format 4.5 and later expects an `id` on each cell. The library adds it; hand-written cells without one fail validation in strict tools.
- Validate after editing with `nbformat.validate(nbformat.read(path, as_version=4))`.

Prefer loading with nbformat, changing `nb.cells`, and writing back, over string edits of the raw file.

## Run it top to bottom

```bash
pip install nbclient ipykernel nbconvert
jupyter nbconvert --to notebook --execute weekly-churn-check.ipynb --output weekly-churn-check.executed.ipynb
```

Or from Python.

```python
import nbformat
from nbclient import NotebookClient

nb = nbformat.read("weekly-churn-check.ipynb", as_version=4)
NotebookClient(nb, timeout=600, kernel_name="python3").execute()
nbformat.write(nb, "weekly-churn-check.executed.ipynb")
```

Both were run in a lab. Execution stops at the first failing cell and raises an error naming it; that is the point. A notebook that only works after running cells out of order is broken.

Clear outputs before committing when outputs are large or hold data that should not be shared.

```bash
jupyter nbconvert --clear-output --inplace weekly-churn-check.ipynb
```

## Experiment pattern

1. Title and objective. The question and the success criteria.
2. Setup. Only the imports needed, a seed set early, every setting (paths, parameters) in one short cell.
3. Plan. Hypotheses, the sweeps or comparisons to run, and the metrics, written before any code runs.
4. Minimal baseline. The smallest example that runs end to end. Confirm it before adding anything.
5. Steps. Each with a markdown cell stating intent and a code cell doing one thing.
6. Results and notes. Findings in markdown next to the code that produced them; key metrics in a small dictionary or table.
7. Next steps. Continue, pivot or stop, with follow-up ideas as short bullets.

## Tutorial pattern

1. Audience, prerequisites and learning goals. Who it is for, what they should already know, what they will be able to do at the end.
2. A short numbered outline.
3. Steps that each pair a short explanation, a small code cell that runs on its own, and a sentence interpreting the result.
4. At least one exercise on the key concept, with an answer scaffold in the next cell.
5. One common mistake and how to fix it, and one optional extension for curious readers.

## Reproducibility

- Seeds set once at the top for every random source (`numpy`, `random`, the modeling library).
- Paths relative to the project, or one `DATA_PATH` setting, never a path on your own machine.
- Package versions recorded (a requirements file, or a cell that prints versions).
- No hidden state. Early cells set everything later cells need; restart the kernel and run all before delivery.
- Data snapshot date written in the first cell.
- Secrets never in cells or outputs. Read them from the environment.

## Final checklist

- [ ] Runs top to bottom in a fresh kernel, or the reason it could not run here and how to validate it locally are stated.
- [ ] The first cell states the question, audience and done criteria.
- [ ] Each code cell does one thing and has a markdown cell before it.
- [ ] Outputs are short and tidy, no giant tables or log spam.
- [ ] Headings and short bullets make it skimmable; no long paragraphs.
- [ ] TODOs only where necessary, and clearly labeled.
- [ ] Results are stated in markdown, not left for the reader to infer from raw output.
- [ ] Seeds, settings and the data snapshot are in the first cells.

## Related

- [answering-data-questions.md](answering-data-questions.md) shares analysis write-up. How the findings in a notebook should be stated.
- [modeling-and-causal-inference.md](modeling-and-causal-inference.md) shares experiment and model evaluation. Modeling work that usually lives in a notebook.
- [validating-an-analysis.md](validating-an-analysis.md) shares reproducibility. The review a notebook should pass before sharing.
- [../experiment-loop/experiment-log.md](../experiment-loop/experiment-log.md) shares experiment log. Recording many runs outside the notebook.
