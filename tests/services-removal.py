import asyncio
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright, expect

APP_URL = 'http://localhost:8080'
APP_ORIGIN = urlsplit(APP_URL)[:2]
SCREENSHOTS = Path('/tmp/browser/services-removal-regression/screenshots')
SCREENSHOTS.mkdir(parents=True, exist_ok=True)
expect.set_options(timeout=15_000)
NAMES = ['AIネイティブ経営ラボ', 'AI実践コミュニティ', 'アプリのAI運用保守']

async def assert_legacy_target(page):
    await expect(page).to_have_url(APP_URL + '/services#keiei-lab')
    card = page.get_by_role('article').filter(has=page.get_by_role('heading', name=NAMES[0], exact=True))
    await expect(card).to_be_visible()
    # スムーズスクロール完了はDOMのラベルに現れないため位置で検証する。
    await page.wait_for_function("""() => {
      const target = document.getElementById('keiei-lab');
      const header = document.querySelector('header');
      const y = target.getBoundingClientRect().top;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const targetScroll = Math.min(maxScroll, Math.max(0, y + scrollY - 80));
      return Math.abs(scrollY - targetScroll) < 1 && y >= header.getBoundingClientRect().bottom - 1;
    }""")
    assert await page.evaluate('location.hash') == '#keiei-lab'

async def main():
    errors = []
    def attach(p):
        def on_response(r):
            if r.status >= 400:
                print('HTTP:', r.status, r.url)
                if urlsplit(r.url)[:2] == APP_ORIGIN and not (r.status == 504 and '/node_modules/.vite/' in r.url):
                    errors.append(f'HTTP {r.status}: {r.url}')
        def on_fail(req):
            if 'ERR_ABORTED' not in (req.failure or '') and urlsplit(req.url)[:2] == APP_ORIGIN:
                errors.append(f'REQFAIL: {req.url} ({req.failure})')
        p.on('pageerror', lambda e: (errors.append(f'PAGEERROR: {e}'), print('PAGEERROR:', e)))
        p.on('console', lambda m: m.type == 'error' and print('CONSOLE ERROR:', m.text.split('\n', 1)[0]))
        p.on('response', on_response)
        p.on('requestfailed', on_fail)
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width':1280,'height':1800})
        context.on('page', attach)
        page = await context.new_page()
        try:
            await page.goto(APP_URL + '/services#fde', wait_until='domcontentloaded')
            await assert_legacy_target(page)
            print('check 1 ok: 直接開いた旧リンクを置換し、経営ラボへスクロール')
            cards = page.get_by_role('article')
            await expect(cards).to_have_count(3)
            for name in NAMES:
                await expect(page.get_by_role('heading',name=name,exact=True)).to_be_visible()
            boxes = [await cards.nth(i).bounding_box() for i in range(3)]
            assert abs(boxes[0]['y'] - boxes[1]['y']) < 1
            assert boxes[2]['y'] > boxes[0]['y']
            assert abs(boxes[2]['width'] - (boxes[0]['width'] + boxes[1]['width'] + 20)) < 2
            await page.screenshot(path=str(SCREENSHOTS/'desktop-services.png'))
            print('check 2 ok: PCは2列で3枚目が横長')
            await page.evaluate('window.scrollTo({top: document.body.scrollHeight, behavior: "instant"})')
            before = await page.evaluate('history.length')
            await page.evaluate('location.hash = "fde"')
            await assert_legacy_target(page)
            assert await page.evaluate('history.length') == before + 1
            print('check 3 ok: 同じページのハッシュ変更を履歴追加なしで置換')
            await page.goto(APP_URL + '/company', wait_until='domcontentloaded')
            await expect(page.get_by_role('heading',name='会社情報',exact=True)).to_be_visible()
            # 既存の内部Linkを旧URLに向けたクリックとして動かす。アプリのファイルは変更しない。
            await page.evaluate("""() => {
              const push = history.pushState.bind(history);
              window.restorePushState = () => { history.pushState = push; };
              history.pushState = (state, unused, url) => push(state, unused, url === '/services' ? '/services#fde' : url);
            }""")
            await page.get_by_role('contentinfo').get_by_role('link',name='サービス',exact=True).click()
            await assert_legacy_target(page)
            await page.evaluate('window.restorePushState()')
            print('check 4 ok: サイト内Linkからの遷移も旧リンクを置換')
            await page.get_by_role('button',name='サービスの一覧を開く',exact=True).hover()
            panel = page.locator('.sjn-dd-panel').filter(visible=True)
            await expect(panel.locator('.sjn-dd-item')).to_have_count(3)
            await expect(panel.get_by_text('企業のAI実装（FDE）',exact=True)).to_have_count(0)
            for name in NAMES:
                await expect(panel.get_by_text(name,exact=True)).to_be_visible()
            await panel.screenshot(path=str(SCREENSHOTS/'desktop-menu.png'))
            print('check 5 ok: PCドロップダウンは3サービス')
            await page.goto(APP_URL + '/#services', wait_until='domcontentloaded')
            home = page.locator('#services')
            await expect(home.get_by_role('heading',name='いま提供している、3つのこと。',exact=True)).to_be_visible()
            await expect(home.locator('.card')).to_have_count(3)
            await expect(home.get_by_role('link')).to_have_count(0)
            hb = [await home.locator('.card').nth(i).bounding_box() for i in range(3)]
            assert max(b['y'] for b in hb) - min(b['y'] for b in hb) < 1
            await home.screenshot(path=str(SCREENSHOTS/'home-services.png'))
            print('check 6 ok: トップはリンクなし3枚・PC3列、既存アンカー動作維持')
            await page.goto(APP_URL + '/profile/kenji_natsumoto', wait_until='domcontentloaded')
            await expect(page.get_by_role('heading',name='できること',exact=True)).to_be_visible()
            profile = page.locator('.sj-prof .svc')
            await expect(profile.locator(':scope > div')).to_have_count(3)
            await expect(profile.get_by_role('link')).to_have_count(0)
            pb = [await profile.locator(':scope > div').nth(i).bounding_box() for i in range(3)]
            assert max(b['y'] for b in pb) - min(b['y'] for b in pb) < 1
            await profile.screenshot(path=str(SCREENSHOTS/'profile-services.png'))
            print('check 7 ok: プロフィールもリンクなし3枚・PC3列')
            await page.goto(APP_URL + '/ai-ops', wait_until='domcontentloaded')
            await expect(page.get_by_role('heading',name='同じ考え方を、お客様の現場にも',exact=True)).to_be_visible()
            ops = page.locator('.sj-aiops .svc-grid')
            await expect(ops.locator('.svc')).to_have_count(2)
            ob = [await ops.locator('.svc').nth(i).bounding_box() for i in range(2)]
            assert abs(ob[0]['y'] - ob[1]['y']) < 1
            print('check 8 ok: AI運用保守の関連サービスは2項目・PC2列')
            await page.set_viewport_size({'width':390,'height':844})
            await page.goto(APP_URL + '/services#fde', wait_until='domcontentloaded')
            await assert_legacy_target(page)
            await expect(page.get_by_role('article')).to_have_count(3)
            mb = [await page.get_by_role('article').nth(i).bounding_box() for i in range(3)]
            assert mb[0]['y'] < mb[1]['y'] < mb[2]['y']
            assert max(b['width'] for b in mb) - min(b['width'] for b in mb) < 1
            assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            await page.screenshot(path=str(SCREENSHOTS/'mobile-services.png'))
            await page.get_by_role('button',name='メニューを開く',exact=True).click()
            menu = page.get_by_role('dialog',name='メニュー',exact=True)
            await expect(menu).to_be_visible()
            await expect(menu.locator('.sjn-menu-card')).to_have_count(3)
            for name in NAMES:
                await expect(menu.get_by_text(name,exact=True)).to_be_visible()
            await expect(menu.get_by_text('企業のAI実装（FDE）',exact=True)).to_have_count(0)
            await page.screenshot(path=str(SCREENSHOTS/'mobile-menu.png'))
            await page.get_by_role('button',name='メニューを閉じる',exact=True).click()
            print('check 9 ok: スマホ1列・メニュー3項目・旧リンク対応')
            await page.goto(APP_URL + '/ai-ops', wait_until='domcontentloaded')
            await expect(page.get_by_role('heading',name='同じ考え方を、お客様の現場にも',exact=True)).to_be_visible()
            ops = page.locator('.sj-aiops .svc-grid')
            await expect(ops.locator('.svc')).to_have_count(2)
            ob = [await ops.locator('.svc').nth(i).bounding_box() for i in range(2)]
            assert ob[1]['y'] > ob[0]['y']
            print('check 10 ok: AI運用保守のスマホは1列')
            # 他ページの見つからないハッシュのフォールバックを維持する。
            await page.goto(APP_URL + '/company#fde',wait_until='domcontentloaded')
            await expect(page.get_by_role('heading',name='会社情報',exact=True)).to_be_visible()
            await expect(page).to_have_url(APP_URL + '/company#fde')
            await page.wait_for_function('window.scrollY === 0')
            print('check 11 ok: 他ページのハッシュと先頭フォールバックは変更なし')
            if errors:
                raise AssertionError('; '.join(errors[:5]))
        except Exception:
            print('FAILED at',page.url)
            print('POSITION:', await page.evaluate("({y:scrollY,h:innerHeight,dh:document.documentElement.scrollHeight, card:document.getElementById('keiei-lab')?.getBoundingClientRect().top, header:document.querySelector('header')?.getBoundingClientRect().bottom})"))
            print(await page.locator('body').aria_snapshot())
            await page.screenshot(path=str(SCREENSHOTS/'failure.png'))
            raise
        finally:
            await browser.close()

asyncio.run(main())
