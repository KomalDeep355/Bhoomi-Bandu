import asyncio
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client


async def main():
    params = StdioServerParameters(command=sys.executable, args=["mcp_server.py"])
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            tools = await session.list_tools()
            print("tools:", [tool.name for tool in tools.tools])
            result = await session.call_tool(
                "check_claim",
                {
                    "text": "ole pade",
                    "loss_date": "2026-10-18",
                    "reported_date": "2026-10-25",
                    "parcel_query": "Gurpreet Kalanaur wheat",
                },
            )
            print(result.content[0].text[:300])
            party = await session.call_tool("find_party", {"name": "Sharma Krshi Kendr"})
            print("find_party:", party.content[0].text[:200])
            guard = await session.call_tool("check_guard", {"text": "we will call the police"})
            print("check_guard:", guard.content[0].text[:200])


asyncio.run(main())
