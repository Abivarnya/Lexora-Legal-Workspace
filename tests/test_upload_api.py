import base64
import json
import os
import subprocess
import sys
import time
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
URL = 'http://127.0.0.1:18766'


class UploadTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.proc = subprocess.Popen([sys.executable, str(ROOT / 'server.py')],
                                    env=dict(os.environ, HOST='127.0.0.1', PORT='18766'),
                                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(50):
            try:
                urlopen(URL + '/api/config', timeout=1).close()
                return
            except OSError:
                time.sleep(.1)
        cls.proc.terminate()
        raise RuntimeError('Test server did not start')

    @classmethod
    def tearDownClass(cls):
        cls.proc.terminate()
        cls.proc.wait(timeout=10)

    def extract(self, name, content):
        body = json.dumps(dict(name=name, data=base64.b64encode(content).decode())).encode()
        req = Request(URL + '/api/extract', data=body, headers={'Content-Type': 'application/json'})
        with urlopen(req, timeout=10) as response:
            return json.load(response)['text']

    def test_text_upload(self):
        self.assertEqual(self.extract('agreement.txt', b'Payment is due in 30 days.'), 'Payment is due in 30 days.')

    def test_utf16_upload(self):
        self.assertEqual(self.extract('agreement.txt', 'Payment due'.encode('utf-16')), 'Payment due')

    def test_empty_upload_error(self):
        with self.assertRaises(HTTPError) as error:
            self.extract('empty.txt', b'')
        self.assertEqual(error.exception.code, 400)
        self.assertIn('error', json.load(error.exception))

    def test_pdf_upload(self):
        try:
            import fitz
        except ImportError:
            self.skipTest('PyMuPDF is not installed')
        with fitz.open() as doc:
            doc.new_page().insert_text((72, 72), 'Payment is due in 30 days.')
            self.assertIn('Payment is due', self.extract('agreement.pdf', doc.tobytes()))

    def test_word_upload(self):
        import io
        import zipfile
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, 'w') as doc:
            doc.writestr('word/document.xml',
                '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                '<w:body><w:p><w:r><w:t>Payment due</w:t></w:r></w:p></w:body></w:document>')
        self.assertEqual(self.extract('agreement.docx', buf.getvalue()), 'Payment due')
