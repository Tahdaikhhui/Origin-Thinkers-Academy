from pathlib import Path
from tempfile import TemporaryDirectory
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
with TemporaryDirectory() as temp:
    Path(temp,"Origin-Thinkers-Academy").symlink_to(ROOT,target_is_directory=True)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=temp))
    Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}/Origin-Thinkers-Academy/"
    try:
        with sync_playwright() as p:
            b=p.chromium.launch()
            page=b.new_page(viewport={"width":1360,"height":900},accept_downloads=True)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            # Mock browser speech service to verify the exact spoken content, not acoustic quality.
            page.add_init_script("""window.__spoken=[];
            Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{getVoices:()=>[],cancel:()=>{},speak:u=>window.__spoken.push(u.text)}});
            window.SpeechSynthesisUtterance=function(text){this.text=text};""")
            page.goto(url)
            expect(page.get_by_role("heading",name="Origin Junior",exact=True)).to_be_visible()
            page.get_by_role("link",name="Enter Discovery Academy →").click()
            expect(page.get_by_role("heading",name="A universe begins with a question.")).to_be_visible()
            page.get_by_role("link",name="Explore A–Z").click()
            expect(page.locator(".letter")).to_have_count(26)
            alphabet=page.evaluate("ORIGIN_JUNIOR.alphabet")
            for i,a in enumerate(alphabet):
                page.goto(url+"junior/#alphabet/"+a["id"])
                expect(page.locator("h1")).to_have_text("Letter "+a["letter"])
                for label in ["Hear letter name","Hear example word","Hear sound in words"]:
                    page.get_by_role("button",name=label,exact=True).click()
                assert page.evaluate("window.__spoken.slice(-3)") == ["The letter "+a["letter"],a["word"],a["word"]+". "+a["match"]+"."]
                expect(page.locator("canvas.writing-canvas")).to_be_visible()
                expect(page.get_by_role("textbox",name="My letter practice")).to_be_visible()
                page.locator("input[name=answer]").nth(i%2).check()
                page.get_by_role("button",name="Check my answer").click()
                expect(page.get_by_text("Correct!",exact=False)).to_be_visible()
            page.goto(url+"junior/#alphabet/letter-a")
            expect(page.locator("h1")).to_have_text("Letter A")
            page.get_by_role("textbox",name="My letter practice").fill("A a")
            page.get_by_role("button",name="Check my letters").click()
            expect(page.get_by_text("Great! You typed both letter shapes in order.")).to_be_visible()
            page.get_by_label("Choose a guide").select_option("lower")
            board=page.locator("canvas.writing-canvas")
            board.scroll_into_view_if_needed()
            r=board.bounding_box()
            page.mouse.move(r["x"]+r["width"]*.25,r["y"]+r["height"]*.25)
            page.mouse.down()
            page.mouse.move(r["x"]+r["width"]*.45,r["y"]+r["height"]*.6,steps=8)
            page.mouse.up()
            expect(page.get_by_text("Drawing saved on this device.")).to_be_visible()
            page.reload()
            expect(page.get_by_role("textbox",name="My letter practice")).to_have_value("A a")
            expect(page.get_by_label("Choose a guide")).to_have_value("lower")
            assert page.evaluate("JSON.parse(localStorage.getItem('origin-junior-local-v1')).drawings['letter-a'].strokes.length")==1
            with page.expect_download():page.get_by_role("button",name="Download drawing").click()
            page.get_by_role("button",name="Undo stroke").click()
            assert page.evaluate("JSON.parse(localStorage.getItem('origin-junior-local-v1')).drawings['letter-a'].strokes.length")==0
            page.set_viewport_size({"width":390,"height":844})
            expect(board).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            page.set_viewport_size({"width":1360,"height":900})
            lessons=page.evaluate("ORIGIN_JUNIOR.lessons")
            for l in lessons:
                page.goto(url+"junior/#lesson/"+l["id"])
                expect(page.locator("h1")).to_have_text(l["title"])
                expect(page.locator("canvas.writing-canvas")).to_be_visible()
                expect(page.get_by_role("textbox",name="My idea or observation")).to_be_visible()
                page.locator("input[name=answer]").nth(l["answer"]).check()
                page.get_by_role("button",name="Check my answer").click()
                expect(page.get_by_text("Correct!",exact=False)).to_be_visible()
            page.goto(url+"junior/#play")
            expect(page.get_by_role("heading",name="Counting objects")).to_be_visible()
            page.get_by_role("button",name="Add one").click()
            expect(page.locator(".dots span")).to_have_count(6)
            for c in ["right","right","down","down"]:page.get_by_role("button",name=c,exact=True).click()
            page.get_by_role("button",name="Run",exact=True).click()
            expect(page.get_by_text("You reached the star!")).to_be_visible()
            page.goto(url+"junior/#work")
            expect(page.get_by_role("heading",name="65 activities attempted")).to_be_visible()
            with page.expect_download():page.get_by_role("button",name="Download my work").click()
            page.goto(url+"#learn")
            expect(page.locator(".lesson-card")).to_have_count(48)
            lessons=page.evaluate("LESSONS")
            for l in lessons:
                page.goto(url+"#lesson/"+l["id"])
                expect(page.locator("h1")).to_have_text(l["title"])
                page.locator("input[name=answer]").nth(l["answer"]).check()
                page.get_by_role("button",name="Check reasoning").click()
                expect(page.locator(".good")).to_contain_text("Correct.")
            page.goto(url+"#atlas")
            expect(page.locator(".atlas-path")).to_have_count(6)
            expect(page.locator(".atlas-path li")).to_have_count(36)
            page.goto(url+"#thinking")
            expect(page.get_by_role("link",name="Open investigation")).to_have_count(3)
            for case in ["water","bridge","study"]:
                page.goto(url+"#thinking/"+case)
                expect(page.get_by_role("heading",name="Reasoning workspace")).to_be_visible()
                expect(page.locator("textarea")).to_have_count(9)
                page.locator("textarea").first.fill("Define the required outcome and check the available evidence.")
                page.reload()
                expect(page.locator("textarea").first).to_have_value("Define the required outcome and check the available evidence.")
                with page.expect_download():page.get_by_role("button",name="Export investigation").click()
            page.goto(url+"#lab")
            expect(page.get_by_role("link",name="Open simulation")).to_have_count(9)
            model_paths=page.get_by_role("link",name="Open simulation").evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
            for path in model_paths:
                page.goto(url+path)
                expect(page.get_by_role("heading",name="Control variables")).to_be_visible()
                ranges=page.locator("input[type=range]")
                assert ranges.count()>0
                ranges.first.fill(ranges.first.get_attribute("min"))
                page.get_by_role("button",name="Reset model").click()
                page.get_by_role("button",name="Save experiment snapshot").click()
                expect(page.get_by_text("Snapshot saved.")).to_be_visible()
            page.goto(url+"#dilemmas")
            expect(page.get_by_role("link",name="Open dilemma")).to_have_count(6)
            paths=page.get_by_role("link",name="Open dilemma").evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
            for path in paths:
                page.goto(url+path)
                expect(page.get_by_text("Choose a provisional position")).to_be_visible()
                page.locator("input[name=position]").first.check()
                page.get_by_role("button",name="Explore the counterargument").click()
                expect(page.get_by_role("heading",name="Consider competing priorities")).to_be_visible()
            page.goto(url+"#notebook")
            expect(page.get_by_role("heading",name="Saved experiment snapshots")).to_be_visible()
            with page.expect_download():page.get_by_role("button",name="Export JSON").click()
            page.get_by_role("button",name="Toggle color theme").click()
            expect(page.locator("html")).to_have_attribute("data-theme","light")
            page.reload()
            expect(page.locator("html")).to_have_attribute("data-theme","light")
            page.set_viewport_size({"width":390,"height":844})
            for path in ["","junior/","junior/#alphabet/letter-a","#advanced","#learn"]:
                page.goto(url+path)
                expect(page.locator("h1")).to_be_visible()
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),path
            assert not errors,errors
            b.close()
    finally:
        server.shutdown()
print("PASS: Junior alphabet and subject checks, play labs, persistence and export; Advanced lesson submissions and model snapshot; mobile layout.")
