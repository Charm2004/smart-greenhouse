import { IoTDataPlaneClient, PublishCommand } from "@aws-sdk/client-iot-data-plane";
import { SNSClient, PublishCommand as SnsPublish } from "@aws-sdk/client-sns";

const REGION = process.env.AWS_REGION || "ap-south-1";
const IOT_ENDPOINT = process.env.IOT_ENDPOINT; // xxxxxxx-ats.iot.ap-south-1.amazonaws.com
const ALERT_TOPIC_ARN = process.env.ALERT_TOPIC_ARN; // SNS topic ARN

const iot = new IoTDataPlaneClient({ region: REGION, endpoint: `https://${IOT_ENDPOINT}` });
const sns = new SNSClient({ region: REGION });

const thresholds = { tempMax: 32.0, soilDry: 2100, lightLow: 1800 };

export const handler = async (event) => {
  const rec = event;
  const { deviceId, temperature, soil, light } = rec || {};

  const cmds = { fan: false, pump: false, light: false };
  const alerts = [];

  if (typeof temperature === "number" && temperature > thresholds.tempMax) {
    cmds.fan = true; alerts.push(`High temperature ${temperature}°C`);
  }
  if (typeof soil === "number" && soil > thresholds.soilDry) {
    cmds.pump = true; alerts.push(`Dry soil ${soil}`);
  }
  if (typeof light === "number" && light > thresholds.lightLow) {
    cmds.light = true; alerts.push(`Low light ${light}`);
  }

  if (cmds.fan || cmds.pump || cmds.light) {
    await iot.send(new PublishCommand({
      topic: `greenhouse/command/${deviceId}`,
      qos: 0,
      payload: new TextEncoder().encode(JSON.stringify(cmds))
    }));
  }

  if (alerts.length) {
    await sns.send(new SnsPublish({
      TopicArn: ALERT_TOPIC_ARN,
      Subject: `Greenhouse Alert - ${deviceId}`,
      Message: alerts.join("; ")
    }));
  }

  return { ok: true };
};
