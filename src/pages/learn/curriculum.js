// Content carried over from the previous site (src/App.jsx). Edit the words here.
export default {
  title: "Data Engineering Curriculum",
  subtitle: "From Zero to Hired Data Engineer",
  phases: [
    {
      id: 1,
      name: "The Foundation",
      subtitle: "Data Literacy",
      goal: "Understand the ecosystem before touching code",
      levels: [
        {
          id: "1.1",
          name: "The Data Lifecycle",
          concept: "How data moves through systems: Generation → Ingestion → Storage → Processing → Consumption. Understanding this flow is fundamental to designing any data system.",
          whyItMatters: "Every data engineering decision you make will be about optimizing one of these stages. Know the lifecycle, and you'll always know where you are in the bigger picture.",
          analogy: "Think of data like water in a city: it's collected (Generation), piped in (Ingestion), stored in tanks (Storage), treated/filtered (Processing), and delivered to homes (Consumption).",
          references: [
            { title: "Data Engineering vs Data Science (Medium)", url: "https://medium.com/@rchang/a-beginners-guide-to-data-engineering-part-i-4227c5c457d7" }
          ],
          bossFight: {
            name: "Napkin Architecture",
            description: "Draw a diagram of how you think Spotify recommends songs to users.",
            input: "Your napkin, whiteboard, or any drawing tool",
            expectedOutput: "A diagram showing: User actions → Data collection → Storage → Processing/ML → Recommendations displayed"
          }
        },
        {
          id: "1.2",
          name: "OLTP vs. OLAP",
          concept: "Transactional databases (OLTP) power app backends with fast, simple operations. Analytical warehouses (OLAP) enable deep reporting on historical data.",
          whyItMatters: "Choosing the wrong database type is one of the most expensive mistakes in data engineering. OLTP for your analytics? Slow queries. OLAP for your app? Slow writes.",
          analogy: "OLTP is a cash register — fast, handles one transaction at a time, optimized for speed. OLAP is a library archive — slower to search, but can answer complex questions across millions of records.",
          references: [
            { title: "AWS: OLTP vs OLAP", url: "https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/" }
          ],
          microTask: {
            name: "Database Detective",
            description: "List 3 examples each of systems that should use OLTP vs OLAP.",
            input: "Think about apps you use daily",
            expectedOutput: "OLTP: Banking app, E-commerce checkout, User login system. OLAP: Sales dashboard, Customer analytics, Financial reporting."
          }
        },
        {
          id: "1.3",
          week: 4,
          name: "Data Modeling Basics",
          concept: "Normalization reduces data redundancy (good for writes). Denormalization increases redundancy for faster reads (good for analytics).",
          whyItMatters: "Your data model determines query performance, storage costs, and how easy it is to maintain your system. Get it wrong, and you'll be refactoring for months.",
          analogy: "Normalization is like organizing a library with a single copy of each book and a card catalog. Denormalization is like putting copies of popular books in every section — uses more space but faster to find.",
          references: [
            { title: "Splunk: Normalization vs Denormalization", url: "https://www.splunk.com/en_us/blog/learn/data-normalization.html" }
          ],
          microTask: {
            name: "Schema Sketcher",
            description: "Design a normalized schema for an e-commerce product catalog, then denormalize it for a product search feature.",
            input: "Products have: name, price, category, brand, reviews",
            expectedOutput: "Normalized: Products, Categories, Brands, Reviews tables with foreign keys. Denormalized: Single products_search table with embedded category_name, brand_name, avg_rating."
          }
        }
      ]
    },
    {
      id: 2,
      name: "The Toolkit",
      subtitle: "SQL & Python",
      goal: "Master the tools of the trade",
      levels: [
        {
          id: "2.1",
          week: 1,
          name: "SQL (The King)",
          concept: "SQL is the universal language of data. Master SELECT, FROM, WHERE, GROUP BY, JOINs, and Window Functions — these cover most real-world data work.",
          whyItMatters: "Every data tool speaks SQL. Spark? SQL. BigQuery? SQL. dbt? SQL. If you master SQL, you can work with almost any data platform on Earth.",
          analogy: "SQL is like English for data — it's the lingua franca. Learn it once, use it everywhere.",
          references: [
            { title: "Mode Analytics SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
            { title: "ThoughtSpot SQL Guide", url: "https://www.thoughtspot.com/data-trends/data-modeling/sql-commands-cheat-sheet" }
          ],
          codeExample: {
            language: "sql",
            code: `-- Window Functions: Running total of sales
SELECT
  order_date,
  product_id,
  amount,
  SUM(amount) OVER (
      PARTITION BY product_id
      ORDER BY order_date
  ) as running_total
FROM sales
WHERE order_date >= '2024-01-01';`
          },
          bossFight: {
            name: "The Detective",
            description: "Given a CSV of messy sales data, find the top 3 items sold on Tuesdays using only SQL.",
            input: "sales.csv with columns: order_id, product_name, quantity, order_date, price",
            expectedOutput: "A query returning product_name and total_quantity for top 3 products sold on Tuesdays, ordered by quantity descending."
          }
        },
        {
          id: "2.2",
          week: 2,
          name: "Python for Data",
          concept: "Python + Pandas is the Swiss Army knife of data engineering. Learn DataFrames, reading CSV/JSON, and making API requests.",
          whyItMatters: "Python is the glue that connects everything in data engineering. From quick scripts to production pipelines, Python is everywhere.",
          analogy: "If SQL is for talking to databases, Python is for talking to everything else — APIs, files, cloud services, ML models.",
          references: [
            { title: "Pandas Official Getting Started", url: "https://pandas.pydata.org/docs/getting_started/index.html" }
          ],
          codeExample: {
            language: "python",
            code: `import pandas as pd
import requests

# Fetch weather data from API
response = requests.get(
  "https://api.open-meteo.com/v1/forecast",
  params={"latitude": 40.71, "longitude": -74.01, "current_weather": True}
)
weather = response.json()

# Convert to DataFrame and save
df = pd.DataFrame([weather["current_weather"]])
df.to_json("weather_data.json", orient="records")`
          },
          microTask: {
            name: "Weather Fetcher",
            description: "Write a Python script to fetch weather data from OpenMeteo API and save it to a JSON file.",
            input: "OpenMeteo API: https://api.open-meteo.com/v1/forecast",
            expectedOutput: "A weather_data.json file containing current weather for your city."
          }
        }
      ]
    },
    {
      id: 3,
      name: "The Pipeline",
      subtitle: "Core Engineering",
      goal: "Move data automatically",
      levels: [
        {
          id: "3.1",
          week: 4,
          name: "Dimensional Modeling",
          concept: "Star Schema: Fact Tables store measurements (sales, clicks, events). Dimension Tables provide context (who, what, when, where).",
          whyItMatters: "Dimensional modeling is the foundation of every data warehouse. It's how you make data queryable by business users.",
          analogy: "Facts are the verbs (sold, clicked, shipped). Dimensions are the nouns (customer, product, date). Together they tell the complete story.",
          references: [
            { title: "Kimball Group Dimensional Modeling Techniques", url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/" },
            { title: "Holistics: Kimball in the Modern Stack", url: "https://www.holistics.io/blog/how-we-structure-our-data-team-at-holistics/" }
          ],
          codeExample: {
            language: "sql",
            code: `-- Star Schema Example
-- Fact Table: Records every sale event
CREATE TABLE fact_sales (
  sale_id BIGINT PRIMARY KEY,
  date_key INT REFERENCES dim_date(date_key),
  product_key INT REFERENCES dim_product(product_key),
  customer_key INT REFERENCES dim_customer(customer_key),
  quantity INT,
  amount DECIMAL(10,2)
);

-- Dimension Table: Product details
CREATE TABLE dim_product (
  product_key INT PRIMARY KEY,
  product_name VARCHAR(255),
  category VARCHAR(100),
  brand VARCHAR(100)
);`
          },
          microTask: {
            name: "Schema Architect",
            description: "Design a star schema for an online streaming service (like Netflix).",
            input: "Track: what users watch, when, how long, on what device",
            expectedOutput: "fact_viewing with dimension tables: dim_user, dim_content, dim_date, dim_device"
          }
        },
        {
          id: "3.2",
          name: "Orchestration (Airflow)",
          concept: "Airflow manages dependencies between tasks using DAGs (Directed Acyclic Graphs). It ensures tasks run in the right order, handles failures, and provides visibility.",
          whyItMatters: "Production data pipelines have dozens of steps that must run in sequence. Airflow is the industry standard for orchestrating this complexity.",
          analogy: "Airflow is like a conductor for an orchestra — it doesn't play instruments, but it ensures everyone plays at the right time in the right order.",
          references: [
            { title: "Official Apache Airflow Tutorial", url: "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html" }
          ],
          codeExample: {
            language: "python",
            code: `from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime

def extract_data():
  # Fetch data from API
  pass

def transform_data():
  # Clean and transform
  pass

def load_data():
  # Load to warehouse
  pass

with DAG('daily_etl', start_date=datetime(2024, 1, 1), schedule='@daily') as dag:
  extract = PythonOperator(task_id='extract', python_callable=extract_data)
  transform = PythonOperator(task_id='transform', python_callable=transform_data)
  load = PythonOperator(task_id='load', python_callable=load_data)

  extract >> transform >> load  # Define dependencies`
          },
          bossFight: {
            name: "The Daily Report",
            description: "Build an Airflow DAG that runs every morning, pulls weather data from the API you built in Phase 2, and saves it to a database.",
            input: "Your Python weather script from Level 2.2",
            expectedOutput: "A working DAG with extract → transform → load tasks that runs on a schedule."
          }
        },
        {
          id: "3.3",
          name: "Containerization (Docker)",
          concept: "Docker packages your code with all its dependencies into containers. This solves 'it works on my machine' forever.",
          whyItMatters: "Every modern data tool runs in containers. Kubernetes, cloud deployments, local development — Docker is the universal packaging format.",
          analogy: "Docker is like shipping containers for code. Just as shipping containers standardized global trade, Docker standardized software deployment.",
          references: [
            { title: "Towards Data Science: Docker for Data Science", url: "https://towardsdatascience.com/docker-for-data-science-a-step-by-step-guide-1e5f7f3d8a5f/" }
          ],
          codeExample: {
            language: "dockerfile",
            code: `# Dockerfile for Python data pipeline
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Run the pipeline
CMD ["python", "weather_pipeline.py"]`
          },
          microTask: {
            name: "Container Builder",
            description: "Containerize the Python weather script from Level 2.2.",
            input: "Your weather_fetcher.py script",
            expectedOutput: "A Dockerfile and working container that can be run with 'docker run weather-fetcher'"
          }
        }
      ]
    },
    {
      id: 4,
      name: "Scale & Cloud",
      subtitle: "The Pro Level",
      goal: "Move from laptop to cloud infrastructure",
      levels: [
        {
          id: "4.1",
          week: 5,
          name: "Big Data Processing (Spark)",
          concept: "Apache Spark enables distributed computing when your data doesn't fit in RAM. It splits work across a cluster of machines.",
          whyItMatters: "When you graduate from gigabytes to terabytes, Pandas won't cut it. Spark is how you process massive datasets in production.",
          analogy: "Pandas is one person doing dishes. Spark is an assembly line of workers — each handles a portion, and the work gets done much faster.",
          references: [
            { title: "PySpark Official Quickstart", url: "https://spark.apache.org/docs/latest/api/python/getting_started/index.html" }
          ],
          codeExample: {
            language: "python",
            code: `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg, count

# Initialize Spark
spark = SparkSession.builder.appName("SalesAnalytics").getOrCreate()

# Read data (distributed across cluster)
df = spark.read.parquet("s3://data-lake/sales/")

# Transformations (executed in parallel)
result = df.filter(col("year") == 2024) \\
  .groupBy("product_category") \\
  .agg(
      count("*").alias("total_orders"),
      avg("amount").alias("avg_order_value")
  )

result.write.parquet("s3://warehouse/category_metrics/")`
          },
          microTask: {
            name: "Spark vs Pandas",
            description: "Rewrite a Pandas aggregation script in PySpark. Compare the API differences.",
            input: "A simple Pandas groupby operation",
            expectedOutput: "Equivalent PySpark code with notes on syntax differences."
          }
        },
        {
          id: "4.2",
          name: "Infrastructure as Code (Terraform)",
          concept: "Terraform manages cloud resources via code files (.tf). Instead of clicking in AWS console, you declare what you want and Terraform creates it.",
          whyItMatters: "Manual cloud setup doesn't scale and can't be version controlled. Terraform makes infrastructure reproducible, reviewable, and automated.",
          analogy: "Terraform is like a recipe for your cloud kitchen. Instead of remembering how to set things up, you write it down once and can recreate it perfectly every time.",
          references: [
            { title: "HashiCorp: Terraform AWS Getting Started", url: "https://developer.hashicorp.com/terraform/tutorials/aws-get-started" }
          ],
          codeExample: {
            language: "hcl",
            code: `# main.tf - Create an S3 bucket for data lake
terraform {
required_providers {
  aws = {
    source  = "hashicorp/aws"
    version = "~> 5.0"
  }
}
}

provider "aws" {
region = "us-east-1"
}

resource "aws_s3_bucket" "data_lake" {
bucket = "my-company-data-lake"

tags = {
  Environment = "production"
  Team        = "data-engineering"
}
}`
          },
          microTask: {
            name: "Infrastructure Starter",
            description: "Write a Terraform script to create one AWS S3 bucket for your data lake.",
            input: "AWS account (free tier works)",
            expectedOutput: "A main.tf file that successfully creates an S3 bucket when you run 'terraform apply'"
          }
        },
        {
          id: "4.3",
          name: "The Transformation Layer (dbt)",
          concept: "dbt brings software engineering best practices to SQL: version control, testing, documentation, and modularity for your transformations.",
          whyItMatters: "Raw data is messy. dbt is how modern teams transform raw data into clean, tested, documented tables that business users can trust.",
          analogy: "If your data warehouse is a kitchen, dbt is your recipe book — tested recipes (models) that turn raw ingredients (source data) into dishes (analytics tables).",
          references: [
            { title: "dbt Labs: Getting Started", url: "https://docs.getdbt.com/docs/introduction" }
          ],
          codeExample: {
            language: "sql",
            code: `-- models/marts/dim_customers.sql
{{ config(materialized='table') }}

WITH source_customers AS (
  SELECT * FROM {{ ref('stg_customers') }}
),

enriched AS (
  SELECT
      customer_id,
      first_name,
      last_name,
      email,
      created_at,
      -- Add derived columns
      DATEDIFF(day, created_at, CURRENT_DATE) as days_since_signup,
      CASE
          WHEN total_orders > 10 THEN 'power_user'
          WHEN total_orders > 0 THEN 'active'
          ELSE 'new'
      END as customer_segment
  FROM source_customers
)

SELECT * FROM enriched`
          },
          bossFight: {
            name: "dbt Project Setup",
            description: "Initialize a dbt project and create your first model that transforms raw user data into a clean dim_users table.",
            input: "A raw_users table with messy data",
            expectedOutput: "A dbt project with staging and marts layers, plus a working dim_users model with tests."
          }
        }
      ]
    },
    {
      id: 5,
      name: "The Frontier",
      subtitle: "Advanced Trends 2026",
      goal: "Niche specialization and modern best practices",
      levels: [
        {
          id: "5.1",
          week: 4,
          name: "Data Contracts",
          concept: "Data Contracts treat data like an API with strict schema enforcement. Producers and consumers agree on the format, and breaking changes require coordination.",
          whyItMatters: "In large organizations, upstream changes break downstream pipelines constantly. Data contracts prevent this chaos by formalizing agreements between teams.",
          analogy: "Data contracts are like API documentation — they define what data looks like, what's required, and what's optional. Break the contract, break the build.",
          references: [
            { title: "Atlan: Data Contracts Explained", url: "https://atlan.com/data-contracts/" },
            { title: "DataContract.com (Open Standard)", url: "https://datacontract.com/" }
          ],
          codeExample: {
            language: "yaml",
            code: `# datacontract.yaml
dataContractSpecification: 0.9.3
id: orders-contract
info:
title: Orders Data Contract
version: 1.0.0
owner: data-platform-team

models:
orders:
  type: table
  fields:
    order_id:
      type: string
      required: true
      primaryKey: true
    customer_id:
      type: string
      required: true
    amount:
      type: decimal
      required: true
    created_at:
      type: timestamp
      required: true

quality:
- type: sql
  query: SELECT COUNT(*) FROM orders WHERE amount < 0
  mustBe: 0`
          },
          microTask: {
            name: "Contract Writer",
            description: "Write a data contract for an events table that tracks user clicks on a website.",
            input: "Events should include: event_id, user_id, event_type, page_url, timestamp",
            expectedOutput: "A YAML data contract with field definitions and at least one quality check."
          }
        },
        {
          id: "5.2",
          week: 7,
          name: "Streaming (Kafka)",
          concept: "Apache Kafka enables real-time event processing. Instead of batch processing data hourly, you process it as it arrives — milliseconds after it happens.",
          whyItMatters: "Modern users expect real-time: live notifications, instant recommendations, fraud detection in milliseconds. Kafka makes this possible at scale.",
          analogy: "Batch processing is like mail delivery — you get all your letters once a day. Kafka is like a text message — you get it the instant it's sent.",
          references: [
            { title: "Confluent: Apache Kafka Introduction", url: "https://developer.confluent.io/what-is-apache-kafka/" }
          ],
          codeExample: {
            language: "python",
            code: `from kafka import KafkaConsumer, KafkaProducer
import json

# Producer: Send events to Kafka
producer = KafkaProducer(
  bootstrap_servers=['localhost:9092'],
  value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

event = {
  'user_id': 'user_123',
  'action': 'page_view',
  'page': '/products/shoes',
  'timestamp': '2024-01-15T10:30:00Z'
}
producer.send('user-events', value=event)

# Consumer: Process events in real-time
consumer = KafkaConsumer(
  'user-events',
  bootstrap_servers=['localhost:9092'],
  value_deserializer=lambda m: json.loads(m.decode('utf-8'))
)

for message in consumer:
  event = message.value
  print(f"Processing: {event['action']} by {event['user_id']}")`
          },
          bossFight: {
            name: "Real-Time Pipeline",
            description: "Build a Kafka producer that sends simulated user events, and a consumer that aggregates them into a 'users online' counter.",
            input: "Kafka running locally (use Docker)",
            expectedOutput: "A working producer sending events and a consumer printing real-time counts."
          }
        }
      ]
    }
  ]
};
