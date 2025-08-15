import { IoTDataPlaneClient, PublishCommand } from "@aws-sdk/client-iot-data-plane";
const client = new IoTDataPlaneClient({
  region: process.env.AWS_REGION,
  endpoint: `https://${process.env.IOT_ENDPOINT}`
});

export async function publishCommand(deviceId, payload, topicType="command") {
  await client.send(new PublishCommand({
    topic: `greenhouse/${topicType}/${deviceId}`,
    qos: 0,
    payload: new TextEncoder().encode(JSON.stringify(payload))
  }));
}
