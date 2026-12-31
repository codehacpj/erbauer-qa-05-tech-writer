# Quick Start

See [API Reference](./api-reference.md) for all options.

## Node.js
Run `node examples/quickstart.js`.

## Python
Run `python3 examples/quickstart.py`.

## Retry configuration

Use the `maxRetries` option (Node.js) or `max_retries` (Python) to set the maximum number of times a failed request is retried. The default is `3`. The value must be a non-negative integer; `0` disables retries, and other values are rejected when the client is created.

The quickstart samples set it to `5`:

```js
new AcmeClient({ apiKey: "demo_key", timeoutMs: 3000, maxRetries: 5 });
```

```python
AcmeClient(api_key="demo_key", timeout_ms=3000, max_retries=5)
```

See the [API Reference](./api-reference.md) for all options.
