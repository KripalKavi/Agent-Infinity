"""Illustrated storyboards and menu capture from the same local assets as the game."""
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
(here.parent / 'tmp' / 'game-qa').mkdir(exist_ok=True,parents=True)
game = here.parent / 'sites' / 'butterfly-gate' / 'dist'
books = {
    'palace': ('06', '#653551', '#fbefdb', [
        'A gardener, a librarian and a baker all insist they just saw Mira.',
        'Three clocks show the same time. Mira could not have run between the rooms.',
        'Matching jewels connect mirrors. Pictures can move but cannot pick things up.',
        'At the roses, library and cake table, Mira waves and sneezes at the same time.',
        'Ask each Mira to lift a ribbon placed in front of her.',
        'None of the three ribbons moves. All three Miras are pictures!',
        'Look above the different decorations. Two round pearls crown each frame.',
        'Find the pair of pearls on the palace map. The trail leads upstairs.',
        'Mira takes Tia’s ribbon and ties a bow. Here is the real princess!',
        'One sending mirror showed her rehearsal in three places at once.',
        'Close the curtain over the pearl mirror. All three pictures disappear.',
        'Mira welcomes her guests. Tia gets the first dance, and you earn a pearl charm.'
    ]),
    'gym': ('04', '#403663', '#faf1e4', [
        'A gold star must pass from gymnast to gymnast during the show. It has vanished.',
        'Solve the riddle: five soft points and a fuzzy back. Look for a fabric patch.',
        'A photo shows the star resting beside the flap of a bag with a rainbow tag.',
        'Compare the bench before and after. The bag and the patch are both missing.',
        'Match the rainbow tag. Three similar kit bags have very different tags.',
        'Magnify the thread caught on the flap. The shiny gold loops match the patch.',
        'Coach pulls a spare strip apart. A close look reveals tiny curved hooks.',
        'Test three scraps. Only the fuzzy felt has loops that catch on the hooks.',
        'Put the clues together. The patch could have traveled with the bag.',
        'Check the flap. The handle and bottle pocket have no hooks.',
        'Coach finds the patch underneath and gently peels it away, loop by loop.',
        'Everyone gets a turn in the spotlight. Tia joins the team for a star pose.'
    ])
}
with sync_playwright() as pw:
    chrome = Path('C:/Program Files/Google/Chrome/Application/chrome.exe')
    browser = pw.chromium.launch(executable_path=str(chrome) if chrome.exists() else None,
                                 headless=True, args=['--autoplay-policy=no-user-gesture-required'])
    page = browser.new_page(offline=True, viewport={'width': 1440, 'height': 900}, device_scale_factor=1.5)
    page.goto((here.parent / 'play' / 'Moonstone Mysteries.html').as_uri())
    page.locator('.cover-window canvas').wait_for()
    page.evaluate('document.fonts.ready')
    assert page.locator('.case-start').count() == 3
    page.screenshot(path=str(here.parent / 'play' / 'Moonstone Mysteries - menu.jpg'), quality=92)
    page.set_viewport_size({'width':390, 'height':844})
    page.screenshot(path=str(here.parent / 'tmp' / 'game-qa' / 'picker-mobile.jpg'), quality=88, scale='css')
    page.set_viewport_size({'width':1440,'height':900})
    for book,(number,ink,paper,captions) in books.items():
        page.goto((game/'index.html').as_uri())
        page.evaluate("""({book,number,ink,paper,captions})=>{
            const chapter=cases.find(b=>b.id===book);
            flight.stop();document.body.replaceChildren();
            const style=document.createElement('style');
            style.textContent='body{padding:42px 48px 46px;background:'+paper+';color:'+ink+'}h1{font:400 46px Young;filter:none;letter-spacing:-1.4px;text-align:center;margin:8px auto 34px}header{display:block;color:'+ink+';text-align:center;font:bold 16px Outfit;letter-spacing:3px}main{display:grid;grid-template-columns:repeat(3,1fr);gap:28px 24px}article img{width:100%;display:block;border-radius:14px}h2{font:400 24px Young;margin:13px 0 6px;line-height:1.22}b{font:700 17px Outfit;color:#975331;letter-spacing:1px;margin-right:11px;vertical-align:2px}p{font:400 19px/1.31 Outfit;color:#344553;text-wrap:pretty}';
            document.head.append(style);
            const hdr=document.createElement('header');hdr.textContent='MOONSTONE MYSTERIES     •     STORY '+number;
            const title=document.createElement('h1');title.textContent=chapter.title;
            const grid=document.createElement('main');
            document.body.append(hdr,title,grid);
            chapter.scenes.forEach((s,i)=>{
                const pic=book==='palace'&&i===3?'p14':book==='palace'&&i===9?'p10':s.art;
                const box=document.createElement('article'),img=new Image(),heading=document.createElement('h2'),pos=document.createElement('b'),line=document.createElement('p');
                img.src=art(pic);img.alt=s.alt;pos.textContent=String(i+1).padStart(2,'0');
                heading.append(pos,s.title);line.textContent=captions[i];box.append(img,heading,line);grid.append(box);
            })
        }""",dict(book=book,number=number,ink=ink,paper=paper,captions=captions))
        page.evaluate('async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))}')
        page.screenshot(path=str(here/(number+'-'+book+'-storyboard.jpg')),full_page=True,quality=92)
        print(number,book,page.locator('article').count(),'illustrations')
    browser.close()
