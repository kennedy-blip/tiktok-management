from pathlib import Path
from jinja2 import Environment, FileSystemLoader, select_autoescape
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'dist'
OUT.mkdir(exist_ok=True)
env=Environment(loader=FileSystemLoader(ROOT/'templates'),autoescape=select_autoescape(['html']))
(OUT/'index.html').write_text(env.get_template('index.html').render(app_name='TikTokGrow'),encoding='utf-8')
print('Jinja2 static site generated in dist/')
