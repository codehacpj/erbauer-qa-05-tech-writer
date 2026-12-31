import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from sdk.python.client import AcmeClient

client = AcmeClient(api_key="demo_key", timeout_ms=3000, max_retries=5)
print(json.dumps(client.config_summary()))
