# Cost Optimization Solution for Azure Cosmos DB Billing Records

## Overview
This solution optimizes costs for a read-heavy Azure Cosmos DB serverless architecture storing billing records, with records older than three months rarely accessed. It uses a tiered storage approach:
- **Azure Cosmos DB (Serverless)**: Stores active records (≤ 3 months) with TTL set to 90 days.
- **Azure Blob Storage (Cool Tier)**: Archives records (> 3 months) for cost efficiency.
- **Azure Functions**: Handles archival (via Cosmos DB change feed) and retrieval.
- **API Layer**: Maintains existing read/write APIs, routing requests to Cosmos DB or Blob Storage.
- **Azure Monitor**: Tracks costs and performance.

## Architecture
See `architecture.drawio` for the diagram. Key components:
- **Cosmos DB**: TTL-enabled container for active data.
- **Blob Storage**: Cool tier for archived records.
- **Functions**: Archive expired records and retrieve archived ones.
- **API**: Routes requests based on record age.
- **Monitoring**: Alerts for RU and storage anomalies.

## Cost Savings
- **Current**: 2M records * 300 KB ≈ 600 GB. Cosmos DB storage: ~$150/month ($0.25/GB/month), plus RU costs.
- **Optimized**: 10% records (60 GB) in Cosmos DB ($15/month), 90% (540 GB) in Blob Storage Cool tier ($8.10/month at $0.015/GB/month). Total: ~$23.10/month, saving ~84% on storage.

## Implementation
### 1. Cosmos DB Configuration
- Enable TTL (90 days).
- Optimize indexing to reduce RU costs.

### 2. Blob Storage Setup
- Use Cool tier for low-cost storage.
- Store records as `billing/year/month/record_id.json`.

### 3. Azure Functions
- **Archive**: Triggered by Cosmos DB change feed (see `functions/archiveFunction.js`).
- **Retrieval**: Fetches archived records (see `functions/retrieveFunction.js`).

### 4. API Layer
- Routes read requests based on timestamp (see `api/readApi.js`).

### 5. Monitoring
- Set up Azure Monitor alerts for RU consumption (see `cosmos/monitoring-alerts.sh`).

## Production Considerations
- **Scalability**: Cosmos DB serverless and Functions auto-scale; monitor Function execution time.
- **Failure Points**:
  - Change feed misses: Use checkpoints and monitor failures.
  - Blob Storage latency: Cool tier ensures seconds-latency.
  - API performance: Cache recent records in Cosmos DB.
- **Error Handling**: Retry transient failures, log errors to Azure Monitor.
- **Data Integrity**: Validate archived records with checksums.
- **Cost Control**: Use Azure Cost Management for budgets and anomaly detection.

## Setup
See `README.md` for deployment instructions.