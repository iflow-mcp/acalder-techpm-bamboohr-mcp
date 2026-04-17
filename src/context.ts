import { BambooHRClient } from "./client.js";

let clientInstance: BambooHRClient | null = null;

export function setClient(client: BambooHRClient): void {
  clientInstance = client;
}

export function getClient(): BambooHRClient {
  if (!clientInstance) {
    throw new Error("BambooHRClient not initialized. Call setClient() first.");
  }
  return clientInstance;
}