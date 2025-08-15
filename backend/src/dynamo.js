import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: process.env.AWS_REGION });
export const ddb = DynamoDBDocumentClient.from(client);
const TABLE = "GreenhouseTelemetry";

export async function getLatest(deviceId) {
  const out = await ddb.send(new QueryCommand({
    TableName: TABLE,
    KeyConditionExpression: "deviceId = :d",
    ExpressionAttributeValues: { ":d": deviceId },
    ScanIndexForward: false,
    Limit: 1
  }));
  return out.Items?.[0] || null;
}

export async function getRange(deviceId, fromTs, toTs) {
  const out = await ddb.send(new QueryCommand({
    TableName: TABLE,
    KeyConditionExpression: "deviceId = :d AND #ts BETWEEN :f AND :t",
    ExpressionAttributeNames: { "#ts": "timestamp" },
    ExpressionAttributeValues: { ":d": deviceId, ":f": Number(fromTs), ":t": Number(toTs) },
    ScanIndexForward: true
  }));
  return out.Items || [];
}
