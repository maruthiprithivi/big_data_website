// Star and snowflake schema designs. `at` is [column, row, rows spanned] on wide screens.
// A foreign key points at the table whose primary key has the same name.
export const SCHEMAS = {
  "star": {
    "name": "Star schema",
    "level": "Beginner",
    "tagline": "Denormalized dimensional modeling",
    "intro": "Star Schema is the most widely used dimensional modeling pattern in data warehousing, introduced by Ralph Kimball. It organizes data into a central fact table surrounded by denormalized dimension tables, forming a star-like shape. The fact table stores quantitative measurements (metrics/events) with foreign keys pointing to dimension tables that provide descriptive context (who, what, when, where, why). Its simplicity makes it the go-to choice for business intelligence, OLAP cubes, and analytical queries where query performance matters more than storage efficiency.",
    "detail": "In a Star Schema, the fact table sits at the center and contains the numeric measures of a business process (revenue, quantity, clicks) along with foreign keys to each dimension table. Dimension tables are denormalized—meaning all descriptive attributes are stored in a single flat table rather than being split across multiple normalized tables. For example, a dim_product table contains product_name, category_name, brand_name, and subcategory all in one row, even though category and brand could be separate entities. This denormalization eliminates complex JOINs at query time, enabling fast aggregations. The trade-off is data redundancy: \"Electronics\" might be stored thousands of times in dim_product. Star schemas are the foundation of tools like Tableau, Power BI, and Looker, which assume this structure for drag-and-drop analytics. Most modern cloud data warehouses (Snowflake, BigQuery, Redshift) are optimized for star schema query patterns.",
    "scenario": {
      "title": "E-Commerce Sales Analytics - Shopify-Scale",
      "text": "An online retail platform tracks every purchase across millions of merchants. The fact_sales table records each transaction with amount, quantity, discount, and tax. Surrounding dimension tables provide context: dim_customer (demographics, segment, lifetime value), dim_product (name, category, brand, price tier), dim_date (day, week, month, quarter, fiscal year, holiday flag), and dim_store (merchant name, region, platform plan). Business analysts use Tableau to answer questions like \"What was the revenue by product category per quarter in the West region?\" — a query that requires joining the fact table with three dimensions, made fast by the star schema's denormalized design.",
      "parts": [
        {
          "name": "Fact Table (fact_sales)",
          "metric": "Millions of transaction rows with sale_amount, quantity, discount, tax, and foreign keys to every dimension"
        },
        {
          "name": "Dimension: Customer",
          "metric": "Denormalized customer profiles with name, email, segment, city, state, country in one flat table"
        },
        {
          "name": "Dimension: Product",
          "metric": "Product catalog with embedded category, brand, and subcategory attributes — no separate lookups needed"
        },
        {
          "name": "Dimension: Date",
          "metric": "Pre-computed date attributes: day_of_week, is_holiday, fiscal_quarter, season for fast time-based analysis"
        },
        {
          "name": "Dimension: Store",
          "metric": "Merchant details with region, plan tier, and join date — denormalized for single-JOIN access"
        }
      ]
    },
    "useCases": [
      "Business intelligence dashboards and reporting",
      "OLAP cube construction and slice-and-dice analysis",
      "Self-service analytics for business users",
      "Data warehouse foundations (Kimball methodology)",
      "Aggregation-heavy queries (SUM, COUNT, AVG by dimensions)"
    ],
    "strengths": [
      "Simple and intuitive — easy for business users to understand",
      "Fewer JOINs required — typically one JOIN per dimension",
      "Fast query performance due to denormalized dimensions",
      "Well-supported by all BI tools (Tableau, Power BI, Looker)",
      "Straightforward ETL development with clear patterns",
      "Optimized for read-heavy analytical workloads"
    ],
    "costs": [
      "Data redundancy — dimension attributes duplicated across rows",
      "Not ideal for many-to-many relationships without bridge tables",
      "Dimension updates require careful handling (SCD Type 1/2/3)",
      "Large dimension tables can grow unwieldy without governance",
      "Storage overhead from denormalization (less of an issue with modern columnar storage)"
    ],
    "resources": [
      {
        "title": "Kimball Group: Dimensional Modeling Techniques",
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"
      },
      {
        "title": "AWS: Star Schema Benchmark for Data Warehouses",
        "url": "https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-star-schema.html"
      },
      {
        "title": "Holistics: Star Schema in Modern Data Stack",
        "url": "https://www.holistics.io/blog/how-we-structure-our-data-team-at-holistics/"
      }
    ],
    "gotchas": [
      "Don't put measures in dimension tables — facts hold numbers, dimensions hold context",
      "Avoid \"junk dimensions\" by grouping low-cardinality flags into a single dimension",
      "Date dimensions should ALWAYS be a separate table, not just a date column in the fact",
      "Surrogate keys (auto-increment IDs) are preferred over natural keys in dimensions for SCD handling",
      "Conformed dimensions (shared across multiple fact tables) are critical for cross-process analysis",
      "Don't over-normalize your dimensions — that turns your star into a snowflake, losing the performance benefit",
      "Do not mix two grains in one fact table. Totals will be wrong.",
      "Keep amounts out of the dimensions."
    ],
    "examples": {
      "good": [
        {
          "title": "Correct: Surrogate keys + denormalized dimensions",
          "description": "Fact table uses integer surrogate keys (date_key, product_key) instead of natural keys. Dimensions are flat with all attributes embedded.",
          "columns": [
            {
              "table": "fact_sales",
              "cols": [
                "sale_id (PK)",
                "date_key (FK)",
                "product_key (FK)",
                "customer_key (FK)",
                "quantity",
                "amount"
              ]
            },
            {
              "table": "dim_product",
              "cols": [
                "product_key (PK)",
                "product_name",
                "category_name",
                "brand_name",
                "price_tier"
              ]
            }
          ],
          "why": "Surrogate keys are stable (won't change), small (INT vs VARCHAR), and support SCD Type 2. Denormalized dims = 1 JOIN per dimension."
        },
        {
          "title": "Correct: Separate date dimension table",
          "description": "A pre-built dim_date table with pre-computed attributes, referenced by FK from the fact table.",
          "columns": [
            {
              "table": "fact_sales",
              "cols": [
                "...",
                "date_key (FK)"
              ]
            },
            {
              "table": "dim_date",
              "cols": [
                "date_key (PK)",
                "full_date",
                "day_of_week",
                "is_holiday",
                "fiscal_quarter",
                "season"
              ]
            }
          ],
          "why": "Pre-computed date attributes avoid expensive DATE functions in queries. Fiscal calendars and holidays are impossible to derive from a raw date."
        },
        {
          "title": "Correct: Conformed dimensions shared across facts",
          "description": "dim_customer and dim_date are reused by both fact_sales and fact_returns, enabling cross-process analysis.",
          "columns": [
            {
              "table": "fact_sales",
              "cols": [
                "...",
                "customer_key (FK)",
                "date_key (FK)"
              ]
            },
            {
              "table": "fact_returns",
              "cols": [
                "...",
                "customer_key (FK)",
                "date_key (FK)"
              ]
            }
          ],
          "why": "Conformed dimensions let you JOIN fact_sales and fact_returns on the same customer_key, enabling queries like \"return rate by customer segment.\""
        }
      ],
      "bad": [
        {
          "title": "Wrong: Storing measures in dimension tables",
          "description": "Putting numeric measures (revenue, quantity) in a dimension table instead of the fact table.",
          "columns": [
            {
              "table": "dim_product (BAD)",
              "cols": [
                "product_key (PK)",
                "product_name",
                "total_revenue",
                "units_sold"
              ]
            }
          ],
          "why": "Measures in dimensions can't be aggregated across time or other dimensions. Revenue belongs in fact_sales, not dim_product.",
          "fix": "Move all numeric measures to the fact table. Dimensions should only contain descriptive context (who, what, when, where)."
        },
        {
          "title": "Wrong: Using natural keys instead of surrogate keys",
          "description": "Using email or SSN as primary key in dimensions instead of auto-increment integer.",
          "columns": [
            {
              "table": "dim_customer (BAD)",
              "cols": [
                "email (PK)",
                "name",
                "city",
                "segment"
              ]
            },
            {
              "table": "fact_sales (BAD)",
              "cols": [
                "...",
                "email (FK)"
              ]
            }
          ],
          "why": "Natural keys change (users update emails), are large (VARCHAR JOINs are slow), and break SCD Type 2 tracking.",
          "fix": "Always use auto-increment surrogate keys (customer_key INT). Store the natural key as a regular attribute for lookup."
        },
        {
          "title": "Wrong: Date as a column instead of a dimension",
          "description": "Storing sale_date as a raw DATE/TIMESTAMP column in the fact table with no date dimension.",
          "columns": [
            {
              "table": "fact_sales (BAD)",
              "cols": [
                "sale_id",
                "sale_date (DATE)",
                "product_id",
                "amount"
              ]
            }
          ],
          "why": "Every query needs EXTRACT(MONTH FROM sale_date), CASE WHEN for holidays, fiscal year logic, etc. This is slow and inconsistent.",
          "fix": "Create a dim_date table with pre-computed attributes. Replace sale_date with date_key (FK) referencing dim_date."
        },
        {
          "title": "Avoid: Over-normalizing into a snowflake",
          "description": "Splitting dim_product into dim_product → dim_category → dim_brand when you don't need to.",
          "columns": [
            {
              "table": "dim_product (OVER-NORMALIZED)",
              "cols": [
                "product_key",
                "product_name",
                "category_key (FK)",
                "brand_key (FK)"
              ]
            },
            {
              "table": "dim_category",
              "cols": [
                "category_key (PK)",
                "category_name"
              ]
            },
            {
              "table": "dim_brand",
              "cols": [
                "brand_key (PK)",
                "brand_name"
              ]
            }
          ],
          "why": "This turns your star into a snowflake, adding 2 extra JOINs. In a star schema, category_name and brand_name should be embedded in dim_product.",
          "fix": "Keep dimensions flat in a star schema. Only normalize (snowflake) when you have deep hierarchies or strict governance requirements."
        }
      ]
    },
    "tables": [
      {
        "id": "dim-customer",
        "name": "dim_customer",
        "kind": "dimension",
        "at": [
          1,
          1
        ],
        "cols": [
          {
            "name": "customer_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "name",
            "type": "VARCHAR"
          },
          {
            "name": "email",
            "type": "VARCHAR"
          },
          {
            "name": "city",
            "type": "VARCHAR"
          },
          {
            "name": "state",
            "type": "VARCHAR"
          },
          {
            "name": "country",
            "type": "VARCHAR"
          },
          {
            "name": "segment",
            "type": "VARCHAR"
          }
        ],
        "note": "Denormalized: all customer attributes in ONE flat table. City, state, country are embedded — no separate geography table. Trade-off: \"New York\" stored thousands of times.",
        "details": "Denormalized customer attributes: customer_key, name, email, phone, city, state, country, segment, lifetime_value, signup_date. Stores all customer context in a single flat row."
      },
      {
        "id": "fact-sales",
        "name": "fact_sales",
        "kind": "fact",
        "at": [
          2,
          1,
          2
        ],
        "cols": [
          {
            "name": "sale_id",
            "type": "BIGINT",
            "key": "pk"
          },
          {
            "name": "date_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "product_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "customer_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "store_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "quantity",
            "type": "INT"
          },
          {
            "name": "sale_amount",
            "type": "DECIMAL"
          },
          {
            "name": "discount",
            "type": "DECIMAL"
          },
          {
            "name": "tax",
            "type": "DECIMAL"
          }
        ],
        "note": "The central table storing measurable events (transactions). Contains numeric values (amount, quantity) and foreign keys to every dimension. Grain: one row per line item.",
        "details": "Stores granular transaction events: sale_id, date_key, product_key, customer_key, store_key, quantity, amount, discount, tax. Each row is one sale event. Grain: one row per line item per transaction."
      },
      {
        "id": "dim-product",
        "name": "dim_product",
        "kind": "dimension",
        "at": [
          3,
          1
        ],
        "cols": [
          {
            "name": "product_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "product_name",
            "type": "VARCHAR"
          },
          {
            "name": "category_name",
            "type": "VARCHAR"
          },
          {
            "name": "brand_name",
            "type": "VARCHAR"
          },
          {
            "name": "subcategory",
            "type": "VARCHAR"
          },
          {
            "name": "price_tier",
            "type": "VARCHAR"
          }
        ],
        "note": "Denormalized: category_name and brand_name stored directly. In a snowflake, these would be separate tables. Star keeps it simple — one JOIN gets everything.",
        "details": "Denormalized product catalog: product_key, product_name, category_name, subcategory, brand_name, price_tier, weight, is_active. Category and brand are embedded, not separate tables."
      },
      {
        "id": "dim-store",
        "name": "dim_store",
        "kind": "dimension",
        "at": [
          1,
          2
        ],
        "cols": [
          {
            "name": "store_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "store_name",
            "type": "VARCHAR"
          },
          {
            "name": "region",
            "type": "VARCHAR"
          },
          {
            "name": "city",
            "type": "VARCHAR"
          },
          {
            "name": "state",
            "type": "VARCHAR"
          },
          {
            "name": "store_type",
            "type": "VARCHAR"
          }
        ],
        "note": "Location and organizational context. In star schema, region and country are embedded. In snowflake, they would be normalized into separate hierarchy tables.",
        "details": "Store or merchant attributes: store_key, store_name, region, city, state, country, store_type, manager, open_date. Provides geographic and organizational context for sales analysis."
      },
      {
        "id": "dim-date",
        "name": "dim_date",
        "kind": "dimension",
        "at": [
          3,
          2
        ],
        "cols": [
          {
            "name": "date_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "full_date",
            "type": "DATE"
          },
          {
            "name": "day_of_week",
            "type": "VARCHAR"
          },
          {
            "name": "month",
            "type": "INT"
          },
          {
            "name": "quarter",
            "type": "INT"
          },
          {
            "name": "year",
            "type": "INT"
          },
          {
            "name": "is_holiday",
            "type": "BOOLEAN"
          }
        ],
        "note": "Always a separate table, never just a date column. Pre-computed attributes (is_holiday, fiscal_quarter) avoid expensive date functions in queries.",
        "details": "Pre-computed calendar: date_key, full_date, day_of_week, month, quarter, year, fiscal_year, is_holiday, is_weekend, season. Enables fast time-based slicing without date functions in queries."
      }
    ]
  },
  "snowflake": {
    "name": "Snowflake schema",
    "level": "Intermediate",
    "tagline": "Normalized dimensional modeling",
    "intro": "Snowflake Schema extends the Star Schema by normalizing dimension tables into multiple related sub-tables, creating a structure that resembles a snowflake. Instead of storing all product attributes in one flat dim_product table, the snowflake schema splits them into separate dim_product, dim_category, dim_subcategory, and dim_brand tables linked by foreign keys. This reduces data redundancy at the cost of more complex queries requiring additional JOINs. The snowflake pattern is named for its branching, crystalline appearance when drawn as an entity-relationship diagram.",
    "detail": "In a Snowflake Schema, the central fact table remains the same as in a star schema, but dimension tables are normalized into third normal form (3NF) or similar. A dim_product table no longer contains category_name directly — instead, it holds a category_key that references a separate dim_category table, which in turn might reference a dim_department table. This cascading normalization creates \"branches\" extending outward from each dimension. The benefits are reduced storage (each category name stored exactly once) and easier dimension maintenance (updating a category name requires changing one row instead of thousands). The drawbacks are more complex queries (additional JOINs), potentially slower performance on large datasets, and harder comprehension for business users. Snowflake schemas are more common in enterprise data warehouses with strict data governance requirements, and in environments where ETL processes benefit from normalized staging areas. Modern columnar warehouses like Snowflake (the product, not the schema pattern) can often handle the extra JOINs efficiently with their optimizers.",
    "scenario": {
      "title": "Healthcare Analytics - Hospital Network",
      "text": "A nationwide hospital network tracks patient encounters across hundreds of facilities. The fact_encounters table stores each patient visit with diagnosis codes, procedures performed, charges, and length of stay. The dimension tables are heavily normalized: dim_patient links to dim_insurance_provider and dim_geographic_region; dim_physician links to dim_department which links to dim_hospital; dim_diagnosis links to dim_diagnosis_category which links to dim_diagnosis_group (ICD hierarchy). This normalization is critical in healthcare where regulatory compliance demands data consistency — changing a department name must propagate correctly across all reports, and insurance provider details must be maintained in exactly one place.",
      "parts": [
        {
          "name": "Fact Table (fact_encounters)",
          "metric": "Patient encounter events: admission, diagnosis codes, procedures, charges, length of stay, and foreign keys to normalized dimensions"
        },
        {
          "name": "Dimension: Patient",
          "metric": "Patient demographics linked to separate insurance and geographic tables — not embedded"
        },
        {
          "name": "Dimension: Physician → Department → Hospital",
          "metric": "Three-level normalization: physician references department, department references hospital facility"
        },
        {
          "name": "Dimension: Diagnosis → Category → Group",
          "metric": "ICD code hierarchy maintained as separate related tables for regulatory compliance"
        },
        {
          "name": "Dimension: Date",
          "metric": "Shared conformed date dimension (same as star schema — dates rarely need further normalization)"
        }
      ]
    },
    "useCases": [
      "Enterprise data warehouses with strict governance requirements",
      "Healthcare, finance, and regulatory reporting systems",
      "Environments needing minimal data redundancy",
      "Complex hierarchical dimensions (org charts, product taxonomies, geographic hierarchies)",
      "Systems where dimension maintenance is frequent and must be consistent"
    ],
    "strengths": [
      "Eliminates data redundancy through normalization",
      "Easier dimension maintenance — update once, reflected everywhere",
      "Better data integrity with enforced foreign key relationships",
      "Efficient storage for high-cardinality dimension hierarchies",
      "Supports complex hierarchical analysis (drill-down/roll-up)",
      "Cleaner staging/loading process for ETL pipelines"
    ],
    "costs": [
      "More complex queries requiring multiple JOINs per dimension path",
      "Slower query performance due to additional JOIN operations",
      "Harder for business users to understand and navigate",
      "BI tools may require additional configuration for normalized dimensions",
      "More complex ETL logic to maintain referential integrity across sub-tables",
      "Debugging query results is harder with deeply nested dimension paths"
    ],
    "resources": [
      {
        "title": "Kimball Group: Dimensional Modeling Techniques",
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"
      },
      {
        "title": "Snowflake (Product) Docs: Data Modeling Best Practices",
        "url": "https://docs.snowflake.com/en/user-guide/data-modeling-best-practices"
      },
      {
        "title": "Splunk: Normalization vs Denormalization Guide",
        "url": "https://www.splunk.com/en_us/blog/learn/data-normalization.html"
      }
    ],
    "gotchas": [
      "Don't normalize everything — date dimensions and junk dimensions should stay flat",
      "Each additional normalization level adds a JOIN — 3 levels deep means 3 JOINs just for one dimension",
      "BI tools like Tableau may struggle with snowflake patterns; you may need to create denormalized views",
      "The \"Snowflake\" warehouse product is NOT the same as snowflake schema — don't confuse them in interviews",
      "Consider hybrid approaches: normalize only dimensions with deep hierarchies, keep flat dimensions as stars",
      "Bridge tables are needed for many-to-many relationships (e.g., patient has multiple diagnoses per encounter)",
      "Test query performance early — the JOIN penalty varies greatly between database engines",
      "Split only the dimensions that need it. The date can stay flat."
    ],
    "examples": {
      "good": [
        {
          "title": "Correct: Normalize only deep hierarchies",
          "description": "Physician → Department → Hospital is 3 levels deep. Each level is a separate table with its own PK, making maintenance clean.",
          "columns": [
            {
              "table": "dim_physician",
              "cols": [
                "physician_key (PK)",
                "name",
                "specialty",
                "department_key (FK)"
              ]
            },
            {
              "table": "dim_department",
              "cols": [
                "department_key (PK)",
                "dept_name",
                "hospital_key (FK)"
              ]
            },
            {
              "table": "dim_hospital",
              "cols": [
                "hospital_key (PK)",
                "hospital_name",
                "city",
                "state"
              ]
            }
          ],
          "why": "Renaming a department requires updating ONE row. In a star schema, you'd update thousands of physician rows. Hierarchical drill-down (Hospital → Department → Physician) is natural."
        },
        {
          "title": "Correct: Keep date dimension flat even in snowflake",
          "description": "dim_date stays denormalized with all attributes in one table — no separate dim_month or dim_year tables.",
          "columns": [
            {
              "table": "dim_date (FLAT - correct)",
              "cols": [
                "date_key (PK)",
                "full_date",
                "month",
                "quarter",
                "year",
                "is_holiday",
                "fiscal_year"
              ]
            }
          ],
          "why": "Date attributes are static and finite. Normalizing month into a separate table adds a JOIN with zero benefit. Keep dates flat."
        },
        {
          "title": "Correct: Use bridge tables for many-to-many",
          "description": "A patient can have multiple diagnoses per encounter. Use a bridge table to model this correctly.",
          "columns": [
            {
              "table": "bridge_encounter_diagnosis",
              "cols": [
                "encounter_key (FK)",
                "diagnosis_key (FK)",
                "rank",
                "is_primary"
              ]
            },
            {
              "table": "fact_encounters",
              "cols": [
                "encounter_id (PK)",
                "patient_key (FK)",
                "date_key (FK)"
              ]
            }
          ],
          "why": "Bridge tables handle M:N relationships cleanly. Without them, you'd duplicate fact rows (inflating metrics) or lose diagnosis detail."
        }
      ],
      "bad": [
        {
          "title": "Wrong: Normalizing everything blindly",
          "description": "Splitting every attribute into its own table, including low-cardinality fields like gender or admission_type.",
          "columns": [
            {
              "table": "dim_patient (OVER-NORMALIZED)",
              "cols": [
                "patient_key",
                "name",
                "gender_key (FK)",
                "region_key (FK)",
                "insurance_key (FK)"
              ]
            },
            {
              "table": "dim_gender (UNNECESSARY)",
              "cols": [
                "gender_key (PK)",
                "gender_name"
              ]
            }
          ],
          "why": "Gender has 3-4 values. A separate table adds a JOIN for almost no storage savings. Only normalize dimensions with real hierarchies (>2 levels) or frequently changing values.",
          "fix": "Keep low-cardinality attributes embedded in the parent dimension. Reserve normalization for attributes with many values or deep hierarchies."
        },
        {
          "title": "Wrong: Too many levels of normalization",
          "description": "Creating 5+ levels deep: Physician → Department → Hospital → HealthSystem → Region → Country.",
          "columns": [
            {
              "table": "Query requires (BAD)",
              "cols": [
                "fact → physician → dept → hospital → system → region → country",
                "= 6 JOINs for one attribute!"
              ]
            }
          ],
          "why": "Each normalization level adds a JOIN. At 5+ levels, query performance degrades severely and debugging becomes painful.",
          "fix": "Cap normalization at 2-3 levels. Beyond that, consider denormalizing the deepest levels or creating materialized views."
        },
        {
          "title": "Wrong: Forgetting referential integrity",
          "description": "Not enforcing FK constraints between normalized tables, allowing orphaned records.",
          "columns": [
            {
              "table": "dim_physician (BAD)",
              "cols": [
                "physician_key",
                "name",
                "department_key = 999 (NO MATCHING ROW!)"
              ]
            }
          ],
          "why": "Without FK constraints, department_key=999 can reference a non-existent department. Reports break silently — wrong counts, missing data, NULL joins.",
          "fix": "Always enforce FK constraints in your database. Use NOT NULL on FK columns. Validate referential integrity in your ETL pipeline."
        },
        {
          "title": "Avoid: Assuming BI tools handle snowflake natively",
          "description": "Expecting Tableau or Power BI to navigate your 3-level normalized physician hierarchy automatically.",
          "columns": [
            {
              "table": "Tableau expects",
              "cols": [
                "dim_physician with hospital_name embedded (star-like)"
              ]
            },
            {
              "table": "You have",
              "cols": [
                "dim_physician → dim_department → dim_hospital (snowflake)"
              ]
            }
          ],
          "why": "Most BI tools are optimized for star schemas. Snowflake patterns often require creating denormalized views (CREATE VIEW dim_physician_full AS ...) for the BI layer.",
          "fix": "Create denormalized views on top of your snowflake tables. The physical model stays normalized; the BI layer sees a virtual star."
        }
      ]
    },
    "tables": [
      {
        "id": "dim-insurance",
        "name": "dim_insurance",
        "kind": "sub",
        "at": [
          1,
          1
        ],
        "cols": [
          {
            "name": "insurance_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "provider_name",
            "type": "VARCHAR"
          },
          {
            "name": "plan_type",
            "type": "VARCHAR"
          },
          {
            "name": "coverage_level",
            "type": "VARCHAR"
          }
        ],
        "note": "Normalized out of dim_patient. Provider name stored once, not duplicated across every patient row. Update the provider name in one place — it propagates everywhere.",
        "details": "Normalized insurance provider details: insurance_key, provider_name, plan_type, coverage_level, network_tier. Maintained in one place — updates propagate to all patients."
      },
      {
        "id": "dim-patient",
        "name": "dim_patient",
        "kind": "dimension",
        "at": [
          2,
          1
        ],
        "cols": [
          {
            "name": "patient_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "name",
            "type": "VARCHAR"
          },
          {
            "name": "dob",
            "type": "DATE"
          },
          {
            "name": "gender",
            "type": "VARCHAR"
          },
          {
            "name": "insurance_key",
            "type": "INT",
            "key": "fk"
          }
        ],
        "note": "Unlike star schema, insurance details are NOT embedded here. Instead, insurance_key references a separate dim_insurance table — this is normalization in action.",
        "details": "Patient demographics: patient_key, name, dob, gender, insurance_key, region_key. References normalized sub-tables instead of embedding insurance and geographic details."
      },
      {
        "id": "fact-encounters",
        "name": "fact_encounters",
        "kind": "fact",
        "at": [
          3,
          1,
          2
        ],
        "cols": [
          {
            "name": "encounter_id",
            "type": "BIGINT",
            "key": "pk"
          },
          {
            "name": "patient_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "physician_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "diagnosis_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "date_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "charges",
            "type": "DECIMAL"
          },
          {
            "name": "length_of_stay",
            "type": "INT"
          },
          {
            "name": "admission_type",
            "type": "VARCHAR"
          }
        ],
        "note": "Patient encounter events at the center. Each row is one visit with diagnosis codes, charges, and foreign keys to normalized dimension hierarchies.",
        "details": "Stores patient encounter events: encounter_id, patient_key, physician_key, diagnosis_key, date_key, procedure_codes, charges, length_of_stay, admission_type. Grain: one row per patient per encounter."
      },
      {
        "id": "dim-physician",
        "name": "dim_physician",
        "kind": "dimension",
        "at": [
          4,
          1
        ],
        "cols": [
          {
            "name": "physician_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "name",
            "type": "VARCHAR"
          },
          {
            "name": "specialty",
            "type": "VARCHAR"
          },
          {
            "name": "department_key",
            "type": "INT",
            "key": "fk"
          }
        ],
        "note": "References dim_department via department_key instead of embedding department_name. This creates the branching \"snowflake\" shape.",
        "details": "Physician attributes: physician_key, name, specialty, department_key. References the department sub-table for organizational context."
      },
      {
        "id": "dim-department",
        "name": "dim_department",
        "kind": "sub",
        "at": [
          5,
          1
        ],
        "cols": [
          {
            "name": "department_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "dept_name",
            "type": "VARCHAR"
          },
          {
            "name": "hospital_key",
            "type": "INT",
            "key": "fk"
          },
          {
            "name": "floor",
            "type": "INT"
          }
        ],
        "note": "Second level of normalization. Links to dim_hospital — creating a 3-level hierarchy: Physician → Department → Hospital. Each level is a separate JOIN.",
        "details": "Department details: department_key, department_name, hospital_key, floor, capacity. Links physicians to their organizational units."
      },
      {
        "id": "dim-date",
        "name": "dim_date",
        "kind": "dimension",
        "at": [
          2,
          2
        ],
        "cols": [
          {
            "name": "date_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "full_date",
            "type": "DATE"
          },
          {
            "name": "day_of_week",
            "type": "VARCHAR"
          },
          {
            "name": "month",
            "type": "INT"
          },
          {
            "name": "year",
            "type": "INT"
          },
          {
            "name": "is_holiday",
            "type": "BOOLEAN"
          }
        ],
        "note": "Even in snowflake schemas, date dimensions typically remain denormalized. There's no benefit to normalizing month into a separate table.",
        "details": "Shared conformed date dimension: date_key, full_date, day_of_week, month, quarter, year, fiscal_year, is_holiday. Typically stays flat even in snowflake schemas."
      },
      {
        "id": "dim-diagnosis",
        "name": "dim_diagnosis",
        "kind": "dimension",
        "at": [
          4,
          2
        ],
        "cols": [
          {
            "name": "diagnosis_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "icd_code",
            "type": "VARCHAR"
          },
          {
            "name": "description",
            "type": "VARCHAR"
          },
          {
            "name": "category_key",
            "type": "INT",
            "key": "fk"
          }
        ],
        "note": "ICD codes reference a category hierarchy. Critical in healthcare where regulatory compliance demands consistent code groupings.",
        "details": "ICD diagnosis codes: diagnosis_key, icd_code, description, category_key. References category sub-table for the ICD hierarchy."
      },
      {
        "id": "dim-hospital",
        "name": "dim_hospital",
        "kind": "sub",
        "at": [
          5,
          2
        ],
        "cols": [
          {
            "name": "hospital_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "hospital_name",
            "type": "VARCHAR"
          },
          {
            "name": "city",
            "type": "VARCHAR"
          },
          {
            "name": "state",
            "type": "VARCHAR"
          },
          {
            "name": "bed_count",
            "type": "INT"
          }
        ],
        "note": "Deepest normalization level. To get a physician's hospital name, you need: fact → dim_physician → dim_department → dim_hospital. That's 3 JOINs for one attribute!",
        "details": "Hospital facility: hospital_key, hospital_name, city, state, bed_count, trauma_level. The deepest level of the physician hierarchy."
      },
      {
        "id": "dim-dx-category",
        "name": "dim_dx_category",
        "kind": "sub",
        "at": [
          4,
          3
        ],
        "cols": [
          {
            "name": "category_key",
            "type": "INT",
            "key": "pk"
          },
          {
            "name": "category_name",
            "type": "VARCHAR"
          },
          {
            "name": "group_name",
            "type": "VARCHAR"
          }
        ],
        "note": "Groups ICD codes into categories for roll-up reporting. Normalization ensures category names are consistent across all diagnoses.",
        "details": "Diagnosis category grouping: category_key, category_name, group_key. Provides mid-level ICD hierarchy for roll-up reporting."
      }
    ]
  }
}
