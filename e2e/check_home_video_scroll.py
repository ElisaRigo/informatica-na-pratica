"""Home video restores its cover only after the player leaves the viewport."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright, expect


async def main():
    screenshots = Path('/tmp/browser/home-video-scroll/screenshots')
    screenshots.mkdir(parents=True, exist_ok=True)
    expect.set_options(timeout=15000)
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        for width, height in [(393, 852), (1280, 1800)]:
            page = await browser.new_page(viewport={'width': width, 'height': height})
            page.on('pageerror', lambda error: print('PAGEERROR:', error))
            page.on('console', lambda message: message.type == 'error' and print('CONSOLE ERROR:', message.text))
            try:
                await page.goto('http://localhost:8080/', wait_until='domcontentloaded')
                hero = page.get_by_role('region', name='Curso de Informática — Aprenda a usar o Computador', exact=True).filter(visible=True)
                play = hero.get_by_role('button', name='Assistir ao primeiro vídeo', exact=True)
                await expect(play).to_be_visible()
                await play.click()
                player = hero.locator('[data-home-video-player]')
                await expect(player).to_be_visible()
                await expect(player.locator('iframe')).to_have_attribute('title', 'Recado da Professora Elisa')
                # Leave half of the player visible: it must not reset early.
                await player.evaluate('(el) => window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2)')
                await expect(player).to_be_in_viewport()
                await expect(play).to_have_count(0)
                print(f'{width}: partial scroll keeps the player open')
                await player.evaluate('(el) => window.scrollTo(0, window.scrollY + el.getBoundingClientRect().bottom + 100)')
                await expect(player).to_have_count(0)
                await page.evaluate('window.scrollTo(0, 0)')
                await expect(play).to_be_visible()
                await expect(hero.get_by_role('img', name='Aprenda a usar o computador, mesmo que você nunca tenha ligado um na vida', exact=True)).to_have_attribute('src', '/images/home-arte-parte-2.jpg')
                await page.screenshot(path=str(screenshots / f'cover-restored-{width}.png'))
                print(f'{width}: leaving the viewport removes the iframe and restores the original cover')
                await play.click()
                await expect(player).to_be_visible()
                await expect(player.locator('iframe')).to_have_attribute('title', 'Recado da Professora Elisa')
                await expect(hero.get_by_role('button', name='Sim, quero aprender!', exact=True)).to_be_attached()
                print(f'{width}: restored play opens the video again; purchase button remains independent')
            except Exception:
                print('FAILED at', page.url)
                print(await page.locator('body').aria_snapshot())
                await page.screenshot(path=str(screenshots / f'failure-{width}.png'))
                raise
            finally:
                await page.close()
        await browser.close()


asyncio.run(main())