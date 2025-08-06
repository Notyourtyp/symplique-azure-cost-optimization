const { BlobServiceClient } = require("@azure/storage-blob");

module.exports = async function (context, documents) {
  const blobServiceClient = BlobServiceClient.fromConnectionString(process.env.BLOB_STORAGE_CONNECTION_STRING);
  const containerClient = blobServiceClient.getContainerClient("billing-archive");

  for (const doc of documents) {
    const blobName = `billing/${doc.partitionKey}/${doc.id}.json`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    await blockBlobClient.upload(JSON.stringify(doc), Buffer.byteLength(JSON.stringify(doc)));
    context.log(`Archived record ${doc.id} to ${blobName}`);
  }
};