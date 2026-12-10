# data-analysis topics

Every topic file of the data-analysis card, with what it covers, when to open it and its keywords. Open only the files the request needs.

## Method

- [answering-data-questions.md](answering-data-questions.md). How to size a data question as a quick answer, a full analysis or a formal write-up, get the data whatever form it comes in, and present the result so a reader can act on it. Open it at the start of any data question to pick the depth, and at the end to write the answer.
  Keywords: data analysis, analyze data, data question, quick answer, full analysis, formal report, executive summary, findings, insight, recommendation, methodology, caveats, confidence, bottom line, follow-up questions, what is driving, why did it drop, 데이터 분석, 분석 보고서, 분석 결과, 인사이트, 요약 보고, 원인 분석, 지표 하락, 결론 먼저

- [profiling-and-exploration.md](profiling-and-exploration.md). How to learn the shape, grain, quality and patterns of a table or file before analyzing it, and how to turn that profile into the right first questions. Open it the first time you meet a table or file, or when a number looks wrong because of the data.
  Keywords: data profiling, profile data, explore data, exploratory data analysis, eda, null rate, cardinality, distinct count, distribution, percentiles, skew, outliers, seasonality, correlation, grain, primary key, column types, describe, value_counts, 데이터 프로파일링, 데이터 탐색, 탐색적 데이터 분석, 결측치 비율, 분포, 이상치, 상관관계, 데이터 파악

- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md). How to score a dataset's health, find out why values are missing or extreme, and clean it on a copy with every step logged. Open it when the profile shows problems, before a model or dashboard, or to set up pipeline checks.
  Keywords: data quality, data quality audit, data quality score, data cleaning, data cleansing, missing values, null handling, imputation, mcar, mar, mnar, outlier detection, iqr, z-score, modified z-score, deduplication, duplicates, sentinel values, data drift, data monitoring, 데이터 품질, 데이터 정제, 데이터 클렌징, 결측치 처리, 결측값 대체, 이상치 탐지, 중복 제거, 데이터 검증

- [validating-an-analysis.md](validating-an-analysis.md). A review procedure for your own or someone else's analysis that checks the question, the data, the arithmetic, the charts and the conclusions, and ends with a clear verdict. Open it before any analysis is shared, or when reviewing someone else's.
  Keywords: validate analysis, analysis review, qa analysis, sanity check, double check numbers, spot check, cross-validation, join explosion, survivorship bias, simpson's paradox, denominator, average of averages, incomplete period, selection bias, reproducibility, confidence rating, 분석 검증, 분석 검토, 숫자 검증, 교차 검증, 생존 편향, 심슨의 역설, 선택 편향, 재현성

## SQL

- [sql-writing-and-patterns.md](sql-writing-and-patterns.md). How to turn a data question into a correct analytical SQL query, prove it returns the right rows, and reuse tested patterns for funnels, cohorts, deduplication and windows. Open it when writing or reviewing a query, or when a query result looks wrong.
  Keywords: sql, sql query, write query, analytical sql, cte, with clause, window function, row_number, dense_rank, lag, lead, running total, moving average, cohort retention sql, funnel sql, deduplication, join fan-out, group by, rollup, grouping sets, not exists, null handling, 쿼리 작성, SQL 쿼리, 윈도우 함수, 코호트 쿼리, 퍼널 쿼리, 중복 제거, 조인, 집계 쿼리

- [sql-dialects-and-performance.md](sql-dialects-and-performance.md). The syntax that differs between PostgreSQL, Snowflake, BigQuery, Redshift, Databricks, MySQL, SQL Server, DuckDB and SQLite, how to explore an unknown schema, and how to make a slow analytical query fast and cheap. Open it when writing for a specific engine, exploring an unknown schema, or a query is slow or costly.
  Keywords: sql dialect, postgresql, postgres, snowflake, bigquery, redshift, databricks, mysql, sql server, duckdb, sqlite, date_trunc, dateadd, datediff, information_schema, explain, explain analyze, query plan, index, partition pruning, clustering, slow query, query cost, 쿼리 최적화, 느린 쿼리, 실행 계획, 인덱스, 파티션, 방언, 스키마 조회

## Statistics

- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md). How to describe a metric honestly (center, spread, shape), read a trend through noise and seasonality, make a simple forecast with a range, spot anomalies, and avoid the statistical claims that mislead. Open it when summarizing a metric, comparing periods, explaining a rise or drop, or flagging anomalies.
  Keywords: descriptive statistics, mean, median, standard deviation, iqr, percentile, p95, skew, trend analysis, moving average, yoy, mom, growth rate, cagr, seasonality, forecast, anomaly detection, simpson's paradox, 기술 통계, 평균, 중앙값, 표준편차, 백분위수, 이동 평균, 전년 대비, 전월 대비, 성장률, 계절성, 이상 탐지, 추세 분석

- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md). How to decide whether a difference is real or noise, how big it is, how many observations a test needs, and how to say all of that so a decision maker can act. Open it when asked whether a difference is real, which variant won, or how big a test must be.
  Keywords: hypothesis test, significance test, statistical significance, p-value, confidence interval, effect size, z-test, t-test, welch, chi-square, mann-whitney, wilson interval, sample size, power analysis, minimum detectable effect, mde, a/b test result, multiple comparisons, bonferroni, peeking, sample ratio mismatch, 가설 검정, 유의성 검정, 통계적 유의성, 신뢰구간, 효과 크기, 표본 크기, 검정력, AB 테스트 결과, 다중 비교

- [modeling-and-causal-inference.md](modeling-and-causal-inference.md). How to build features without leakage, evaluate a prediction model honestly against a baseline, and estimate the effect of a change when no randomized test exists, using difference-in-differences and matching. Open it for prediction models, feature work, model evaluation, or causal effects without a randomized test.
  Keywords: predictive model, machine learning, feature engineering, data leakage, train test split, cross-validation, roc auc, pr auc, average precision, calibration, baseline model, overfitting, scikit-learn, causal inference, difference in differences, did, parallel trends, propensity score matching, treatment effect, att, 예측 모델, 머신러닝, 피처 엔지니어링, 데이터 누수, 교차 검증, 인과 추론, 이중차분법, 성향 점수 매칭, 처치 효과

## Presenting

- [charts-and-visualization.md](charts-and-visualization.md). How to pick the chart that fits the data and the point, build it in Python so it is accurate and readable, and make it work for color-blind readers, screen readers and print. Open it before drawing any chart or reviewing one.
  Keywords: chart, graph, plot, data visualization, dataviz, chart type, line chart, bar chart, histogram, box plot, scatter plot, heatmap, small multiples, matplotlib, seaborn, plotly, color blind palette, axis, chart title, annotation, 차트, 그래프, 시각화, 데이터 시각화, 막대 그래프, 꺾은선 그래프, 히스토그램, 산점도, 히트맵, 색각 이상

- [dashboards.md](dashboards.md). How to plan a dashboard around the decisions it serves, lay it out, and build it as a single self-contained HTML file with KPI cards, charts, filters and a sortable table that opens in any browser. Open it when asked for a dashboard or several charts with filters in one shareable file.
  Keywords: dashboard, kpi dashboard, executive dashboard, html dashboard, interactive dashboard, kpi card, scorecard, chart.js, filters, date range filter, sortable table, drill down, monitoring dashboard, bi tool, self-contained report, 대시보드, 대시보드 만들기, KPI 카드, 경영 대시보드, 모니터링 대시보드, 필터, 정렬 표, 인터랙티브 차트

- [notebooks.md](notebooks.md). How to create, structure, edit and verify Jupyter notebooks (.ipynb) so they run top to bottom for someone else, read as a story, and stay safe to edit as JSON. Open it when creating, cleaning up or verifying a Jupyter notebook.
  Keywords: jupyter, jupyter notebook, ipynb, notebook, jupyterlab, nbformat, nbclient, nbconvert, run all cells, restart and run all, clear outputs, experiment notebook, tutorial notebook, reproducible analysis, random seed, kernel, 주피터, 주피터 노트북, 노트북, 셀 실행, 재현 가능한 분석, 실험 노트북, 튜토리얼 노트북

- [data-context-and-dictionaries.md](data-context-and-dictionaries.md). How to capture what a team knows about its data (what each entity means, which IDs link them, how each metric is computed, what must always be filtered out, and the traps new analysts fall into) in files an analyst or an agent can read before querying. Open it when documenting a warehouse, defining metrics once for everyone, or onboarding to new data.
  Keywords: data dictionary, data catalog, data documentation, table documentation, schema documentation, metric definitions, metrics layer, business glossary, entity definition, standard filters, tribal knowledge, data context, semantic layer, lineage, 데이터 사전, 데이터 카탈로그, 테이블 문서화, 지표 정의, 용어 사전, 표준 필터, 데이터 컨텍스트, 데이터 리니지

## Business metrics

- [metric-frameworks.md](metric-frameworks.md). Picks the metrics that matter for a product or business, arranges them into a north star, health metrics and diagnostics, writes each one down precisely, and sets targets and alerts that lead to action. Open it when choosing which metrics matter, setting targets or defining a north star.
  Keywords: north star metric, input metrics, kpi, key performance indicator, metric hierarchy, aarrr, pirate metrics, heart framework, goals signals metrics, okr, objectives and key results, metric definition, target setting, vanity metrics, guardrail metric, leading indicator, lagging indicator, alerting, 핵심 지표, 북극성 지표, 노스스타 지표, KPI 설정, 지표 체계, 해적 지표, OKR, 목표 설정, 허영 지표, 선행 지표

- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md). Defines every common marketing metric by channel with its exact formula, computes return and cost figures correctly, and uses rough industry benchmarks only as context after your own history. Open it for campaign, channel and marketing funnel results and benchmarks.
  Keywords: campaign metrics, marketing metrics, roas, roi, cpa, cpl, cac, cpc, cpm, ctr, conversion rate, open rate, click-to-open rate, unsubscribe rate, bounce rate, engagement rate, mql, sql, pipeline, breakeven roas, benchmarks, seasonality, 캠페인 지표, 마케팅 지표, 광고 수익률, 전환율, 클릭률, 오픈율, 획득 비용, 리드당 비용, 벤치마크

- [metrics-review.md](metrics-review.md). Runs a weekly, monthly or quarterly metrics review, builds the scorecard against prior period and target, explains what moved and why, and lays out a dashboard that people read at a glance. Open it for a weekly, monthly or quarterly metrics review or scorecard.
  Keywords: metrics review, kpi review, scorecard, weekly metrics, monthly business review, quarterly business review, qbr, wbr, dashboard design, dashboard layout, status indicators, on track at risk, trend analysis, spike, drop, anomaly, bright spots, recommended actions, 지표 리뷰, 성과 리뷰, 스코어카드, 주간 지표, 월간 리뷰, 분기 리뷰, 대시보드 설계, 지표 급락, 지표 급등

- [product-analytics.md](product-analytics.md). Computes and reads activation, engagement, retention, cohorts and feature adoption from event data, and turns the curves into one product action per risk or opportunity. Open it for activation, engagement, retention, cohorts or feature adoption from event data.
  Keywords: product analytics, cohort analysis, retention curve, retention matrix, cohort table, activation rate, time to value, dau, wau, mau, stickiness, dau/mau, feature adoption, engagement, churn, resurrection, power users, event data, 코호트 분석, 리텐션, 잔존율, 재방문율, 활성 사용자, 활성화율, 기능 채택률, 고착도, 이탈률, 제품 분석

## Finance and forecasting

- [saas-metrics.md](saas-metrics.md). Computes subscription health metrics from raw revenue, customer and cost numbers with exact formulas, grades them against the right segment, and turns the worst ones into a short action list. Open it for subscription metrics such as ARR, churn, NRR, CAC and LTV.
  Keywords: saas metrics, subscription metrics, arr, mrr, churn rate, revenue churn, nrr, ndr, grr, net revenue retention, arpa, arpu, cac, ltv, clv, ltv to cac, cac payback, quick ratio, rule of 40, burn multiple, magic number, unit economics, 구독 지표, 월간 반복 매출, 연간 반복 매출, 이탈률, 고객 획득 비용, 고객 생애 가치, 회수 기간, 유닛 이코노믹스

- [finance-forecasting.md](finance-forecasting.md). Builds driver-based, rolling and scenario forecasts for revenue, cost and cash, measures how accurate they are, and presents them with the assumptions in plain view. Open it for revenue, cost or cash forecasts and scenarios.
  Keywords: forecast, financial forecast, revenue forecast, driver-based forecast, rolling forecast, reforecast, 13-week cash flow, cash forecast, runway, scenario planning, base bull bear, sensitivity, mape, wmape, forecast bias, trend, seasonality, 예측, 매출 예측, 재무 예측, 롤링 포캐스트, 현금흐름 예측, 시나리오 분석, 민감도 분석, 런웨이

- [finance-variance-analysis.md](finance-variance-analysis.md). Explains why an actual number differs from the budget, the forecast or a prior period, splits the gap into drivers that add up, and writes commentary a finance lead can sign. Open it when explaining actual against budget, forecast or prior period.
  Keywords: variance analysis, budget vs actual, bva, plan vs actual, price volume mix, rate mix, favorable, unfavorable, materiality threshold, variance commentary, waterfall chart, bridge chart, forecast accuracy, mape, sandbagging, opex variance, headcount variance, 예산 대비 실적, 차이 분석, 예실 분석, 가격 물량 효과, 믹스 효과, 워터폴 차트, 브리지 차트, 중요성 기준, 유리한 차이, 불리한 차이

- [financial-statements-ratios.md](financial-statements-ratios.md). Reads an income statement, balance sheet and cash flow statement, computes ratios in five families, and interprets them against the company's own trend, its peers and its industry. Open it when reading financial statements or computing ratios.
  Keywords: financial ratio, ratio analysis, financial statements, income statement, balance sheet, cash flow statement, roe, roa, dupont, gross margin, operating margin, current ratio, quick ratio, debt to equity, interest coverage, dscr, inventory turnover, dso, p/e, ev/ebitda, 재무비율, 재무제표 분석, 손익계산서, 재무상태표, 현금흐름표, 자기자본이익률, 유동비율, 부채비율, 이자보상배율, 매출채권회전일수

- [valuation-dcf.md](valuation-dcf.md). Estimates what a business is worth with a discounted cash flow model, cross-checks it with trading comparables and past transactions, and presents a range with its sensitivities instead of a single point. Open it when estimating what a business is worth.
  Keywords: valuation, dcf, discounted cash flow, wacc, capm, cost of equity, cost of debt, terminal value, perpetuity growth, gordon growth, exit multiple, enterprise value, equity value, free cash flow, ufcf, sensitivity table, comparable companies, trading comps, precedent transactions, ev/ebitda, 기업가치 평가, 현금흐름할인법, 가중평균자본비용, 잔존가치, 영구성장률, 기업가치, 주주가치, 유사기업 비교법, 민감도 분석

- [sales-pipeline-forecast.md](sales-pipeline-forecast.md). Turns a pipeline export and retention history into a commit, best case and pipeline number with the assumptions shown, flags stalled deals and unreliable stages, and finds leaking customer cohorts that a single NRR figure hides. Open it for a sales pipeline forecast, stalled deals or leaking customer cohorts.
  Keywords: sales forecast, pipeline forecast, bookings forecast, commit, best case, upside, pipeline coverage, forecast category, stalled deal, stage conversion, win rate, coefficient of variation, cohort, nrr, grr, arr projection, leaky cohort, forecast call, 영업 예측, 파이프라인, 커밋, 베스트 케이스, 파이프라인 커버리지, 전환율, 코호트, 순매출유지율, 수주 예측

## People and data strategy

- [people-analytics.md](people-analytics.md). Produces headcount, attrition, diversity, engagement and org health reports from HR data with exact definitions, small-group privacy protection and careful wording about cause. Open it for headcount, attrition, diversity or engagement reporting.
  Keywords: people analytics, hr analytics, workforce analytics, headcount report, attrition rate, turnover rate, regrettable attrition, retention, tenure, diversity metrics, representation, promotion rate, enps, engagement survey, span of control, org health, revenue per employee, 인사 분석, 인력 현황, 퇴사율, 이직률, 재직 기간, 다양성 지표, 승진율, 직원 몰입도, 관리 범위, 조직 건강도

- [compensation-analysis.md](compensation-analysis.md). Benchmarks pay for a role, places people within salary bands, finds outliers and equity gaps, and models equity grants, with sources and freshness stated. Open it for pay benchmarks, salary bands, pay equity or equity grants.
  Keywords: compensation analysis, comp benchmarking, salary benchmark, pay band, salary range, compa-ratio, range penetration, percentile, total compensation, total rewards, equity grant, rsu, stock options, vesting, cliff, pay equity, offer competitiveness, 보상 분석, 연봉 벤치마크, 급여 밴드, 연봉 범위, 총보상, 스톡옵션, 주식 보상, 베스팅, 임금 형평성, 처우 협상

- [data-strategy.md](data-strategy.md). Helps decide what data platform a company needs at its stage, which layers to build or buy, which data quality and governance practices to start, and which data role to hire next. Open it when deciding a data platform, data governance or the next data hire.
  Keywords: data strategy, data platform, data warehouse, lakehouse, data mesh, build vs buy, elt, dbt, semantic layer, bi tool, feature store, data quality monitoring, data lineage, data catalog, data governance, analytics engineer, data engineer, data scientist, data team structure, hub and spoke, centralized vs embedded, 데이터 전략, 데이터 플랫폼, 데이터 웨어하우스, 레이크하우스, 데이터 메시, 데이터 거버넌스, 데이터 품질, 데이터 조직, 애널리틱스 엔지니어

- [data-rights-and-assets.md](data-rights-and-assets.md). Helps decide whether a data source may be used for model training or sharing, how to anonymize before release, what a company's data corpus is worth, and how to prepare data for acquisition diligence. Open it when data use for training or sharing, anonymization or data value is in question.
  Keywords: data rights, ai training data, training data consent, lawful basis, gdpr, eu ai act, ccpa, anonymization, k-anonymity, differential privacy, re-identification, data provenance, data monetization, data productization, data licensing, data asset valuation, m&a data diligence, msa carve-out, dpa, 데이터 권리, 학습 데이터, 개인정보 동의, 익명화, 비식별화, 차등 프라이버시, 데이터 수익화, 데이터 자산 가치, 실사
