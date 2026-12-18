/* ===== EDIT THIS FILE: your details and projects ===== */
const PROFILE = {
  name: "Saksham Mishra",
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
  location: "Your city, Country",
  degree: "Your degree, Your university",
  resume: "" /* e.g. "assets/resume.pdf" (leave empty to hide) */
};
/* github: repo link | powerbi: "Publish to web" embed URL (iframe src) | demo: optional live link */
const PROJECTS = [
 {id:"margin",cat:"bi",type:"Power BI · SQL",title:"Retail Margin Leak Dashboard",
  summary:"Finds the products, stores and discount rules that quietly erode profit across a multi-store retailer.",
  problem:"Revenue looked healthy but gross margin kept slipping, and no single view linked discounts, returns and supplier costs to profit.",
  approach:["Modelled a star schema in SQL (sales, products, stores, promotions) and loaded it into Power BI.","Wrote DAX measures for margin %, discount depth, return rate and price variance vs supplier cost.","Added a drill-through page ranking the 20 SKUs that leak the most margin each month."],
  impact:"Goal: surface the top 5 margin leaks and quantify the profit recovered if each is fixed.",
  stack:["Power BI","DAX","SQL","Star schema"],github:"",demo:"",powerbi:""},
 {id:"cash",cat:"excel",type:"Advanced Excel",title:"SME Cash-Flow Forecast & Scenario Model",
  summary:"A 12-month cash runway model with best, base and worst cases in one switchable workbook.",
  problem:"Small businesses plan cash in scattered sheets, so shortfalls are discovered too late to act on.",
  approach:["Cleaned bank exports with Power Query and categorised transactions using XLOOKUP rules.","Built a driver-based forecast (receivable days, payable days, seasonality) with a scenario selector.","Created a dashboard showing runway, lowest-cash month and a sensitivity table."],
  impact:"Goal: flag a cash shortfall at least 8 weeks ahead under the worst-case scenario.",
  stack:["Excel","Power Query","XLOOKUP","Data tables","VBA"],github:"",demo:"",powerbi:""},
 {id:"churn",cat:"ml",type:"Machine learning",title:"Subscription Churn Predictor & Retention Playbook",
  summary:"Predicts who will cancel next month and which retention offer is worth sending to whom.",
  problem:"Blanket discounts waste budget on customers who would have stayed anyway.",
  approach:["Engineered usage, billing and support features from SQL event tables.","Compared logistic regression, XGBoost and LightGBM, tuned for recall at a fixed contact budget.","Explained drivers with SHAP and segmented customers by likely response to each offer."],
  impact:"Goal: beat a rule-based baseline on precision in the top 10% and estimate net revenue saved.",
  stack:["Python","scikit-learn","XGBoost","SHAP","SQL"],github:"",demo:"",powerbi:""},
 {id:"shelf",cat:"ai",type:"Computer vision · Deep learning",title:"Shelf Gap Detector for Retail",
  summary:"Spots empty shelf space in store photos and turns it into a prioritised restock list.",
  problem:"Out-of-stock shelves cost sales, but manual shelf audits are slow and inconsistent.",
  approach:["Labelled a small shelf dataset and fine-tuned a YOLO detector for products and gaps.","Used augmentation and transfer learning to cope with limited data and uneven lighting.","Shipped a Streamlit app reporting gap % per aisle with a restock priority table."],
  impact:"Goal: reach mAP above 0.8 on gap detection and cut audit time per aisle.",
  stack:["Python","PyTorch","YOLO","OpenCV","Streamlit"],github:"",demo:"",powerbi:""},
 {id:"voc",cat:"ai",type:"NLP",title:"Voice of Customer: Aspect-Based Review Mining",
  summary:"Turns thousands of reviews into themes marketing can act on, scored by sentiment and trend.",
  problem:"Star ratings hide why customers are unhappy. Marketing needs themes like price, delivery or quality.",
  approach:["Cleaned and deduplicated reviews, then extracted aspects with a transformer model.","Fine-tuned a sentiment classifier per aspect and tracked each theme week by week.","Linked rising negative themes to campaign and product-page copy changes."],
  impact:"Goal: rank the top 10 complaint themes and test whether fixing messaging lifts conversion.",
  stack:["Python","Hugging Face","spaCy","Transformers","Plotly"],github:"",demo:"",powerbi:""},
 {id:"copilot",cat:"ai",type:"Gen AI",title:"Ask the Data: Natural-Language Analytics Copilot",
  summary:"Ask a business question in plain English and get a checked SQL query, a chart and a written summary.",
  problem:"Business teams wait days for simple data pulls, and unchecked AI-written SQL can quietly return wrong numbers.",
  approach:["Gave an LLM the schema and a business glossary through RAG so metrics are defined consistently.","Added guardrails: read-only access, query validation and a result sanity check.","Built a 50-question evaluation set to measure accuracy after every change."],
  impact:"Goal: reach 85%+ correct answers on the evaluation set, with every answer showing its SQL.",
  stack:["Python","LLM APIs","RAG","SQL","LangChain"],github:"",demo:"",powerbi:""}
];

/* ===== CHATBOT KNOWLEDGE: fill these in so the bot can answer recruiters =====
   Anything left empty ("" or []) makes the bot say it isn't added yet and point to your contact form.
   The bot only says what is written here, so it never invents facts about you. */
const BOT = {
  summary: "Saksham is a student targeting analyst roles (business, data, BI, Power BI, research and marketing analyst), skilled in Excel, SQL, Python, machine learning, deep learning, computer vision, NLP and Gen AI.",
  education: "",        // e.g. "BSc Computer Science, University of X (2023–2026), expected grade: First"
  experience: [],       // e.g. [{role:"Data Analyst Intern", org:"Company", period:"Jun–Aug 2025", detail:"Built a Power BI sales report used by 20 managers."}]
  certifications: [],   // e.g. ["Microsoft PL-300 Power BI Data Analyst"]
  availability: "",     // e.g. "Available from July 2026 for full-time roles and internships."
  noticePeriod: "",     // e.g. "No notice period (student)."
  salary: "",           // e.g. "Open to discussion based on role and location."
  workMode: "",         // e.g. "Open to remote, hybrid or on-site."
  relocation: "",       // e.g. "Open to relocating within the UK."
  workAuth: "",         // e.g. "Authorised to work in the UK."
  languages: [],        // e.g. ["English (fluent)", "Hindi (native)"]
  strengths: [],        // e.g. ["Explains numbers clearly to non-technical teams", "Fast learner"]
  replyTime: "Saksham usually replies within one working day."
};
