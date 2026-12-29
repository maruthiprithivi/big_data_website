// Company case studies. Every entry in `figures` has a source and a date. `unsourced` keeps what the old site
// claimed without one: the page lists it as unchecked, never as fact. Sources were read on 29 December 2026.
export const COMPANIES = [
  {
    "id": "netflix",
    "company": "Netflix",
    "industry": "Streaming entertainment",
    "title": "Stream processing as a shared service",
    "pattern": "Streaming architecture",
    "pieces": [
      "Apache Kafka streams events from concurrent viewers",
      "Apache Spark runs batch jobs that train models on viewing history",
      "Apache Flink provides real-time stream processing for instant recommendation updates",
      "Amazon S3 serves as their data lake storing raw viewing events and processed datasets",
      "Apache Cassandra and Amazon DynamoDB provide low-latency serving for personalization APIs"
    ],
    "technologies": [
      "Kafka",
      "Spark",
      "Flink",
      "S3",
      "Cassandra",
      "Druid"
    ],
    "figures": [
      {
        "value": "700 billion",
        "label": "messages a day through Kafka",
        "asOf": "2016",
        "source": {
          "title": "InfoQ: Netflix Keystone real-time processing",
          "url": "https://www.infoq.com/news/2018/09/netflix-keystone-real-time-proc/"
        }
      }
    ],
    "unsourced": [
      {
        "value": "500B+",
        "label": "Events/Day"
      },
      {
        "value": "60+ PB",
        "label": "Storage"
      },
      {
        "value": "230M+",
        "label": "Users"
      },
      {
        "value": "190+",
        "label": "Countries"
      }
    ],
    "reading": [
      {
        "title": "Netflix Tech Blog: Evolution of the Netflix Data Pipeline",
        "url": "https://netflixtechblog.com/evolution-of-the-netflix-data-pipeline-da246ca36905"
      }
    ],
    "story": {
      "need": "Many teams wanted to process events as they happen, without each one running a cluster.",
      "did": "Built Keystone, a shared platform on Kafka and Flink. Teams describe a job and the platform runs it.",
      "copy": "When many teams need the same plumbing, make it a service.",
      "source": {
        "title": "Keystone real-time stream processing platform",
        "url": "https://netflixtechblog.com/keystone-real-time-stream-processing-platform-a3ee651812a"
      }
    }
  },
  {
    "id": "uber",
    "company": "Uber",
    "industry": "Transportation & logistics",
    "title": "Counting every advert click once",
    "pattern": "Streaming architecture",
    "pieces": [
      "Apache Kafka carries the messages, partitioned by place",
      "Apache Flink calculates surge prices as events arrive",
      "Apache Hive and Presto power batch analytics on historical trip data",
      "Custom-built H3 geospatial indexing system enables efficient location-based queries",
      "Apache Pinot serves real-time OLAP queries for operational dashboards"
    ],
    "technologies": [
      "Kafka",
      "Flink",
      "Spark",
      "Pinot",
      "Hive"
    ],
    "figures": [
      {
        "value": "Trillions",
        "label": "of Kafka messages a day",
        "asOf": "April 2022",
        "source": {
          "title": "Uber Engineering: Presto on Apache Kafka at Uber scale",
          "url": "https://www.uber.com/blog/presto-on-apache-kafka-at-uber-scale/"
        }
      }
    ],
    "unsourced": [
      {
        "value": "1T+",
        "label": "Messages/Day"
      },
      {
        "value": "1M+",
        "label": "GPS Pings/Sec"
      },
      {
        "value": "10,000+",
        "label": "Cities"
      },
      {
        "value": "<100ms",
        "label": "Latency"
      }
    ],
    "reading": [
      {
        "title": "Uber Engineering: AresDB - Real-time Analytics Engine",
        "url": "https://www.uber.com/blog/aresdb/"
      }
    ],
    "story": {
      "need": "Clicks on adverts decide who pays, so an event must not be lost or counted twice.",
      "did": "Joined Flink and Kafka transactions, and gave each result its own id so later systems can drop repeats.",
      "copy": "Give every record an id. It is the simplest way to survive a retry.",
      "source": {
        "title": "Real-time exactly-once ad event processing",
        "url": "https://www.uber.com/blog/real-time-exactly-once-ad-event-processing/"
      }
    }
  },
  {
    "id": "airbnb",
    "company": "Airbnb",
    "industry": "Travel & hospitality",
    "title": "One definition for each metric",
    "pattern": "Star schema",
    "pieces": [
      "Apache Airflow, first written at Airbnb, schedules the batch jobs for data and model training",
      "Apache Spark trains ranking models on historical booking and search data",
      "Apache Kafka streams real-time availability updates and booking events",
      "Apache Druid powers real-time analytics dashboards for hosts and internal teams",
      "Custom feature store provides consistent ML features across batch training and real-time inference"
    ],
    "technologies": [
      "Spark",
      "Airflow",
      "Kafka",
      "Druid",
      "Hive"
    ],
    "figures": [
      {
        "value": "9 million+",
        "label": "active listings",
        "asOf": "May 2026",
        "source": {
          "title": "Airbnb newsroom: About us",
          "url": "https://news.airbnb.com/about-us/"
        }
      },
      {
        "value": "220+",
        "label": "countries and regions with listings",
        "asOf": "May 2026",
        "source": {
          "title": "Airbnb newsroom: About us",
          "url": "https://news.airbnb.com/about-us/"
        }
      }
    ],
    "unsourced": [
      {
        "value": "7M+",
        "label": "Listings"
      },
      {
        "value": "25,000+",
        "label": "Daily Jobs"
      },
      {
        "value": "50+ PB",
        "label": "Data Warehouse"
      },
      {
        "value": "220+",
        "label": "Countries"
      }
    ],
    "reading": [
      {
        "title": "Airbnb Engineering: Airflow at Airbnb",
        "url": "https://medium.com/airbnb-engineering/airflow-a-workflow-management-platform-46318b977fd8"
      }
    ],
    "story": {
      "need": "Two teams could give two answers to the same question.",
      "did": "Built Minerva, where a metric is defined once and used everywhere. Airflow runs the jobs, with Hive and Spark doing the work.",
      "copy": "Agree what a number means before you make it fast.",
      "source": {
        "title": "How Airbnb achieved metric consistency at scale",
        "url": "https://medium.com/airbnb-engineering/how-airbnb-achieved-metric-consistency-at-scale-f23cc53dea70"
      }
    }
  },
  {
    "id": "meta",
    "company": "Meta (Facebook)",
    "industry": "Social media",
    "title": "A very large data warehouse",
    "subtitle": "Batch and interactive queries over one warehouse",
    "pattern": "Batch architecture and custom stream processing",
    "challenge": "Meta collects data from Facebook, Instagram, WhatsApp and Messenger and has to serve both live features and long-term analysis.",
    "solution": "Meta built much of its own infrastructure: Scuba for live analytics, Presto for interactive SQL and large Hadoop clusters for batch work.",
    "pieces": [
      "Scuba answers questions about live data quickly",
      "Presto enables interactive SQL queries across their entire data warehouse",
      "Apache Spark and MapReduce jobs do the batch work",
      "Prophet (open-sourced) handles time-series forecasting for capacity planning",
      "Custom data lake architecture with columnar storage for analytical efficiency"
    ],
    "learnings": [
      "At extreme scale, building custom tools often becomes necessary",
      "Data governance and privacy must be built into the architecture from day one",
      "Query optimization and caching dramatically impact costs at scale",
      "Separating storage and compute enables independent scaling"
    ],
    "technologies": [
      "Spark",
      "Presto",
      "Hive",
      "Kafka"
    ],
    "figures": [
      {
        "value": "300 PB+",
        "label": "of Hive data in the warehouse",
        "asOf": "April 2014",
        "source": {
          "title": "Engineering at Meta: Scaling the Facebook data warehouse to 300 PB",
          "url": "https://engineering.fb.com/2014/04/10/core-data/scaling-the-facebook-data-warehouse-to-300-pb/"
        }
      },
      {
        "value": "600 TB",
        "label": "of new data a day",
        "asOf": "April 2014",
        "source": {
          "title": "Engineering at Meta: Scaling the Facebook data warehouse to 300 PB",
          "url": "https://engineering.fb.com/2014/04/10/core-data/scaling-the-facebook-data-warehouse-to-300-pb/"
        }
      },
      {
        "value": "3.58 billion",
        "label": "people using its apps daily, on average",
        "asOf": "December 2025",
        "source": {
          "title": "Meta: fourth quarter and full year 2025 results",
          "url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx"
        }
      }
    ],
    "unsourced": [
      {
        "value": "1+ EB",
        "label": "Daily Data"
      },
      {
        "value": "1M+",
        "label": "Presto Queries/Day"
      },
      {
        "value": "3B+",
        "label": "Active Users"
      },
      {
        "value": "20+",
        "label": "Data Centers"
      }
    ],
    "reading": [
      {
        "title": "Meta Engineering: Scaling Data Infrastructure",
        "url": "https://engineering.fb.com/2014/10/21/core-infra/scaling-the-facebook-data-warehouse-to-300-pb/"
      },
      {
        "title": "Presto: SQL on Everything",
        "url": "https://prestodb.io/"
      }
    ]
  },
  {
    "id": "google",
    "company": "Google",
    "industry": "Technology",
    "title": "One model for batch and streams",
    "pattern": "Lambda architecture",
    "pieces": [
      "BigQuery provides serverless analytics with automatic scaling and SQL interface",
      "Cloud Dataflow (Apache Beam) unifies batch and stream processing semantics",
      "Cloud Pub/Sub handles real-time event ingestion at global scale",
      "Bigtable serves as high-throughput, low-latency storage for time-series data",
      "Spanner provides globally-distributed, strongly-consistent transactions"
    ],
    "technologies": [
      "BigQuery",
      "Dataflow",
      "Pub/Sub",
      "Bigtable",
      "Spanner"
    ],
    "figures": [],
    "unsourced": [
      {
        "value": "8.5B+",
        "label": "Search Queries/Day"
      },
      {
        "value": "1B+",
        "label": "YouTube Hours/Day"
      },
      {
        "value": "1.8B+",
        "label": "Gmail Users"
      },
      {
        "value": "30+",
        "label": "Data Centers"
      }
    ],
    "reading": [
      {
        "title": "Google Cloud: Dataflow Overview",
        "url": "https://cloud.google.com/dataflow/docs/concepts"
      }
    ],
    "story": {
      "need": "Data that never ends and arrives out of order still has to give useful answers.",
      "did": "Described one model for batch and streams, where you choose between being right, being fast and being cheap.",
      "copy": "You can't have all three. Say which one you gave up.",
      "source": {
        "title": "The Dataflow Model",
        "url": "https://research.google/pubs/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cost-in-massive-scale-unbounded-out-of-order-data-processing/"
      }
    }
  },
  {
    "id": "linkedin",
    "company": "LinkedIn",
    "industry": "Professional networking",
    "title": "One central log for every system",
    "pattern": "Kappa architecture",
    "pieces": [
      "Apache Kafka (created at LinkedIn) serves as the central nervous system for all data",
      "Apache Samza (created at LinkedIn) provides stateful stream processing",
      "Apache Pinot enables real-time OLAP analytics for member-facing features",
      "Hadoop clusters process batch analytics and ML model training",
      "Venice (created at LinkedIn) serves as a derived data serving platform"
    ],
    "technologies": [
      "Kafka",
      "Samza",
      "Pinot",
      "Spark",
      "Hadoop"
    ],
    "figures": [
      {
        "value": "7 trillion+",
        "label": "Kafka messages a day",
        "asOf": "October 2019",
        "source": {
          "title": "LinkedIn Engineering: Kafka at 7 trillion messages per day",
          "url": "https://engineering.linkedin.com/blog/2019/apache-kafka-trillion-messages"
        }
      },
      {
        "value": "100+",
        "label": "Kafka clusters",
        "asOf": "October 2019",
        "source": {
          "title": "LinkedIn Engineering: Kafka at 7 trillion messages per day",
          "url": "https://engineering.linkedin.com/blog/2019/apache-kafka-trillion-messages"
        }
      },
      {
        "value": "100,000+",
        "label": "topics",
        "asOf": "October 2019",
        "source": {
          "title": "LinkedIn Engineering: Kafka at 7 trillion messages per day",
          "url": "https://engineering.linkedin.com/blog/2019/apache-kafka-trillion-messages"
        }
      }
    ],
    "unsourced": [
      {
        "value": "7T+",
        "label": "Messages/Day"
      },
      {
        "value": "900M+",
        "label": "Members"
      },
      {
        "value": "100+",
        "label": "Kafka Clusters"
      },
      {
        "value": "100K+",
        "label": "Topics"
      }
    ],
    "since": {
      "text": "In June 2025 LinkedIn announced Northguard, a log store of its own that replaces Kafka there.",
      "source": {
        "title": "InfoQ: LinkedIn Northguard and Xinfra",
        "url": "https://www.infoq.com/news/2025/06/linkedin-northguard-xinfra"
      }
    },
    "reading": [
      {
        "title": "Apache Kafka Documentation",
        "url": "https://kafka.apache.org/documentation/"
      }
    ],
    "story": {
      "need": "Every new system needed its own pipe to every other system, and the number of pipes kept growing.",
      "did": "Put one central log in the middle, so each system connects once. That log became Kafka.",
      "copy": "Write events once and let every team read them at its own speed.",
      "source": {
        "title": "The log: what every software engineer should know",
        "url": "https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying"
      }
    }
  },
  {
    "id": "twitter",
    "company": "X (Twitter)",
    "industry": "Social media",
    "title": "Real-time post processing",
    "subtitle": "Timelines, search and trends",
    "pattern": "Streaming architecture and Lambda",
    "challenge": "Twitter had to deliver posts to followers, index them for search, spot trends and filter spam, through sharp traffic spikes during world events.",
    "solution": "Twitter built a sophisticated streaming architecture with Apache Kafka for event streaming, Apache Storm (which they helped develop) for real-time processing, and Manhattan (custom distributed database) for low-latency storage.",
    "pieces": [
      "Apache Kafka handles event streaming for all tweet-related events",
      "Heron (successor to Storm) processes real-time analytics and trend detection",
      "Manhattan provides low-latency key-value storage for timelines",
      "Apache Hadoop and Scalding (Scala MapReduce) power batch analytics",
      "Snowflake IDs enable globally unique, time-sortable tweet identifiers"
    ],
    "learnings": [
      "Fan-out on write vs. read is a critical architectural decision for social graphs",
      "Distributed ID generation is essential for globally distributed systems",
      "Caching at multiple layers is crucial for handling read-heavy workloads",
      "Graceful degradation prevents complete failures during traffic spikes"
    ],
    "technologies": [
      "Kafka",
      "Storm",
      "Hadoop",
      "Manhattan"
    ],
    "figures": [
      {
        "value": "About 400 billion",
        "label": "events a day",
        "asOf": "October 2021",
        "source": {
          "title": "X Engineering: Processing billions of events in real time at Twitter",
          "url": "https://blog.x.com/en/engineering/processing-billions-of-events-in-real-time-at-twitter-"
        }
      }
    ],
    "unsourced": [
      {
        "value": "500M+",
        "label": "Tweets/Day"
      },
      {
        "value": "350M+",
        "label": "Users"
      },
      {
        "value": "300K+",
        "label": "Timeline Reads/Sec"
      },
      {
        "value": "150K+",
        "label": "Peak Events/Sec"
      }
    ],
    "since": {
      "text": "In 2021 the company described replacing its Lambda pipeline with a streaming-only Kappa design on Google Cloud. Read the list below as the earlier system.",
      "source": {
        "title": "X Engineering: Processing billions of events in real time at Twitter",
        "url": "https://blog.x.com/en/engineering/processing-billions-of-events-in-real-time-at-twitter-"
      }
    },
    "reading": [
      {
        "title": "Twitter Engineering: The Infrastructure Behind Twitter Scale",
        "url": "https://blog.twitter.com/engineering/en_us/topics/infrastructure"
      },
      {
        "title": "Twitter Engineering: Manhattan - Real-Time, Multi-Tenant Distributed Database",
        "url": "https://blog.twitter.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
      }
    ]
  },
  {
    "id": "pinterest",
    "company": "Pinterest",
    "industry": "Social discovery",
    "title": "Knowing what someone wants now",
    "pattern": "Kappa architecture",
    "pieces": [
      "Apache Kafka carries events for live features",
      "Apache Spark powers batch ML training and data transformations",
      "Apache Flink handles real-time feature computation for ML models",
      "A visual embedding service turns images into vectors",
      "Apache Druid provides real-time analytics for business metrics"
    ],
    "technologies": [
      "Kafka",
      "Spark",
      "Flink",
      "Druid",
      "S3"
    ],
    "figures": [
      {
        "value": "619 million",
        "label": "monthly active users",
        "asOf": "December 2025",
        "source": {
          "title": "Pinterest: fourth quarter and full year 2025 results",
          "url": "https://www.businesswire.com/news/home/20260212059914/en/Pinterest-Announces-Fourth-Quarter-and-Full-Year-2025-Results-Delivers-14-Revenue-Growth-and-Record-Users"
        }
      }
    ],
    "unsourced": [
      {
        "value": "450M+",
        "label": "Monthly Users"
      },
      {
        "value": "300B+",
        "label": "Pins"
      },
      {
        "value": "10M+",
        "label": "ML Predictions/Sec"
      },
      {
        "value": "600M+",
        "label": "Visual Searches/Day"
      }
    ],
    "reading": [
      {
        "title": "Pinterest Engineering: A Decade of AI Platform at Pinterest",
        "url": "https://medium.com/pinterest-engineering/a-decade-of-ai-platform-at-pinterest-4e3b37c0f758"
      }
    ],
    "story": {
      "need": "Know what someone is interested in now, not what they liked last week.",
      "did": "Built a platform that updates each person's signals as events arrive from Kafka, instead of reading their whole history again.",
      "copy": "Update a result step by step when recomputing it would take too long.",
      "source": {
        "title": "Real-time user signal serving for feature engineering",
        "url": "https://medium.com/pinterest-engineering/real-time-user-signal-serving-for-feature-engineering-ead9a01e5b"
      }
    }
  },
  {
    "id": "grab",
    "company": "Grab",
    "industry": "Super app (ride-hailing, food, payments)",
    "title": "Reacting the moment a customer does something",
    "pattern": "Streaming architecture",
    "pieces": [
      "Apache Kafka serves as the backbone for all real-time events across business units",
      "Apache Flink powers real-time ETAs, surge pricing, and fraud detection",
      "Apache Spark handles batch processing for ML model training and reporting",
      "Presto enables interactive queries across their data lake",
      "Custom data catalog ensures data discoverability and governance"
    ],
    "technologies": [
      "Kafka",
      "Flink",
      "Spark",
      "Presto",
      "S3"
    ],
    "figures": [
      {
        "value": "2,000+",
        "label": "events a second in one system, Trident, at peak",
        "asOf": "October 2020",
        "source": {
          "title": "Grab Engineering: Trident, real-time event processing at scale",
          "url": "https://engineering.grab.com/trident-real-time-event-processing-at-scale"
        }
      }
    ],
    "unsourced": [
      {
        "value": "10M+",
        "label": "Daily Rides"
      },
      {
        "value": "8",
        "label": "Countries"
      },
      {
        "value": "Billions",
        "label": "GrabPay Transactions"
      },
      {
        "value": "100K+",
        "label": "Events/Sec"
      }
    ],
    "reading": [
      {
        "title": "Grab Engineering: Data Platform Evolution",
        "url": "https://engineering.grab.com/"
      }
    ],
    "story": {
      "need": "Send a message or a reward the moment a customer does something.",
      "did": "Built Trident, an “if this happens, then do that” engine. It reads events from Kafka, with Redis for speed and MySQL for keeping.",
      "copy": "Keep the rules apart from the code, so that people outside the team can change them.",
      "source": {
        "title": "Trident: real-time event processing at scale",
        "url": "https://engineering.grab.com/trident-real-time-event-processing-at-scale"
      }
    }
  },
  {
    "id": "reddit",
    "company": "Reddit",
    "industry": "Social media & community",
    "title": "Community-scale content processing",
    "subtitle": "Ranking and moderating community content",
    "pattern": "Lambda architecture and Event-Driven",
    "challenge": "Reddit has to rank votes, comments and posts as they arrive, catch spam and build feeds, while each community keeps its own rules.",
    "solution": "Reddit built a data platform combining Apache Kafka for real-time events, Apache Flink for stream processing, and Apache Spark for batch analytics. Their architecture supports both platform-wide features and community-specific customizations.",
    "pieces": [
      "Apache Kafka streams all user interactions (votes, comments, posts)",
      "Apache Flink computes real-time content scores and trending topics",
      "Apache Spark powers batch ML training for content recommendations",
      "Apache Druid provides real-time analytics for community insights",
      "Custom content safety models process posts for policy violations"
    ],
    "learnings": [
      "Community-specific ranking requires flexible, multi-tenant algorithms",
      "Content moderation at scale benefits from ML-assisted workflows",
      "Vote manipulation detection requires sophisticated anomaly detection",
      "Caching is essential for hot content (viral posts, AMAs)"
    ],
    "technologies": [
      "Kafka",
      "Flink",
      "Spark",
      "Druid",
      "S3"
    ],
    "figures": [
      {
        "value": "121.4 million",
        "label": "daily active users",
        "asOf": "fourth quarter 2025",
        "source": {
          "title": "Reddit: fourth quarter and full year 2025 results",
          "url": "https://www.businesswire.com/news/home/20260205441801/en/Reddit-Reports-Fourth-Quarter-and-Full-Year-2025-Results-Announces-%241-Billion-Share-Repurchase-Program"
        }
      }
    ],
    "unsourced": [
      {
        "value": "50M+",
        "label": "Daily Active Users"
      },
      {
        "value": "100K+",
        "label": "Communities"
      },
      {
        "value": "Millions",
        "label": "Posts/Day"
      },
      {
        "value": "Billions",
        "label": "Comments/Day"
      }
    ],
    "reading": [
      {
        "title": "Reddit Engineering: Data Science at Reddit",
        "url": "https://www.reddit.com/r/RedditEng/"
      },
      {
        "title": "Reddit Engineering Blog",
        "url": "https://redditinc.com/blog"
      }
    ]
  },
  {
    "id": "microsoft",
    "company": "Microsoft",
    "industry": "Technology",
    "title": "Azure Synapse Analytics",
    "subtitle": "Unified analytics service for enterprises",
    "pattern": "Unified batch & stream (lakehouse)",
    "challenge": "Microsoft needed to provide enterprise customers with a unified analytics platform that combines data warehousing, big data analytics, and data integration while maintaining compatibility with existing tools and workloads.",
    "solution": "Microsoft built Azure Synapse Analytics, a unified analytics service that brings together data integration, enterprise data warehousing, and big data analytics. It supports both serverless and provisioned resources with T-SQL, Spark, and Data Explorer.",
    "pieces": [
      "Azure Synapse pipelines provide data integration and ETL/ELT workflows",
      "Dedicated SQL pools deliver enterprise data warehouse performance",
      "Apache Spark pools enable big data processing with notebook experiences",
      "Serverless SQL enables queries directly on data lake files (Parquet, CSV, JSON)",
      "Azure Data Explorer handles time-series and log analytics"
    ],
    "learnings": [
      "Unified experiences reduce tool sprawl and training costs",
      "Serverless options enable cost-effective exploration workloads",
      "Deep integrations with existing tools (Power BI, Excel) drive adoption",
      "Enterprise security and compliance features are non-negotiable"
    ],
    "technologies": [
      "Spark",
      "Synapse",
      "ADLS",
      "Power BI"
    ],
    "figures": [],
    "unsourced": [
      {
        "value": "1000s",
        "label": "Enterprise Customers"
      },
      {
        "value": "60+",
        "label": "Azure Regions"
      },
      {
        "value": "100+",
        "label": "Integrated Services"
      },
      {
        "value": "Petabyte-scale",
        "label": "Query Performance"
      }
    ],
    "reading": [
      {
        "title": "Azure Synapse Analytics Documentation",
        "url": "https://docs.microsoft.com/en-us/azure/synapse-analytics/"
      },
      {
        "title": "Microsoft Learn: Big Data Architectures",
        "url": "https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures"
      }
    ]
  },
  {
    "id": "tesla",
    "company": "Tesla",
    "industry": "Automotive & energy",
    "title": "A data pipeline for driver assistance",
    "subtitle": "Vehicle video and telemetry for model training",
    "pattern": "Batch architecture and ML pipelines",
    "challenge": "Tesla collects video and sensor data from its vehicles and needs storage, processing and training infrastructure to improve its driving software.",
    "solution": "A large batch pipeline that takes in vehicle telemetry, processes video and trains neural networks. The old page centred this on Dojo, a supercomputer Tesla designed.",
    "pieces": [
      "Custom data ingestion from millions of vehicles via cellular networks",
      "Massive object storage for raw video and processed training data",
      "Dojo, with custom D1 chips, was built for training",
      "Auto-labeling pipelines reduce manual annotation requirements",
      "Shadow mode enables safe real-world testing of new models"
    ],
    "learnings": [
      "Proprietary data at scale creates significant competitive advantages",
      "Custom hardware can provide large efficiency gains for specific workloads",
      "Shadow mode enables safe iteration on safety-critical systems",
      "Edge-to-cloud data pipelines must handle intermittent connectivity"
    ],
    "technologies": [
      "Custom Infrastructure",
      "S3",
      "Spark"
    ],
    "figures": [],
    "unsourced": [
      {
        "value": "5M+",
        "label": "Connected Vehicles"
      },
      {
        "value": "Billions of frames",
        "label": "Training Data"
      },
      {
        "value": "Exaflops",
        "label": "Dojo Compute"
      },
      {
        "value": "Millions",
        "label": "Miles Driven/Day"
      }
    ],
    "since": {
      "text": "Tesla shut down the Dojo supercomputer project in August 2025.",
      "source": {
        "title": "TechCrunch: Tesla shuts down Dojo",
        "url": "https://techcrunch.com/2025/08/07/tesla-shuts-down-dojo-the-ai-training-supercomputer-that-musk-said-would-be-key-to-full-self-driving"
      }
    },
    "reading": [
      {
        "title": "Tesla AI Day Presentation",
        "url": "https://www.tesla.com/AI"
      },
      {
        "title": "Tesla Dojo Supercomputer",
        "url": "https://en.wikipedia.org/wiki/Tesla_Dojo"
      }
    ]
  },
  {
    "id": "anthropic",
    "company": "Anthropic",
    "industry": "AI research",
    "title": "Infrastructure for training language models",
    "subtitle": "Data and training pipelines for language models",
    "pattern": "Batch architecture and distributed ML",
    "challenge": "Training large language models with a focus on safety needs distributed training across many GPUs and a way to apply Constitutional AI, which Anthropic published.",
    "solution": "Anthropic built sophisticated ML infrastructure for training Claude models, combining distributed training frameworks, large-scale data processing pipelines, and unique constitutional AI training methodologies.",
    "pieces": [
      "Distributed training across many GPUs",
      "Large-scale data processing pipelines for training data preparation",
      "Constitutional AI (CAI) training infrastructure for safety alignment",
      "Reinforcement Learning from Human Feedback (RLHF) training systems",
      "Evaluation infrastructure for model capability and safety assessments"
    ],
    "learnings": [
      "AI safety must be designed into the training pipeline, not added later",
      "Constitutional AI enables scalable alignment without extensive human feedback",
      "Model evaluation infrastructure is as important as training infrastructure",
      "Reproducibility and auditability are critical for responsible AI development"
    ],
    "technologies": [
      "Custom ML Infrastructure",
      "S3",
      "Spark"
    ],
    "figures": [],
    "unsourced": [
      {
        "value": "100B+",
        "label": "Model Parameters"
      },
      {
        "value": "Massive GPU clusters",
        "label": "Training Compute"
      },
      {
        "value": "Petabytes",
        "label": "Data Processing"
      },
      {
        "value": "Continuous",
        "label": "Safety Evaluations"
      }
    ],
    "reading": [
      {
        "title": "Anthropic Research: Constitutional AI",
        "url": "https://www.anthropic.com/research"
      },
      {
        "title": "Constitutional AI Paper",
        "url": "https://arxiv.org/abs/2212.08073"
      }
    ]
  },
  {
    "id": "openai",
    "company": "OpenAI",
    "industry": "AI research",
    "title": "Infrastructure for training GPT models",
    "subtitle": "Training very large language models",
    "pattern": "Batch architecture and distributed ML",
    "challenge": "OpenAI trains large language models, which needs very large compute clusters and data pipelines, and serves them to many users.",
    "solution": "OpenAI built its training infrastructure with Microsoft Azure, using large GPU clusters and its own optimisation work.",
    "pieces": [
      "Partnership with Microsoft Azure for massive GPU cluster access",
      "Custom distributed training frameworks optimized for transformer architectures",
      "Large-scale web crawling and data processing for training data",
      "RLHF infrastructure for aligning models with human preferences",
      "Inference infrastructure serves ChatGPT"
    ],
    "learnings": [
      "Scaling compute often yields emergent capabilities in large models",
      "Infrastructure must handle both training (batch) and inference (real-time)",
      "Rate limiting and usage policies are essential for responsible deployment",
      "Continuous safety monitoring is required for publicly deployed AI systems"
    ],
    "technologies": [
      "Azure",
      "Custom ML Infrastructure",
      "Kubernetes"
    ],
    "figures": [],
    "unsourced": [
      {
        "value": "~1.7T (rumored)",
        "label": "GPT-4 Parameters"
      },
      {
        "value": "100M+",
        "label": "ChatGPT Users"
      },
      {
        "value": "10,000+ GPUs",
        "label": "Training Compute"
      },
      {
        "value": "Billions",
        "label": "API Requests/Day"
      }
    ],
    "reading": [
      {
        "title": "OpenAI: Scaling Laws for Neural Language Models",
        "url": "https://openai.com/research/scaling-laws-for-neural-language-models"
      },
      {
        "title": "GPT-4 Technical Report",
        "url": "https://openai.com/research/gpt-4"
      }
    ]
  },
  {
    "id": "spotify",
    "company": "Spotify",
    "industry": "Music streaming",
    "title": "Long chains of jobs that can restart",
    "pattern": "Batch architecture",
    "pieces": [
      "Google Cloud Dataflow (Apache Beam) unifies batch and stream processing",
      "Apache Kafka handles real-time event streaming from all user interactions",
      "Google BigQuery powers analytics and ML feature computation",
      "Luigi (created at Spotify) orchestrates batch job dependencies",
      "Custom ML platform trains and serves recommendation models at scale"
    ],
    "technologies": [
      "Kafka",
      "BigQuery",
      "Dataflow",
      "GCS",
      "Spark"
    ],
    "figures": [
      {
        "value": "1 trillion+",
        "label": "events a day",
        "asOf": "May 2024",
        "source": {
          "title": "Spotify Engineering: Data platform explained, part II",
          "url": "https://engineering.atspotify.com/2024/5/data-platform-explained-part-ii"
        }
      },
      {
        "value": "38,000+",
        "label": "scheduled data pipelines",
        "asOf": "May 2024",
        "source": {
          "title": "Spotify Engineering: Data platform explained, part II",
          "url": "https://engineering.atspotify.com/2024/5/data-platform-explained-part-ii"
        }
      },
      {
        "value": "751 million",
        "label": "monthly active users",
        "asOf": "fourth quarter 2025",
        "source": {
          "title": "Spotify: fourth quarter 2025 earnings",
          "url": "https://newsroom.spotify.com/2026-02-10/spotify-q4-2025-earnings/"
        }
      }
    ],
    "unsourced": [
      {
        "value": "500M+",
        "label": "Monthly Users"
      },
      {
        "value": "100M+",
        "label": "Tracks"
      },
      {
        "value": "600B+",
        "label": "Events/Day"
      },
      {
        "value": "150M+",
        "label": "Discover Weekly Users"
      }
    ],
    "reading": [
      {
        "title": "Spotify Engineering: Discover Weekly Recommendations",
        "url": "https://engineering.atspotify.com/"
      }
    ],
    "story": {
      "need": "Long chains of batch jobs, where one failure should not mean starting again.",
      "did": "Wrote Luigi, a Python package that knows which job needs which, and picks up where it stopped.",
      "copy": "Let each job check if its output already exists.",
      "source": {
        "title": "Luigi on GitHub",
        "url": "https://github.com/spotify/luigi"
      }
    }
  }
]
