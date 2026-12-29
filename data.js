/* كل محتوى الموقع هنا. عدّلي، احفظي، واعملي Refresh. */

/* بياناتك ولينكاتك */
const SITE = {
  "name": "Rawda Mohamed",
  "title": "Data Scientist | Machine Learning | Data Analytics | Business Intelligence",
  "location": "Alexandria, Egypt",
  "links": {
    "email": "",
    "linkedin": "",
    "github": "",
    "freelance": ""
  },
  "contactForm": {
    "web3formsKey": ""
  },
  "showPlaceholders": false,
  "heroHeading": "Turning Data Into Intelligence.",
  "heroText": "I'm Rawda Mohamed, a Data Scientist passionate about transforming complex datasets into meaningful insights, predictive models, and data-driven solutions.",
  "positioning": "I turn complex data into meaningful insights and intelligent solutions that help businesses make better decisions.",
  "about": [
    "I study Statistics and Computer Science at the Faculty of Science, Alexandria University, with graduation expected in 2028. That pairing shapes how I work: statistics to ask whether a pattern is real, computing to turn it into something people can use.",
    "My projects cover business analysis in SQL and Python, database design in Oracle, machine learning for fashion recommendation, and deep learning on multispectral satellite imagery.",
    "My path runs from Data Analytics to Data Science and then Data Engineering: first reading data well, then modelling it, then building the systems that deliver it reliably."
  ],
  "interests": [
    "Predictive modelling",
    "Computer vision",
    "Recommendation systems",
    "Remote sensing",
    "Business intelligence",
    "Data storytelling"
  ],
  "path": [
    "Data Analytics",
    "Data Science",
    "Data Engineering"
  ],
  "principles": [
    {
      "title": "Understand the Data",
      "text": "Start with the question and the source: what each field means, what is missing and what cannot be trusted."
    },
    {
      "title": "Discover the Insights",
      "text": "Explore distributions, segments and relationships, and separate real signal from coincidence."
    },
    {
      "title": "Build Intelligent Solutions",
      "text": "Deliver the answer in a usable form: a query, a dashboard, a model or a small application."
    }
  ],
  "closing": "Good decisions start with good data.",
  "photo": "me.jpg",
  "cv": ""
};

/* المشاريع */
const PROJECTS = [
  {
    "slug": "smart-closet",
    "title": "Smart Closet",
    "summary": "A fashion recommendation system that scores clothing compatibility and suggests outfit combinations.",
    "thumbnail": "smart-closet--thumbnail.png",
    "screenshots": [
      "smart-closet--Overview.png",
      "smart-closet--Explore-closet.png",
      "smart-closet--Curated-recommendations.png",
      "smart-closet--Build-your-outfit.png",
      "smart-closet--Compatibility-model-evaluation.png",
      "smart-closet--Model-architecture.svg"
    ],
    "files": [],
    "links": {
      "github": "",
      "demo": "",
      "video": "",
      "notebook": "",
      "dataset": ""
    },
    "whyItMatters": "Helping shoppers see what goes with what supports outfit discovery, cross-selling and better use of a wardrobe or catalogue.",
    "categories": [
      "Data Science & Machine Learning",
      "Deep Learning & Computer Vision",
      "Applied AI Projects"
    ],
    "technologies": [
      "Python",
      "Pandas",
      "NumPy",
      "CLIP",
      "MLP",
      "PyTorch",
      "Machine Learning",
      "Streamlit"
    ],
    "motif": "embedding",
    "featured": true,
    "stats": [
      {
        "value": "76.98%",
        "label": "test accuracy"
      },
      {
        "value": "76.17%",
        "label": "test F1-score"
      },
      {
        "value": "84.53%",
        "label": "test ROC-AUC"
      },
      {
        "value": "251,008",
        "label": "products in the catalog"
      }
    ],
    "overview": "A team project: a Streamlit application for exploring a fashion catalog, viewing curated pairings, building outfits and scoring how compatible they are. My part was the machine learning.",
    "businessProblem": "Large clothing catalogues make it hard to decide which items pair well. Manual styling does not scale to hundreds of thousands of records.",
    "objectives": [
      "Predict whether clothing items are compatible.",
      "Recommend outfit combinations.",
      "Make the recommendations usable through an interactive application."
    ],
    "dataset": "A catalog of 251,008 products in 11 categories, of which 68,451 pieces are model-ready with CLIP embeddings.",
    "preprocessing": [
      "CLIP embeddings (openai/clip-vit-base-patch32, 512 dimensions) for each piece.",
      "Outfit-level features: mean and standard deviation of the CLIP vectors (1,024 features).",
      "4 metadata features: item count, unique categories, average category depth and average related tags.",
      "Feature scaling with StandardScaler."
    ],
    "methodology": [
      "Build one 1,028-feature vector per outfit.",
      "Train a multimodal MLP to classify outfits as compatible or not compatible.",
      "Evaluate on held-out test outfits.",
      "Curated pairings come separately from association analysis of real outfits, not from the ML model."
    ],
    "models": [
      "Multimodal MLP (CLIP + metadata), hidden layers 512 → 256 → 128",
      "Binary classification: compatible / not compatible",
      "Association rules for curated recommendations"
    ],
    "contribution": [
      "Machine learning part of a team project",
      "CLIP image embeddings and feature engineering",
      "Compatibility model development (MLP)",
      "Model training and evaluation"
    ],
    "results": [
      "Accuracy: 76.98%",
      "F1-score: 76.17%",
      "ROC-AUC: 84.53%",
      "The app shows stored predictions for 3,079 held-out test outfits, with correct and incorrect cases.",
      "Live scoring check: the feature pipeline reproduced the saved probability for all 600 outfits tested.",
      "Limitation: the source split is not item- or outfit-disjoint, so results should not be read as generalisation to unseen items."
    ],
    "metrics": [
      "Accuracy, F1-score and ROC-AUC on test data not used in training."
    ]
  },
  {
    "slug": "eurosat-land-cover",
    "title": "EuroSAT Multispectral Land Cover Classification",
    "summary": "Deep learning classification of 13-band satellite images into 10 land-cover classes.",
    "thumbnail": "eurosat-land-cover--thumbnail.jpg",
    "screenshots": [
      "eurosat-land-cover--Land-cover-app-prediction.jpg",
      "eurosat-land-cover--PCA-by-class.png"
    ],
    "files": [],
    "links": {
      "github": "",
      "demo": "",
      "video": "",
      "notebook": "",
      "dataset": ""
    },
    "whyItMatters": "Automated land-cover mapping can support agriculture, urban planning and environmental monitoring without labelling imagery by hand.",
    "categories": [
      "Deep Learning & Computer Vision",
      "Data Science & Machine Learning",
      "Applied AI Projects"
    ],
    "technologies": [
      "Python",
      "PCA",
      "CNN",
      "Deep Learning",
      "Computer Vision",
      "Remote Sensing",
      "FastAPI",
      "Streamlit",
      "ONNX Runtime"
    ],
    "motif": "bands",
    "featured": true,
    "stats": [
      {
        "value": "27,000",
        "label": "TIFF images"
      },
      {
        "value": "10",
        "label": "land-cover classes"
      },
      {
        "value": "13",
        "label": "spectral bands"
      },
      {
        "value": "64×64",
        "label": "pixels per image"
      }
    ],
    "overview": "A team project (DEPI, Round 5) classifying multispectral EuroSAT-MS satellite images, from data exploration and CNN experiments to an API and an application that shows the predicted class, its confidence and all ten class scores.",
    "businessProblem": "Reading land use from satellite imagery by eye is slow. Multispectral sensors capture information beyond visible colour that a model can use.",
    "objectives": [
      "Classify each image into one of 10 land-cover classes.",
      "Study the effect of dimensionality reduction with PCA.",
      "Make the model usable through an API and application."
    ],
    "dataset": "EuroSAT-MS: 27,000 TIFF images of 64×64 pixels with 13 spectral bands across 10 classes.",
    "preprocessing": [
      "Input: 13 spectral bands per image.",
      "StandardScaler applied to pixel values.",
      "PCA keeping the first 4 principal components.",
      "Reshaped back to 64×64 images with 4 channels.",
      "Split: 70% training, 15% validation, 15% testing."
    ],
    "methodology": [
      "Explore the multispectral data.",
      "Run CNN experiments with all 13 bands and with PCA components.",
      "Adapt SmallCNN to take 4 PCA components while still predicting 10 classes.",
      "Load the checkpoint, scaler and PCA in one inference step that returns the prediction and confidence.",
      "Serve it through FastAPI (/predict, /explain, /health, /monitor/status) with a Streamlit interface."
    ],
    "models": [
      "SmallCNN (13 spectral bands)",
      "PCA-based SmallCNN, served with ONNX Runtime"
    ],
    "metrics": [
      "Accuracy (test accuracy for the SmallCNN experiment)."
    ],
    "results": [
      "SmallCNN on all 13 spectral bands: 93.85% test accuracy.",
      "PCA-based experiment: 97.48% accuracy.",
      "Model served in the application (PCA SmallCNN): 96.77% recorded on the EuroSAT test split.",
      "These are separate documented evaluations and should not be read as a like-for-like comparison."
    ],
    "contribution": [
      "My role: PCA and model integration.",
      "Implemented PCA-based preprocessing for 13-band imagery, using StandardScaler and PCA to reduce 13 bands to 4 components.",
      "Adapted the PCA-SmallCNN model to the 4-component input.",
      "Built the inference step (app/inference.py): loading the model, scaler and PCA, preparing images and returning prediction and confidence.",
      "Connected the model to the FastAPI backend, keeping the existing endpoints.",
      "Ran the Streamlit interface against the backend with the PCA-SmallCNN model."
    ],
    "wanted": [
      "Spectral band examples",
      "Confusion matrix",
      "Model architecture"
    ],
    "eda": [
      "Spectral signatures compared across the 10 classes.",
      "PCA by class: the first two components explain 57.76% and 26.34% of the variance (84.10% together).",
      "SeaLake separates clearly in this view, while several other classes overlap."
    ]
  },
  {
    "slug": "adventureworks-analysis",
    "title": "AdventureWorks Business Analysis",
    "summary": "SQL and Python analysis of customers, products, sales, territories and time trends in AdventureWorks2022.",
    "thumbnail": "adventureworks-analysis--thumbnail.jpg",
    "screenshots": [
      "adventureworks-analysis--Yearly-revenue.png",
      "adventureworks-analysis--Monthly-revenue-trend.png",
      "adventureworks-analysis--Top-10-customers.png",
      "adventureworks-analysis--Top-10-products-by-revenue.png",
      "adventureworks-analysis--Revenue-by-sales-territory.png"
    ],
    "files": [
      "adventureworks-analysis--AdventureWorks-sales-story.pdf"
    ],
    "links": {
      "github": "",
      "demo": "",
      "video": "",
      "notebook": "",
      "dataset": ""
    },
    "whyItMatters": "Knowing which customers, products and regions drive sales, and when, is the basis for stock, marketing and budget decisions.",
    "categories": [
      "Data Analytics & Business Intelligence",
      "SQL & Database Projects"
    ],
    "technologies": [
      "SQL Server",
      "SQL",
      "Python",
      "Pandas",
      "SQLAlchemy"
    ],
    "motif": "bars",
    "featured": true,
    "overview": "A sales analysis of AdventureWorks2022 covering 2011 to mid-2014: four SQL views in SQL Server, read into Python for validation and analysis, then shared as charts and CSV exports.",
    "businessProblem": "Sales data spread over many related tables does not answer management questions until it is joined, summarised and compared.",
    "objectives": [
      "Analyse customers, products, sales and territories.",
      "Examine performance over time.",
      "Prepare clean data for a dashboard."
    ],
    "dataset": "AdventureWorks2022, Microsoft's sample business database. Four views (sales by month, customers, products, territories) plus an order-level query over 31,465 orders.",
    "preprocessing": [
      "Four SQL views: vw_SalesSummary, vw_CustomerSummary, vw_ProductSummary and vw_TerritorySummary.",
      "Read-only connection with SQLAlchemy and pyodbc, loaded into Pandas.",
      "Checked data types, missing values and duplicates: no missing values or duplicate rows in any view.",
      "Limitation: the customer view includes only customers who placed an order."
    ],
    "methodology": [
      "Connect to SQL Server.",
      "Load the views into Pandas.",
      "Validate the data.",
      "Analyse growth, customer segments, products and territories.",
      "Share charts and export six CSV files ready for a dashboard."
    ],
    "contribution": [
      "SQL querying",
      "Data extraction",
      "Data analysis using Python",
      "Customer, product, sales, territory and time-based analysis",
      "Preparing data for dashboard development"
    ],
    "stats": [
      {
        "value": "$123.2M",
        "label": "total revenue"
      },
      {
        "value": "31,465",
        "label": "orders"
      },
      {
        "value": "19,119",
        "label": "customers"
      },
      {
        "value": "266",
        "label": "products sold"
      }
    ],
    "eda": [
      "Descriptive statistics and customer segmentation.",
      "Monthly and yearly revenue trends.",
      "Top 10 customers and top 10 products.",
      "Revenue by sales territory."
    ],
    "results": [
      "Total revenue of $123.2M; 2013 was the best year at $49.0M.",
      "Revenue grew 166% in 2012 and 30% in 2013. The 2014 figure covers only part of the year.",
      "323 Premium customers (1.7%, spending $50K or more) generated 70.5% of revenue.",
      "Mountain-200 Black, 38 was the top product by revenue ($4.40M).",
      "Southwest was the top territory ($27.2M); Australia had the most orders (6,843)."
    ],
    "insights": [
      "Revenue depends heavily on a small group of customers, so retaining them matters.",
      "From 2012 to 2013 orders rose from 3,915 to 14,182 while average order value fell from $9,623 to $3,453.",
      "Accessories bring unit volume and bikes bring revenue, which suggests pairing accessories with bike sales.",
      "Territories earn revenue differently (order volume or order size), so each needs its own sales approach."
    ]
  },
  {
    "slug": "sephora-ingredients",
    "title": "What's Inside the Price? Ingredient Analysis of Sephora Products",
    "summary": "Exploring how ingredients and product characteristics relate to customer ratings across 8,494 products.",
    "thumbnail": "",
    "screenshots": [],
    "files": [],
    "links": {
      "github": "",
      "demo": "",
      "video": "",
      "notebook": "",
      "dataset": ""
    },
    "whyItMatters": "Brands and retailers can use this kind of analysis to question assumptions about what customers reward: price, ingredients or popularity.",
    "categories": [
      "Data Analytics & Business Intelligence",
      "Data Science & Machine Learning"
    ],
    "technologies": [
      "Python",
      "Pandas",
      "NumPy",
      "Data Visualization"
    ],
    "motif": "scatter",
    "stats": [
      {
        "value": "8,494",
        "label": "products"
      },
      {
        "value": "27",
        "label": "columns"
      },
      {
        "value": "≈4.19",
        "label": "average rating"
      },
      {
        "value": "≈448.5",
        "label": "average reviews per product"
      }
    ],
    "overview": "A consumer analytics study of Sephora product information, with a focus on ingredients, ratings and reviews.",
    "businessProblem": "Price alone does not say what is in a product or how customers judge it.",
    "objectives": [
      "Explore product information and ingredients.",
      "Analyse ratings and reviews.",
      "Investigate relationships between product characteristics and ratings.",
      "Identify potential business insights."
    ],
    "dataset": "product_info.csv: 8,494 products and 27 columns.",
    "methodology": [
      "Product information exploration.",
      "Ingredient analysis.",
      "Rating and review analysis.",
      "Relationship analysis between characteristics and ratings."
    ],
    "contribution": [],
    "wanted": [
      "EDA visualizations",
      "Ingredient insights",
      "Product analysis"
    ]
  },
  {
    "slug": "oracle-gym-database",
    "title": "Oracle Gym Database Management",
    "summary": "A relational Oracle database for gym management, with keys, constraints and validation.",
    "thumbnail": "",
    "screenshots": [],
    "files": [],
    "links": {
      "github": "",
      "demo": "",
      "video": "",
      "notebook": "",
      "dataset": ""
    },
    "whyItMatters": "A well-constrained database stops bad records at the door, so member data and every report built on it can be trusted.",
    "categories": [
      "SQL & Database Projects"
    ],
    "technologies": [
      "Oracle",
      "SQL",
      "Database Design"
    ],
    "motif": "schema",
    "overview": "Schema design and implementation for gym management in Oracle Database.",
    "businessProblem": "Member, fitness and workout records kept without rules drift into duplicates, gaps and orphaned entries.",
    "objectives": [
      "Design a relational schema.",
      "Enforce data validation with constraints.",
      "Protect referential integrity between tables."
    ],
    "dataset": "Tables: MEMBERS, FITNESS_INFORMATION, WORKOUT_INFORMATION and GYM_STAGING.",
    "methodology": [
      "Database schema design.",
      "Relational tables with primary and foreign keys.",
      "Constraints and data validation.",
      "Referential integrity."
    ],
    "contribution": [],
    "wanted": [
      "ERD diagram",
      "Database schema",
      "SQL examples",
      "Data integrity results",
      "Project documentation"
    ]
  },
  {
    "slug": "ai-maze-solver",
    "title": "AI Maze Solver",
    "summary": "A Python project that applies artificial intelligence search to find a path through a maze.",
    "thumbnail": "",
    "screenshots": [],
    "files": [],
    "links": {
      "github": "",
      "demo": "",
      "video": "",
      "notebook": "",
      "dataset": ""
    },
    "whyItMatters": "The same pathfinding ideas underpin routing, navigation and planning problems.",
    "categories": [
      "Applied AI Projects"
    ],
    "technologies": [
      "Python",
      "Artificial Intelligence",
      "Search Algorithms"
    ],
    "motif": "maze",
    "overview": "An AI-based maze-solving project written in Python. Algorithm details and results will be expanded.",
    "businessProblem": "Given a start, a goal and walls in between, find a valid route efficiently.",
    "contribution": [],
    "wanted": [
      "Maze representation",
      "Search algorithm explanation",
      "Pathfinding visualization",
      "Screenshots"
    ]
  }
];

/* تصنيفات المشاريع */
const CATEGORIES = [
  "Data Science & Machine Learning",
  "Data Analytics & Business Intelligence",
  "Deep Learning & Computer Vision",
  "SQL & Database Projects",
  "Applied AI Projects"
];

/* المهارات */
const SKILLS = [
  {
    "group": "Programming & Data Manipulation",
    "items": [
      "Python",
      "SQL",
      "Pandas",
      "NumPy"
    ]
  },
  {
    "group": "Data Analysis & Visualization",
    "items": [
      "Excel",
      "Power BI",
      "Tableau",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualization"
    ]
  },
  {
    "group": "Machine Learning",
    "items": [
      "Scikit-learn",
      "Classification",
      "Model Evaluation",
      "Feature Engineering",
      "Deep Learning",
      "Computer Vision",
      "NLP fundamentals"
    ]
  },
  {
    "group": "Databases & Tools",
    "items": [
      "SQL Server",
      "Oracle",
      "Git & GitHub",
      "Jupyter Notebook",
      "Streamlit"
    ]
  }
];

/* المشاريع اللي بتثبت كل مهارة (slug) */
const EVIDENCE = {
  "Python": [
    "smart-closet",
    "adventureworks-analysis",
    "sephora-ingredients",
    "ai-maze-solver"
  ],
  "SQL": [
    "adventureworks-analysis",
    "oracle-gym-database"
  ],
  "Pandas": [
    "smart-closet",
    "adventureworks-analysis",
    "sephora-ingredients"
  ],
  "NumPy": [
    "smart-closet",
    "sephora-ingredients"
  ],
  "Excel": [],
  "Data Cleaning": [
    "adventureworks-analysis",
    "smart-closet"
  ],
  "Exploratory Data Analysis": [
    "adventureworks-analysis",
    "sephora-ingredients"
  ],
  "Data Visualization": [
    "adventureworks-analysis",
    "sephora-ingredients"
  ],
  "Classification": [
    "eurosat-land-cover"
  ],
  "Model Evaluation": [
    "smart-closet",
    "eurosat-land-cover"
  ],
  "Feature Engineering": [
    "smart-closet"
  ],
  "Deep Learning": [
    "eurosat-land-cover"
  ],
  "Computer Vision": [
    "smart-closet",
    "eurosat-land-cover"
  ],
  "SQL Server": [
    "adventureworks-analysis"
  ],
  "Oracle": [
    "oracle-gym-database"
  ],
  "Streamlit": [
    "smart-closet",
    "eurosat-land-cover"
  ]
};

/* الشهادات */
const CERTIFICATIONS = [
  {
    "id": "cisco-data-science",
    "name": "Data Science Badge",
    "issuer": "Cisco Networking Academy",
    "date": "",
    "credentialId": "",
    "verifyUrl": "",
    "file": ""
  },
  {
    "id": "ibm-data-science",
    "name": "Data Science Certificate / Badge",
    "issuer": "IBM",
    "date": "",
    "credentialId": "",
    "verifyUrl": "",
    "file": ""
  },
  {
    "id": "nti-training",
    "name": "Training Program — Accepted Participant",
    "issuer": "NTI",
    "date": "",
    "credentialId": "",
    "verifyUrl": "",
    "file": ""
  }
];

/* الخط الزمني */
const JOURNEY = [
  {
    "when": "Expected 2028",
    "type": "Academic",
    "title": "B.Sc., Statistics and Computer Science",
    "text": "Faculty of Science, Alexandria University."
  },
  {
    "when": "NTI",
    "type": "Training",
    "title": "NTI Training Program",
    "text": "Accepted participant."
  },
  {
    "when": "Credentials",
    "type": "Milestone",
    "title": "Cisco and IBM data science credentials",
    "text": "Data Science badge from Cisco Networking Academy and an IBM Data Science certificate / badge."
  },
  {
    "when": "Portfolio",
    "type": "Project",
    "title": "Six practical projects",
    "text": "Machine learning, computer vision, business analysis, databases and AI search."
  }
];

/* الخدمات */
const SERVICES = [
  {
    "title": "Data Analysis & Insights",
    "text": "Answer specific business questions from your data.",
    "value": "Decisions backed by evidence instead of guesswork."
  },
  {
    "title": "Data Cleaning & Preparation",
    "text": "Fix duplicates, gaps and inconsistent formats.",
    "value": "Reliable numbers and less manual rework."
  },
  {
    "title": "Excel Data Analysis & Dashboards",
    "text": "Structured workbooks, formulas and summary views.",
    "value": "Clear reporting in a tool your team already uses."
  },
  {
    "title": "Power BI Dashboards",
    "text": "Interactive reports for the metrics you track.",
    "value": "One shared view of performance."
  },
  {
    "title": "SQL Queries & Database Analysis",
    "text": "Queries, schema review and data extraction.",
    "value": "Faster access to answers held in your database."
  },
  {
    "title": "Machine Learning Solutions",
    "text": "Prototype classification and recommendation models, with honest evaluation.",
    "value": "Test whether a model is worth building before investing more."
  },
  {
    "title": "Exploratory Data Analysis",
    "text": "A first structured look at a new dataset.",
    "value": "Know its patterns, limits and next steps early."
  },
  {
    "title": "Data Visualization & Reporting",
    "text": "Charts and written findings for a non-technical audience.",
    "value": "Results people can understand and act on."
  }
];
