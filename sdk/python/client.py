class AcmeClient:
    def __init__(self, api_key: str, base_url: str = "https://api.acme.example", timeout_ms: int = 5000, max_retries: int = 3):
        if not api_key:
            raise ValueError("api_key is required")
        if not isinstance(max_retries, int) or max_retries < 0:
            raise ValueError("max_retries must be a non-negative integer")
        self.api_key = api_key
        self.base_url = base_url
        self.timeout_ms = timeout_ms
        self.max_retries = max_retries

    def config_summary(self) -> dict:
        return {
            "base_url": self.base_url,
            "timeout_ms": self.timeout_ms,
            "max_retries": self.max_retries,
        }
