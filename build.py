"""Build the standalone website with the Python standard library."""
from base64 import b64encode
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'src'
MARKER = b'__EMBEDDED_APP__'
INCLUDE = re.compile(rb'/\* @include ([a-z-]+\.js) \*/')


def build():
    source = (SOURCE / 'workbench.js').read_bytes()
    script = INCLUDE.sub(lambda match: (SOURCE / match[1].decode('ascii')).read_bytes(), source)
    template = (SOURCE / 'index.html.template').read_bytes()
    if template.count(MARKER) != 1:
        raise ValueError('Expected one embedded application placeholder')
    html = template.replace(MARKER, b64encode(script))
    site = ROOT / 'site'
    site.mkdir(exist_ok=True)
    path = site / 'index.html'
    path.write_bytes(html)
    return path


if __name__ == '__main__':
    print(build())
