"""Run the local UI smoke test and record a captioned walkthrough."""
import os
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import cv2
import numpy as np

ROOT=Path(__file__).resolve().parent
PORT=18765
URL=f"http://127.0.0.1:{PORT}"

def main():
    env=dict(os.environ,PORT=str(PORT))
    proc=subprocess.Popen([sys.executable,str(ROOT/"server.py")],env=env,stdout=subprocess.DEVNULL)
    frames=[]
    try:
        for _ in range(50):
            try:
                urlopen(URL+"/api/config",timeout=1).close()
                break
            except OSError: time.sleep(.2)
        with sync_playwright() as p:
            edge=Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
            browser=p.chromium.launch(headless=True)
            page=browser.new_page(viewport={"width":1360,"height":850},device_scale_factor=1)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto(URL)
            page.get_by_text("Legal help, in everyday words.").wait_for()
            def capture(caption,filename=None):
                page.wait_for_timeout(350)
                data=page.screenshot()
                if filename: (ROOT/filename).write_bytes(data)
                img=cv2.imdecode(np.frombuffer(data,np.uint8),cv2.IMREAD_COLOR)
                pil=Image.fromarray(cv2.cvtColor(img,cv2.COLOR_BGR2RGB))
                draw=ImageDraw.Draw(pil)
                try: font=ImageFont.truetype("segoeui.ttf",22)
                except OSError: font=ImageFont.load_default()
                draw.rectangle((0,795,1360,850),fill="#142438")
                draw.text((24,809),caption,font=font,fill="white")
                frame=cv2.cvtColor(np.array(pil),cv2.COLOR_RGB2BGR)
                frames.extend([frame]*35)
            capture("01 / Start with a simple choice","workspace.png")
            page.locator('#tryExample').click()
            page.get_by_text("What to look at").wait_for()
            page.locator('[data-filter="High"]').click()
            page.locator('[data-detail]').first.click()
            page.locator('#detailBody').get_by_text("Original wording", exact=True).wait_for()
            capture("02 / Inspect the liability excerpt and review recommendation")
            page.locator('#detailDialog .close').click()
            page.locator('[data-page="chat"]').click()
            page.locator('#question').fill("Explain the liability clause")
            page.locator('#sendChat').click()
            page.get_by_text("Your contract · plain-language guide").wait_for()
            capture("03 / Ask a question grounded in the current document")
            page.locator('[data-page="draft"]').click()
            page.locator('#partyA').fill("Northstar Studio")
            page.locator('#partyB').fill("Meridian Retail")
            page.locator('#purpose').fill("Evaluate a proposed collaboration")
            page.locator('#makeDraft').click()
            page.get_by_text("NDA — WORKING DRAFT",exact=False).wait_for()
            capture("04 / Generate a customizable working NDA")
            page.locator('[data-page="library"]').click()
            page.locator('#libQuery').fill("GDPR")
            page.get_by_text("General Data Protection Regulation").wait_for()
            capture("05 / Find linked legal references")
            page.locator('[data-page="review"]').click()
            page.locator('#uploadBtn').click()
            page.locator('#paste').fill("1. Payment. Client shall pay USD 500 within 14 days of invoice.")
            page.locator('#runReview').click()
            page.get_by_text("Pasted agreement").wait_for()
            capture("06 / Review a newly supplied agreement")
            assert not errors,errors
            browser.close()
        out=cv2.VideoWriter(str(ROOT/"walkthrough.mp4"),cv2.VideoWriter_fourcc(*"mp4v"),10,(1360,850))
        if not out.isOpened(): raise RuntimeError("MP4 encoder unavailable")
        for frame in frames: out.write(frame)
        out.release()
        print("UI smoke test passed. Saved workspace.png and walkthrough.mp4")
    finally:
        proc.terminate()
        proc.wait(timeout=10)

if __name__=="__main__": main()

