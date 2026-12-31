export class AcmeClient {
  constructor({ apiKey, baseUrl = "https://api.acme.example", timeoutMs = 5000, maxRetries = 3 } = {}) {
    if (!apiKey) throw new Error("apiKey is required");
    if (!Number.isInteger(maxRetries) || maxRetries < 0) {
      throw new Error("maxRetries must be a non-negative integer");
    }
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.timeoutMs = timeoutMs;
    this.maxRetries = maxRetries;
  }

  configSummary() {
    return { baseUrl: this.baseUrl, timeoutMs: this.timeoutMs, maxRetries: this.maxRetries };
  }
}
