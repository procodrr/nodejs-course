import { NodeSDK } from "@opentelemetry/sdk-node";
import { SimpleSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";

const traceExporter = new OTLPTraceExporter();

const sdk = new NodeSDK({
  spanProcessors: [new SimpleSpanProcessor(traceExporter)],
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();