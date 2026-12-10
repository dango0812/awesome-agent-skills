# Predictive models and causal estimates on tabular data

How to build features without leakage, evaluate a prediction model honestly against a baseline, and estimate the effect of a change when no randomized test exists, using difference-in-differences and matching.

Keywords: predictive model, machine learning, feature engineering, data leakage, train test split, cross-validation, roc auc, pr auc, average precision, calibration, baseline model, overfitting, scikit-learn, causal inference, difference in differences, did, parallel trends, propensity score matching, treatment effect, att, 예측 모델, 머신러닝, 피처 엔지니어링, 데이터 누수, 교차 검증, 인과 추론, 이중차분법, 성향 점수 매칭, 처치 효과

## When to open this

Open it when the question is "who will churn, buy or default", "which features matter", "how good is this model", or "did this change cause the lift" when there was no A/B test. Significance tests and sample sizes are in [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md). Tuning a model over many runs is `experiment-loop`.

## Before any model

- Write down the decision the model feeds and the cost of each error type. A churn model used to send a discount has a different best threshold than one used to assign an account manager.
- Define the target exactly, with its time window ("cancels within 30 days after the scoring date").
- Fix the scoring date. Every feature must be known on that date. Anything recorded after it leaks the answer.
- Build a baseline first (predict the base rate, or a single obvious rule). A model has to beat it to be worth anything.

## Features

Pipeline that imputes, scales and encodes inside cross-validation (run with scikit-learn 1.9 in a lab).

```python
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder

def build_preprocessor(numeric_cols, categorical_cols):
    numeric = Pipeline([
        ("impute", SimpleImputer(strategy="median")),
        ("scale", StandardScaler()),
    ])
    categorical = Pipeline([
        ("impute", SimpleImputer(strategy="most_frequent")),
        ("encode", OneHotEncoder(handle_unknown="ignore")),
    ])
    return ColumnTransformer([
        ("num", numeric, numeric_cols),
        ("cat", categorical, categorical_cols),
    ], remainder="drop")
```

Time features. Encode cycles with sine and cosine so Sunday sits next to Monday.

```python
import numpy as np
import pandas as pd

def add_time_features(df, col):
    df = df.copy()
    ts = pd.to_datetime(df[col])
    dow = ts.dt.day_of_week          # Monday 0 to Sunday 6
    df["dow_sin"] = np.sin(2 * np.pi * dow / 7)
    df["dow_cos"] = np.cos(2 * np.pi * dow / 7)
    df["month_sin"] = np.sin(2 * np.pi * ts.dt.month / 12)
    df["month_cos"] = np.cos(2 * np.pi * ts.dt.month / 12)
    df["is_weekend"] = (dow >= 5).astype(int)
    return df
```

Lag and rolling features must look only backward.

```python
s["lag_1"] = s["sales"].shift(1)
s["roll_3_past"] = s["sales"].shift(1).rolling(3).mean()   # excludes the current row
```

Rules
- Fit every transformer (imputer, scaler, encoder) on training data only. Putting them inside the pipeline that cross-validation fits does this for you.
- Split time series by time (train on earlier, test on later), never at random.
- Log-transform right-skewed positive features before scaling when the model is linear.
- High-cardinality categories (more than about 50 levels) need target encoding fitted inside the folds, grouping of rare levels, or a model that handles them natively.
- Write each feature's business meaning next to its code.

Leakage to hunt for: a column filled in after the outcome (cancellation reason, final status), IDs or timestamps that encode the order of events, aggregates computed over the whole dataset including the future, and duplicates of the same entity across train and test. A model that looks too good usually leaks.

## Evaluate

```python
from sklearn.model_selection import StratifiedKFold, cross_validate
from sklearn.linear_model import LogisticRegression
from sklearn.dummy import DummyClassifier

model = Pipeline([("pre", build_preprocessor(num_cols, cat_cols)),
                  ("clf", LogisticRegression(max_iter=1000))])
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
res = cross_validate(model, X, y, cv=cv,
                     scoring=["roc_auc", "average_precision"],
                     return_train_score=True)
for m in ["roc_auc", "average_precision"]:
    test, train = res[f"test_{m}"], res[f"train_{m}"]
    print(m, round(test.mean(), 3), "+/-", round(test.std(), 3), "gap", round(train.mean() - test.mean(), 3))

baseline = Pipeline([("pre", build_preprocessor(num_cols, cat_cols)),
                     ("clf", DummyClassifier(strategy="prior"))])
```

In the lab, on synthetic churn data with a 33 percent base rate, the model scored ROC AUC 0.647 and average precision 0.467 against the dummy's 0.5 and 0.328. Average precision of a no-skill model equals the base rate, so always print the base rate next to it.

Checklist
- Report the mean and spread across folds, not one split.
- For imbalanced classes, report precision-recall AUC (average precision) next to ROC AUC. ROC AUC can look good when the rare class is still poorly found.
- A train score well above the test score (a gap over about 0.05 in AUC) is a sign of overfitting.
- Beat the baseline by a margin that matters for the decision.
- Calibrate probabilities (Platt scaling or isotonic, `CalibratedClassifierCV`) before anyone uses them as probabilities.
- Check that the most important features make business sense, with permutation importance or SHAP values. A top feature nobody can explain is often leakage.
- Pick the decision threshold from the costs of each error, not 0.5 by habit.
- Evaluate on the latest period held out entirely, then monitor after launch for drift.
- Record every run's parameters and scores (an experiment tracker, or at least a table in the notebook). Do not compare runs from memory.

Older examples pass `needs_proba=True` to `make_scorer`. That argument was removed; in scikit-learn 1.9 (tested in a lab) it is passed on to the metric and raises a TypeError when the scorer runs. Use the scorer names (`"roc_auc"`, `"average_precision"`) or `response_method="predict_proba"`.

## Causal estimates without a randomized test

Prefer a randomized experiment whenever one is possible. When it is not, these designs give an estimate with stated assumptions.

### Difference-in-differences

Compares the change over time in a treated group with the change in an untreated group. The effect is the treated group's change minus the control group's change.

```python
import statsmodels.formula.api as smf

# panel: one row per unit and period, with treated (0/1), post (0/1), outcome y
fit = smf.ols("y ~ treated * post", data=panel).fit(
    cov_type="cluster", cov_kwds={"groups": panel["unit"]})
att = fit.params["treated:post"]
ci = fit.conf_int().loc["treated:post"]
```

In the lab, on a synthetic panel with a true effect of 3.0, this returned 2.87 with an interval of 2.66 to 3.07. Add covariates after the interaction term when groups differ on known factors.

Checklist
- Parallel trends. Before the change, the two groups' outcomes must move in parallel. Plot both pre-period series and test pre-period differences. If they diverge before treatment, the estimate is not credible.
- Standard errors. Cluster at the unit level when each unit appears in several periods. Heteroskedasticity-robust errors (`cov_type="HC3"`) suit one observation per unit and period with no repeated units.
- No other change hit only one group at the same time.
- Treatment did not change who is in each group.
- Report the effect on the treated with its interval, not significance alone.

### Matching on propensity scores

When treated and untreated units differ at baseline, model the probability of treatment from pre-treatment features, then compare treated units with untreated units of similar probability (matching or weighting). Check balance on every feature after matching. Matching only removes bias from features you measured; unmeasured confounders remain, so say so.

### Other designs worth knowing

- Regression discontinuity, when treatment switches at a threshold (a score cut-off). Compare units just above and just below.
- Interrupted time series, one group with a long history before and after a change, modeling trend and season.
- Synthetic control, one treated unit (a city, a country) compared with a weighted blend of untreated units.

Each has its own assumptions. Name them in the write-up and test what can be tested.

## A/B test checklist, for completeness

1. One primary metric, secondary and guardrail metrics named in advance.
2. Sample size computed before starting ([hypothesis-tests-and-power.md](hypothesis-tests-and-power.md)).
3. Randomize users, not sessions.
4. Run at least one full business cycle, usually two weeks.
5. Check sample ratio mismatch before reading results.
6. Report the lift with its interval, not only the p-value.
7. Correct for multiple metrics.

## Related

- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md) shares a/b test and confidence interval. The statistics of a randomized test.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares correlation and causation. Careful wording for observational findings.
- [notebooks.md](notebooks.md) shares experiment notebook. Keeping modeling work reproducible.
- [../experiment-loop/ml-training-runs.md](../experiment-loop/ml-training-runs.md) shares model training. Running and comparing many training runs.
- [../experiment-loop/model-comparison.md](../experiment-loop/model-comparison.md) shares model evaluation. Comparing models fairly.
