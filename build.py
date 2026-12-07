from base64 import b64encode
from pathlib import Path

root = Path(__file__).resolve().parent
marker = b'__OFFLINE_WORKBENCH_SCRIPT_BASE64__'
template = (root / 'src/workbench.html.template').read_bytes()
if template.count(marker) != 1:
    raise ValueError('Expected exactly one offline script placeholder')
script = (root / 'src/workbench.js').read_bytes()
html = template.replace(marker, b64encode(script))
site = root / 'site'
site.mkdir(exist_ok=True)
(site / 'index.html').write_bytes(html)
service_html = root / '本机服务/启动工程师工作台.html'
service_html.write_bytes(html)
print(site / 'index.html')
