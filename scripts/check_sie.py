import os

from sie_sdk import SIEClient
from sie_sdk.types import Item


api_key = os.environ.get("SIE_API_KEY")
if not api_key:
    raise RuntimeError("SIE_API_KEY is not set in this PowerShell session")

client = SIEClient(
    api_key=api_key,
)
try:
    result = client.encode(
        "BAAI/bge-m3",
        Item(text="namaste"),
    )
    print(f"SIE Serverless connection successful ({len(result['dense'])} dimensions)")
finally:
    client.close()
