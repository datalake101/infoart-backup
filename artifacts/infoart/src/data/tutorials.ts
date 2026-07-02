export const tutorials = [
  {
    id: "1",
    title: "Understanding Linear Regression in R",
    slug: "understanding-linear-regression-in-r",
    category: "R",
    description: "A complete guide to building and interpreting simple linear regression models using R and ggplot2.",
    readingTime: "8 min read",
    publishDate: "Oct 12, 2023",
    tags: ["Statistics", "ggplot2", "Modeling"],
    featuredImage: "https://picsum.photos/800/400?random=1",
    content: `
# Linear Regression in R

Linear regression is the foundation of statistical modeling. In this tutorial, we explore how to build a model, visualize the results, and interpret the coefficients.

## Loading the Data

\`\`\`R
library(ggplot2)
library(dplyr)

data(mtcars)
head(mtcars)
\`\`\`

## Building the Model

\`\`\`R
model <- lm(mpg ~ wt, data = mtcars)
summary(model)
\`\`\`

## Visualizing with ggplot2

\`\`\`R
ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point(color = "#38c8b8", size = 3) +
  geom_smooth(method = "lm", color = "#f97316", se = TRUE) +
  theme_minimal() +
  labs(title = "Effect of Car Weight on MPG",
       x = "Weight (1000 lbs)", y = "Miles Per Gallon")
\`\`\`
    `
  },
  {
    id: "2",
    title: "Data Manipulation with Pandas",
    slug: "data-manipulation-with-pandas",
    category: "Python",
    description: "Master the pandas library for data wrangling, cleaning, and preprocessing in Python.",
    readingTime: "12 min read",
    publishDate: "Nov 05, 2023",
    tags: ["Data Cleaning", "pandas", "Wrangling"],
    featuredImage: "https://picsum.photos/800/400?random=2",
    content: `
# Data Manipulation with Pandas

Pandas is the workhorse of data science in Python.

## Basic Operations

\`\`\`python
import pandas as pd
import numpy as np

df = pd.DataFrame({
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, np.nan, 35, 40],
    'Salary': [50000, 60000, 75000, np.nan]
})
print(df.head())
\`\`\`

## Handling Missing Values

\`\`\`python
df['Age'] = df['Age'].fillna(df['Age'].median())
df = df.dropna(subset=['Salary'])
print(df)
\`\`\`
    `
  },
  {
    id: "3",
    title: "Econometrics with Stata: Panel Data",
    slug: "econometrics-with-stata-panel-data",
    category: "Stata",
    description: "Learn how to conduct fixed and random effects models using panel data in Stata.",
    readingTime: "15 min read",
    publishDate: "Jan 18, 2024",
    tags: ["Econometrics", "Panel Data", "Fixed Effects"],
    featuredImage: "https://picsum.photos/800/400?random=3",
    content: `
# Panel Data Models in Stata

Panel data allows us to control for unobserved heterogeneity.

## Setting up the Panel

\`\`\`stata
use http://www.stata-press.com/data/r13/nlswork, clear
xtset idcode year
\`\`\`

## Fixed Effects Model

\`\`\`stata
xtreg ln_wage age ttl_exp tenure, fe
estimates store fixed
\`\`\`
    `
  },
  {
    id: "4",
    title: "Big Data Processing with Scala & Spark",
    slug: "big-data-processing-scala-spark",
    category: "Scala",
    description: "Scale your data pipelines using Apache Spark and Scala DataFrames for petabyte-scale analytics.",
    readingTime: "10 min read",
    publishDate: "Feb 22, 2024",
    tags: ["Spark", "Big Data", "DataFrames"],
    featuredImage: "https://picsum.photos/800/400?random=4",
    content: `
# Scala and Spark DataFrames

Apache Spark provides a blazing-fast engine for large-scale data processing.

## Initialization

\`\`\`scala
import org.apache.spark.sql.SparkSession

val spark = SparkSession.builder()
  .appName("InfoArt Spark Tutorial")
  .master("local[*]")
  .getOrCreate()
\`\`\`

## Reading and Aggregating Data

\`\`\`scala
val df = spark.read.option("header", "true").csv("s3://bucket/data.csv")

val agg = df.groupBy("category").sum("amount").orderBy($"sum(amount)".desc)
agg.show()
\`\`\`
    `
  },
  {
    id: "5",
    title: "Advanced Scikit-Learn Pipelines",
    slug: "advanced-scikit-learn-pipelines",
    category: "Python",
    description: "Build robust machine learning workflows using sklearn pipelines and ColumnTransformers.",
    readingTime: "14 min read",
    publishDate: "Mar 10, 2024",
    tags: ["Machine Learning", "Pipelines", "sklearn"],
    featuredImage: "https://picsum.photos/800/400?random=5",
    content: `
# Scikit-Learn Pipelines

Pipelines prevent data leakage and make your code production-ready.

## Setup

\`\`\`python
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder

numeric_transformer = Pipeline(steps=[
    ('imputer', SimpleImputer(strategy='median')),
    ('scaler', StandardScaler())
])

categorical_transformer = Pipeline(steps=[
    ('imputer', SimpleImputer(strategy='constant', fill_value='missing')),
    ('onehot', OneHotEncoder(handle_unknown='ignore'))
])
\`\`\`
    `
  },
  {
    id: "6",
    title: "Time Series Forecasting in R",
    slug: "time-series-forecasting-in-r",
    category: "R",
    description: "A practical introduction to ARIMA models and time series analysis using the forecast package in R.",
    readingTime: "11 min read",
    publishDate: "Apr 05, 2024",
    tags: ["Time Series", "ARIMA", "Forecasting"],
    featuredImage: "https://picsum.photos/800/400?random=6",
    content: `
# Time Series with R

\`\`\`R
library(forecast)

fit <- auto.arima(AirPassengers)
predicted <- forecast(fit, h = 12)

autoplot(predicted) +
  labs(title = "Air Passengers Forecast", x = "Year", y = "Passengers") +
  theme_minimal()
\`\`\`
    `
  },
  {
    id: "7",
    title: "Survival Analysis in Stata",
    slug: "survival-analysis-stata",
    category: "Stata",
    description: "Model time-to-event data using Cox proportional hazards models and Kaplan-Meier curves.",
    readingTime: "16 min read",
    publishDate: "May 14, 2024",
    tags: ["Survival Analysis", "Cox Model"],
    featuredImage: "https://picsum.photos/800/400?random=7",
    content: `
# Survival Analysis in Stata

\`\`\`stata
stset time, failure(died)
stcox age treatment_group
sts graph, by(treatment_group)
\`\`\`
    `
  },
  {
    id: "8",
    title: "Streaming Data with Spark Structured Streaming",
    slug: "streaming-data-spark",
    category: "Scala",
    description: "Process real-time data streams using Spark Structured Streaming and Kafka integration.",
    readingTime: "13 min read",
    publishDate: "Jun 02, 2024",
    tags: ["Streaming", "Kafka", "Spark"],
    featuredImage: "https://picsum.photos/800/400?random=8",
    content: `
# Spark Structured Streaming

\`\`\`scala
val df = spark.readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "host1:9092")
  .option("subscribe", "events")
  .load()

df.selectExpr("CAST(value AS STRING)")
  .writeStream.format("console").start().awaitTermination()
\`\`\`
    `
  },
  {
    id: "9",
    title: "NLP with Transformers in Python",
    slug: "nlp-transformers-python",
    category: "Python",
    description: "Fine-tune BERT and use HuggingFace Transformers for text classification, NER, and sentiment analysis.",
    readingTime: "18 min read",
    publishDate: "Jul 10, 2024",
    tags: ["NLP", "Transformers", "BERT"],
    featuredImage: "https://picsum.photos/800/400?random=9",
    content: `
# NLP with Transformers

\`\`\`python
from transformers import pipeline

classifier = pipeline("sentiment-analysis",
                       model="distilbert-base-uncased-finetuned-sst-2-english")

results = classifier([
    "This tutorial is absolutely fantastic!",
    "I couldn't understand a word of it."
])
print(results)
\`\`\`
    `
  },
  {
    id: "10",
    title: "Advanced SQL Window Functions",
    slug: "advanced-sql-window-functions",
    category: "SQL",
    description: "Master RANK, LAG, LEAD, and running totals to unlock powerful analytical queries in SQL.",
    readingTime: "10 min read",
    publishDate: "Aug 01, 2024",
    tags: ["SQL", "Analytics", "Window Functions"],
    featuredImage: "https://picsum.photos/800/400?random=10",
    content: `
# SQL Window Functions

## Running Totals

\`\`\`sql
SELECT
  order_date,
  revenue,
  SUM(revenue) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING) AS running_total
FROM orders;
\`\`\`

## LAG / LEAD for Period-over-Period

\`\`\`sql
SELECT
  month, revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
        / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2) AS pct_change
FROM monthly_revenue;
\`\`\`
    `
  },
  {
    id: "11",
    title: "Interactive Data Visualization with Plotly",
    slug: "interactive-data-visualization-plotly",
    category: "Python",
    description: "Build publication-quality interactive charts, dashboards, and animated plots using Plotly Express.",
    readingTime: "9 min read",
    publishDate: "Aug 20, 2024",
    tags: ["Data Visualization", "Plotly", "Dashboard"],
    featuredImage: "https://picsum.photos/800/400?random=11",
    content: `
# Interactive Visualization with Plotly

\`\`\`python
import plotly.express as px

df = px.data.gapminder()
fig = px.scatter(
    df, x="gdpPercap", y="lifeExp",
    animation_frame="year", animation_group="country",
    size="pop", color="continent", hover_name="country",
    log_x=True, size_max=55, range_x=[100, 100000],
    title="GDP vs Life Expectancy (1952–2007)"
)
fig.show()
\`\`\`
    `
  },
  {
    id: "12",
    title: "SQL for Quantitative Analysis",
    slug: "sql-for-quantitative-analysis",
    category: "SQL",
    description: "Apply SQL to financial and quantitative workflows: returns, volatility, cohorts, and time-series metrics.",
    readingTime: "14 min read",
    publishDate: "Sep 05, 2024",
    tags: ["SQL", "Quantitative", "Finance"],
    featuredImage: "https://picsum.photos/800/400?random=12",
    content: `
# SQL for Quantitative Analysis

## Daily Returns

\`\`\`sql
WITH prices AS (
  SELECT ticker, date, close_price,
    LAG(close_price) OVER (PARTITION BY ticker ORDER BY date) AS prev_close
  FROM stock_prices
)
SELECT ticker, date,
  ROUND((close_price - prev_close) / NULLIF(prev_close, 0), 6) AS daily_return
FROM prices WHERE prev_close IS NOT NULL;
\`\`\`
    `
  },
  {
    id: "13",
    title: "D3.js for Data Scientists",
    slug: "d3js-for-data-scientists",
    category: "JavaScript",
    description: "Build custom interactive data visualizations from scratch using D3.js — scales, axes, transitions, and more.",
    readingTime: "16 min read",
    publishDate: "Oct 01, 2024",
    tags: ["D3.js", "Data Visualization", "SVG"],
    featuredImage: "https://picsum.photos/800/400?random=13",
    content: `
# D3.js for Data Scientists

D3 gives you complete control over your visual output. No abstraction layers.

## Setting up a Bar Chart

\`\`\`javascript
import * as d3 from "d3";

const width = 600, height = 400;
const margin = { top: 20, right: 30, bottom: 40, left: 50 };

const svg = d3.select("#chart")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

const data = [
  { label: "R", value: 42 },
  { label: "Python", value: 78 },
  { label: "SQL", value: 65 },
  { label: "Scala", value: 31 },
];

const x = d3.scaleBand()
  .domain(data.map(d => d.label))
  .range([margin.left, width - margin.right])
  .padding(0.2);

const y = d3.scaleLinear()
  .domain([0, d3.max(data, d => d.value)])
  .range([height - margin.bottom, margin.top]);

svg.selectAll("rect")
  .data(data)
  .join("rect")
  .attr("x", d => x(d.label))
  .attr("y", d => y(d.value))
  .attr("width", x.bandwidth())
  .attr("height", d => y(0) - y(d.value))
  .attr("fill", "#f97316")
  .attr("rx", 6);
\`\`\`

## Adding Axes and Transitions

\`\`\`javascript
svg.append("g")
  .attr("transform", \`translate(0,\${height - margin.bottom})\`)
  .call(d3.axisBottom(x));

svg.append("g")
  .attr("transform", \`translate(\${margin.left},0)\`)
  .call(d3.axisLeft(y));

// Animate bars in
svg.selectAll("rect")
  .attr("y", height - margin.bottom)
  .attr("height", 0)
  .transition().duration(800).ease(d3.easeCubicOut)
  .attr("y", d => y(d.value))
  .attr("height", d => y(0) - y(d.value));
\`\`\`
    `
  },
  {
    id: "14",
    title: "Observable Plot for Rapid Visualization",
    slug: "observable-plot-rapid-visualization",
    category: "JavaScript",
    description: "Use Observable Plot to create elegant, expressive charts with minimal JavaScript — perfect for data exploration.",
    readingTime: "8 min read",
    publishDate: "Oct 18, 2024",
    tags: ["Observable", "Data Visualization", "JavaScript"],
    featuredImage: "https://picsum.photos/800/400?random=14",
    content: `
# Observable Plot

Observable Plot is the fastest way to make expressive charts from data.

## Line Chart with Confidence Band

\`\`\`javascript
import * as Plot from "@observablehq/plot";

const chart = Plot.plot({
  marks: [
    Plot.areaY(data, {
      x: "date", y1: "low", y2: "high",
      fill: "#f97316", fillOpacity: 0.2
    }),
    Plot.lineY(data, {
      x: "date", y: "close",
      stroke: "#f97316", strokeWidth: 2
    }),
    Plot.ruleY([0])
  ],
  x: { type: "time" },
  y: { grid: true }
});

document.getElementById("chart").append(chart);
\`\`\`
    `
  },
  {
    id: "15",
    title: "Tableau Calculated Fields & LOD Expressions",
    slug: "tableau-calculated-fields-lod",
    category: "Tableau",
    description: "Master Tableau's Level of Detail expressions and calculated fields for advanced analytical dashboards.",
    readingTime: "12 min read",
    publishDate: "Nov 01, 2024",
    tags: ["Tableau", "LOD", "Dashboard", "Analytics"],
    featuredImage: "https://picsum.photos/800/400?random=15",
    content: `
# Tableau: Calculated Fields & LOD Expressions

Level of Detail (LOD) expressions let you control aggregation scope independently of the view.

## FIXED LOD — Sales by Customer Regardless of Date Filter

\`\`\`tableau
{ FIXED [Customer ID] : SUM([Sales]) }
\`\`\`

This computes total sales per customer across ALL dates, even if the view is filtered to a specific period.

## INCLUDE LOD — Average Order Size per Product Category

\`\`\`tableau
{ INCLUDE [Order ID] : SUM([Sales]) }
\`\`\`

Then average this in the view to get average order value by category.

## EXCLUDE LOD — Percent of Total

\`\`\`tableau
SUM([Sales]) / { EXCLUDE [Region] : SUM([Sales]) }
\`\`\`

Calculates each region's contribution to the grand total — ignoring the Region dimension in the denominator.

## Practical Calculated Field: YoY Growth

\`\`\`tableau
(SUM([Sales]) - LOOKUP(SUM([Sales]), -1)) / ABS(LOOKUP(SUM([Sales]), -1))
\`\`\`

Use this as a table calculation along Year to show year-over-year growth rates.
    `
  },
  {
    id: "17",
    title: "Named Entity Recognition with spaCy",
    slug: "named-entity-recognition-spacy",
    category: "NLP",
    description: "Build a production-ready NER pipeline using spaCy to extract people, organizations, and locations from unstructured text.",
    readingTime: "14 min read",
    publishDate: "Dec 10, 2024",
    tags: ["NLP", "spaCy", "NER"],
    featuredImage: "https://picsum.photos/800/400?random=17",
    content: `
# Named Entity Recognition with spaCy

NER lets you extract structured meaning from raw text automatically.

## Setup

\`\`\`python
import spacy

nlp = spacy.load("en_core_web_trf")

text = """
Apple Inc. was founded by Steve Jobs in Cupertino, California.
The company reported $89.5 billion in revenue last quarter.
"""

doc = nlp(text)

for ent in doc.ents:
    print(f"{ent.text:<30} {ent.label_:<12} {spacy.explain(ent.label_)}")
\`\`\`

## Training a Custom NER Model

\`\`\`python
from spacy.training import Example
import random

TRAIN_DATA = [
    ("Spark processes petabytes of data", {"entities": [(0, 5, "TECH")]}),
    ("Kafka streams events in real-time",  {"entities": [(0, 5, "TECH")]}),
]

nlp = spacy.blank("en")
ner = nlp.add_pipe("ner")
ner.add_label("TECH")

optimizer = nlp.begin_training()
for epoch in range(20):
    random.shuffle(TRAIN_DATA)
    for text, annotations in TRAIN_DATA:
        example = Example.from_dict(nlp.make_doc(text), annotations)
        nlp.update([example], sgd=optimizer)
\`\`\`
    `
  },
  {
    id: "18",
    title: "Semantic Search with Sentence Transformers",
    slug: "semantic-search-sentence-transformers",
    category: "NLP",
    description: "Build a semantic document search engine using sentence embeddings and cosine similarity — no keyword matching needed.",
    readingTime: "12 min read",
    publishDate: "Jan 08, 2025",
    tags: ["NLP", "Embeddings", "Search"],
    featuredImage: "https://picsum.photos/800/400?random=18",
    content: `
# Semantic Search with Sentence Transformers

Semantic search finds meaning, not just keywords.

## Generating Embeddings

\`\`\`python
from sentence_transformers import SentenceTransformer
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")

corpus = [
    "How do I handle missing data in pandas?",
    "Best practices for SQL query optimization",
    "Introduction to Apache Spark architecture",
    "Understanding gradient descent in neural networks",
]

embeddings = model.encode(corpus, normalize_embeddings=True)
print(f"Embedding shape: {embeddings.shape}")  # (4, 384)
\`\`\`

## Cosine Similarity Search

\`\`\`python
from sklearn.metrics.pairwise import cosine_similarity

query = "dealing with null values in dataframes"
query_emb = model.encode([query], normalize_embeddings=True)

scores = cosine_similarity(query_emb, embeddings)[0]
ranked = sorted(zip(scores, corpus), reverse=True)

for score, doc in ranked:
    print(f"{score:.3f}  {doc}")
\`\`\`
    `
  },
  {
    id: "19",
    title: "Grammar of Graphics: ggplot2 Mastery",
    slug: "grammar-of-graphics-ggplot2",
    category: "Data Viz",
    description: "Master the grammar of graphics in R — layers, aesthetics, facets, and themes to build publication-quality data visualizations.",
    readingTime: "13 min read",
    publishDate: "Feb 03, 2025",
    tags: ["Data Viz", "ggplot2", "R"],
    featuredImage: "https://picsum.photos/800/400?random=19",
    content: `
# Grammar of Graphics with ggplot2

Every great chart is built from the same grammar: data + aesthetics + geoms + themes.

## Layered Chart Building

\`\`\`R
library(ggplot2)
library(dplyr)
library(gapminder)

gapminder |>
  filter(year == 2007) |>
  ggplot(aes(x = gdpPercap, y = lifeExp,
             size = pop, color = continent)) +
  geom_point(alpha = 0.7) +
  scale_x_log10(labels = scales::dollar) +
  scale_size(range = c(2, 20), guide = "none") +
  labs(
    title = "Wealth vs Life Expectancy (2007)",
    x = "GDP per Capita (log scale)",
    y = "Life Expectancy",
    color = "Continent"
  ) +
  theme_minimal(base_size = 14) +
  theme(legend.position = "bottom")
\`\`\`

## Facet Grids for Multi-Panel Plots

\`\`\`R
gapminder |>
  ggplot(aes(x = year, y = lifeExp, group = country, color = continent)) +
  geom_line(alpha = 0.3, linewidth = 0.4) +
  facet_wrap(~ continent) +
  theme_minimal() +
  theme(legend.position = "none")
\`\`\`
    `
  },
  {
    id: "20",
    title: "Building Interactive Dashboards with Dash",
    slug: "interactive-dashboards-dash",
    category: "Data Viz",
    description: "Create fully interactive data dashboards in Python using Plotly Dash — callbacks, dropdowns, graphs, and live data updates.",
    readingTime: "16 min read",
    publishDate: "Mar 15, 2025",
    tags: ["Data Viz", "Dash", "Python"],
    featuredImage: "https://picsum.photos/800/400?random=20",
    content: `
# Interactive Dashboards with Plotly Dash

Dash turns your Python analysis into a shareable web app — no JavaScript required.

## App Structure

\`\`\`python
from dash import Dash, dcc, html, Input, Output
import plotly.express as px
import pandas as pd

app = Dash(__name__)
df = px.data.gapminder()

app.layout = html.Div([
    html.H1("Global Development Dashboard"),
    dcc.Dropdown(
        id="continent-filter",
        options=[{"label": c, "value": c} for c in df.continent.unique()],
        value="Asia",
        clearable=False
    ),
    dcc.Graph(id="scatter-plot"),
    dcc.Graph(id="time-series"),
])
\`\`\`

## Callbacks for Interactivity

\`\`\`python
@app.callback(
    Output("scatter-plot", "figure"),
    Output("time-series", "figure"),
    Input("continent-filter", "value")
)
def update_charts(continent):
    filtered = df[df.continent == continent]

    scatter = px.scatter(
        filtered[filtered.year == 2007],
        x="gdpPercap", y="lifeExp",
        size="pop", hover_name="country",
        log_x=True, title=f"{continent}: GDP vs Life Expectancy"
    )

    ts = px.line(
        filtered.groupby("year")["lifeExp"].mean().reset_index(),
        x="year", y="lifeExp",
        title=f"{continent}: Average Life Expectancy Over Time"
    )

    return scatter, ts

if __name__ == "__main__":
    app.run(debug=True)
\`\`\`
    `
  },
  {
    id: "16",
    title: "Building Tableau Story Points & Dashboard Actions",
    slug: "tableau-story-points-dashboard-actions",
    category: "Tableau",
    description: "Design compelling data stories in Tableau using story points, filter actions, and URL actions for executive dashboards.",
    readingTime: "10 min read",
    publishDate: "Nov 15, 2024",
    tags: ["Tableau", "Dashboard", "Storytelling"],
    featuredImage: "https://picsum.photos/800/400?random=16",
    content: `
# Tableau Story Points & Dashboard Actions

Story Points let you present a guided narrative through your data.

## Setting Up Dashboard Filter Actions

\`\`\`tableau
Dashboard > Actions > Add Action > Filter
Source: Sheet1
Target: Sheet2, Sheet3
Run action on: Select
Clearing the selection: Show all values
\`\`\`

## URL Action for Drill-Through

\`\`\`tableau
Dashboard > Actions > Add Action > URL
URL: https://your-app.com/details?id=<[Order ID]>
\`\`\`

## Story Point Structure

Point 1: Executive KPI Overview
  → Highlight cards: Revenue, Units, NPS
Point 2: Regional Breakdown
  → Map + bar chart with filter action
Point 3: Trend Analysis
  → Line chart with forecast + annotation
Point 4: Anomaly Deep Dive
  → Scatter plot with reference lines
    `
  }
];
