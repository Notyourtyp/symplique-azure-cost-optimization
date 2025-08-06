# Symplique Azure Cost Optimization Assignment

This repository contains a solution for optimizing costs in a serverless Azure architecture storing billing records in Azure Cosmos DB. The system is read-heavy, with records older than three months rarely accessed. The solution uses a tiered storage approach with Cosmos DB for active data and Azure Blob Storage for archived data, ensuring cost efficiency, no data loss, no downtime, and no changes to existing API contracts.

## Repository Structure
- `architecture.drawio`: Architecture diagram (open in Draw.io).
- `cosmos/`: Scripts for Cosmos DB configuration and monitoring.
  - `ttl-config.sh`: Configures TTL and indexing.
  - `monitoring-alerts.sh`: Sets up Azure Monitor alerts.
- `functions/`: Azure Functions for archival and retrieval.
  - `archiveFunction.js`: Archives expired records to Blob Storage.
  - `retrieveFunction.js`: Retrieves archived records from Blob Storage.
- `api/`: API layer logic.
  - `readApi.js`: Pseudocode for routing read requests.
- `docs/`: Documentation.
  - `solution.md`: Detailed solution explanation.
  - `conversation.md`: AI conversation transcript.

## Setup Instructions
1. **Prerequisites**:
   - Azure subscription with permissions to create Cosmos DB, Blob Storage, Functions, and Monitor resources.
   - Azure CLI installed.
   - Node.js for Azure Functions development.
2. **Deployment**:
   - Configure Cosmos DB: Run `cosmos/ttl-config.sh`.
   - Set up Blob Storage: Follow instructions in `docs/solution.md`.
   - Deploy Functions: Deploy `functions/archiveFunction.js` and `functions/retrieveFunction.js` to a Function App.
   - Configure API: Use `api/readApi.js` logic in your API layer (e.g., Azure Functions or API Management).
   - Set up monitoring: Run `cosmos/monitoring-alerts.sh`.
3. **Diagram**:
   - Open `architecture.drawio` in Draw.io to view the architecture.

## Notes
- The solution ensures simplicity, scalability, and robustness for production use.
- See `docs/conversation.md` for the AI conversation used to develop this solution, as per the bonus points requirement.