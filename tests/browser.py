"""Offline smoke test against dist. Install Python Playwright and Chromium first."""
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import os

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1] / 'dist'
BASE = 'https://tcc-student-portal.vercel.app'
BEL = '/subjects/bel-engineering-mathematics-i-ensh101'


def check(browser, width):
    page = browser.new_page(viewport={'width': width, 'height': 840})
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    fail_feed = True

    def serve(route):
        url = urlsplit(route.request.url)
        if url.hostname != urlsplit(BASE).hostname:
            return route.abort()
        if fail_feed and url.path == '/Notice/notice.json':
            return route.fulfill(status=503)
        path = ROOT / (unquote(url.path).lstrip('/') or 'index.html')
        if not path.resolve().is_relative_to(ROOT):
            return route.abort()
        if not path.is_file():
            path = Path(str(path) + '.html')
        if path.is_file():
            return route.fulfill(path=path)
        route.fulfill(status=404, path=ROOT / '404.html')

    def fit(label):
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), label
        assert not errors, errors
        print(width, label, 'passed')

    def goto(path, status=200):
        assert page.goto(BASE + path).status == status
        page.wait_for_selector('#root .static-catalog', state='detached')

    page.route('**/*', serve)
    goto('/')
    page.wait_for_selector('text=Retry notices')
    page.fill('input[type=search]', 'Engineering Mathematics I')
    subjects = page.locator('[aria-label="Search results"] a[href^="/subjects/"]:not([href*="?"])')
    expect(subjects).to_have_count(6)
    assert all('mathematics-i-' in u for u in subjects.evaluate_all('els => els.map(x => x.href)'))
    fit('exact matches during notice outage')
    page.get_by_text('View all results').click()
    assert subjects.count() > 6
    page.fill('input[type=search]', 'ENSH101')
    expect(subjects).to_have_count(6)
    fail_feed = False
    page.get_by_text('Retry notices').click()
    page.wait_for_selector('text=Retry notices', state='detached')
    page.locator('a[href="' + BEL + '"]').first.click()
    page.wait_for_selector('[role=tabpanel] article')
    expect(page.locator('link[rel=canonical]')).to_have_attribute('href', BASE + BEL)
    assert 'BEL' in page.title()
    assert len(json.loads(page.locator('#course-trail').text_content())['itemListElement']) == 4
    assert page.locator('a[href^="/syllabus/"]').count() >= 2
    fit('BEL subject')
    trigger = page.get_by_role('button', name='Preview').first
    trigger.click()
    page.wait_for_selector('dialog[open]')
    page.keyboard.press('Tab')
    assert page.evaluate('!!document.activeElement.closest("dialog")')
    fit('modal')
    page.keyboard.press('Escape')
    page.wait_for_selector('dialog', state='detached')
    expect(trigger).to_be_focused()
    page.get_by_role('tab', selected=True).press('ArrowRight')
    expect(page.locator('#tab-old_questions')).to_be_focused()
    goto('/dashboard?faculty=BEL&semester=1')
    expect(page.locator('a[href^="/syllabus/"]')).to_have_count(6)
    fit('dashboard')
    page.get_by_role('button', name='Resources').first.click()
    page.get_by_text('Add draft').click()
    page.select_option('[name=subject]', index=1)
    page.fill('[name=title]', 'Practice')
    page.fill('[name=url]', 'https://example.org/practice')
    page.get_by_text('Save draft').click()
    page.reload()
    page.wait_for_selector('text=Practice')
    fit('draft persistence')
    for route in ['/subjects/missing', '/notices/missing', '/missing']:
        goto(route, 404)
        expect(page.locator('meta[name=robots]')).to_have_attribute('content', 'noindex')
        page.wait_for_function('document.querySelector("main")?.innerText.toLowerCase().includes("not found")')
        expect(page.locator('link[rel=canonical]')).to_have_count(0)
    goto('/programs')
    expect(page.locator('a[href^="/subjects/"]')).to_have_count(287)
    fit('program directory')
    goto('/notices')
    page.locator('a[href^="/notices/"]').first.click()
    page.wait_for_selector('article h1')
    fit('notice')
    goto('/events')
    page.wait_for_selector('img[src$=".webp"]')
    fit('events')
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
        for width in (375, 1440, 320):
            check(browser, width)
        browser.close()
