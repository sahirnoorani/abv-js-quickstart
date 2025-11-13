import { NodeSDK } from "@opentelemetry/sdk-node";
import { ABVSpanProcessor } from "@abvdev/otel";

const sdk = new NodeSDK({
  spanProcessors: [
    new ABVSpanProcessor({
      apiKey: "sk-abv-1d041c93-1ea0-4676-a96e-9637445a69de",
      baseUrl: "https://app.abv.dev",
      exportMode: "immediate",
    })
  ],
});

sdk.start();
