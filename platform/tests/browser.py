from pathlib import Path
from tempfile import TemporaryDirectory
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
import sys,json
from playwright.sync_api import sync_playwright,expect
OUT=Path(__file__).resolve().parents[1]/"out"
prefix=sys.argv[1] if len(sys.argv)>1 else ""
with TemporaryDirectory() as temp:
    serve=OUT
    if prefix:
        Path(temp,prefix.strip("/")).symlink_to(OUT,target_is_directory=True)
        serve=Path(temp)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(serve)))
    Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}{prefix}/"
    manifest=json.loads((OUT/"catalog/manifest.json").read_text())
    advanced=next(c for c in manifest["chunks"] if c["academy"]=="advanced")
    target=next(l for l in json.loads((OUT/"catalog"/advanced["content"]).read_text()) if l["legacyId"]=="decompose")
    try:
        with sync_playwright() as p:
            b=p.chromium.launch()
            page=b.new_page(viewport={"width":1360,"height":900},accept_downloads=True)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.add_init_script("""window.__spoken=[];Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{getVoices:()=>[{name:'Microsoft David',voiceURI:'david',lang:'en-US',localService:true},{name:'Microsoft Jenny Natural',voiceURI:'jenny',lang:'en-US',localService:true}],cancel:()=>{},speak:u=>window.__spoken.push([u.text,u.voice.voiceURI])}});window.SpeechSynthesisUtterance=function(text){this.text=text};""")
            page.goto(url)
            expect(page.get_by_role("heading",name="Small steps. Infinite discoveries.")).to_be_visible()
            page.get_by_role("button",name="Advanced",exact=True).click()
            expect(page.get_by_role("heading",name="Think beyond the obvious.")).to_be_visible()
            page.get_by_role("button",name="Explore the library →").click()
            expect(page.get_by_label("Search lessons")).to_be_visible()
            page.get_by_label("Search lessons").fill("decompose")
            expect(page.locator(".lesson-card").filter(has_text=target["title"]).first).to_be_visible(timeout=15000)
            page.locator(".lesson-card").filter(has_text=target["title"]).first.click()
            expect(page.get_by_role("heading",name=target["title"],exact=True)).to_be_visible(timeout=15000)
            page.get_by_role("radio").nth(target["answer"]).check()
            page.get_by_role("button",name="Check answer",exact=True).click()
            expect(page.locator(".feedback")).to_contain_text("Correct.")
            page.get_by_label("My notes").fill("A saved test observation")
            page.reload()
            expect(page.get_by_label("My notes")).to_have_value("A saved test observation",timeout=15000)
            page.get_by_role("link",name="My learning",exact=True).click()
            expect(page.get_by_role("heading",name=f"1 of {manifest['counts']['advanced']} checks correct")).to_be_visible()
            with page.expect_download() as download:page.get_by_role("button",name="Download backup").click()
            saved=Path(temp,"backup.json")
            download.value.save_as(saved)
            page.evaluate("localStorage.removeItem('origin-platform-learning-v1')")
            page.reload()
            expect(page.get_by_role("heading",name=f"0 of {manifest['counts']['advanced']} checks correct")).to_be_visible()
            page.locator("input[type=file]").set_input_files(saved)
            expect(page.get_by_text("1 knowledge checks restored.",exact=False)).to_be_visible(timeout=15000)
            expect(page.get_by_role("heading",name=f"1 of {manifest['counts']['advanced']} checks correct")).to_be_visible()
            page.keyboard.press("Control+k")
            expect(page.get_by_role("dialog")).to_be_visible()
            page.get_by_label("Find a destination or lesson").fill("variance")
            page.get_by_label("Find a destination or lesson").press("Enter")
            expect(page.get_by_label("Search lessons")).to_have_value("variance")
            page.goto(url+"#advanced/home")
            expect(page.get_by_role("heading",name="Inspirational Board",exact=True)).to_be_visible()
            page.get_by_role("button",name="Explore the Inspirational Board →").click()
            expect(page.locator(".inspiration-tile")).to_have_count(19)
            page.get_by_label("Search thinkers").fill("Elon Musk")
            expect(page.locator(".inspiration-tile")).to_have_count(1)
            page.get_by_role("button",name="Connected lesson →").click()
            expect(page.get_by_role("heading",name="Decompose a problem",exact=True)).to_be_visible(timeout=15000)
            page.goto(url+"#junior/inspiration")
            expect(page.get_by_role("heading",name="Inspirational Board",exact=True)).to_be_visible()
            page.get_by_label("Field of contribution").select_option("Mathematics")
            expect(page.locator(".inspiration-tile")).to_have_count(4)
            expect(page.get_by_role("heading",name="Try an idea")).to_have_count(4)
            page.goto(url+"#advanced/lesson/advanced%3Aconfidence-interval")
            expect(page.get_by_role("heading",name="Learning objective",exact=True)).to_be_visible(timeout=15000)
            expect(page.get_by_role("heading",name="Common misconception",exact=True)).to_be_visible()
            expect(page.get_by_role("link",name="Further reading · OpenStax ↗")).to_have_attribute("href","https://openstax.org/books/introductory-statistics-2e/pages/8-formula-review")
            page.get_by_role("link",name="Knowledge map",exact=True).click()
            expect(page.get_by_role("heading",name="Explore connected disciplines")).to_be_visible()
            page.get_by_role("button",name="Mathematics & Models",exact=False).click()
            expect(page.get_by_label("Discipline")).to_have_value("Mathematics & Models")
            page.get_by_role("button",name="Junior",exact=True).click()
            page.set_viewport_size({"width":390,"height":844})
            for path in ["#junior/home","#junior/library","#junior/journey","#junior/atlas","#advanced/home","#advanced/library"]:
                page.goto(url+path)
                expect(page.locator("h1")).to_be_visible()
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),path
            page.goto(url+"#advanced/lesson/advanced%3Aconfidence-interval")
            expect(page.get_by_role("heading",name="Guided practical steps")).to_be_visible(timeout=15000)
            expect(page.locator(".practice-steps li")).to_have_count(3)
            expect(page.get_by_role("heading",name="Independent challenge")).to_be_visible()
            page.get_by_text("Review a key idea",exact=True).click()
            expect(page.get_by_text("The 95% refers to the long-run coverage of the procedure.",exact=True)).to_be_visible()
            page.goto(url+"#junior/lesson/junior%3Aletter-a")
            expect(page.get_by_role("heading",name="Think & discover")).to_be_visible(timeout=15000)
            expect(page.locator(".practice-steps li")).to_have_count(3)
            expect(page.get_by_role("heading",name="Now try by yourself")).to_be_visible()
            page.get_by_role("button",name="Hear example word",exact=True).click()
            assert page.evaluate("window.__spoken.at(-1)")==["atom","jenny"]
            page.get_by_role("button",name="Hear sound in words",exact=True).click()
            assert page.evaluate("window.__spoken.at(-1)")==["atom. axis.","jenny"]
            page.goto(url+"legacy/junior/#alphabet/letter-a")
            expect(page.get_by_role("heading",name="Letter A",exact=True)).to_be_visible()
            expect(page.locator("canvas.writing-canvas")).to_be_visible()
            assert not errors,errors
            b.close()
    finally:server.shutdown()
print("PASS: platform worker search, virtual results, lesson checks, local records, backup restore, command palette, atlas, mobile layouts and legacy Junior writing at "+(prefix or "/"))
