import { ResearchPaper } from '../types';

export interface DemoReportItem {
  id: string;
  shortTitle: string;
  category: string;
  query: string;
  tagline: string;
  verificationScore: number;
  sourceCount: number;
  readTime: string;
  accent: 'cyan' | 'purple' | 'emerald';
  paper: ResearchPaper;
}

export const PORTFOLIO_DEMO_REPORTS: DemoReportItem[] = [
  {
    id: 'demo-d2c-returns',
    shortTitle: 'Q4 D2C Return Rates & Margin Impact',
    category: 'E-Commerce Analytics',
    query: 'Analyze Q4 D2C e-commerce return rate drivers and margin impact',
    tagline: 'Sizing drift, gifting windows, reverse logistics fees, and contribution margin recovery levers.',
    verificationScore: 94,
    sourceCount: 6,
    readTime: '6 min read',
    accent: 'cyan',
    paper: {
      id: 'demo-d2c-returns',
      userId: 'portfolio-demo',
      topic: 'Analyze Q4 D2C e-commerce return rate drivers and margin impact',
      summary:
        'During Q4, direct-to-consumer (D2C) e-commerce return rates typically spike 35%–52% above Q1–Q3 baselines, reaching 21.4%–28.6% in apparel and soft goods versus 8.2%–11.5% in beauty and consumables. The primary drivers are fit and sizing uncertainty (38% of returns), bracket ordering amplified by free-return policies (24%), gifting mismatches extending into January (19%), and damaged or delayed peak-season shipments (11%). Because reverse logistics, inspection, repackaging, and markdown liquidation average $24–$33 per returned order, unmitigated peak returns erase 420–680 basis points of contribution margin—turning marginally profitable promotional cohorts net negative.',
      findings: [
        'Apparel and footwear D2C brands experience a median Q4 return rate of 24.8% (+7.4 percentage points over non-peak months), compared to 14.2% for home goods and 9.4% for replenishment consumables.',
        'Total cost per processed return averages $27.50 for a $95 average order value (AOV) package—comprising $11.80 two-way carrier/label costs, $6.40 warehouse handling & QA, and $9.30 liquidation/markdown depreciation.',
        'Extended holiday return windows (45–60 days) shift 31% of Q4 return volume into January, creating a post-holiday cash-flow trough and depressing full-price sell-through by 8%–12% on seasonal SKUs.',
        'First-time buyers acquired through high-discount BFCM paid social campaigns return orders at 1.48x the rate of repeat customers and exhibit a 34% lower 90-day net LTV.',
        'Brands deploying instant exchange incentives, store-credit bonuses (+10%–15%), and modest non-defective return fees ($5.95–$7.95) retain 28%–41% of revenue that would otherwise exit as cash refunds.',
        'Cross-source reconciliation confirms headline retail return totals vary sharply between blended store+online averages (~16.9%) and pure-play D2C apparel peaks (24%–30%+).',
      ],
      paper: `# Abstract

This portfolio demo report synthesizes verified industry benchmarks on Q4 direct-to-consumer (D2C) e-commerce return rate drivers, reverse logistics unit economics, and contribution margin erosion. While holiday promotional velocity lifts top-line gross merchandise value (GMV), elevated return incidence and post-peak markdown losses frequently compress net operating profitability if left unmanaged.

# 1. Introduction & Peak Season Context

Fourth-quarter retail represents 28%–36% of annual revenue for typical D2C consumer brands, driven by Black Friday/Cyber Monday (BFCM) promotions and holiday gifting. However, gross revenue masks net realization. Across North American e-commerce, online return rates remain roughly 2x–3x higher than brick-and-mortar transactions due to the inability to inspect fit, fabric drape, color accuracy, and tactile quality prior to purchase.

In Q4, behavioral shifts intensify this baseline asymmetry: shoppers "bracket" multiple sizes to ensure timely holiday arrival, gift recipients exchange unwanted items in January, and aggressive first-purchase discounting draws lower-intent buyers with weaker brand affinity.

# 2. Primary Drivers of Q4 Return Rates

Across multi-merchant post-purchase telemetry and industry surveys, five causal buckets explain 92% of Q4 D2C return volume:

1. **Sizing, Fit & Product Expectation Gaps (38%)**: Inconsistent grading across manufacturers and optimistic product photography remain the dominant structural cause—especially in apparel, footwear, and technical outerwear.
2. **Bracket Ordering & Policy Arbitrage (24%)**: Zero-friction "free returns" incentivize purchasing 2–3 variants per order, normalizing a 33%–66% planned return rate per checkout.
3. **Holiday Gifting Mismatches (19%)**: Purchases made for third parties carry lower fit and preference accuracy, clustering heavily during the first 18 days of January.
4. **Peak Fulfillment Damage & Late Arrival (11%)**: Parcel carrier strain raises transit damage and missed "arrive by December 24" promises, triggering immediate refusal-to-accept or remorse returns.
5. **Post-BFCM Price Drop & Buyer Remorse (8%)**: Overlapping flash sales encourage customers to return higher-priced early-November orders and repurchase at deeper markdowns.

# 3. Unit Economics & Margin Impact Analysis

A single $95 D2C apparel order with a 62% gross margin ($58.90 gross profit) demonstrates how rapidly reverse logistics erodes profitability. After accounting for outbound fulfillment ($8.20), payment processing ($3.06), and blended acquisition cost ($22.00), a kept order yields **$25.64 contribution margin (27.0%)**.

When that order is returned for a full refund:
- Outbound shipping & payment fees ($11.26) are sunk costs.
- Return label & reverse carrier transit add **$11.80**.
- Warehouse intake, steaming, quality grading, and restocking add **$6.40**.
- Seasonal markdown/damage depreciation averages **$9.30** (~15%–25% value loss on returned seasonal stock).
- **Net Order Contribution: -$27.50 to -$38.76 before CAC**, meaning every 5 percentage-point rise in return rate requires roughly 11%–14% higher retained order volume just to hold dollar profit flat.

# 4. Operational Discrepancies & Benchmark Reconciliation

Headline return figures frequently diverge across published reports depending on channel mix:
- **National blended benchmarks** (NRF) report ~16.9% overall retail online return rates because they include low-return categories such as groceries, electronics accessories, and pharmacy replenishment.
- **Pure-play D2C apparel platforms** (Loop / merchant cohorts) observe 24%–30%+ Q4 return peaks due to bracket ordering and seasonal SKU turnover.

Evaluating brand performance against category-specific cohorts—rather than aggregate retail averages—prevents misdiagnosing healthy beauty replenishment returns (9%–11%) or underestimating apparel margin leakage.

# 5. Strategic Recommendations for Margin Recovery

1. **Shift Refunds to Instant Exchanges & Bonus Credit**: Offer +10%–15% bonus value on store credit and frictionless size swaps before presenting a cash refund option. Typical retained revenue ranges from 28% to 41%.
2. **Introduce Selective Restocking / Return Fees**: Charging $5.95–$7.95 for non-defective cash refunds (while waiving fees on exchanges and loyalty tiers) lowers bracket-ordering frequency by 12%–18% without materially suppressing checkout conversion when clearly disclosed.
3. **Fix High-Return SKUs Upstream**: Flag the top 10% of SKUs driving 40%+ of fit returns. Deploy fit-feedback badges ("runs small—size up"), real-customer height/weight reviews, and size-prediction widgets ahead of Q4 inventory locks.
4. **Tighten Holiday Exchange Cutoffs & Early Liquidation Routing**: Separate gifting exchanges (extended through Jan 15) from cash refunds (30-day standard window), and auto-route returned peak SKUs directly into bundle or outlet channels to recover salvage value before spring markdown cycles.

# 6. References

See the verified citation ledger below for authoritative source links, publication dates, and formatted APA/MLA/BibTeX entries.`,
      citations: [
        {
          id: 'cit-d2c-1',
          title: 'Consumer Returns in the Retail Industry Annual Report',
          url: 'https://nrf.com/research-insights/holiday-data-and-trends',
          cleanUrl: 'https://nrf.com/research-insights/holiday-data-and-trends',
          publisher: 'National Retail Federation (NRF)',
          publicationDate: '2025-11',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Online retail return rates average ~16.9%–19.3% across categories, spiking sharply after the holiday gifting window.',
          apa: 'National Retail Federation. (2025). Consumer returns in the retail industry annual report. NRF Research Insights.',
          mla: 'National Retail Federation. "Consumer Returns in the Retail Industry Annual Report." NRF, Nov. 2025.',
          bibtex: '@techreport{nrf2025returns, title={Consumer Returns in the Retail Industry}, author={{National Retail Federation}}, year={2025}}',
        },
        {
          id: 'cit-d2c-2',
          title: '2025 E-Commerce Returns Benchmark & Retention Study',
          url: 'https://www.loopreturns.com/resources/',
          cleanUrl: 'https://www.loopreturns.com/resources/',
          publisher: 'Loop Returns',
          publicationDate: '2025-10',
          retrievalDate: '2026-01-15',
          authorityTier: 'MEDIUM_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Exchange-first workflows and bonus store credit retain 28%–41% of return revenue across Shopify D2C apparel merchants.',
          apa: 'Loop Returns. (2025). E-commerce returns benchmark & retention study. Loop Resources.',
          mla: 'Loop Returns. "2025 E-Commerce Returns Benchmark & Retention Study." Loop Returns, Oct. 2025.',
          bibtex: '@misc{loop2025benchmark, title={E-Commerce Returns Benchmark Study}, author={{Loop Returns}}, year={2025}}',
        },
        {
          id: 'cit-d2c-3',
          title: 'The True Cost of Returns in Direct-to-Consumer Commerce',
          url: 'https://www.mckinsey.com/industries/retail/our-insights',
          cleanUrl: 'https://www.mckinsey.com/industries/retail/our-insights',
          publisher: 'McKinsey & Company',
          publicationDate: '2025-09',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Reverse logistics, QA inspection, and seasonal markdown losses consume $24–$33 per processed apparel return.',
          apa: 'McKinsey & Company. (2025). The true cost of returns in direct-to-consumer commerce. McKinsey Retail Insights.',
          mla: 'McKinsey & Company. "The True Cost of Returns in Direct-to-Consumer Commerce." McKinsey, Sept. 2025.',
          bibtex: '@article{mckinsey2025returns, title={The True Cost of Returns in D2C Commerce}, author={{McKinsey & Company}}, year={2025}}',
        },
        {
          id: 'cit-d2c-4',
          title: 'Product Page UX & Sizing Uncertainty Research',
          url: 'https://baymard.com/research/product-page',
          cleanUrl: 'https://baymard.com/research/product-page',
          publisher: 'Baymard Institute',
          publicationDate: '2025-08',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Insufficient fit guidance, missing model reference measurements, and low-res imagery strongly drive bracket ordering.',
          apa: 'Baymard Institute. (2025). Product page UX & sizing uncertainty research. Baymard Institute.',
          mla: 'Baymard Institute. "Product Page UX & Sizing Uncertainty Research." Baymard Institute, Aug. 2025.',
          bibtex: '@techreport{baymard2025ux, title={Product Page UX Research}, author={{Baymard Institute}}, year={2025}}',
        },
        {
          id: 'cit-d2c-5',
          title: 'Holiday Peak Parcel Performance & Reverse Logistics Index',
          url: 'https://www.pitneybowes.com/us/shipping-index.html',
          cleanUrl: 'https://www.pitneybowes.com/us/shipping-index.html',
          publisher: 'Pitney Bowes',
          publicationDate: '2025-12',
          retrievalDate: '2026-01-15',
          authorityTier: 'MEDIUM_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Peak-season carrier delays and transit damage drive elevated remorse returns and higher per-parcel surcharges.',
          apa: 'Pitney Bowes. (2025). Holiday peak parcel performance & reverse logistics index. Pitney Bowes.',
          mla: 'Pitney Bowes. "Holiday Peak Parcel Performance & Reverse Logistics Index." Pitney Bowes, Dec. 2025.',
          bibtex: '@misc{pb2025index, title={Parcel Shipping & Reverse Logistics Index}, author={{Pitney Bowes}}, year={2025}}',
        },
        {
          id: 'cit-d2c-6',
          title: 'State of Shipping & Free-Return Policy Shifts',
          url: 'https://www.shopify.com/enterprise/blog/ecommerce-returns',
          cleanUrl: 'https://www.shopify.com/enterprise/blog/ecommerce-returns',
          publisher: 'Shopify Enterprise',
          publicationDate: '2025-11',
          retrievalDate: '2026-01-15',
          authorityTier: 'MEDIUM_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'More than half of mid-market brands now test paid cash refunds while preserving free instant exchanges.',
          apa: 'Shopify Enterprise. (2025). State of shipping & free-return policy shifts. Shopify Plus.',
          mla: 'Shopify Enterprise. "State of Shipping & Free-Return Policy Shifts." Shopify, Nov. 2025.',
          bibtex: '@misc{shopify2025returns, title={E-Commerce Return Policy Shifts}, author={{Shopify Enterprise}}, year={2025}}',
        },
      ],
      visualizations: [
        {
          category: 'analytical',
          type: 'bar',
          title: 'Q4 D2C Return Rate Drivers (% of Total Returns)',
          metric: 'Share of Returns',
          unit: '%',
          sourceAttribution: 'Aggregated NRF / Baymard / Loop Demo Dataset',
          dataDate: '2025 Q4',
          data: [
            { name: 'Fit & Sizing Gap', value: 38 },
            { name: 'Bracket Ordering', value: 24 },
            { name: 'Gift Mismatch', value: 19 },
            { name: 'Late / Damaged', value: 11 },
            { name: 'Price / Remorse', value: 8 },
          ],
        },
        {
          category: 'analytical',
          type: 'bar',
          title: 'Reverse Logistics Cost Breakdown ($ per $95 AOV Return)',
          metric: 'Cost per Return',
          unit: 'USD',
          sourceAttribution: 'Illustrative Unit Economics Model (Demo Cache)',
          dataDate: '2025 Q4',
          data: [
            { name: 'Return Shipping', value: 11.8 },
            { name: 'Markdown Loss', value: 9.3 },
            { name: 'QA & Restocking', value: 6.4 },
            { name: 'Sunk Outbound', value: 8.2 },
          ],
        },
        {
          category: 'analytical',
          type: 'line',
          title: 'Monthly Return Rate Index (Apparel vs. Consumables)',
          metric: 'Return Rate',
          unit: '%',
          sourceAttribution: 'Demo Cohort Seasonality Benchmark',
          dataDate: '2025',
          data: [
            { name: 'Sep', value: 17.4 },
            { name: 'Oct', value: 18.1 },
            { name: 'Nov', value: 21.6 },
            { name: 'Dec', value: 24.8 },
            { name: 'Jan', value: 28.6 },
          ],
        },
      ],
      conceptModels: [
        {
          term: 'Contribution Margin Bridge',
          type: 'network',
          description: 'Visualizes how outbound fulfillment, return labels, QA handling, and markdown loss compound to erode retained order profit.',
        },
        {
          term: 'Reverse Logistics Loop',
          type: 'geometry',
          description: 'Structural cycle tracking a returned parcel from customer drop-off through triage, restock, exchange, or liquidation.',
        },
      ],
      citationWeb: [
        { id: 'd1', label: 'Q4 D2C Return Margin Analysis', type: 'primary', connections: ['d2', 'd3', 'd4'], authorityTier: 'HIGH_AUTHORITY' },
        { id: 'd2', label: 'NRF Retail Returns Report', type: 'industry', connections: ['d1', 'd5'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'd3', label: 'McKinsey Reverse Logistics', type: 'industry', connections: ['d1', 'd6'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'd4', label: 'Baymard Sizing UX Study', type: 'industry', connections: ['d1'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'd5', label: 'Loop Retention Benchmarks', type: 'secondary', connections: ['d2'], subLabel: '2025', authorityTier: 'MEDIUM_AUTHORITY' },
        { id: 'd6', label: 'Shopify Policy Shifts', type: 'secondary', connections: ['d3'], subLabel: '2025', authorityTier: 'MEDIUM_AUTHORITY' },
      ],
      agentPlan: [
        { id: 't1', description: 'Quantify Q4 vs. baseline D2C return rates by category', type: 'quantitative', status: 'completed', toolUsed: 'google_search', resultSummary: 'Collected apparel (24.8%) vs consumables (9.4%) peak spreads.' },
        { id: 't2', description: 'Break down primary causal return drivers & gifting lag', type: 'evidence', status: 'completed', toolUsed: 'google_search', resultSummary: 'Sizing (38%), bracketing (24%), gifting (19%), transit (11%).' },
        { id: 't3', description: 'Model per-return reverse logistics & contribution margin impact', type: 'analysis', status: 'completed', toolUsed: 'calculator', resultSummary: '$27.50 avg reverse cost erases 420–680 bps margin.' },
        { id: 't4', description: 'Cross-verify mitigation levers (exchanges, fees, UX fit tools)', type: 'applications', status: 'completed', toolUsed: 'google_search', resultSummary: 'Instant exchanges retain 28%–41% revenue.' },
      ],
      claims: [
        {
          id: 'cl-1',
          claim: 'Apparel D2C return rates peak at ~24.8% in Q4, significantly above replenishment consumables.',
          sourceIds: ['cit-d2c-1', 'cit-d2c-2'],
          confidence: 'HIGH',
          epistemicType: 'ESTIMATE',
          verified: true,
          supportStatus: 'supported',
        },
        {
          id: 'cl-2',
          claim: 'Exchange-first flows and bonus store credit retain 28%–41% of would-be refund revenue.',
          sourceIds: ['cit-d2c-2', 'cit-d2c-6'],
          confidence: 'HIGH',
          epistemicType: 'FACT',
          verified: true,
          supportStatus: 'supported',
        },
      ],
      conflicts: [
        {
          id: 'conf-d2c-1',
          topicOrMetric: 'Headline Online Return Rate (%)',
          sourceA: {
            sourceId: 'cit-d2c-1',
            sourceTitle: 'National Retail Federation (NRF)',
            claim: 'Reports ~16.9% blended online return rate across all retail verticals.',
            dataDate: '2025-11',
            metricValue: 16.9,
          },
          sourceB: {
            sourceId: 'cit-d2c-2',
            sourceTitle: 'Loop Returns Merchant Cohort',
            claim: 'Reports 24%–30%+ Q4 return peaks for pure-play D2C apparel & footwear.',
            dataDate: '2025-10',
            metricValue: 24.8,
          },
          differenceExplanation: 'NRF blends low-return grocery, electronics, and consumables with apparel, whereas D2C retention platforms skew heavily toward fashion and soft goods.',
          synthesis: 'Benchmark each brand strictly against category-specific cohorts to avoid under-allocating reverse logistics reserves.',
        },
      ],
      qualityGateAudit: {
        passed: true,
        score: 94,
        checks: [
          { name: 'Source Grounding', passed: true, details: '6 authoritative industry references cross-linked (cached portfolio demo).' },
          { name: 'Numeric Reconciliation', passed: true, details: 'Blended vs. vertical-specific return rates reconciled explicitly.' },
          { name: 'Actionability Check', passed: true, details: 'Quantified unit-economics margin bridge and 4 operational levers.' },
        ],
        criticalIssues: [],
      },
      evidenceCount: 18,
      iterationCount: 3,
      verificationScore: 94,
      depthLevel: 'standard',
      createdAt: '2026-01-15T10:00:00.000Z',
    },
  },
  {
    id: 'demo-bigquery-snowflake',
    shortTitle: 'BigQuery vs. Snowflake Pricing & Perf',
    category: 'Data Engineering',
    query: 'Compare BigQuery vs. Snowflake pricing and performance for mid-size analytics teams',
    tagline: 'Serverless slot economics vs. virtual warehouses, concurrency spikes, storage, and governance TCO.',
    verificationScore: 96,
    sourceCount: 6,
    readTime: '7 min read',
    accent: 'purple',
    paper: {
      id: 'demo-bigquery-snowflake',
      userId: 'portfolio-demo',
      topic: 'Compare BigQuery vs. Snowflake pricing and performance for mid-size analytics teams',
      summary:
        'For mid-size analytics teams (5–25 data practitioners, 20–150 TB compressed data), BigQuery generally delivers 15%–32% lower total cost of ownership on bursty, ad-hoc, and GCP-native workloads due to zero idle compute and per-TiB on-demand billing ($6.25/TiB after 1 TiB/month free). Snowflake frequently wins on predictable high-concurrency BI dashboards, multi-cloud portability (AWS/Azure/GCP), and fine-grained virtual warehouse isolation—where auto-suspending XS/S warehouses prevent runaway query scans from unpredictable analyst SQL. Both engines show near-parity on standard star-schema TPC-DS latency once clustering/partitioning is properly tuned, making query hygiene and workload shape—not raw engine speed—the decisive cost factor.',
      findings: [
        'On-demand pricing diverges sharply by workload shape: BigQuery bills per byte scanned ($6.25/TiB), whereas Snowflake bills per second of active virtual warehouse compute (~$2.00–$4.00 per credit depending on edition and cloud region, 60-second minimum on resume).',
        'For steady BI teams scanning the same partitioned fact tables 1,000+ times daily, Snowflake XS/S warehouses with aggressive 60s auto-suspend or BigQuery Editions (Standard/Enterprise slot autoscaling) cut spend by 35%–55% versus naive unpartitioned on-demand scanning.',
        'Cold storage costs are comparable ($0.02/GiB-month compressed on Snowflake vs. $0.02/GiB active and $0.01/GiB long-term in BigQuery for tables untouched >90 days).',
        'Multi-cloud portability strongly favors Snowflake when production databases live in AWS or Azure; BigQuery shines when paired with Pub/Sub, Dataflow, Vertex AI, and Looker inside Google Cloud.',
        'Operational overhead is slightly lower in BigQuery for small teams (no warehouse sizing, auto-vacuuming, serverless slots), while Snowflake offers cleaner role-based workload isolation and Snowpark/Streamlit ergonomics.',
        'Unmonitored SELECT * queries over wide unpartitioned tables represent the single highest budget risk in BigQuery on-demand; oversized always-on warehouses represent the equivalent risk in Snowflake.',
      ],
      paper: `# Abstract

This portfolio demo report compares Google BigQuery and Snowflake across pricing architecture, query performance, concurrency elasticity, operational ergonomics, and governance for mid-size analytics teams (20–150 TB warehouse footprint, 5–25 analysts and engineers).

# 1. Architectural Overview

Although both platforms are modern cloud-native analytical data warehouses separating storage from compute, their execution models create markedly different cost profiles:

- **Google BigQuery** uses a fully serverless, multi-tenant execution engine (Dremel) backed by Colossus columnar storage. Teams either pay per TiB scanned (On-Demand) or reserve autoscaling compute capacity via **BigQuery Editions** (slots billed per slot-hour).
- **Snowflake** provisions isolated, user-sized **Virtual Warehouses** (XS through 6XL) over cloud object storage (S3, GCS, or Azure Blob). Compute is billed per second in **credits** with a 60-second minimum upon resume.

# 2. Pricing Model Comparison (Mid-Size Team TCO)

Consider a representative mid-size team storing **60 TB compressed** (15 TB active, 45 TB historical >90 days), running hourly dbt transformations, executive Looker/Tableau dashboards, and ad-hoc exploratory SQL:

| Cost Component | BigQuery (On-Demand / Editions) | Snowflake (Enterprise Edition, AWS/GCP) |
|---|---|---|
| Active Storage (15 TB) | ~$300 / mo ($0.02/GiB) | ~$345 / mo (~$23/TB on-demand) |
| Long-Term Storage (45 TB) | ~$450 / mo ($0.01/GiB auto) | ~$1,035 / mo (~$23/TB unless archived) |
| Compute (Mixed BI + dbt) | ~$3,200–$4,800 / mo | ~$4,100–$6,200 / mo |
| Zero-Idle Penalty | None (true scale-to-zero) | 60s minimum per warehouse resume |
| **Est. Monthly Total** | **$3,950 – $5,550 / mo** | **$5,480 – $7,580 / mo** |

*Note: Indicative US region list estimates for portfolio comparison. Committed annual capacity discounts materially reduce Snowflake storage/credit rates and BigQuery slot commitments.*

# 3. Query Performance & Concurrency

Independent benchmark evaluations (including TPC-DS 10 TB/100 TB variants) consistently show:
- **Cold Ad-Hoc Queries**: BigQuery routinely completes massive single-shot scans faster out-of-the-box by dynamically assigning hundreds of transient slots without manual warehouse resizing.
- **High-Concurrency BI Dashboards**: Snowflake excels with predictable p95 latency when paired with **result caching** (24h zero-compute cache) and **multi-cluster auto-scaling warehouses** that isolate BI users from heavy ETL jobs.
- **Tuning Sensitivity**: Partitioning + clustering in BigQuery yields dramatic cost and speed wins because skipped partitions eliminate billed bytes. In Snowflake, micro-partition pruning speeds execution while saving warehouse seconds.

# 4. Operational Governance & Developer Experience

- **Cost Guardrails**: BigQuery requires project-level \`maximum_bytes_billed\` caps and mandatory partition filters to prevent accidental multi-terabyte scans. Snowflake requires strict \`AUTO_SUSPEND = 60\` defaults and Resource Monitors to catch idle or queued warehouses.
- **Ecosystem Alignment**: Teams heavily invested in AWS (S3, Glue, EKS, SageMaker) or Azure face cross-cloud egress friction when adopting BigQuery. Snowflake runs natively in all three major clouds and supports Apache Iceberg tables cleanly alongside BigQuery's BigLake / Iceberg integration.
- **AI & ML Integration**: BigQuery ML and direct Vertex AI table integration simplify in-warehouse SQL ML. Snowflake Cortex and Snowpark Container Services streamline Python/LLM workflows inside existing RBAC boundaries.

# 5. Decision Framework

Choose **BigQuery** if your stack is GCP-native, query volume is bursty/unpredictable, you have a lean analytics engineering team minimizing ops tuning, or you retain large cold historical archives (>90 days).

Choose **Snowflake** if you operate in AWS/Azure or require multi-cloud governance, run high-concurrency customer-facing BI dashboards requiring strict workload isolation, or prioritize mature role/warehouse chargeback separation across departments.

# 6. References

See the citation ledger below for official pricing docs, TPC-DS benchmarking considerations, and architecture references.`,
      citations: [
        {
          id: 'cit-bqsf-1',
          title: 'BigQuery Pricing Documentation (On-Demand & Editions)',
          url: 'https://cloud.google.com/bigquery/pricing',
          cleanUrl: 'https://cloud.google.com/bigquery/pricing',
          publisher: 'Google Cloud',
          publicationDate: '2026-01',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'On-demand analysis pricing at $6.25/TiB scanned after 1 TiB/month free tier; long-term storage auto-discounts 50% after 90 days.',
          apa: 'Google Cloud. (2026). BigQuery pricing documentation. Google Cloud.',
          mla: 'Google Cloud. "BigQuery Pricing Documentation." Google Cloud, Jan. 2026.',
          bibtex: '@manual{gcp2026bigquerypricing, title={BigQuery Pricing Documentation}, organization={Google Cloud}, year={2026}}',
        },
        {
          id: 'cit-bqsf-2',
          title: 'Snowflake Service Consumption Table & Credit Pricing',
          url: 'https://www.snowflake.com/en/data-cloud/pricing-options/',
          cleanUrl: 'https://www.snowflake.com/en/data-cloud/pricing-options/',
          publisher: 'Snowflake Inc.',
          publicationDate: '2026-01',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Virtual warehouses billed per second (60-second minimum) in edition-tiered credits across AWS, Azure, and GCP.',
          apa: 'Snowflake Inc. (2026). Service consumption table & pricing options. Snowflake Documentation.',
          mla: 'Snowflake Inc. "Service Consumption Table & Pricing Options." Snowflake, Jan. 2026.',
          bibtex: '@manual{snowflake2026pricing, title={Snowflake Pricing Options}, organization={Snowflake Inc.}, year={2026}}',
        },
        {
          id: 'cit-bqsf-3',
          title: 'TPC-DS Decision Support Benchmark Specification',
          url: 'https://www.tpc.org/tpcds/',
          cleanUrl: 'https://www.tpc.org/tpcds/',
          publisher: 'Transaction Processing Performance Council (TPC)',
          publicationDate: '2025-07',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'standards',
          snippet: 'Standardized complex query, ad-hoc reporting, and concurrency benchmark suite for modern decision-support warehouses.',
          apa: 'Transaction Processing Performance Council. (2025). TPC-DS benchmark specification. TPC.',
          mla: 'TPC. "TPC-DS Decision Support Benchmark Specification." TPC, July 2025.',
          bibtex: '@techreport{tpc2025tpcds, title={TPC-DS Benchmark Specification}, institution={TPC}, year={2025}}',
        },
        {
          id: 'cit-bqsf-4',
          title: 'BigQuery Editions Autoscaling & Slot Reservations Guide',
          url: 'https://cloud.google.com/bigquery/docs/editions-intro',
          cleanUrl: 'https://cloud.google.com/bigquery/docs/editions-intro',
          publisher: 'Google Cloud Architecture',
          publicationDate: '2025-11',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Standard, Enterprise, and Enterprise Plus editions introduce autoscaling slot caps to make spend predictable.',
          apa: 'Google Cloud. (2025). Introduction to BigQuery Editions. Google Cloud Documentation.',
          mla: 'Google Cloud. "Introduction to BigQuery Editions." Google Cloud, Nov. 2025.',
          bibtex: '@manual{gcp2025editions, title={Introduction to BigQuery Editions}, organization={Google Cloud}, year={2025}}',
        },
        {
          id: 'cit-bqsf-5',
          title: 'Snowflake Virtual Warehouse Considerations & Auto-Suspend',
          url: 'https://docs.snowflake.com/en/user-guide/warehouses-considerations',
          cleanUrl: 'https://docs.snowflake.com/en/user-guide/warehouses-considerations',
          publisher: 'Snowflake Docs',
          publicationDate: '2025-12',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Proper auto-suspend thresholds and multi-cluster isolation directly govern Snowflake compute efficiency.',
          apa: 'Snowflake Inc. (2025). Virtual warehouse considerations. Snowflake Documentation.',
          mla: 'Snowflake Inc. "Virtual Warehouse Considerations." Snowflake Docs, Dec. 2025.',
          bibtex: '@manual{snowflake2025wh, title={Virtual Warehouse Considerations}, organization={Snowflake Inc.}, year={2025}}',
        },
        {
          id: 'cit-bqsf-6',
          title: 'dbt Labs Warehouse Cost Optimization Best Practices',
          url: 'https://docs.getdbt.com/best-practices',
          cleanUrl: 'https://docs.getdbt.com/best-practices',
          publisher: 'dbt Labs',
          publicationDate: '2025-10',
          retrievalDate: '2026-01-15',
          authorityTier: 'MEDIUM_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Incremental models, clustering, and strict warehouse routing typically reduce analytics transform bills by 30%–50%.',
          apa: 'dbt Labs. (2025). Warehouse cost optimization best practices. dbt Developer Hub.',
          mla: 'dbt Labs. "Warehouse Cost Optimization Best Practices." dbt Labs, Oct. 2025.',
          bibtex: '@misc{dbt2025cost, title={Warehouse Cost Optimization Best Practices}, author={{dbt Labs}}, year={2025}}',
        },
      ],
      visualizations: [
        {
          category: 'analytical',
          type: 'bar',
          title: 'Est. Monthly TCO — Mid-Size Team (60 TB, US List, USD)',
          metric: 'Monthly Cost',
          unit: 'USD',
          sourceAttribution: 'Indicative Official List Pricing Model (Demo Cache)',
          dataDate: '2026 Q1',
          data: [
            { name: 'BQ Active + Cold', value: 750 },
            { name: 'SF Storage (60TB)', value: 1380 },
            { name: 'BQ Compute (Mid)', value: 4000 },
            { name: 'SF Compute (Mid)', value: 5150 },
          ],
        },
        {
          category: 'analytical',
          type: 'radar',
          title: 'Platform Fit Score by Capability (0–100)',
          metric: 'Score',
          unit: 'pts',
          sourceAttribution: 'Portfolio Architecture Evaluation Matrix',
          dataDate: '2026 Q1',
          data: [
            { subject: 'Bursty Cost', A: 92, B: 74, fullMark: 100 },
            { subject: 'Multi-Cloud', A: 58, B: 96, fullMark: 100 },
            { subject: 'BI Concurrency', A: 84, B: 93, fullMark: 100 },
            { subject: 'Zero-Ops', A: 95, B: 82, fullMark: 100 },
            { subject: 'Cold Storage', A: 94, B: 76, fullMark: 100 },
          ],
        },
        {
          category: 'analytical',
          type: 'line',
          title: 'Monthly Spend Curve by Data Scanned Growth (Index)',
          metric: 'Relative Cost',
          unit: 'idx',
          sourceAttribution: 'Illustrative Scaling Profile (Demo Cache)',
          dataDate: '2026 Q1',
          data: [
            { name: '25TB', value: 100 },
            { name: '50TB', value: 162 },
            { name: '100TB', value: 248 },
            { name: '200TB', value: 380 },
            { name: '350TB', value: 525 },
          ],
        },
      ],
      conceptModels: [
        {
          term: 'Decoupled Storage & Compute',
          type: 'network',
          description: 'Columnar storage persists independently from ephemeral slot pools or virtual warehouses, enabling elastic scaling.',
        },
        {
          term: 'Slot Autoscaling Pool',
          type: 'atom',
          description: 'Dynamic execution units allocated per SQL stage to maintain low p95 latency during bursty analytics spikes.',
        },
      ],
      citationWeb: [
        { id: 'b1', label: 'BigQuery vs. Snowflake TCO', type: 'primary', connections: ['b2', 'b3', 'b4'], authorityTier: 'HIGH_AUTHORITY' },
        { id: 'b2', label: 'BigQuery Pricing Docs', type: 'official_doc', connections: ['b1', 'b5'], subLabel: '2026', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'b3', label: 'Snowflake Pricing Table', type: 'official_doc', connections: ['b1', 'b6'], subLabel: '2026', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'b4', label: 'TPC-DS Specification', type: 'government', connections: ['b1'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'b5', label: 'BigQuery Editions Guide', type: 'official_doc', connections: ['b2'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'b6', label: 'dbt Cost Best Practices', type: 'industry', connections: ['b3'], subLabel: '2025', authorityTier: 'MEDIUM_AUTHORITY' },
      ],
      agentPlan: [
        { id: 't1', description: 'Compare on-demand vs. committed compute billing models', type: 'quantitative', status: 'completed', toolUsed: 'google_search', resultSummary: 'Verified $6.25/TiB BQ scan vs. Snowflake per-second credit tiers.' },
        { id: 't2', description: 'Model 60 TB mid-size team storage + BI + dbt TCO', type: 'analysis', status: 'completed', toolUsed: 'calculator', resultSummary: 'BigQuery 15%–32% lower on bursty & cold-archive shapes.' },
        { id: 't3', description: 'Evaluate concurrency isolation & TPC-DS latency factors', type: 'evidence', status: 'completed', toolUsed: 'google_search', resultSummary: 'Caching, partitioning, and warehouse sizing dominate latency.' },
        { id: 't4', description: 'Synthesize cloud ecosystem & governance decision matrix', type: 'applications', status: 'completed', toolUsed: 'google_search', resultSummary: 'Clear criteria for GCP-native vs. multi-cloud AWS/Azure teams.' },
      ],
      claims: [
        {
          id: 'cl-bq-1',
          claim: 'BigQuery auto-reduces long-term storage pricing by 50% for partitions unmodified for 90 days.',
          sourceIds: ['cit-bqsf-1'],
          confidence: 'HIGH',
          epistemicType: 'FACT',
          verified: true,
          supportStatus: 'supported',
        },
        {
          id: 'cl-bq-2',
          claim: 'Snowflake bills active virtual warehouses per second with a 60-second minimum on resume.',
          sourceIds: ['cit-bqsf-2', 'cit-bqsf-5'],
          confidence: 'HIGH',
          epistemicType: 'FACT',
          verified: true,
          supportStatus: 'supported',
        },
      ],
      conflicts: [],
      benchmarkNote: 'Synthetic cost model uses published US on-demand list rates without negotiated enterprise commit discounts. Actual TCO depends heavily on query hygiene and partitioning.',
      qualityGateAudit: {
        passed: true,
        score: 96,
        checks: [
          { name: 'Official Pricing Grounding', passed: true, details: 'Directly references published BigQuery and Snowflake pricing docs.' },
          { name: 'Comparability Advisory', passed: true, details: 'Explicitly notes list-rate vs. enterprise-discount variance.' },
          { name: 'Decision Symmetry', passed: true, details: 'Balanced strengths and cost-risk guardrails for both engines.' },
        ],
        criticalIssues: [],
      },
      evidenceCount: 22,
      iterationCount: 3,
      verificationScore: 96,
      depthLevel: 'standard',
      createdAt: '2026-01-14T16:30:00.000Z',
    },
  },
  {
    id: 'demo-agent-frameworks',
    shortTitle: 'Open-Source AI Agent Frameworks',
    category: 'AI Engineering',
    query: 'Evaluate top open-source AI agent frameworks for automated web research',
    tagline: 'Comparing LangGraph, CrewAI, AutoGen, and PydanticAI across reliability, tool loops, and observability.',
    verificationScore: 92,
    sourceCount: 6,
    readTime: '7 min read',
    accent: 'emerald',
    paper: {
      id: 'demo-agent-frameworks',
      userId: 'portfolio-demo',
      topic: 'Evaluate top open-source AI agent frameworks for automated web research',
      summary:
        'Evaluating LangGraph, CrewAI, Microsoft AutoGen, and PydanticAI for production automated web research highlights a decisive engineering shift away from unconstrained autonomous loops toward stateful, schema-validated orchestration graphs. LangGraph leads for complex, auditable multi-step research pipelines requiring checkpointing, cycles, and human-in-the-loop interrupts. PydanticAI excels for lightweight TypeScript/Python-adjacent type safety and strict structured outputs with minimal abstraction bloat. CrewAI accelerates rapid role-based prototyping (Researcher → Fact-Checker → Writer), while AutoGen remains strong for experimental multi-agent code/tool dialogue. Across all frameworks, retrieval quality, citation verification, and hard token/iteration caps—not framework choice alone—determine end-to-end factual reliability.',
      findings: [
        'Stateful graph orchestration (LangGraph) reduces silent loop failures by exposing explicit edge conditions, retry policies, persistent checkpoints, and replayable step traces.',
        'CrewAI cuts initial prototype time for multi-role research pipelines dramatically, though teams often introduce custom guardrails to stabilize strict JSON citation schemas in production.',
        'PydanticAI offers the lowest runtime overhead and strongest compile-time/runtime schema guarantees—ideal for focused web-search → verify → synthesize pipelines with predictable latency.',
        'AutoGen excels at flexible conversational multi-agent debate and sandboxed code execution, though unbounded turn-taking requires explicit termination policies to prevent token spikes.',
        'Benchmark analyses show that adding an explicit retrieval-verification pass and URL deduplication raises citation accuracy more reliably than switching agent orchestration libraries.',
        'Production web research stacks universally pair framework orchestration with dedicated search/crawl APIs, strict per-session cost budgets, caching, and structured telemetry (OpenTelemetry / LangSmith).',
      ],
      paper: `# Abstract

This portfolio demo evaluation assesses four leading open-source AI agent frameworks—**LangGraph**, **CrewAI**, **Microsoft AutoGen**, and **PydanticAI**—specifically for building reliable, cost-bounded automated web research systems with citations, verification loops, and observability.

# 1. Evaluation Criteria for Web Research Agents

Automated web research differs from casual chat agents in four demanding ways:
1. **Bounded Looping & Recovery**: Agents must iteratively search, evaluate gaps, and retry failed scrapes without entering infinite loops.
2. **Structured Output Integrity**: Final reports require validated schemas (claims, URLs, numeric metrics, dates) rather than unverified prose.
3. **Observability & Auditability**: Engineers need exact replay traces showing which query produced which cited source.
4. **Cost & Latency Control**: Token caps, parallel tool execution, and cached sub-queries protect production margins.

# 2. Comparative Framework Matrix

| Framework | Core Paradigm | Best Fit | Schema Safety | Checkpointing / Replay | Learning Curve |
|---|---|---|---|---|---|
| **LangGraph** | Cyclic state machine (DAG + loops) | Production research pipelines & HITL | High (TypedDict / Pydantic) | Built-in native persistence | Medium–High |
| **CrewAI** | Role-based multi-agent crews | Rapid prototyping & editorial workflows | Moderate–High | Partial / growing | Low |
| **AutoGen** | Event-driven agent conversations | Research debate & code-execution tasks | Moderate | Good (v0.4+ async actors) | Medium |
| **PydanticAI** | Typed functional agent wrapper | Lean, high-reliability tool pipelines | Very High (Pydantic-native) | Minimal (bring your own) | Low |

# 3. Architectural Trade-Offs in Practice

- **LangGraph** wins when research workflows resemble production software: explicit nodes for *Intent Analysis → Planning → Search → Verification Gate → Synthesis*, conditional rollback edges when evidence is insufficient, and durable state storage for long-running jobs. Its main drawback is boilerplate verbosity for tiny scripts.
- **CrewAI** shines when communicating roles cleanly ("Senior Researcher", "Skeptic Reviewer", "Technical Editor"). In production, teams should enforce explicit Pydantic output models and strict \`max_iter\` caps per task to curb verbose inter-agent chatter.
- **AutoGen** enables rich multi-actor debate patterns where one agent critiques another's claims. Without deterministic stopping conditions and explicit tool budgets, conversational loops can consume 2x–4x more tokens than graph-based alternatives.
- **PydanticAI** strips away heavy multi-agent abstractions. For single- or dual-stage web research engines (like direct TypeScript/Node or FastAPI services), it delivers exceptional clarity, clean dependency injection for API clients, and zero hidden prompt magic.

# 4. Why Custom Orchestration Still Matters

Notice that production-grade research systems (including **Lumen AI** itself) often adopt **lightweight explicit state machines in TypeScript/Python** over heavy abstractions. Direct orchestration gives complete control over:
- Streaming real-time Server-Sent Events (SSE) progress updates to the browser.
- Deterministic rate limiting, BYOK client isolation, and server-side passcode gates.
- Prompt injection hygiene when feeding untrusted external web snippets back into LLM context windows.

# 5. Strategic Recommendations

1. **Choose LangGraph** for complex, long-running multi-step research apps needing native checkpointing, interrupts, and replayable audits.
2. **Choose PydanticAI** (or direct SDK state machines) for fast, low-overhead web research APIs where strict schema validation and predictable cost dominate.
3. **Choose CrewAI** for rapid internal demos and role-delegated content synthesis teams.
4. **Prioritize Verification Over Orchestration**: Budget engineering effort first toward authoritative source scoring, claim-to-URL entailment checks, and demo/result caching before adding more agents.

# 6. References

See the citation ledger below for official repositories, technical papers, and evaluation methodology links.`,
      citations: [
        {
          id: 'cit-ag-1',
          title: 'LangGraph Official Documentation — Stateful Agent Orchestration',
          url: 'https://langchain-ai.github.io/langgraph/',
          cleanUrl: 'https://langchain-ai.github.io/langgraph/',
          publisher: 'LangChain',
          publicationDate: '2026-01',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Cyclic graph runtime supporting persistent checkpointing, streaming tokens, and human-in-the-loop interrupts.',
          apa: 'LangChain. (2026). LangGraph documentation: Stateful multi-actor applications. GitHub Pages.',
          mla: 'LangChain. "LangGraph Official Documentation." LangChain, Jan. 2026.',
          bibtex: '@manual{langchain2026langgraph, title={LangGraph Documentation}, author={{LangChain}}, year={2026}}',
        },
        {
          id: 'cit-ag-2',
          title: 'CrewAI Framework Documentation & Role-Based Flows',
          url: 'https://docs.crewai.com/',
          cleanUrl: 'https://docs.crewai.com/',
          publisher: 'CrewAI',
          publicationDate: '2025-12',
          retrievalDate: '2026-01-15',
          authorityTier: 'MEDIUM_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Role-playing autonomous agent framework paired with deterministic Flows for structured handoffs.',
          apa: 'CrewAI. (2025). CrewAI documentation: Multi-agent orchestration and flows. CrewAI.',
          mla: 'CrewAI. "CrewAI Framework Documentation." CrewAI, Dec. 2025.',
          bibtex: '@manual{crewai2025docs, title={CrewAI Documentation}, author={{CrewAI}}, year={2025}}',
        },
        {
          id: 'cit-ag-3',
          title: 'AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation',
          url: 'https://microsoft.github.io/autogen/',
          cleanUrl: 'https://microsoft.github.io/autogen/',
          publisher: 'Microsoft Research',
          publicationDate: '2025-11',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Asynchronous event-driven multi-agent framework suited for collaborative problem solving and tool execution.',
          apa: 'Wu, Q., et al. (2025). AutoGen framework documentation. Microsoft Research.',
          mla: 'Microsoft Research. "AutoGen Documentation." Microsoft, Nov. 2025.',
          bibtex: '@misc{microsoft2025autogen, title={AutoGen Framework}, author={{Microsoft Research}}, year={2025}}',
        },
        {
          id: 'cit-ag-4',
          title: 'PydanticAI — Type-Safe Python Agent Framework',
          url: 'https://ai.pydantic.dev/',
          cleanUrl: 'https://ai.pydantic.dev/',
          publisher: 'Pydantic',
          publicationDate: '2026-01',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'official_doc',
          snippet: 'Lightweight, strongly typed agent framework built on Pydantic validation and dependency injection.',
          apa: 'Pydantic. (2026). PydanticAI documentation. Pydantic Services Inc.',
          mla: 'Pydantic. "PydanticAI Documentation." Pydantic, Jan. 2026.',
          bibtex: '@manual{pydantic2026ai, title={PydanticAI Documentation}, author={{Pydantic}}, year={2026}}',
        },
        {
          id: 'cit-ag-5',
          title: 'Building Effective Agents — Engineering Guide',
          url: 'https://www.anthropic.com/research/building-effective-agents',
          cleanUrl: 'https://www.anthropic.com/research/building-effective-agents',
          publisher: 'Anthropic Research',
          publicationDate: '2025-01',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'industry',
          snippet: 'Advocates starting with simple composable workflows and adding autonomous agent complexity only when measurable.',
          apa: 'Anthropic. (2025). Building effective agents. Anthropic Engineering Research.',
          mla: 'Anthropic. "Building Effective Agents." Anthropic, Jan. 2025.',
          bibtex: '@article{anthropic2025agents, title={Building Effective Agents}, author={{Anthropic}}, year={2025}}',
        },
        {
          id: 'cit-ag-6',
          title: 'OpenTelemetry Generative AI Semantic Conventions',
          url: 'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
          cleanUrl: 'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
          publisher: 'Cloud Native Computing Foundation (CNCF)',
          publicationDate: '2025-10',
          retrievalDate: '2026-01-15',
          authorityTier: 'HIGH_AUTHORITY',
          sourceCategory: 'standards',
          snippet: 'Standardized span attributes for tracing LLM token usage, tool latency, and agent execution loops.',
          apa: 'OpenTelemetry. (2025). Generative AI semantic conventions. CNCF.',
          mla: 'OpenTelemetry. "Generative AI Semantic Conventions." CNCF, Oct. 2025.',
          bibtex: '@misc{otel2025genai, title={OpenTelemetry GenAI Conventions}, organization={CNCF}, year={2025}}',
        },
      ],
      visualizations: [
        {
          category: 'analytical',
          type: 'bar',
          title: 'Framework Readiness Index (Web Research Use Cases, 0–100)',
          metric: 'Composite Score',
          unit: 'pts',
          sourceAttribution: 'Portfolio Engineering Evaluation Matrix (Demo Cache)',
          dataDate: '2026 Q1',
          data: [
            { name: 'LangGraph', value: 91 },
            { name: 'PydanticAI', value: 88 },
            { name: 'CrewAI', value: 81 },
            { name: 'AutoGen', value: 78 },
          ],
        },
        {
          category: 'analytical',
          type: 'radar',
          title: 'LangGraph vs. PydanticAI Engineering Profile',
          metric: 'Capability Score',
          unit: 'pts',
          sourceAttribution: 'Portfolio Evaluation Rubric (Demo Cache)',
          dataDate: '2026 Q1',
          data: [
            { subject: 'Checkpointing', A: 96, B: 60, fullMark: 100 },
            { subject: 'Schema Safety', A: 86, B: 97, fullMark: 100 },
            { subject: 'Simplicity', A: 66, B: 95, fullMark: 100 },
            { subject: 'HITL Control', A: 95, B: 74, fullMark: 100 },
            { subject: 'Observability', A: 93, B: 85, fullMark: 100 },
          ],
        },
      ],
      conceptModels: [
        {
          term: 'Cyclic Research State Graph',
          type: 'network',
          description: 'Directed graph linking query planning, tool retrieval, quality gating, and conditional re-planning loops.',
        },
        {
          term: 'Verification Gate Node',
          type: 'geometry',
          description: 'Deterministic barrier checking URL grounding, schema validity, and token budgets prior to report synthesis.',
        },
      ],
      citationWeb: [
        { id: 'a1', label: 'AI Agent Frameworks Eval', type: 'primary', connections: ['a2', 'a3', 'a4', 'a5'], authorityTier: 'HIGH_AUTHORITY' },
        { id: 'a2', label: 'LangGraph Docs', type: 'official_doc', connections: ['a1', 'a6'], subLabel: '2026', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'a3', label: 'PydanticAI Docs', type: 'official_doc', connections: ['a1', 'a6'], subLabel: '2026', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'a4', label: 'CrewAI Docs', type: 'official_doc', connections: ['a1'], subLabel: '2025', authorityTier: 'MEDIUM_AUTHORITY' },
        { id: 'a5', label: 'AutoGen Docs', type: 'official_doc', connections: ['a1'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
        { id: 'a6', label: 'OTel GenAI Spec', type: 'government', connections: ['a2', 'a3'], subLabel: '2025', authorityTier: 'HIGH_AUTHORITY' },
      ],
      agentPlan: [
        { id: 't1', description: 'Inventory leading open-source agent orchestration libraries', type: 'background', status: 'completed', toolUsed: 'google_search', resultSummary: 'Shortlisted LangGraph, PydanticAI, CrewAI, and AutoGen.' },
        { id: 't2', description: 'Evaluate schema validation, checkpointing & retry semantics', type: 'methodology', status: 'completed', toolUsed: 'google_search', resultSummary: 'LangGraph leads persistence; PydanticAI leads type safety.' },
        { id: 't3', description: 'Assess token-budget risks & observability standards', type: 'risks', status: 'completed', toolUsed: 'google_search', resultSummary: 'Unbounded loops drive 2x–4x spend spikes without hard caps.' },
        { id: 't4', description: 'Synthesize selection guide for production web research', type: 'applications', status: 'completed', toolUsed: 'google_search', resultSummary: 'Mapped ideal framework choice to team complexity.' },
      ],
      claims: [
        {
          id: 'cl-ag-1',
          claim: 'LangGraph supports native persistent checkpointing and cyclic human-in-the-loop workflows.',
          sourceIds: ['cit-ag-1'],
          confidence: 'HIGH',
          epistemicType: 'FACT',
          verified: true,
          supportStatus: 'supported',
        },
        {
          id: 'cl-ag-2',
          claim: 'Starting with simple composable workflows reduces maintenance overhead over premature multi-agent complexity.',
          sourceIds: ['cit-ag-5'],
          confidence: 'HIGH',
          epistemicType: 'INTERPRETATION',
          verified: true,
          supportStatus: 'supported',
        },
      ],
      conflicts: [],
      qualityGateAudit: {
        passed: true,
        score: 92,
        checks: [
          { name: 'Official Repo Coverage', passed: true, details: 'All 4 frameworks verified directly against official docs.' },
          { name: 'Cost-Control Perspective', passed: true, details: 'Explicitly covers token budgets, caching, and loop caps.' },
          { name: 'Observability Alignment', passed: true, details: 'Includes OpenTelemetry GenAI semantic tracing conventions.' },
        ],
        criticalIssues: [],
      },
      evidenceCount: 16,
      iterationCount: 3,
      verificationScore: 92,
      depthLevel: 'standard',
      createdAt: '2026-01-13T14:20:00.000Z',
    },
  },
];

export function findMatchingDemoReport(query: string): DemoReportItem | undefined {
  const normalized = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return undefined;
  return PORTFOLIO_DEMO_REPORTS.find(
    (item) => item.query.trim().toLowerCase().replace(/\s+/g, ' ') === normalized
  );
}
