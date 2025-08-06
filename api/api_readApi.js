// Pseudocode for read API routing logic
async function readBillingRecord(id, partitionKey, timestamp) {
  if (timestamp > Date.now() - 90 * 24 * 60 * 60 * 1000) {
    // Query Cosmos DB
    const { resources } = await cosmosClient.database("billing_db")
      .container("billing_container")
      .items.query({
        query: "SELECT * FROM c WHERE c.id = @id AND c.partitionKey = @partitionKey",
        parameters: [{ name: "@id", value: id }, { name: "@partitionKey", value: partitionKey }]
      }).fetchAll();
    if (resources.length > 0) return resources[0];
  }

  // Query Blob Storage
  const response = await callRetrieveFunction(id, partitionKey);
  if (response.error) throw new Error("Record not found");
  return response;
}