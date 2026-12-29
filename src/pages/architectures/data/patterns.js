// The four processing patterns, carried over from the old site. Scenarios are made-up teaching examples.
export const PATTERNS = {
  "batch": {
    "name": "Batch architecture",
    "level": "Beginner",
    "tagline": "Traditional ETL processing",
    "intro": "Batch Architecture is the foundational pattern for data warehousing and analytics, processing data in discrete, scheduled jobs rather than continuously. Data is extracted from source systems, transformed through ETL (Extract, Transform, Load) or ELT pipelines, and loaded into a data warehouse optimized for analytical queries. This architecture excels at complex transformations, aggregations, and joins that would be difficult or expensive in real-time. The trade-off is latency—data freshness is limited by batch frequency (hourly, daily, or weekly).",
    "detail": "Batch Architecture follows the classic data warehouse paradigm: source systems generate operational data, which is periodically extracted and staged in a data lake or staging area. ETL pipelines transform raw data into analytical models (often using dimensional modeling with fact and dimension tables), applying business rules, data quality checks, and aggregations. The transformed data lands in a data warehouse optimized for OLAP (Online Analytical Processing) queries. Orchestration tools like Airflow schedule and monitor these pipelines, handling dependencies, retries, and alerting. Modern implementations often use ELT (Extract, Load, Transform) where raw data is loaded first and transformed within the warehouse using tools like dbt. Despite its simplicity, batch processing remains dominant for business intelligence, regulatory reporting, and scenarios where data freshness measured in hours or days is acceptable.",
    "scenario": {
      "title": "Retail chain analytics",
      "text": "A national retail chain with thousands of stores runs nightly batch processes to consolidate sales data. Point-of-sale systems upload daily transaction logs to a central data lake. Overnight ETL pipelines clean, transform, and aggregate data - calculating store performance metrics, regional sales trends, and inventory turnover rates. The data warehouse powers morning executive dashboards and enables business analysts to create custom reports for merchandising decisions and quarterly forecasting.",
      "parts": [
        {
          "name": "Source Systems",
          "metric": "Nightly extracts from thousands of store POS systems and inventory databases"
        },
        {
          "name": "Data Lake",
          "metric": "Raw transaction logs, product catalogs, and customer loyalty program data"
        },
        {
          "name": "ETL Pipeline",
          "metric": "Airflow DAGs running hourly/daily to transform and aggregate sales metrics"
        },
        {
          "name": "Data Warehouse",
          "metric": "Snowflake storing historical sales, products, and customer dimensions"
        },
        {
          "name": "BI Tools",
          "metric": "Tableau dashboards for executives, managers, and business analysts"
        }
      ]
    },
    "useCases": [
      "Business intelligence and reporting",
      "Data warehouse consolidation",
      "Historical trend analysis",
      "Regulatory compliance reporting"
    ],
    "strengths": [
      "Well-established patterns and tools",
      "Excellent for complex transformations",
      "Optimized for analytical queries",
      "Strong consistency guarantees"
    ],
    "costs": [
      "High latency for fresh data",
      "Resource-intensive batch jobs",
      "Scheduling complexity",
      "Limited real-time capabilities"
    ],
    "resources": [
      {
        "title": "GitHub: Awesome Apache Spark (Curated Learning Resources)",
        "url": "https://github.com/awesome-spark/awesome-spark"
      },
      {
        "title": "Spark By Examples: Comprehensive Tutorials with Code",
        "url": "https://sparkbyexamples.com/"
      },
      {
        "title": "AWS: Batch Processing Gateway on EMR (Practical Example)",
        "url": "https://github.com/aws-samples/batch-processing-gateway-on-emr-on-eks"
      }
    ],
    "nodes": [
      {
        "id": "sources",
        "name": "Source Systems",
        "shape": "database",
        "details": "Operational databases and business systems.",
        "technologies": [
          "PostgreSQL",
          "MySQL",
          "Oracle"
        ],
        "at": [
          0,
          0
        ]
      },
      {
        "id": "data-lake",
        "name": "Data Lake",
        "shape": "cloud",
        "details": "Object storage for unstructured data.",
        "technologies": [
          "S3",
          "ADLS",
          "GCS"
        ],
        "at": [
          1,
          0
        ]
      },
      {
        "id": "etl",
        "name": "ETL Pipeline",
        "shape": "pipeline",
        "details": "Extract, transform, and load workflows.",
        "technologies": [
          "Airflow",
          "dbt",
          "Glue"
        ],
        "at": [
          2,
          0
        ]
      },
      {
        "id": "warehouse",
        "name": "Data Warehouse",
        "shape": "warehouse",
        "details": "Structured analytical database.",
        "technologies": [
          "Snowflake",
          "Redshift"
        ],
        "at": [
          3,
          0
        ]
      },
      {
        "id": "bi",
        "name": "BI Tools",
        "shape": "dashboard",
        "details": "Dashboards and reporting tools.",
        "technologies": [
          "Tableau",
          "Power BI",
          "Looker"
        ],
        "at": [
          4,
          0
        ]
      }
    ],
    "edges": [
      {
        "from": "sources",
        "to": "data-lake",
        "type": "batch"
      },
      {
        "from": "data-lake",
        "to": "etl",
        "type": "batch"
      },
      {
        "from": "etl",
        "to": "warehouse",
        "type": "batch"
      },
      {
        "from": "warehouse",
        "to": "bi",
        "type": "query"
      }
    ],
    "watch": [
      "Make a job safe to run twice. Overwrite the day, never add to it.",
      "Keep the raw files. They are the only way to fix last month."
    ]
  },
  "streaming": {
    "name": "Streaming architecture",
    "level": "Intermediate",
    "tagline": "Pure real-time processing",
    "intro": "Pure Streaming Architecture focuses exclusively on processing unbounded data streams in real-time, prioritizing minimal latency over historical completeness. Unlike Lambda which adds batch for accuracy or Kappa which adds replay for reprocessing, pure streaming treats data as ephemeral flows that must be processed immediately. This pattern excels when the value of data degrades rapidly with time—real-time alerting, fraud detection, live monitoring, and operational dashboards where \"good enough now\" beats \"perfect later.\"",
    "detail": "Pure Streaming Architecture embraces the philosophy that data is most valuable at the moment it's created. Events flow from producers through message brokers to stream processors and finally to sinks (databases, dashboards, or other services), with each stage designed for minimal latency. Stream processors use windowing (tumbling, sliding, session windows) to aggregate data over time periods, and stateful processing to maintain counters, aggregates, and complex event patterns. The architecture handles challenges like out-of-order events, late-arriving data, and backpressure when downstream systems can't keep up. While this simplicity enables sub-second latency, it sacrifices the ability to easily reprocess historical data or perform complex batch analytics.",
    "scenario": {
      "title": "Ride-sharing platform",
      "text": "A ride-sharing platform requires sub-second latency for matching riders with drivers. Mobile apps continuously emit location updates, ride requests, and driver availability events. Stream processors calculate real-time surge pricing based on supply-demand ratios, estimate arrival times using current traffic conditions, and detect anomalies like GPS spoofing. Results flow directly to live rider and driver apps with minimal delay, while operational metrics stream to monitoring dashboards.",
      "parts": [
        {
          "name": "Event Producers",
          "metric": "Mobile apps emitting GPS pings, ride requests, and trip status updates"
        },
        {
          "name": "Stream Broker",
          "metric": "Kafka handling location streams from millions of active drivers and riders"
        },
        {
          "name": "Stream Processor",
          "metric": "Kafka Streams calculating surge zones, ETAs, and driver-rider matching"
        },
        {
          "name": "Data Sinks",
          "metric": "Real-time updates pushed to mobile apps and operations dashboards via WebSockets"
        }
      ]
    },
    "useCases": [
      "Real-time monitoring systems",
      "Live dashboards and metrics",
      "Anomaly detection",
      "Log aggregation and analysis"
    ],
    "strengths": [
      "Minimal latency for data processing",
      "Simplified architecture",
      "Easy to scale horizontally",
      "Native support for event time processing"
    ],
    "costs": [
      "Limited historical data analysis",
      "State management complexity",
      "Requires careful backpressure handling",
      "Testing and debugging difficulty"
    ],
    "resources": [
      {
        "title": "Ververica: Stream Processing with Apache Flink Beginner Guide 2025",
        "url": "https://www.ververica.com/stream-processing-with-apache-flink-beginners-guide"
      },
      {
        "title": "DataCamp: Kafka Streams Tutorial for Real-Time Data Processing",
        "url": "https://www.datacamp.com/tutorial/kafka-streams-tutorial"
      },
      {
        "title": "InfoQ: Event-Driven Architecture (Free Resources)",
        "url": "https://www.infoq.com/eventdrivenarchitecture/"
      }
    ],
    "nodes": [
      {
        "id": "producers",
        "name": "Event Producers",
        "shape": "database",
        "details": "Microservices and IoT devices emitting events.",
        "technologies": [
          "Microservices",
          "IoT",
          "APIs"
        ],
        "at": [
          0,
          0
        ]
      },
      {
        "id": "broker",
        "name": "Stream Broker",
        "shape": "queue",
        "details": "Distributed log for event streaming.",
        "technologies": [
          "Kafka",
          "Pulsar"
        ],
        "at": [
          1,
          0
        ]
      },
      {
        "id": "processor",
        "name": "Stream Processor",
        "shape": "stream",
        "details": "Stateful stream processing with windowing.",
        "technologies": [
          "Flink",
          "Kafka Streams"
        ],
        "at": [
          2,
          0
        ]
      },
      {
        "id": "sink",
        "name": "Data Sinks",
        "shape": "warehouse",
        "details": "Materialized streaming results.",
        "technologies": [
          "ClickHouse",
          "S3"
        ],
        "at": [
          3,
          0
        ]
      }
    ],
    "edges": [
      {
        "from": "producers",
        "to": "broker",
        "type": "stream"
      },
      {
        "from": "broker",
        "to": "processor",
        "type": "stream"
      },
      {
        "from": "processor",
        "to": "sink",
        "type": "stream"
      }
    ],
    "watch": [
      "Count by the time the event happened, not the time it arrived.",
      "If readers are slower than writers, lag grows. Watch the lag first."
    ]
  },
  "kappa": {
    "name": "Kappa architecture",
    "level": "Intermediate",
    "tagline": "Stream-First simplicity",
    "intro": "Kappa Architecture, proposed by Jay Kreps (co-creator of Apache Kafka), simplifies Lambda by treating all data as a stream and using only stream processing. Instead of maintaining separate batch and speed layers, Kappa uses a replayable event log (like Kafka) as the source of truth. When logic changes or reprocessing is needed, you simply replay the log through updated stream processors. This \"stream-first\" approach reduces complexity while maintaining the ability to recompute historical views.",
    "detail": "Kappa Architecture recognizes that batch processing is essentially a special case of stream processing (a stream with a bounded start and end). By storing all raw events in a replayable, append-only log with configurable retention (potentially infinite), the architecture enables reprocessing historical data by simply replaying the log through stream processors. This eliminates the need to maintain two separate codebases for batch and stream processing. When you need to change your processing logic, deploy the new version and replay from the beginning of the log to rebuild your views. The simplicity comes with trade-offs: very long replay times for large datasets and potential challenges with complex analytical queries that are better suited for batch systems.",
    "scenario": {
      "title": "IoT Smart City Platform",
      "text": "A smart city platform collects sensor data from traffic lights, air quality monitors, and public transit vehicles. All events are stored in an infinite event log (Kafka) allowing the system to replay historical data when deploying new analytics algorithms. Stream processors continuously calculate traffic congestion patterns, pollution levels, and transit delays. Materialized views maintain pre-computed metrics that power real-time dashboards for city planners and public mobile apps.",
      "parts": [
        {
          "name": "Event Log",
          "metric": "Infinite Kafka topics storing years of sensor readings for replay and reprocessing"
        },
        {
          "name": "Stream Application",
          "metric": "Flink jobs processing GPS coordinates, temperature, and traffic flow data"
        },
        {
          "name": "Materialized Views",
          "metric": "Live dashboards showing current congestion, air quality index, and transit status"
        },
        {
          "name": "Query API",
          "metric": "REST endpoints serving city planners and citizen mobile applications"
        }
      ]
    },
    "useCases": [
      "Event-driven microservices",
      "Real-time data pipelines",
      "Stream analytics platforms",
      "IoT data processing"
    ],
    "strengths": [
      "Simpler architecture with single processing path",
      "Replayable event log for reprocessing",
      "Lower operational complexity",
      "True streaming-first approach"
    ],
    "costs": [
      "Requires infinite event log retention",
      "Reprocessing can be time-consuming",
      "Limited support for complex batch analytics",
      "State management complexity"
    ],
    "resources": [
      {
        "title": "Medium: Free Apache Kafka Resources for Beginners 2024",
        "url": "https://medium.com/confluent/7-more-free-awesome-apache-kafka-resources-for-beginners-2024-6f7581e9a613"
      },
      {
        "title": "RisingWave: Hands-On Tutorial for Apache Kafka Stream Processing",
        "url": "https://risingwave.com/blog/hands-on-tutorial-for-apache-kafka-stream-processing/"
      },
      {
        "title": "Official Apache Flink Documentation: Learn Flink",
        "url": "https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/"
      }
    ],
    "nodes": [
      {
        "id": "event-log",
        "name": "Event Log",
        "shape": "log",
        "details": "Append-only event log with infinite retention.",
        "technologies": [
          "Kafka",
          "Pulsar"
        ],
        "at": [
          0,
          0
        ]
      },
      {
        "id": "stream-app",
        "name": "Stream Application",
        "shape": "stream",
        "details": "Single processing layer for all time ranges.",
        "technologies": [
          "Flink",
          "ksqlDB"
        ],
        "at": [
          1,
          0
        ]
      },
      {
        "id": "materialized",
        "name": "Materialized Views",
        "shape": "warehouse",
        "details": "Continuously updated precomputed views.",
        "technologies": [
          "Materialize",
          "RisingWave"
        ],
        "at": [
          2,
          0
        ]
      },
      {
        "id": "api",
        "name": "Query API",
        "shape": "api",
        "details": "Real-time query interface.",
        "technologies": [
          "GraphQL",
          "REST"
        ],
        "at": [
          3,
          0
        ]
      }
    ],
    "edges": [
      {
        "from": "event-log",
        "to": "stream-app",
        "type": "stream"
      },
      {
        "from": "stream-app",
        "to": "materialized",
        "type": "stream"
      },
      {
        "from": "materialized",
        "to": "api",
        "type": "query"
      }
    ],
    "watch": [
      "Check how long the log keeps events before you rely on reading it again."
    ]
  },
  "lambda": {
    "name": "Lambda architecture",
    "level": "Advanced",
    "tagline": "Hybrid batch and stream processing",
    "intro": "Lambda Architecture, introduced by Nathan Marz (creator of Apache Storm), decomposes data processing into three distinct layers: a batch layer that recomputes complete views from the master dataset for accuracy, a speed layer that processes recent data in real-time for low latency, and a serving layer that merges both views to answer queries. This hybrid approach provides both accurate historical analysis and real-time responsiveness.",
    "detail": "Lambda Architecture solves the challenge of building robust, fault-tolerant data systems that need both real-time processing and accurate historical analysis. The batch layer processes the complete dataset periodically (typically nightly), producing accurate \"batch views\" that account for all data. The speed layer compensates for the batch layer's high latency by processing only recent data in real-time, producing \"real-time views.\" The serving layer indexes and exposes both views, merging them at query time to provide comprehensive, up-to-date results. This architecture is ideal when you need guaranteed accuracy (via batch recomputation) alongside real-time responsiveness.",
    "scenario": {
      "title": "E-commerce platform",
      "text": "A global e-commerce platform processes millions of customer interactions daily. User clickstreams, product views, purchases, and reviews flow continuously through data sources. The batch layer recalculates personalized product recommendations overnight using complete purchase history, while the speed layer updates trending products in real-time. The serving layer merges both views to show accurate historical trends alongside live flash sale metrics on customer dashboards.",
      "parts": [
        {
          "name": "Data Sources",
          "metric": "Customer clicks, purchases, reviews from web and mobile apps"
        },
        {
          "name": "Message Queue",
          "metric": "Kafka buffering millions of events during peak shopping hours"
        },
        {
          "name": "Batch Processing",
          "metric": "Nightly Spark jobs recalculating customer lifetime value and recommendations"
        },
        {
          "name": "Stream Processing",
          "metric": "Real-time fraud detection and trending product calculations"
        },
        {
          "name": "Data Warehouse",
          "metric": "Historical purchase patterns and product performance metrics"
        },
        {
          "name": "In-Memory Cache",
          "metric": "Hot product inventory and flash sale counters"
        },
        {
          "name": "API Gateway",
          "metric": "Serving personalized homepages and recommendation widgets"
        }
      ]
    },
    "useCases": [
      "Real-time analytics dashboards",
      "Fraud detection systems",
      "Recommendation engines",
      "Social media feeds"
    ],
    "strengths": [
      "Fault-tolerant through recomputation",
      "Handles both real-time and batch workloads",
      "Supports complex event processing",
      "Scalable architecture pattern"
    ],
    "costs": [
      "Complex to maintain two separate code paths",
      "Data synchronization between batch and speed layers",
      "Higher operational overhead",
      "Potential data inconsistencies during merging"
    ],
    "resources": [
      {
        "title": "Microsoft Learn: Big Data Architectures Guide",
        "url": "https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures"
      },
      {
        "title": "AWS Blog: Build Lambda Architecture for Batch and Real-time Analytics",
        "url": "https://aws.amazon.com/blogs/big-data/build-a-big-data-lambda-architecture-for-batch-and-real-time-analytics-using-amazon-redshift/"
      },
      {
        "title": "Confluent: Apache Flink Complete Introduction (Free Course)",
        "url": "https://developer.confluent.io/courses/apache-flink/intro/"
      }
    ],
    "nodes": [
      {
        "id": "source",
        "name": "Data Sources",
        "shape": "database",
        "details": "Operational databases, data lakes, and external APIs generating continuous data streams.",
        "technologies": [
          "PostgreSQL",
          "MongoDB",
          "S3",
          "APIs"
        ],
        "at": [
          0,
          0.5
        ]
      },
      {
        "id": "ingestion",
        "name": "Message Queue",
        "shape": "queue",
        "details": "Durable event log with partitioning, ordering, and replay capabilities.",
        "technologies": [
          "Kafka",
          "Kinesis",
          "Pulsar"
        ],
        "at": [
          1,
          0.5
        ]
      },
      {
        "id": "batch",
        "name": "Batch Layer",
        "shape": "cluster",
        "details": "Distributed processing of complete historical datasets with MapReduce.",
        "technologies": [
          "Spark",
          "Hadoop",
          "EMR"
        ],
        "at": [
          2,
          0
        ]
      },
      {
        "id": "batch-storage",
        "name": "Batch Views",
        "shape": "warehouse",
        "details": "Columnar OLAP database for analytical queries.",
        "technologies": [
          "Snowflake",
          "BigQuery",
          "ClickHouse"
        ],
        "at": [
          3,
          0
        ]
      },
      {
        "id": "speed",
        "name": "Speed Layer",
        "shape": "stream",
        "details": "Real-time stateful processing with windowing and aggregations.",
        "technologies": [
          "Flink",
          "Storm",
          "Kafka Streams"
        ],
        "at": [
          2,
          1
        ]
      },
      {
        "id": "speed-storage",
        "name": "Real-time Views",
        "shape": "cache",
        "details": "Low-latency key-value store for hot data.",
        "technologies": [
          "Redis",
          "Memcached"
        ],
        "at": [
          3,
          1
        ]
      },
      {
        "id": "serving",
        "name": "Serving Layer",
        "shape": "api",
        "details": "Unified API merging batch and real-time views.",
        "technologies": [
          "Druid",
          "GraphQL",
          "REST"
        ],
        "at": [
          4,
          0.5
        ]
      }
    ],
    "edges": [
      {
        "from": "source",
        "to": "ingestion",
        "type": "stream"
      },
      {
        "from": "ingestion",
        "to": "batch",
        "type": "batch"
      },
      {
        "from": "ingestion",
        "to": "speed",
        "type": "stream"
      },
      {
        "from": "batch",
        "to": "batch-storage",
        "type": "batch"
      },
      {
        "from": "speed",
        "to": "speed-storage",
        "type": "stream"
      },
      {
        "from": "batch-storage",
        "to": "serving",
        "type": "query"
      },
      {
        "from": "speed-storage",
        "to": "serving",
        "type": "query"
      }
    ],
    "watch": [
      "Ask first if one path is enough. Many teams start here and move to one."
    ]
  }
}
