const { BlobServiceClient } = require("@azure/storage-blob");

module.exports = async function (context, req) {
  const blobServiceClient = BlobServiceClient.fromConnectionString(process.env.BLOB_STORAGE_CONNECTION_STRING);
  const containerClient = blobServiceClient.getContainerClient("billing-archive");
  const blobName = `billing/${req.query.partitionKey}/${req.query.id}.json`;
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);

  try {
    const downloadResponse = await blockBlobClient.download();
    const data = await streamToString(downloadResponse.readableStreamBody);
    context.res = { status: 200, body: JSON.parse(data) };
  } catch (error) {
    context.res = { status: 404, body: { error: "Record not found" } };
  }
};

async function streamToString(stream) {
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf-8");
}