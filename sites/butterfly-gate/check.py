"""Playwright acceptance walkthrough of the same game online or offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,os
root=Path(__file__).resolve().parent
out=root.parent.parent/'tmp'/'game-qa'
out.mkdir(parents=True,exist_ok=True)
url = sys.argv[1] if len(sys.argv)>1 else (root.parent.parent/'play'/'Moonstone Mysteries.html').as_uri()
with sync_playwright() as p:
    chrome=Path('C:/Program Files/Google/Chrome/Application/chrome.exe')
    def launch(policy):
        return p.chromium.launch(executable_path=str(chrome) if chrome.exists() else None,headless=True,args=['--autoplay-policy='+policy])
    b=launch('no-user-gesture-required')
    context=b.new_context(offline=url.startswith('file:'),viewport={'width':1366,'height':768})
    page=context.new_page()
    page.set_default_timeout(8500)
    err=[]
    page.on('pageerror',lambda e:err.append(str(e)))
    page.on('requestfailed',lambda req:err.append(str(req.failure)+' '+req.url[:45]))
    page.add_init_script("""(() => {
        const original=AudioBufferSourceNode.prototype.start;
        window.chunks=[];
        AudioBufferSourceNode.prototype.start=function(...params){
          if (this.buffer && this.buffer.duration<.18) {
            const samples=this.buffer.getChannelData(0);
            window.chunks.push([this.context.state,Math.max(...samples),this.buffer.duration]);
          }
          return original.apply(this,params)
        };
    })()""")
    page.goto(url)
    page.evaluate('document.fonts.ready')
    page.wait_for_function('()=>!score.paused&&score.currentTime>.08')
    assert page.locator('#startMusic').is_hidden()
    def wings(target,area):
        canvas=page.locator(target+' canvas.live-wings')
        canvas.wait_for()
        result=canvas.evaluate("""async (c,area)=>{
          const q=c.getContext('2d'), dimensions=area.map((v,i)=>Math.round(v*(i%2?c.height:c.width)));
          const frame=()=>q.getImageData(...dimensions).data;
          const before=frame();await new Promise(r=>setTimeout(r,270));const after=frame();
          let diff=0;for(let i=0;i<before.length;i+=4)if(Math.abs(before[i+1]-after[i+1])>14)diff++;
          return diff
        }""",area)
        return result
    assert wings('.cover-window',[.68,.20,.17,.11])>60
    def click(sel):page.locator(sel).first.click()
    def snap(n):
        page.evaluate("""async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).filter(i=>i.src).map(im=>im.decode()));await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})))}""")
        page.screenshot(path=str(out/(n+'.jpg')),quality=87,full_page=True)
    def size(w,h):page.set_viewport_size({'width':w,'height':h})
    def check_bounds(msg):
        a=page.evaluate("""()=>[innerWidth,innerHeight,document.documentElement.scrollWidth,document.documentElement.scrollHeight]""")
        assert a[2]<=a[0]+1,(msg,a)
        if a[3]>a[1]+2:print('Vertical scroll',msg,a)
    for w,h in [(1366,768),(390,844),(1024,768),(844,390),(320,568)]:
        size(w,h)
        snap('menu'+str(w))
        check_bounds('menu')
    size(1366,768)
    click('#how')
    hits=page.evaluate('window.chunks')
    assert len(hits)==1 and .1<hits[0][1]<.8,hits
    assert page.locator('dialog').is_visible()
    page.keyboard.press('Escape')
    assert page.locator('.case-start').count()==3
    click('#start-gate')
    snap('intro')
    page.wait_for_function("""()=>!document.getElementById('score').paused && document.getElementById('score').currentTime>0.05""")
    print('Music:',page.evaluate('()=>[document.getElementById("score").duration,document.getElementById("score").loop]'))
    click('#pause')
    assert page.locator('#score').evaluate('x=>x.paused')
    click('#closeDialog')
    click('#play .sound')
    page.locator('#music').fill('0')
    assert page.locator('#score').evaluate('x=>x.paused')
    page.locator('#music').fill('37')
    page.locator('#effects').fill('21')
    click('#closeDialog')
    assert not page.locator('#score').evaluate('x=>x.paused')
    for i,answer in enumerate([None,1,None,2,0,1,2,0,1,1,0,None]):
        assert page.locator('#progress').text_content()==f'Scene {i+1} of 12'
        page.locator('#illustration').evaluate('im=>im.decode()')
        check_bounds(str(i+1))
        if i==1:
            assert 'silver smile' in page.locator('#passage').inner_text()
            click('#journal')
            assert 'crescent' not in page.locator('#dialogBody').inner_text().lower()
            click('#closeDialog')
        if i in (0,3,5,6,7,8,9,10,11):
            assert wings('#picture',[0,0,1,1])>50,i
        if i==7:assert wings('#picture',[.35,.67,.32,.23])==0
        if i in (1,3,4,7,9,10,11):snap('scene'+str(i+1))
        if i==11:break
        if i==4:
            click('#play .sound')
            click('.switch input')
            click('#closeDialog')
            assert page.locator('#magic .trio').count()==0
            click('#play .sound')
            click('.switch input')
            click('#closeDialog')
            assert page.locator('#magic .trio').count()==3
        if i==7:
            size(390,844);snap('mobile');check_bounds('mobile')
            size(1024,768);snap('tablet')
            size(1366,768)
            page.reload()
            assert 'Continue' in page.locator('#start-gate').inner_text()
            click('#start-gate')
            assert page.locator('#progress').text_content()=='Scene 8 of 12'
            click('#journal');snap('journal')
            assert 'The butterfly dance' in page.locator('#dialogBody').inner_text() and 'The reflection' not in page.locator('#dialogBody').inner_text()
            click('#closeDialog')
        if answer is not None:
            for j in range(3):
                if j==answer:continue
                before=page.evaluate('window.chunks.length')
                page.locator('.choice').nth(j).click()
                assert page.evaluate('window.chunks.length')==before+1
                assert page.locator('#reply').is_visible()
            if i==10:
                assert 'purple' in page.locator('#illustration').get_attribute('alt')
                assert wings('#picture',[.18,.31,.16,.24])>75
            click('.hint-action')
            hint=page.locator('#reply').inner_text()
            click('.hint-action')
            assert hint!=page.locator('#reply').inner_text()
            click('#zoom')
            assert page.locator('.inspectImg').evaluate('im=>im.decode().then(()=>im.naturalWidth>0)')
            if i==9:
                click('.zoom-toggle')
                assert page.locator('.zoom-window').evaluate('x=>x.scrollWidth>x.clientWidth*1.9 && x.scrollLeft>0')
                click('.zoom-toggle')
                assert page.locator('.zoom-window').evaluate('x=>x.scrollWidth<=x.clientWidth+1')
            click('#closeDialog')
            selector='.spot' if i in (1,9,10) else '.choice'
            page.locator(selector).nth(answer).click()
            if i==10:assert page.locator('#picture canvas.live-wings').count()==0
            assert page.locator('.prize').is_visible()
        click('#choices .gold')
    click('#choices .gold')
    assert 'Mystery solved' in page.locator('#dialogBody').inner_text()
    click('#closeDialog')
    click('#choices .soft-button')
    assert 'Play again' in page.locator('#start-gate').inner_text()
    click('#start-gate')
    assert page.locator('#progress').inner_text()=='Scene 1 of 12'
    assert not err,err
    print('PASS: 12 scenes; 27 choices; 18 hints; art targets; music and levels; motion; zoom; casebook; reload, finish and replay.')
    print('PASS: autoplay, tactile audio, moving wings and still reflection.')
    def to_shelf():
        click('#pause')
        click('dialog .secondary')
        assert page.locator('#mysteries').is_visible()
    to_shelf()
    click('#start-palace')
    click('#choices .gold')
    to_shelf()
    click('#start-gym')
    assert 'A star for everyone' in page.locator('#sceneTitle').inner_text()
    to_shelf()
    page.reload()
    assert page.locator('.trophy').count()==1
    for name,key,script,bullets,duration in [
        ('palace','palace:case:1',[None,2,None,0,1,2,0,1,2,0,2,None],[2,6,7],80),
        ('gym','gym:case:1',[None,1,None,2,2,0,1,0,1,1,2,None],[4,6,8],76.8)]:
        click('#start-'+name)
        page.wait_for_function('d=>Math.abs(score.duration-d)<.5&&!score.paused',arg=duration)
        first=1 if name=='palace' else 0
        for i in range(first,len(script)):
            assert page.locator('#progress').inner_text()==f'Scene {i+1} of 12',(name,i)
            assert page.locator('#play').get_attribute('data-book')==name
            page.locator('#illustration').evaluate('img=>img.decode()')
            check_bounds(name+str(i))
            if i in [3,7,10,11]:snap(name+str(i+1))
            if i==11:break
            answer=script[i]
            if answer is not None:
                for j in range(3):
                    if j==answer:continue
                    page.locator('.choice').nth(j).click()
                    assert page.locator('#reply').is_visible()
                click('.hint-action')
                first_hint=page.locator('#reply').inner_text()
                click('.hint-action')
                assert page.locator('#reply').inner_text()!=first_hint
                sel='.spot' if page.locator('#targets .spot').count() else '.choice'
                page.locator(sel).nth(answer).click()
                assert page.locator('.prize').is_visible(),(name,i,answer)
                assert int(page.locator('#count').text_content())==sum(x<=i+1 for x in bullets)
            click('#choices .gold')
        click('#choices .gold')
        assert 'butterfl' not in page.locator('#dialogBody').inner_text().lower()
        click('#closeDialog')
        click('#choices .soft-button')
        assert 'Play again' in page.locator('#start-'+name).inner_text()
        print('PASS:',name,'all choices, hints, sound, story progression and charm')
    page.reload()
    assert page.locator('.trophy').count()==3
    click('[data-book="gym"] .trophy')
    assert 'Gold star' in page.locator('#dialogTitle').inner_text()
    click('#closeDialog')
    size(390,844)
    snap('earned')
    click('#start-palace')
    click('#choices .gold')
    snap('mobile-palace')
    assert page.locator('#progress').inner_text()=='Scene 2 of 12'
    assert not err,err
    print('PASS: independent case saves and three persistent charms')
    b.close()
    b=launch('document-user-activation-required')
    page=b.new_page(viewport={'width':390,'height':844},offline=url.startswith('file:'))
    page.set_default_timeout(6500)
    page.goto(url)
    page.locator('#startMusic').wait_for()
    snap('blocked-menu')
    assert page.locator('#score').evaluate('x=>x.paused')
    page.mouse.click(180,340)
    page.wait_for_function('()=>!score.paused&&score.currentTime>0.08')
    assert page.locator('#startMusic').is_hidden()
    print('PASS: music unlocked on the first menu interaction under restricted autoplay.')
    b.close()
