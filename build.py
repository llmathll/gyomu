# 화면 만들기: src/Index.html 안의 <!--HOMEROOM--> 자리에 src/Homeroom.html을 끼워 index.html 하나로 만듭니다.
# (예전에 앱스 스크립트 doGet이 하던 일을 여기서 미리 해 둠)  사용법: python3 build.py
import pathlib, re
here = pathlib.Path(__file__).parent
idx = (here / 'src' / 'Index.html').read_text(encoding='utf-8')
hr = (here / 'src' / 'Homeroom.html').read_text(encoding='utf-8')
assert re.search(r'window\.HR\s*=', hr), 'Homeroom.html 내용이 예상과 다름'
assert idx.count('<!--HOMEROOM-->') == 1, 'Index.html에 <!--HOMEROOM--> 자리가 없음'
out = idx.replace('<!--HOMEROOM-->', hr)
(here / 'index.html').write_text(out, encoding='utf-8')
print('index.html 만듦:', len(out), '글자')
