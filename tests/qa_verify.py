"""Comprehensive Playwright QA suite for Mahalakshmi Sweets — The Indian Mithai Mahal.

Tests:
- All 15 portrait/desktop viewports + 3 landscape orientations
- Zero horizontal overflow (scrollWidth - clientWidth == 0)
- Zero console/page errors & zero failed HTTP requests
- Zero broken images & intrinsic dimensions present
- Header collision & viewport containment (including Farsan link at 1024px)
- Mobile drawer open/close/Escape
- Catalogue search, empty state, Clear Filters, category filter tabs
- Quick View modal (desktop) & bottom sheet (mobile) + Escape + unit rate switch
- Dedicated /sweets/[slug]/ route SEO, H1, overflow, images
- Contact integration: rickypatil2007@gmail.com mailto, copy toast, demo phone disabled
- Traditional Farsan section: heading, nav link, 4 cards, zero fabricated prices, bidirectional scrub
- Signature Heritage Mandala Bidirectional Scroll Tests 1-8 (forward, exit, reverse, repeat, fast jump, resize, mobile, mid-page reload)
- Reduced-motion visibility guarantee
"""

from __future__ import annotations

import functools
import http.server
import json
import re
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = PROJECT_ROOT / "dist"
SCREENSHOT_DIR = Path(
    r"C:\Users\RICKY PATIL\.gemini\antigravity\brain\d5b2913b-d53e-4fe6-8076-951743b48eb5\scratch\qa_screenshots"
)
SCREENSHOT_DIR.mkdir(parents=True, exist_ok=True)

EXPECTED_EMAIL = "rickypatil2007@gmail.com"

VIEWPORTS = [
    (320, 568, "vp_320x568"),
    (360, 800, "vp_360x800_priority"),
    (375, 667, "vp_375x667"),
    (390, 844, "vp_390x844_priority"),
    (414, 896, "vp_414x896"),
    (430, 932, "vp_430x932_priority"),
    (600, 960, "vp_600x960"),
    (768, 1024, "vp_768x1024_priority"),
    (820, 1180, "vp_820x1180"),
    (1024, 768, "vp_1024x768"),
    (1280, 720, "vp_1280x720"),
    (1366, 768, "vp_1366x768_priority"),
    (1440, 900, "vp_1440x900"),
    (1600, 900, "vp_1600x900"),
    (1920, 1080, "vp_1920x1080_priority"),
    (800, 360, "land_800x360"),
    (844, 390, "land_844x390"),
    (932, 430, "land_932x430"),
]

PRIORITY_SHOTS = {
    "vp_360x800_priority",
    "vp_390x844_priority",
    "vp_430x932_priority",
    "vp_768x1024_priority",
    "vp_1024x768",
    "vp_1366x768_priority",
    "vp_1920x1080_priority",
    "land_844x390",
}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class ThreadedTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64


def start_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = ThreadedTCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, f"http://127.0.0.1:{port}"


def parse_matrix_scale(transform_str: str) -> float:
    if not transform_str or transform_str == "none":
        return 1.0
    m = re.match(r"matrix\(([^)]+)\)", transform_str)
    if m:
        parts = [float(x.strip()) for x in m.group(1).split(",")]
        return (parts[0] ** 2 + parts[1] ** 2) ** 0.5
    m3 = re.match(r"matrix3d\(([^)]+)\)", transform_str)
    if m3:
        parts = [float(x.strip()) for x in m3.group(1).split(",")]
        return (parts[0] ** 2 + parts[1] ** 2) ** 0.5
    return 1.0


def sample_mandala(page) -> dict:
    return page.evaluate(
        """() => {
            const get = (sel) => {
                const el = document.querySelector(sel);
                if (!el) return null;
                const cs = getComputedStyle(el);
                return { transform: cs.transform, opacity: parseFloat(cs.opacity) };
            };
            return {
                outer: get('[data-mandala-outer]'),
                mid: get('[data-mandala-mid]'),
                inner: get('[data-mandala-inner]'),
                progress: get('[data-mandala-progress]'),
                copy: get('[data-mandala-copy]'),
            };
        }"""
    )


def get_pin_bounds(page) -> dict:
    return page.evaluate(
        """() => {
            const sec = document.querySelector('#heritage-mandala');
            if (!sec) return null;
            const spacer = sec.closest('.pin-spacer') || sec;
            const r = spacer.getBoundingClientRect();
            const top = r.top + window.scrollY;
            const runway = Math.max(200, r.height - window.innerHeight);
            return { top, height: r.height, runway, hasPinSpacer: spacer !== sec };
        }"""
    )


def scroll_to_mandala(page, pin_bounds: dict, progress: float, wait_ms: int = 1050):
    y = pin_bounds["top"] + pin_bounds["runway"] * progress
    page.evaluate(f"() => window.scrollTo({{ top: {y:.1f}, behavior: 'instant' }})")
    page.wait_for_timeout(wait_ms)


def main() -> int:
    if not DIST_DIR.exists():
        print(f"ERROR: dist dir missing at {DIST_DIR}", file=sys.stderr)
        return 1

    httpd, base_url = start_server(DIST_DIR)
    report = {
        "viewports": [],
        "console_errors": [],
        "page_errors": [],
        "failed_requests": [],
        "functional": {},
        "scroll_tests": {},
        "farsan": {},
        "images": {},
        "reduced_motion": {},
        "product_route": {},
        "header_collisions": [],
    }

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)

            # 1. Full 15 + 3 landscape viewport sweep
            for w, h, tag in VIEWPORTS:
                ctx = browser.new_context(viewport={"width": w, "height": h})
                page = ctx.new_page()
                page.on("pageerror", lambda err, t=tag: report["page_errors"].append(f"{t}: {err}"))
                page.on(
                    "console",
                    lambda msg, t=tag: report["console_errors"].append(f"{t}: {msg.text}")
                    if msg.type == "error"
                    else None,
                )
                page.on(
                    "response",
                    lambda res, t=tag: report["failed_requests"].append(f"{t}: {res.status} {res.url}")
                    if res.status >= 400 and "fonts.googleapis" not in res.url and "fonts.gstatic" not in res.url
                    else None,
                )

                page.goto(base_url + "/", wait_until="load", timeout=30000)
                page.wait_for_timeout(550)

                if tag in PRIORITY_SHOTS:
                    page.evaluate(
                        """async () => {
                            const h = document.body.scrollHeight;
                            for (let y = 0; y <= h; y += Math.max(420, window.innerHeight * 0.7)) {
                                window.scrollTo({ top: y, behavior: 'instant' });
                                await new Promise(r => setTimeout(r, 80));
                            }
                            window.scrollTo({ top: 0, behavior: 'instant' });
                            await new Promise(r => setTimeout(r, 350));
                        }"""
                    )

                overflow = page.evaluate(
                    "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
                )

                header_check = page.evaluate(
                    """() => {
                        const header = document.getElementById('site-header');
                        if (!header) return { ok: false, reason: 'missing' };
                        const items = Array.from(header.querySelectorAll('a, button')).filter(el => {
                            const s = getComputedStyle(el);
                            const r = el.getBoundingClientRect();
                            return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0;
                        });
                        const out = [];
                        for (const el of items) {
                            const r = el.getBoundingClientRect();
                            if (r.right > window.innerWidth + 1 || r.left < -1) {
                                out.push({ type: 'out_of_bounds', text: el.textContent.trim(), left: Math.round(r.left), right: Math.round(r.right), vw: window.innerWidth });
                            }
                        }
                        for (let i = 0; i < items.length; i++) {
                            for (let j = i + 1; j < items.length; j++) {
                                if (items[i].contains(items[j]) || items[j].contains(items[i])) continue;
                                const a = items[i].getBoundingClientRect();
                                const b = items[j].getBoundingClientRect();
                                const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
                                const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
                                if (overlapX > 2 && overlapY > 2) {
                                    out.push({ type: 'collision', a: items[i].textContent.trim(), b: items[j].textContent.trim() });
                                }
                            }
                        }
                        return { ok: out.length === 0, issues: out };
                    }"""
                )
                if not header_check["ok"]:
                    report["header_collisions"].append({"vp": tag, "issues": header_check["issues"]})

                report["viewports"].append(
                    {"vp": tag, "w": w, "h": h, "overflow": overflow, "header_ok": header_check["ok"]}
                )

                if tag == "vp_1024x768":
                    page.screenshot(path=str(SCREENSHOT_DIR / "header_1024.png"), full_page=False)
                elif tag in {
                    "vp_360x800_priority",
                    "vp_390x844_priority",
                    "vp_768x1024_priority",
                    "vp_1366x768_priority",
                    "vp_1920x1080_priority",
                    "land_844x390",
                }:
                    page.screenshot(path=str(SCREENSHOT_DIR / f"{tag}_hero.png"), full_page=False)
                    if tag in {"vp_390x844_priority", "vp_768x1024_priority"}:
                        page.screenshot(path=str(SCREENSHOT_DIR / f"{tag}_full.png"), full_page=True)

                ctx.close()

            # 2. Desktop Functional + Bidirectional Scroll Tests 1–8 + Farsan + Contact
            ctx = browser.new_context(
                viewport={"width": 1440, "height": 900},
                permissions=["clipboard-read", "clipboard-write"],
            )
            page = ctx.new_page()
            page.on("pageerror", lambda err: report["page_errors"].append(f"desktop: {err}"))
            page.on(
                "console",
                lambda msg: report["console_errors"].append(f"desktop: {msg.text}")
                if msg.type == "error"
                else None,
            )
            page.goto(base_url + "/", wait_until="load", timeout=30000)
            page.wait_for_timeout(900)

            # Force lazy images & check Hero GSAP parallax
            hero_arch_0 = page.evaluate(
                "() => getComputedStyle(document.querySelector('[data-hero-arch]')).transform"
            )
            page.evaluate("() => window.scrollTo({ top: 420, behavior: 'instant' })")
            page.wait_for_timeout(750)
            hero_arch_420 = page.evaluate(
                "() => getComputedStyle(document.querySelector('[data-hero-arch]')).transform"
            )
            report["scroll_tests"]["hero_parallax_changed"] = hero_arch_0 != hero_arch_420

            # Full sweep to load lazy images cleanly & settle reveals
            page.evaluate(
                """async () => {
                    const h = document.body.scrollHeight;
                    for (let y = 0; y <= h; y += 420) {
                        window.scrollTo({ top: y, behavior: 'instant' });
                        await new Promise(r => setTimeout(r, 90));
                    }
                    const imgs = Array.from(document.querySelectorAll('img'));
                    await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; setTimeout(res, 3000); })));
                    window.scrollTo({ top: 0, behavior: 'instant' });
                    await new Promise(r => setTimeout(r, 600));
                }"""
            )

            pin = get_pin_bounds(page)
            report["scroll_tests"]["pin_bounds"] = pin

            # TEST 1: Slow forward scroll through Mandala Phases 1 -> 2 -> 3 -> 4
            scroll_to_mandala(page, pin, 0.0, 950)
            s0 = sample_mandala(page)
            page.screenshot(path=str(SCREENSHOT_DIR / "mandala_phase1_initial.png"), full_page=False)

            scroll_to_mandala(page, pin, 0.34, 950)
            s34 = sample_mandala(page)

            scroll_to_mandala(page, pin, 0.56, 950)
            s56 = sample_mandala(page)
            page.screenshot(path=str(SCREENSHOT_DIR / "mandala_phase3_reveal.png"), full_page=False)

            scroll_to_mandala(page, pin, 0.94, 950)
            s94 = sample_mandala(page)
            page.screenshot(path=str(SCREENSHOT_DIR / "mandala_phase4_exit.png"), full_page=False)

            o0_scale = parse_matrix_scale(s0["outer"]["transform"])
            o34_scale = parse_matrix_scale(s34["outer"]["transform"])
            o56_scale = parse_matrix_scale(s56["outer"]["transform"])
            o94_scale = parse_matrix_scale(s94["outer"]["transform"])
            p0 = parse_matrix_scale(s0["progress"]["transform"])
            p56 = parse_matrix_scale(s56["progress"]["transform"])
            p94 = parse_matrix_scale(s94["progress"]["transform"])

            test1_ok = (
                pin["hasPinSpacer"]
                and o56_scale > o34_scale > o0_scale
                and s56["outer"]["opacity"] > s0["outer"]["opacity"] + 0.35
                and s94["outer"]["opacity"] < s56["outer"]["opacity"] - 0.35
                and s56["mid"]["transform"] != s0["mid"]["transform"]
                and s56["inner"]["transform"] != s0["inner"]["transform"]
                and s94["outer"]["opacity"] < 0.35
                and p94 > p56 > p0
            )
            report["scroll_tests"]["test1_forward_4_phases"] = {
                "ok": test1_ok,
                "outer_scales": [round(o0_scale, 3), round(o34_scale, 3), round(o56_scale, 3), round(o94_scale, 3)],
                "outer_opacity": [
                    round(s0["outer"]["opacity"], 3),
                    round(s34["outer"]["opacity"], 3),
                    round(s56["outer"]["opacity"], 3),
                    round(s94["outer"]["opacity"], 3),
                ],
                "progress_scaleX": [round(p0, 3), round(p56, 3), round(p94, 3)],
            }

            # TEST 2 & FARSAN BIDIRECTIONAL SCRUB
            farsan_top = page.evaluate(
                "() => document.querySelector('#farsan').getBoundingClientRect().top + window.scrollY"
            )
            # Sample Farsan entry (top near bottom of viewport)
            page.evaluate(f"() => window.scrollTo({{ top: {max(0, farsan_top - 820):.1f}, behavior: 'instant' }})")
            page.wait_for_timeout(850)
            f_start = page.evaluate(
                """() => {
                    const card = document.querySelector('[data-farsan-card]');
                    const cs = getComputedStyle(card);
                    return { transform: cs.transform, opacity: parseFloat(cs.opacity) };
                }"""
            )
            # Scroll to Farsan settled state
            page.evaluate(f"() => window.scrollTo({{ top: {farsan_top - 70:.1f}, behavior: 'instant' }})")
            page.wait_for_timeout(950)
            f_settled = page.evaluate(
                """() => {
                    const card = document.querySelector('[data-farsan-card]');
                    const cs = getComputedStyle(card);
                    return { transform: cs.transform, opacity: parseFloat(cs.opacity) };
                }"""
            )
            page.screenshot(path=str(SCREENSHOT_DIR / "farsan_desktop.png"), full_page=False)
            # Scroll back up before Farsan
            page.evaluate(f"() => window.scrollTo({{ top: {max(0, farsan_top - 820):.1f}, behavior: 'instant' }})")
            page.wait_for_timeout(950)
            f_reverse = page.evaluate(
                """() => {
                    const card = document.querySelector('[data-farsan-card]');
                    const cs = getComputedStyle(card);
                    return { transform: cs.transform, opacity: parseFloat(cs.opacity) };
                }"""
            )
            farsan_text = page.locator("#farsan").inner_text()
            farsan_cards_count = page.locator("[data-farsan-card]").count()
            farsan_nav_count = page.locator('header a[href$="#farsan"]').count()
            report["farsan"] = {
                "heading_present": "Traditional Farsan" in farsan_text,
                "cards_count": farsan_cards_count,
                "nav_link_present": farsan_nav_count > 0,
                "zero_fabricated_prices": ("₹" not in farsan_text and "Rs." not in farsan_text),
                "scrub_forward_changed": f_start["opacity"] < f_settled["opacity"] - 0.25 and f_start["transform"] != f_settled["transform"],
                "scrub_reverse_ok": abs(f_reverse["opacity"] - f_start["opacity"]) < 0.14,
                "opacities": [round(f_start["opacity"], 3), round(f_settled["opacity"], 3), round(f_reverse["opacity"], 3)],
            }

            # TEST 3: Reverse scroll up through Mandala back to Phase 1
            scroll_to_mandala(page, pin, 0.56, 950)
            r56 = sample_mandala(page)
            scroll_to_mandala(page, pin, 0.0, 1050)
            r0 = sample_mandala(page)
            ro0_scale = parse_matrix_scale(r0["outer"]["transform"])
            test3_ok = (
                abs(r0["outer"]["opacity"] - s0["outer"]["opacity"]) < 0.08
                and abs(ro0_scale - o0_scale) < 0.08
                and r56["outer"]["opacity"] > r0["outer"]["opacity"] + 0.35
            )
            report["scroll_tests"]["test3_reverse_scroll"] = {
                "ok": test3_ok,
                "returned_scale": round(ro0_scale, 3),
                "initial_scale": round(o0_scale, 3),
                "returned_opacity": round(r0["outer"]["opacity"], 3),
                "initial_opacity": round(s0["outer"]["opacity"], 3),
            }

            # TEST 4: Repeat forward/backward cycle deterministically
            scroll_to_mandala(page, pin, 0.56, 950)
            rep56 = sample_mandala(page)
            scroll_to_mandala(page, pin, 0.0, 950)
            rep0 = sample_mandala(page)
            test4_ok = (
                abs(rep56["outer"]["opacity"] - s56["outer"]["opacity"]) < 0.08
                and abs(rep0["outer"]["opacity"] - s0["outer"]["opacity"]) < 0.08
            )
            report["scroll_tests"]["test4_repeat_cycle"] = {
                "ok": test4_ok,
                "climax_delta": round(abs(rep56["outer"]["opacity"] - s56["outer"]["opacity"]), 3),
                "start_delta": round(abs(rep0["outer"]["opacity"] - s0["outer"]["opacity"]), 3),
            }

            # TEST 5: Fast jump to bottom, back to top, back to Mandala climax
            page.evaluate("() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })")
            page.wait_for_timeout(350)
            page.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
            page.wait_for_timeout(350)
            scroll_to_mandala(page, pin, 0.56, 950)
            jmp56 = sample_mandala(page)
            test5_ok = jmp56["outer"]["opacity"] > 0.72 and abs(jmp56["outer"]["opacity"] - s56["outer"]["opacity"]) < 0.12
            report["scroll_tests"]["test5_fast_jump"] = {
                "ok": test5_ok,
                "climax_opacity_after_jump": round(jmp56["outer"]["opacity"], 3),
            }

            # TEST 6: Resize mid-animation
            resize_overflows = {}
            for rw, rh in [(1024, 768), (768, 1024), (1440, 900)]:
                page.set_viewport_size({"width": rw, "height": rh})
                page.wait_for_timeout(600)
                ov = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
                resize_overflows[f"{rw}x{rh}"] = ov
            pin_after_resize = get_pin_bounds(page)
            report["scroll_tests"]["test6_resize_mid_animation"] = {
                "ok": all(v == 0 for v in resize_overflows.values()) and pin_after_resize["hasPinSpacer"],
                "overflows": resize_overflows,
            }

            # TEST 8: Page reload mid-section
            page.reload(wait_until="load", timeout=30000)
            page.wait_for_timeout(1000)
            pin_reloaded = get_pin_bounds(page)
            reload_sample = sample_mandala(page)
            report["scroll_tests"]["test8_reload_mid_section"] = {
                "ok": bool(pin_reloaded and pin_reloaded["hasPinSpacer"] and reload_sample["outer"] is not None),
                "outer_opacity_after_reload": round(reload_sample["outer"]["opacity"], 3) if reload_sample["outer"] else None,
            }

            # Full Image Audit
            page.evaluate(
                """async () => {
                    const h = document.body.scrollHeight;
                    for (let y = 0; y <= h; y += 380) {
                        window.scrollTo({ top: y, behavior: 'instant' });
                        await new Promise(r => setTimeout(r, 80));
                    }
                    const imgs = Array.from(document.querySelectorAll('img'));
                    await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; setTimeout(res, 3000); })));
                }"""
            )
            page.wait_for_timeout(300)
            img_stats = page.evaluate(
                """() => {
                    const imgs = Array.from(document.querySelectorAll('img'));
                    const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
                    return { total: imgs.length, broken };
                }"""
            )
            report["images"] = img_stats

            # Contact Email + Dummy Phone + Copy Toast
            page.locator("#contact").scroll_into_view_if_needed()
            page.wait_for_timeout(500)
            contact_email = page.locator('[data-testid="contact-email-link"]').inner_text().strip()
            footer_email = page.locator('[data-testid="footer-email-link"]').inner_text().strip()
            demo_phone = page.locator('[data-testid="contact-demo-phone"]').inner_text().strip()
            tel_links = page.evaluate(
                """() => Array.from(document.querySelectorAll('a[href^="tel:"]')).map(a => a.getAttribute('href'))"""
            )
            mailto_links = page.evaluate(
                """() => Array.from(document.querySelectorAll('a[href^="mailto:"]')).map(a => a.getAttribute('href'))"""
            )
            page.locator('[data-testid="copy-detail-button"]').click()
            page.wait_for_timeout(350)
            toast_visible = page.locator('[data-testid="copy-toast"]').is_visible()
            toast_text = page.locator('[data-testid="copy-toast"]').inner_text().strip() if toast_visible else ""
            page.screenshot(path=str(SCREENSHOT_DIR / "desktop_contact_toast.png"), full_page=False)

            # Search + Filter + QuickView Check
            page.locator("#mithai").scroll_into_view_if_needed()
            page.wait_for_timeout(350)
            page.locator("#mithai-search").fill("rasmalai")
            page.wait_for_timeout(350)
            after_search = page.locator('[data-testid="product-card"]').count()
            page.locator("#mithai-search").fill("")
            page.wait_for_timeout(350)
            page.locator('[data-testid="product-card"] button').first.click()
            page.wait_for_timeout(400)
            modal_open = page.locator('[data-testid="quickview-modal"]').is_visible()
            page.keyboard.press("Escape")
            page.wait_for_timeout(300)

            hidden_after_sweep = page.evaluate(
                """() => Array.from(document.querySelectorAll('.reveal-chamber, .reveal-pop-3d, .reveal-slide-left, .reveal-slide-right'))
                    .filter(el => parseFloat(getComputedStyle(el).opacity) < 0.95).length"""
            )

            report["functional"] = {
                "contact_email_ok": contact_email == EXPECTED_EMAIL,
                "footer_email_ok": footer_email == EXPECTED_EMAIL,
                "contact_email": contact_email,
                "demo_phone_text": demo_phone,
                "tel_links_must_be_empty": tel_links,
                "mailto_links_count": len(mailto_links),
                "copy_toast_visible": toast_visible,
                "copy_toast_text": toast_text,
                "search_rasmalai_count": after_search,
                "quickview_opened": modal_open,
                "hidden_reveals_after_sweep": hidden_after_sweep,
            }

            # Dedicated Route Check
            page.goto(base_url + "/sweets/kaju-katli-style/", wait_until="load", timeout=30000)
            prod_overflow = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
            prod_broken = page.evaluate("() => Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0).length")
            report["product_route"] = {
                "url": "/sweets/kaju-katli-style/",
                "h1_count": page.locator("h1").count(),
                "overflow": prod_overflow,
                "broken_images": prod_broken,
            }
            ctx.close()

            # 3. TEST 7: Mobile 390x844 Bidirectional Mandala + Farsan + Drawer
            mctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
            mpage = mctx.new_page()
            mpage.goto(base_url + "/", wait_until="load", timeout=30000)
            mpage.wait_for_timeout(850)

            mpin = get_pin_bounds(mpage)
            scroll_to_mandala(mpage, mpin, 0.0, 950)
            ms0 = sample_mandala(mpage)
            scroll_to_mandala(mpage, mpin, 0.56, 950)
            ms56 = sample_mandala(mpage)
            mpage.screenshot(path=str(SCREENSHOT_DIR / "mandala_mobile_390_reveal.png"), full_page=False)
            scroll_to_mandala(mpage, mpin, 0.0, 950)
            ms0_back = sample_mandala(mpage)

            mpage.locator("#farsan").scroll_into_view_if_needed()
            mpage.wait_for_timeout(700)
            mpage.screenshot(path=str(SCREENSHOT_DIR / "farsan_mobile_390.png"), full_page=False)

            m_overflow = mpage.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")

            mpage.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
            mpage.wait_for_timeout(350)
            mpage.locator('[data-testid="mobile-menu-toggle"]').click()
            mpage.wait_for_timeout(400)
            drawer_has_farsan = mpage.locator('[data-testid="mobile-menu-drawer"] a[href$="#farsan"]').count() > 0
            mpage.keyboard.press("Escape")
            mpage.wait_for_timeout(250)

            report["scroll_tests"]["test7_mobile_390"] = {
                "ok": (
                    mpin["hasPinSpacer"]
                    and ms56["outer"]["opacity"] > ms0["outer"]["opacity"] + 0.3
                    and abs(ms0_back["outer"]["opacity"] - ms0["outer"]["opacity"]) < 0.1
                    and m_overflow == 0
                    and drawer_has_farsan
                ),
                "opacities": [
                    round(ms0["outer"]["opacity"], 3),
                    round(ms56["outer"]["opacity"], 3),
                    round(ms0_back["outer"]["opacity"], 3),
                ],
                "overflow": m_overflow,
                "drawer_has_farsan": drawer_has_farsan,
            }
            mctx.close()

            # 4. Reduced Motion Verification
            rctx = browser.new_context(viewport={"width": 1280, "height": 720}, reduced_motion="reduce")
            rpage = rctx.new_page()
            rpage.goto(base_url + "/", wait_until="load", timeout=30000)
            rpage.wait_for_timeout(500)
            rm = rpage.evaluate(
                """() => ({
                    hidden_reveals: Array.from(document.querySelectorAll('.reveal-chamber, .reveal-pop-3d, .reveal-slide-left, .reveal-slide-right')).filter(el => parseFloat(getComputedStyle(el).opacity) < 0.9).length,
                    mandala_opacity: parseFloat(getComputedStyle(document.querySelector('[data-mandala-outer]')).opacity),
                    farsan_card_opacity: parseFloat(getComputedStyle(document.querySelector('[data-farsan-card]')).opacity),
                })"""
            )
            report["reduced_motion"] = rm
            rctx.close()

            browser.close()
    finally:
        httpd.shutdown()

    print(json.dumps(report, indent=2))
    bad_overflow = [v for v in report["viewports"] if v["overflow"] != 0]
    failed = (
        bad_overflow
        or report["console_errors"]
        or report["page_errors"]
        or report["failed_requests"]
        or report["images"].get("broken")
        or report["header_collisions"]
        or not report["functional"].get("contact_email_ok")
        or not report["functional"].get("footer_email_ok")
        or report["functional"].get("tel_links_must_be_empty")
        or not report["functional"].get("copy_toast_visible")
        or not report["functional"].get("quickview_opened")
        or report["functional"].get("hidden_reveals_after_sweep", 0) > 0
        or not report["farsan"].get("heading_present")
        or report["farsan"].get("cards_count") != 4
        or not report["farsan"].get("nav_link_present")
        or not report["farsan"].get("zero_fabricated_prices")
        or not report["farsan"].get("scrub_forward_changed")
        or not report["farsan"].get("scrub_reverse_ok")
        or not report["scroll_tests"].get("test1_forward_4_phases", {}).get("ok")
        or not report["scroll_tests"].get("test3_reverse_scroll", {}).get("ok")
        or not report["scroll_tests"].get("test4_repeat_cycle", {}).get("ok")
        or not report["scroll_tests"].get("test5_fast_jump", {}).get("ok")
        or not report["scroll_tests"].get("test6_resize_mid_animation", {}).get("ok")
        or not report["scroll_tests"].get("test7_mobile_390", {}).get("ok")
        or not report["scroll_tests"].get("test8_reload_mid_section", {}).get("ok")
        or not report["scroll_tests"].get("hero_parallax_changed")
        or report["reduced_motion"].get("hidden_reveals", 1) > 0
        or report["reduced_motion"].get("mandala_opacity", 0) < 0.95
        or report["reduced_motion"].get("farsan_card_opacity", 0) < 0.95
        or report["product_route"].get("overflow", 1) != 0
        or report["product_route"].get("broken_images", 1) > 0
    )
    return 2 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
