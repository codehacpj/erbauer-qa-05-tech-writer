import { AcmeClient } from "../sdk/node/client.js";

const client = new AcmeClient({ apiKey: "demo_key", timeoutMs: 3000 });
console.log(JSON.stringify(client.configSummary()));
