# data-analysis topics

Every topic file of the data-analysis card, with what it covers, when to open it and its keywords. Open only the files the request needs.

## Method

- [answering-data-questions.md](answering-data-questions.md). How to size a data question as a quick answer, a full analysis or a formal write-up, get the data whatever form it comes in, and present the result so a reader can act on it. Open it at the start of any data question to pick the depth, and at the end to write the answer.
  Keywords: data analysis, analyze data, data question, quick answer, full analysis, formal report, executive summary, findings, insight, recommendation, 데이터 분석, 분석 보고서, 분석 결과, 인사이트

- [profiling-and-exploration.md](profiling-and-exploration.md). How to learn the shape, grain, quality and patterns of a table or file before analyzing it, and how to turn that profile into the right first questions. Open it the first time you meet a table or file, or when a number looks wrong because of the data.
  Keywords: data profiling, profile data, explore data, exploratory data analysis, eda, null rate, cardinality, distinct count, distribution, percentiles, 데이터 프로파일링, 데이터 탐색, 탐색적 데이터 분석, 결측치 비율

- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md). How to score a dataset's health, find out why values are missing or extreme, and clean it on a copy with every step logged. Open it when the profile shows problems, before a model or dashboard, or to set up pipeline checks.
  Keywords: data quality, data quality audit, data quality score, data cleaning, data cleansing, missing values, null handling, imputation, mcar, mar, 데이터 품질, 데이터 정제, 데이터 클렌징, 결측치 처리

- [validating-an-analysis.md](validating-an-analysis.md). A review procedure for your own or someone else's analysis that checks the question, the data, the arithmetic, the charts and the conclusions, and ends with a clear verdict. Open it before any analysis is shared, or when reviewing someone else's.
  Keywords: validate analysis, analysis review, qa analysis, sanity check, double check numbers, spot check, cross-validation, join explosion, survivorship bias, simpson's paradox, 분석 검증, 분석 검토, 숫자 검증, 교차 검증

## SQL

- [sql-writing-and-patterns.md](sql-writing-and-patterns.md). How to turn a data question into a correct analytical SQL query, prove it returns the right rows, and reuse tested patterns for funnels, cohorts, deduplication and windows. Open it when writing or reviewing a query, or when a query result looks wrong.
  Keywords: sql, sql query, write query, analytical sql, cte, with clause, window function, row_number, dense_rank, lag, 쿼리 작성, SQL 쿼리, 윈도우 함수, 코호트 쿼리

- [sql-dialects-and-performance.md](sql-dialects-and-performance.md). The syntax that differs between PostgreSQL, Snowflake, BigQuery, Redshift, Databricks, MySQL, SQL Server, DuckDB and SQLite, how to explore an unknown schema, and how to make a slow analytical query fast and cheap. Open it when writing for a specific engine, exploring an unknown schema, or a query is slow or costly.
  Keywords: sql dialect, postgresql, postgres, snowflake, bigquery, redshift, databricks, mysql, sql server, duckdb, 쿼리 최적화, 느린 쿼리, 실행 계획, 인덱스

## Statistics

- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md). How to describe a metric honestly (center, spread, shape), read a trend through noise and seasonality, make a simple forecast with a range, spot anomalies, and avoid the statistical claims that mislead. Open it when summarizing a metric, comparing periods, explaining a rise or drop, or flagging anomalies.
  Keywords: descriptive statistics, mean, median, standard deviation, iqr, percentile, p95, skew, trend analysis, moving average, 기술 통계, 평균, 중앙값, 표준편차

- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md). How to decide whether a difference is real or noise, how big it is, how many observations a test needs, and how to say all of that so a decision maker can act. Open it when asked whether a difference is real, which variant won, or how big a test must be.
  Keywords: hypothesis test, significance test, statistical significance, p-value, confidence interval, effect size, z-test, t-test, welch, chi-square, 가설 검정, 유의성 검정, 통계적 유의성, 신뢰구간

- [modeling-and-causal-inference.md](modeling-and-causal-inference.md). How to build features without leakage, evaluate a prediction model honestly against a baseline, and estimate the effect of a change when no randomized test exists, using difference-in-differences and matching. Open it for prediction models, feature work, model evaluation, or causal effects without a randomized test.
  Keywords: predictive model, machine learning, feature engineering, data leakage, train test split, cross-validation, roc auc, pr auc, average precision, calibration, 예측 모델, 머신러닝, 피처 엔지니어링, 데이터 누수

## Presenting

- [charts-and-visualization.md](charts-and-visualization.md). How to pick the chart that fits the data and the point, build it in Python so it is accurate and readable, and make it work for color-blind readers, screen readers and print. Open it before drawing any chart or reviewing one.
  Keywords: chart, graph, plot, data visualization, dataviz, chart type, line chart, bar chart, histogram, box plot, 차트, 그래프, 시각화, 데이터 시각화

- [dashboards.md](dashboards.md). How to plan a dashboard around the decisions it serves, lay it out, and build it as a single self-contained HTML file with KPI cards, charts, filters and a sortable table that opens in any browser. Open it when asked for a dashboard or several charts with filters in one shareable file.
  Keywords: dashboard, kpi dashboard, executive dashboard, html dashboard, interactive dashboard, kpi card, scorecard, chart.js, filters, date range filter, 대시보드, 대시보드 만들기, KPI 카드, 경영 대시보드

- [notebooks.md](notebooks.md). How to create, structure, edit and verify Jupyter notebooks (.ipynb) so they run top to bottom for someone else, read as a story, and stay safe to edit as JSON. Open it when creating, cleaning up or verifying a Jupyter notebook.
  Keywords: jupyter, jupyter notebook, ipynb, notebook, jupyterlab, nbformat, nbclient, nbconvert, run all cells, restart and run all, 주피터, 주피터 노트북, 노트북, 셀 실행

- [data-context-and-dictionaries.md](data-context-and-dictionaries.md). How to capture what a team knows about its data (what each entity means, which IDs link them, how each metric is computed, what must always be filtered out, and the traps new analysts fall into) in files an analyst or an agent can read before querying. Open it when documenting a warehouse, defining metrics once for everyone, or onboarding to new data.
  Keywords: data dictionary, data catalog, data documentation, table documentation, schema documentation, metric definitions, metrics layer, business glossary, entity definition, standard filters, 데이터 사전, 데이터 카탈로그, 테이블 문서화, 지표 정의

## Business metrics

- [metric-frameworks.md](metric-frameworks.md). Picks the metrics that matter for a product or business, arranges them into a north star, health metrics and diagnostics, writes each one down precisely, and sets targets and alerts that lead to action. Open it when choosing which metrics matter, setting targets or defining a north star.
  Keywords: north star metric, input metrics, kpi, key performance indicator, metric hierarchy, aarrr, pirate metrics, heart framework, goals signals metrics, okr, 핵심 지표, 북극성 지표, 노스스타 지표, KPI 설정

- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md). Defines every common marketing metric by channel with its exact formula, computes return and cost figures correctly, and uses rough industry benchmarks only as context after your own history. Open it for campaign, channel and marketing funnel results and benchmarks.
  Keywords: campaign metrics, marketing metrics, roas, roi, cpa, cpl, cac, cpc, cpm, ctr, 캠페인 지표, 마케팅 지표, 광고 수익률, 전환율

- [metrics-review.md](metrics-review.md). Runs a weekly, monthly or quarterly metrics review, builds the scorecard against prior period and target, explains what moved and why, and lays out a dashboard that people read at a glance. Open it for a weekly, monthly or quarterly metrics review or scorecard.
  Keywords: metrics review, kpi review, scorecard, weekly metrics, monthly business review, quarterly business review, qbr, wbr, dashboard design, dashboard layout, 지표 리뷰, 성과 리뷰, 스코어카드, 주간 지표

- [product-analytics.md](product-analytics.md). Computes and reads activation, engagement, retention, cohorts and feature adoption from event data, and turns the curves into one product action per risk or opportunity. Open it for activation, engagement, retention, cohorts or feature adoption from event data.
  Keywords: product analytics, cohort analysis, retention curve, retention matrix, cohort table, activation rate, time to value, dau, wau, mau, 코호트 분석, 리텐션, 잔존율, 재방문율

## Product and marketing analytics

- [funnel-analysis.md](funnel-analysis.md). Measures conversion between the stages of a marketing, sales or product funnel, finds the stage that loses the most, diagnoses why, and ranks fixes by what they are worth. Open it when conversions dropped at an unknown step or a funnel report is needed. Keywords: funnel, funnel analysis, conversion funnel, drop-off, bottleneck, stage conversion, step conversion, funnel math, awareness interest consideration intent purchase, cart abandonment, 퍼널, 퍼널 분석, 전환 퍼널, 이탈 구간
- [ab-test-design.md](ab-test-design.md). Plans an A/B, A/B/n or multivariate test before launch, with a written hypothesis, frozen metrics, sample size and duration, a stopping rule and a pre-launch check. Open it before any test is launched or when someone asks how long to run a test or what to test first. Keywords: a/b test, ab test, split test, experiment design, multivariate test, mvt, a/b/n, hypothesis, primary metric, guardrail metric, AB 테스트, 실험 설계, 가설, 표본 크기
- [ab-test-readout-and-records.md](ab-test-readout-and-records.md). Turns a finished test into a ship, iterate or reject decision with its effect size and interval, and records it in result templates and a test log. Open it when a test has finished or someone asks "did it win". Keywords: a/b test results, test readout, experiment readout, did the test win, statistical significance, practical significance, lift, confidence interval, inconclusive test, novelty effect, AB 테스트 결과, 실험 결과 해석, 유의미한 차이, 리프트
- [campaign-performance-report.md](campaign-performance-report.md). Builds a marketing performance report for a campaign, a channel or the whole mix, with what worked and what did not, ranked recommendations and a budget view. Open it when a campaign ends or a weekly, monthly or quarterly marketing report is due. Keywords: marketing report, campaign report, performance report, channel report, channel comparison, campaign results, marketing dashboard, budget allocation, budget reallocation, optimization, 마케팅 성과 보고서, 캠페인 성과, 채널 성과, 채널 비교
- [attribution-models.md](attribution-models.md). Splits credit for conversions across touchpoints with first touch, last touch, linear, time decay and position-based models, compares them, and reports the gaps between ad platforms and the CRM honestly. Open it when someone asks which channel deserves credit, or when platform and CRM numbers disagree. Keywords: attribution, marketing attribution, multi-touch attribution, mta, first touch, last touch, last click, linear attribution, time decay, half-life, 기여도 분석, 어트리뷰션, 멀티터치 어트리뷰션, 퍼스트 터치
- [event-tracking-plan.md](event-tracking-plan.md). Designs the analytics events a product or site sends, with one naming convention, required parameters, campaign tags and a tracking plan with owners. Open it when analytics is being set up, audited, or a metric or test needs an event. Keywords: tracking plan, event taxonomy, event naming, analytics events, instrumentation, product analytics events, data layer, datalayer, event parameters, user properties, 이벤트 설계, 이벤트 택소노미, 트래킹 플랜, 태깅
- [tracking-debugging.md](tracking-debugging.md). Finds why analytics events are missing, doubled or wrong by checking each layer from the application code up to the reports. Open it when events or parameters are missing, counts look doubled, or analytics and ad platform conversions disagree. Keywords: tracking debugging, missing events, duplicate events, double counting, event not firing, parameters not set, data layer, tag manager, google tag manager, gtm preview, 이벤트 누락, 중복 이벤트, 태그 디버깅, 추적 오류
- [business-pulse.md](business-pulse.md). Builds a one-page small business snapshot (cash, sales trend, receivables, pipeline, the week's commitments, urgent items) with green, yellow and red thresholds and the one thing to act on today. Open it when an owner asks how the business is doing or wants a Monday brief or Friday recap. Keywords: business pulse, business snapshot, daily brief, weekly brief, monday brief, friday recap, owner dashboard, cash position, cash runway, accounts receivable aging, 비즈니스 현황, 경영 현황 요약, 주간 브리핑, 현금 잔고
- [growth-pulse.md](growth-pulse.md). Answers whether a small business's growth engine works by combining channel trend, funnel, campaign return, products and sentiment into one story and exactly three ranked actions. Open it when an owner asks if marketing is working or where to spend next month. Keywords: growth pulse, growth check, is my marketing working, channel trend, lead source, win rate, response time, campaign return, cost per lead, saturation, 성장 점검, 마케팅 효과, 채널 추이, 리드 소스
- [recurring-report-spec.md](recurring-report-spec.md). Turns a loose description of a recurring report into a spec with formulas and sources, runs and sanity-checks it, delivers a summary plus a workbook, saves the spec, and chains report packs on a schedule. Open it when someone wants the same numbers every week or month, or says "same report as last time". Keywords: recurring report, report spec, report definition, kpi pack, report pack, weekly report, monthly report, scheduled report, management report, sales by location, 정기 보고서, 주간 보고서, 월간 보고서, 보고서 정의

## Finance and forecasting

- [saas-metrics.md](saas-metrics.md). Computes subscription health metrics from raw revenue, customer and cost numbers with exact formulas, grades them against the right segment, and turns the worst ones into a short action list. Open it for subscription metrics such as ARR, churn, NRR, CAC and LTV.
  Keywords: saas metrics, subscription metrics, arr, mrr, churn rate, revenue churn, nrr, ndr, grr, net revenue retention, 구독 지표, 월간 반복 매출, 연간 반복 매출, 이탈률

- [finance-forecasting.md](finance-forecasting.md). Builds driver-based, rolling and scenario forecasts for revenue, cost and cash, measures how accurate they are, and presents them with the assumptions in plain view. Open it for revenue, cost or cash forecasts and scenarios.
  Keywords: forecast, financial forecast, revenue forecast, driver-based forecast, rolling forecast, reforecast, 13-week cash flow, cash forecast, runway, scenario planning, 예측, 매출 예측, 재무 예측, 롤링 포캐스트

- [finance-variance-analysis.md](finance-variance-analysis.md). Explains why an actual number differs from the budget, the forecast or a prior period, splits the gap into drivers that add up, and writes commentary a finance lead can sign. Open it when explaining actual against budget, forecast or prior period.
  Keywords: variance analysis, budget vs actual, bva, plan vs actual, price volume mix, rate mix, favorable, unfavorable, materiality threshold, variance commentary, 예산 대비 실적, 차이 분석, 예실 분석, 가격 물량 효과

- [financial-statements-ratios.md](financial-statements-ratios.md). Reads an income statement, balance sheet and cash flow statement, computes ratios in five families, and interprets them against the company's own trend, its peers and its industry. Open it when reading financial statements or computing ratios.
  Keywords: financial ratio, ratio analysis, financial statements, income statement, balance sheet, cash flow statement, roe, roa, dupont, gross margin, 재무비율, 재무제표 분석, 손익계산서, 재무상태표

- [valuation-dcf.md](valuation-dcf.md). Estimates what a business is worth with a discounted cash flow model, cross-checks it with trading comparables and past transactions, and presents a range with its sensitivities instead of a single point. Open it when estimating what a business is worth.
  Keywords: valuation, dcf, discounted cash flow, wacc, capm, cost of equity, cost of debt, terminal value, perpetuity growth, gordon growth, 기업가치 평가, 현금흐름할인법, 가중평균자본비용, 잔존가치

- [sales-pipeline-forecast.md](sales-pipeline-forecast.md). Turns a pipeline export and retention history into a commit, best case and pipeline number with the assumptions shown, flags stalled deals and unreliable stages, and finds leaking customer cohorts that a single NRR figure hides. Open it for a sales pipeline forecast, stalled deals or leaking customer cohorts.
  Keywords: sales forecast, pipeline forecast, bookings forecast, commit, best case, upside, pipeline coverage, forecast category, stalled deal, stage conversion, 영업 예측, 파이프라인, 커밋, 베스트 케이스

## People and data strategy

- [people-analytics.md](people-analytics.md). Produces headcount, attrition, diversity, engagement and org health reports from HR data with exact definitions, small-group privacy protection and careful wording about cause. Open it for headcount, attrition, diversity or engagement reporting.
  Keywords: people analytics, hr analytics, workforce analytics, headcount report, attrition rate, turnover rate, regrettable attrition, retention, tenure, diversity metrics, 인사 분석, 인력 현황, 퇴사율, 이직률

- [compensation-analysis.md](compensation-analysis.md). Benchmarks pay for a role, places people within salary bands, finds outliers and equity gaps, and models equity grants, with sources and freshness stated. Open it for pay benchmarks, salary bands, pay equity or equity grants.
  Keywords: compensation analysis, comp benchmarking, salary benchmark, pay band, salary range, compa-ratio, range penetration, percentile, total compensation, total rewards, 보상 분석, 연봉 벤치마크, 급여 밴드, 연봉 범위

- [data-strategy.md](data-strategy.md). Helps decide what data platform a company needs at its stage, which layers to build or buy, which data quality and governance practices to start, and which data role to hire next. Open it when deciding a data platform, data governance or the next data hire.
  Keywords: data strategy, data platform, data warehouse, lakehouse, data mesh, build vs buy, elt, dbt, semantic layer, bi tool, 데이터 전략, 데이터 플랫폼, 데이터 웨어하우스, 레이크하우스

- [data-rights-and-assets.md](data-rights-and-assets.md). Helps decide whether a data source may be used for model training or sharing, how to anonymize before release, what a company's data corpus is worth, and how to prepare data for acquisition diligence. Open it when data use for training or sharing, anonymization or data value is in question.
  Keywords: data rights, ai training data, training data consent, lawful basis, gdpr, eu ai act, ccpa, anonymization, k-anonymity, differential privacy, 데이터 권리, 학습 데이터, 개인정보 동의, 익명화
