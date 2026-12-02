import re
"""Smoke-check the actual Pages deployment, not a local preview."""
import os
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from playwright.sync_api import sync_playwright, expect

url=os.environ["ORIGIN_PRODUCTION_URL"].rstrip("/")+"/"
sha=os.environ["ORIGIN_EXPECTED_SHA"]
for attempt in range(12):
    try:
        req=Request(url+"origin-release.txt?"+urlencode({"release":sha,"attempt":attempt}),headers={"Cache-Control":"no-cache"})
        with urlopen(req,timeout=15) as response:
            if response.read().decode().strip()==sha:
                break
    except OSError as exc:
        print("Release marker unavailable:",exc,flush=True)
    time.sleep(10)
else:
    raise RuntimeError("Published site does not serve the validated release SHA. Check Pages source and competing deployments.")

with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={"width":1440,"height":900},service_workers="block")
    page.on("pageerror",lambda error: print("Hosted page error:",error,flush=True))
    page.on("requestfailed",lambda request: print("Hosted request failed:",request.url,request.failure,flush=True))
    page.goto(url+"?release="+sha+"#home",wait_until="domcontentloaded")
    nav=page.get_by_role("navigation",name="Main academy navigation")
    expect(nav.get_by_role("link")).to_have_count(5,timeout=30000)
    expect(nav).to_have_attribute("data-navigation-ready","true",timeout=30000)
    expect(page.locator(".origin-object-face")).to_contain_text("ORIGIN — THE ART OF WISDOM")
    expect(page.locator(".origin-object-face strong")).to_have_text(re.compile(r"Wonder is the beginning of discovery\.\s*Reason is its instrument\.\s*Wisdom is its purpose\."))
    for width in [390,768,1440]:
        page.set_viewport_size({"width":width,"height":900})
        for item in nav.get_by_role("link").all():
            expect(item).to_be_visible()
            assert item.evaluate("""e=>{const b=e.getBoundingClientRect();const r=document.createRange();r.selectNodeContents(e);return b.left>=-1&&b.right<=innerWidth+1&&[...r.getClientRects()].every(t=>t.left>=b.left-1&&t.right<=b.right+1&&t.top>=b.top-1&&t.bottom<=b.bottom+1)}""")
    nav.get_by_role("link",name="02 Origin Gateway").click()
    expect(page).to_have_url(re.compile(r"#academy$"),timeout=15000)
    expect(page.get_by_role("heading",name="Origin Gateway",exact=True)).to_be_visible(timeout=15000)
    nav.get_by_role("link",name="04 Origin Frontier").click()
    expect(page.get_by_role("heading",name="Origin Frontier",exact=True)).to_be_visible()
    expect(page.get_by_role("link",name="Origin Intelligence",exact=False)).to_be_visible()
    nav.get_by_role("link",name="05 Origin Network").click()
    page.get_by_role("link",name="Discover The Origin Circle →").click()
    expect(page.get_by_role("heading",name="Behind Origin",exact=True)).to_be_visible()
    expect(page.get_by_role("heading",name="Founder & Origin Architect",exact=True)).to_be_visible()
    expect(page.locator(".founder-subtitle")).to_have_text("Knowledge should transcend the circumstances of birth.")
    expect(page.locator(".founder-copy section p")).to_have_text("First-generation graduate from a remote village. He walked nearly three hours a day to attend school and supported his education through hardship, day labor, factory work, teaching, and private tuition. After losing both parents during his university years, he continued learning and became the first in his family and village to earn a university degree. Origin grows from that journey: a belief that knowledge should awaken curiosity, strengthen independent thought, and help others transform hardship into wisdom.")
    expect(page.locator(".founder-portrait img")).to_have_js_property("complete",True)
    assert page.locator(".founder-portrait img").evaluate("(e)=>e.naturalWidth===640 && e.naturalHeight===800")
    expect(page.get_by_role("heading",name="The Origin Circle",exact=True)).to_be_visible()
    expect(page.locator(".behind-members")).to_contain_text("Individuals whose encouragement, perspectives and creative spirit enrich the journey of Origin.")
    expect(page.locator(".behind-values")).to_have_count(0)
    expect(page.locator(".behind-circle")).not_to_contain_text("co-founder status")
    expect(page.locator(".founder-name")).to_have_text("Mongwoiching Marma")
    expect(page.get_by_role("heading",name="Suin Chakma",exact=True)).to_be_visible()
    expect(page.locator(".fellow-portrait figcaption")).to_have_text("Suin Chakma")
    expect(page.locator(".fellow-copy")).to_contain_text("An artist, thinker and educator inspired by Stoicism and Marcus Aurelius, Suin Chakma bridges philosophy, Japanese language education and creative technology. His interests span game development, motion graphics, manga and animation. Through friendship and encouragement, he has helped nurture the spirit of Origin: the courage to turn ideas into action.")
    expect(page.locator(".fellow-portrait img")).to_have_js_property("complete",True)
    assert page.locator(".fellow-portrait img").evaluate("(e)=>e.naturalWidth===768 && e.naturalHeight===946")
    expect(page.locator(".fellow-interests")).to_have_count(0)
    nav.get_by_role("link",name="03 Knowledge & Inspiration").click()
    atlas=page.frame_locator("#knowledge-network iframe")
    expect(atlas.locator(".node.person")).to_have_count(189,timeout=30000)
    expect(atlas.locator(".node")).to_have_count(214)
    expect(atlas.locator(".edge")).to_have_count(269)
    expect(atlas.locator("#activate")).to_be_visible()
    expect(atlas.locator("#activate")).to_be_enabled()
    expect(atlas.locator("#energy .energy-ray")).to_have_count(15)
    atlas.locator("#activate").click()
    expect(atlas.locator("body")).to_have_class(re.compile(r"atlas-active"))
    expect(atlas.locator("#collapse")).to_be_visible()
    expect(atlas.locator("#activate")).to_be_hidden()
    atlas.locator("#collapse").click()
    expect(atlas.locator("#activate")).to_be_visible()
    expect(atlas.locator("#activate")).to_have_attribute("aria-expanded","false")
    atlas.locator("#options summary").click()
    atlas.locator("#search").fill("Marcus Aurelius")
    atlas.locator("#matches button").filter(has_text="Marcus Aurelius").click()
    expect(atlas.locator("#profile h2")).to_have_text("Marcus Aurelius")
    page.goto(url+"advanced/#lesson/decompose")
    expect(page.get_by_role("heading",name="Understand the idea")).to_be_visible(timeout=30000)
    expect(page.get_by_role("heading",name="Worked example")).to_be_visible()
    page.goto(url+"#advanced/lesson/advanced%3Aenzyme-activity")
    expect(page.locator("main h1")).to_have_text("Enzymes and biological reaction rates")
    expect(page.get_by_role("button",name="Check answer",exact=True)).to_be_visible()
    page.goto(url+"#advanced/home")
    expect(page.get_by_role("heading",name="Advanced Seminar Library")).to_be_visible()
    expect(page.locator(".seminar-grid button")).to_have_count(18)
    expect(page.locator(".dossier-grid button")).to_have_count(12)
    page.locator(".seminar-grid button").filter(has_text="Balance, rates and the logic of chemical equilibrium").click()
    expect(page.locator(".seminar-reading section")).to_have_count(4)
    model=page.locator("#seminar-model")
    expect(model.locator(".seminar-results strong").last).to_have_text("0.6")
    model.get_by_role("slider",name="Equilibrium ratio K",exact=True).fill("1")
    expect(model.locator(".seminar-results strong").last).to_have_text("0.4")
    page.goto(url+"#advanced/lesson/advanced%3Amethods-decay-kinetics")
    expect(page.locator("main h1")).to_have_text("First-order change and half-life")
    lab=page.locator("#seminar-model")
    expect(lab.locator(".seminar-results strong").first).to_have_text("20")
    lab.get_by_role("slider",name="Half-life (hours)",exact=True).fill("2")
    expect(lab.locator(".seminar-results strong").first).to_have_text("5")
    expect(page.get_by_role("article",name="Academic chapter")).to_be_visible()
    page.goto(url+"legacy/#journey")
    expect(page.get_by_role("heading",name="Learning command centre")).to_be_visible()
    expect(page.locator("body>header>.button")).to_have_count(0)
    for width in [390,768,1440,1920]:
        page.set_viewport_size({"width":width,"height":900})
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),width
        assert page.locator("body>header a:visible, body>header button:visible").evaluate_all("""es=>es.every((e,i)=>es.slice(i+1).every(o=>{const a=e.getBoundingClientRect(),b=o.getBoundingClientRect();return a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+1||b.bottom<=a.top+1}))"""),width
    expect(page.get_by_role("navigation",name="Main navigation").get_by_role("link",name="Origin Gateway",exact=True)).to_have_attribute("href","../#academy")
    page.get_by_role("navigation",name="Main navigation").get_by_role("link",name="Origin Gateway",exact=True).click()
    expect(page.get_by_role("heading",name="Origin Gateway",exact=True)).to_be_visible(timeout=15000)
    page.goto(url+"institution/index.html#projects")
    expect(page.locator("h1")).to_have_text("Origin Projects")
    expect(page.locator(".modules article")).to_have_count(4)
    browser.close()
print("Verified public release",sha,url,flush=True)
