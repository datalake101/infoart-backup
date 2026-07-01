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

Linear regression is the foundation of statistical modeling. In this tutorial, we will explore how to build a model, visualize the results, and interpret the coefficients.

## Loading the Data

First, we need to load the necessary libraries and our dataset.

\`\`\`R
library(ggplot2)
library(dplyr)

# Load the mtcars dataset
data(mtcars)
head(mtcars)
\`\`\`

## Building the Model

We will predict miles per gallon (\`mpg\`) based on the weight of the car (\`wt\`).

\`\`\`R
# Fit linear model
model <- lm(mpg ~ wt, data = mtcars)

# Summary of the model
summary(model)
\`\`\`

## Visualizing with ggplot2

A good data scientist always visualizes their data.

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

Pandas is the workhorse of data science in Python. Let's look at some essential operations.

## Basic Operations

\`\`\`python
import pandas as pd
import numpy as np

# Create a sample dataframe
df = pd.DataFrame({
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, np.nan, 35, 40],
    'Salary': [50000, 60000, 75000, np.nan]
})

print(df.head())
\`\`\`

## Handling Missing Values

Handling missing data is crucial for clean models.

\`\`\`python
# Fill missing age with median
df['Age'] = df['Age'].fillna(df['Age'].median())

# Drop rows with missing salary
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
* Load the dataset
use http://www.stata-press.com/data/r13/nlswork, clear

* Declare panel data structure
xtset idcode year
\`\`\`

## Fixed Effects Model

\`\`\`stata
* Run fixed effects regression
xtreg ln_wage age ttl_exp tenure, fe

* Store estimates
estimates store fixed
\`\`\`
    `
  },
  {
    id: "4",
    title: "Big Data Processing with Scala & Spark",
    slug: "big-data-processing-scala-spark",
    category: "Scala",
    description: "Scale your data pipelines using Apache Spark and Scala DataFrames.",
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

// Group by category and sum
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
    description: "A practical introduction to ARIMA models and time series analysis in R.",
    readingTime: "11 min read",
    publishDate: "Apr 05, 2024",
    tags: ["Time Series", "ARIMA", "Forecasting"],
    featuredImage: "https://picsum.photos/800/400?random=6",
    content: `
# Time Series with R

Forecasting future values is a key skill. Let's use the \`forecast\` package.

## Fitting an ARIMA Model

\`\`\`R
library(forecast)

# Fit auto.arima
fit <- auto.arima(AirPassengers)

# Forecast next 12 periods
predicted <- forecast(fit, h=12)

# Plot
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
    description: "Model time-to-event data using Cox proportional hazards models.",
    readingTime: "16 min read",
    publishDate: "May 14, 2024",
    tags: ["Survival Analysis", "Cox Model"],
    featuredImage: "https://picsum.photos/800/400?random=7",
    content: `
# Survival Analysis

Understanding time-to-event data.

## Cox Proportional Hazards

\`\`\`stata
* Declare survival data
stset time, failure(died)

* Run Cox model
stcox age treatment_group

* Plot survival curve
sts graph, by(treatment_group)
\`\`\`
    `
  },
  {
    id: "8",
    title: "Streaming Data with Spark Structured Streaming",
    slug: "streaming-data-spark",
    category: "Scala",
    description: "Process real-time data streams using Spark Structured Streaming and Kafka.",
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
  }
];
