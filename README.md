# Lexora Legal Workspace

A local legal-information demo for reviewing contracts, exploring compliance references and preparing working drafts. The workspace opens with a fictional service agreement.

## Run locally

Python 3.10 or later is required. From this folder run

```powershell
python server.py
```

Open [the workspace](http://127.0.0.1:8765). On Windows, `start.bat` also starts the server. Stop it with Ctrl+C.

Text review, local reference search and drafting work with the Python standard library and the included trained topic model.

## PDF and OCR support

Lexora can use local RapidOCR when `ocr_packages` is present. To install it with the same Python version used by the Windows launcher, run

```powershell
python -m pip install --target ocr_packages -r ocr-requirements.txt
```

Restart the launcher after installing. Image and scanned-PDF text stays on the host when local OCR is used. See the [RapidOCR installation guide](https://rapidai.github.io/RapidOCRDocs/v3.10.0/en/install_usage/rapidocr/install/).

Install the optional Python packages

```powershell
python -m pip install -r requirements.txt
```

Install the Tesseract OCR application separately and make it available on the system PATH. Scanned pages and images require it. PDF text extraction uses PyMuPDF. The default OCR language is English. Additional language packs can be selected through the Tesseract language parameter in `extract` when extending the demo.

Supported uploads include TXT, Markdown, PDF, PNG, JPEG, WEBP and TIFF. The interface limits uploads to 12 MB and PDFs to 30 pages.

## Optional Gemini

Set the key in the server environment before starting

```powershell
$env:GEMINI_API_KEY = 'YOUR_API_KEY'
$env:GEMINI_MODEL = 'gemini-2.5-flash'
python server.py
```

Choose an available model for your account. Enable **Use Gemini** in the relevant workspace before submitting. Submitted content is sent to Google and usage may incur charges. Model-assisted review, chat, drafting and audio transcription require a working key and network access. Local results remain available without one. The live Gemini integration was not tested with a real key.

Chat offers English, Arabic, Hindi, French and Spanish responses when Gemini is enabled. Browser speech recognition and speech playback depend on browser support. Browser speech recognition may use an external service.

## Features

- Contract review with source excerpts, priority levels, recommendations, potential gaps and a screening score
- Local topic classification using a trained multinomial Naive Bayes model, with explicit phrase rules for common clauses
- Optional Gemini review and legal-information chat with a limited reference collection
- Working drafts for NDAs, services agreements, MOUs, policies and partnerships
- Search across selected regulations, guidance and two judgments, with links to source texts
- Voice dictation, read-aloud and optional uploaded-audio transcription

## Architecture

The browser uses plain HTML, CSS and JavaScript. A Python HTTP server serves the interface and JSON endpoints. Document extraction feeds the clause screening pipeline. Topic classification uses `topic-model.json` when phrase rules do not match. The optional model integration calls the Gemini generateContent endpoint from the server.

The reference collection is defined in `server.py`. Search ranks shared terms in titles and tags. This is a small curated collection, and it does not query a comprehensive case-law database. The library includes EU GDPR and Schrems II, US patent eligibility and NDA references, UAE tax and Dubai licensing guidance, UK incorporation guidance, and ILO labor standards.

## Evaluation

The included model was trained on 42 synthetic examples across seven clause topics. A separate set of 14 synthetic examples yielded 13 correct classifications, or 92.9% accuracy. These examples are small and closely related to the training language. The result does not establish legal accuracy or performance on real contracts. The full predictions are in `evaluation.json`.

Rebuild the model and report, then run the unit tests

```powershell
python train_model.py
python -m unittest discover -s tests -v
```

Seven unit tests passed. The recorded browser smoke test exercised review, finding details, chat, drafting, library search and pasted-text review. PDF extraction, OCR, voice and the live Gemini service require separate validation in the target environment.

## Presentation

The captioned [walkthrough video](walkthrough.mp4) demonstrates the working interface using fictional data. For a live presentation, open the workspace and follow this sequence

1. Review the sample agreement and open the high-priority liability finding.
2. Ask the assistant to explain the liability clause.
3. Generate an NDA in Document studio.
4. Search for GDPR in Legal library and open the linked source.
5. Start a new review with pasted text.
6. Show Voice workspace and explain the optional model connection.

To regenerate the recording, install the demo dependencies and Playwright Chromium, then run the recorder

```powershell
python -m pip install -r demo-requirements.txt
python -m playwright install chromium
python record_demo.py
```

## Data handling and limits

The demo keeps document text and conversations in browser memory and does not intentionally save them to a database. Files are processed by the local server. Enabling Gemini sends submitted content to Google. Use fictional material for demonstrations.

This prototype has no user accounts, persistent case management or production deployment validation. It has not been certified for GDPR, HIPAA or other regulatory compliance. The local HTTP server is intended for demonstration use. Legal information and generated drafts require review by qualified counsel. Jurisdiction fields provide context, and local templates do not automatically implement jurisdiction-specific law.

Risk scores are heuristic screening indicators. Local scoring assigns 25 points per high finding, 8 per medium finding, 7 per potential gap and 5 per potential notice-period inconsistency, capped at 100. Scores are not probabilities or determinations of legal compliance. Model results may omit relevant issues or misinterpret text. The server discards model findings whose quoted excerpt cannot be found in the submitted text.

## Container demo

A Dockerfile is included for a local container demonstration

```powershell
docker build -t lexora-demo .
docker run --rm -p 127.0.0.1:8765:8765 lexora-demo
```

The container includes English OCR. The local demo server is not a validated multi-user production service.
