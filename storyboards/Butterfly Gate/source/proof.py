"""Local Chromium print proof and walkthrough. No external assets or network needed."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import argparse
d=Path(__file__).resolve().parent
work=d.parents[2]/'tmp'/'butterfly-render'
dest=d.parent
url=(dest/'Tia and the Butterfly Gate.html').as_uri()
parser=argparse.ArgumentParser()
parser.add_argument('--browser',default=None)
parser.add_argument('--check',action='store_true')
args=parser.parse_args()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=args.browser,headless=True)
    page=b.new_page(viewport={'width':1440,'height':940},device_scale_factor=1.5)
    errors=[]
    page.on('pageerror',lambda exc:errors.append(str(exc)))
    page.set_default_timeout(4000)
    page.goto(url+'#poster')
    page.evaluate('async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).filter(i=>i.src).map(im=>im.decode()))}')
    assert page.locator('.frame').count()==11,errors
    page.screenshot(path=str(dest/'Butterfly Gate - storyboard.jpg'),full_page=True,quality=94,type='jpeg')
    page.screenshot(path=str(work/'layout.jpg'),scale='css',full_page=True,quality=87,type='jpeg')
    print('Board size:',page.evaluate('()=>[document.body.scrollWidth,document.body.scrollHeight]'))
    page.close()
    if args.check:
        page=b.new_page(viewport={'width':1340,'height':880})
        page.set_default_timeout(4000)
        page.on('pageerror',lambda exc:errors.append(str(exc)))
        page.goto(url)
        page.locator('.frame').nth(7).click()
        page.locator('#hero').evaluate('el=>el.decode()')
        page.screenshot(path=str(work/'wide.png'),full_page=True)
        page.locator('#back').click()
        page.locator('#start').click()
        assert page.locator('#strip').is_hidden()
        answers=[None,1,None,2,0,1,2,0,1,0,None]
        for i,answer in enumerate(answers):
            assert page.locator('#position').inner_text()==f'Scene {i+1} of 11'
            if i==10:break
            if answer is not None:
                assert len(page.locator('.question').inner_text())>5
                page.locator('.hintBtn').click()
                page.locator('.hintBtn').click()
                assert page.locator('.hint').is_visible()
                for j in range(3):
                    if j==answer:continue
                    page.locator('.choice').nth(j).click()
                    assert page.locator('.feedback').is_visible() and page.locator('.win').count()==0
                    page.locator('.feedback button').click()
                page.locator('.choice').nth(answer).click()
                assert page.locator('.win').is_visible()
            page.locator('.proceed').click()
        page.locator('#openNotes').click()
        assert 'Case closed' in page.locator('#clues').inner_text()
        page.locator('#closeNotes').click()
        page.locator('#back').click()
        for w,h in [(1024,720),(820,850),(390,844),(320,640)]:
            page.set_viewport_size({'width':w,'height':h})
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
            page.locator('.frame').nth(5).click()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
            if w==390:page.screenshot(path=str(work/'mobile.png'),full_page=True)
            page.locator('#back').click()
        assert not errors,errors
        print('Checked all 24 choices, all 16 hints, notes and mobile widths.')
    b.close()
