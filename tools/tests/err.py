import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page();pg.on('pageerror',lambda e:print(str(e)[:300]));await pg.goto('file:///home/claude/gc2/index.html');await pg.wait_for_timeout(1500);await b.close()
asyncio.run(main())
