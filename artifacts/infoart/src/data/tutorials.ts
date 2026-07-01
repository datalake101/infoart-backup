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

First, load the necessary libraries and our dataset.

\`\`\`R
library(ggplot2)
library(dplyr)

data(mtcars)
head(mtcars)
\`\`\`

## Building the Model

We predict miles per gallon (mpg) based on car weight (wt).

\`\`\`R
model <- lm(mpg ~ wt, data = mtcars)
summary(model)
\`\`\`

## Visualizing with ggplot2

\`\`\`R
ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point(color = "#38c8b8", size = 3) +
  geom_smooth(method = "lm", color = "#7c6cfc", se = TRUE) +
  theme_minimal() +
  labs(title = "Effect of Car Weight on MPG",
       x = "Weight (1000 lbs)",
       y = "Miles Per Gallon")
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

Pandas is the workhorse of data science in Python. Let's explore essential operations.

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

Apache Spark provides an incredibly fast engine for large-scale data processing.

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
val df = spark.read
  .option("header", "true")
  .csv("s3://data-bucket/transactions.csv")

val aggregated = df.groupBy("category")
  .sum("amount")
  .orderBy($"sum(amount)".desc)

aggregated.show()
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
from sklearn.ensemble import RandomForestClassifier

numeric_features = ['age', 'income']
numeric_transformer = Pipeline(steps=[
    ('imputer', SimpleImputer(strategy='median')),
    ('scaler', StandardScaler())
])

categorical_features = ['city', 'education']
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

Forecasting future values is a key skill. Let's use the forecast package.

## Fitting an ARIMA Model

\`\`\`R
library(forecast)

fit <- auto.arima(AirPassengers)
predicted <- forecast(fit, h=12)

autoplot(predicted) +
  labs(title="Air Passengers Forecast", x="Year", y="Passengers") +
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
# Survival Analysis

Understanding time-to-event data.

## Cox Proportional Hazards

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

Real-time processing is essential for modern applications.

## Reading from Kafka

\`\`\`scala
val df = spark
  .readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "host1:port1,host2:port2")
  .option("subscribe", "topic1")
  .load()

df.selectExpr("CAST(key AS STRING)", "CAST(value AS STRING)")
  .writeStream
  .format("console")
  .start()
  .awaitTermination()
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
    tags: ["NLP", "Transformers", "BERT", "HuggingFace"],
    featuredImage: "https://picsum.photos/800/400?random=9",
    content: `
# NLP with Transformers

HuggingFace has made state-of-the-art NLP accessible to everyone.

## Sentiment Analysis in 5 Lines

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

## Fine-Tuning BERT for Text Classification

\`\`\`python
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from torch.optim import AdamW
import torch

model_name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2)

inputs = tokenizer("Hello, my dog is cute", return_tensors="pt")
outputs = model(**inputs)
logits = outputs.logits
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

Window functions are among the most powerful tools in an analyst's SQL toolkit.

## Running Totals with SUM OVER

\`\`\`sql
SELECT
  order_date,
  revenue,
  SUM(revenue) OVER (
    ORDER BY order_date
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total
FROM orders;
\`\`\`

## Ranking with RANK and DENSE_RANK

\`\`\`sql
SELECT
  employee_id,
  department,
  salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank,
  DENSE_RANK() OVER (ORDER BY salary DESC) AS global_rank
FROM employees;
\`\`\`

## LAG and LEAD for Period-over-Period Analysis

\`\`\`sql
SELECT
  month,
  revenue,
  LAG(revenue, 1) OVER (ORDER BY month) AS prev_month_revenue,
  ROUND(100.0 * (revenue - LAG(revenue,1) OVER (ORDER BY month))
        / NULLIF(LAG(revenue,1) OVER (ORDER BY month), 0), 2) AS pct_change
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

Plotly Express makes beautiful interactive charts trivially easy.

## Animated Scatter Plot

\`\`\`python
import plotly.express as px

df = px.data.gapminder()

fig = px.scatter(
    df, x="gdpPercap", y="lifeExp",
    animation_frame="year", animation_group="country",
    size="pop", color="continent", hover_name="country",
    log_x=True, size_max=55,
    range_x=[100, 100000], range_y=[25, 90],
    title="GDP vs Life Expectancy (1952-2007)"
)
fig.show()
\`\`\`

## Faceted Bar Chart

\`\`\`python
fig = px.bar(
    df[df.year == 2007],
    x="country", y="gdpPercap",
    color="continent",
    facet_col="continent",
    title="GDP Per Capita by Country (2007)"
)
fig.update_xaxes(showticklabels=False)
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
    tags: ["SQL", "Quantitative", "Finance", "Analytics"],
    featuredImage: "https://picsum.photos/800/400?random=12",
    content: `
# SQL for Quantitative Analysis

SQL isn't just for reports. It powers quantitative workflows at scale.

## Daily Returns Calculation

\`\`\`sql
WITH prices AS (
  SELECT
    ticker,
    date,
    close_price,
    LAG(close_price) OVER (PARTITION BY ticker ORDER BY date) AS prev_close
  FROM stock_prices
)
SELECT
  ticker,
  date,
  close_price,
  ROUND((close_price - prev_close) / NULLIF(prev_close, 0), 6) AS daily_return
FROM prices
WHERE prev_close IS NOT NULL;
\`\`\`

## Rolling Volatility (30-day)

\`\`\`sql
WITH returns AS (
  SELECT ticker, date,
    (close_price - LAG(close_price) OVER (PARTITION BY ticker ORDER BY date))
      / NULLIF(LAG(close_price) OVER (PARTITION BY ticker ORDER BY date), 0) AS ret
  FROM stock_prices
)
SELECT
  ticker, date,
  STDDEV(ret) OVER (
    PARTITION BY ticker
    ORDER BY date
    ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
  ) * SQRT(252) AS annualized_vol
FROM returns;
\`\`\`
    `
  }
];
