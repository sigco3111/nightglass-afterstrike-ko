# 한글 글꼴 갱신

`afterstrike-ko.woff2`는 [Noto Sans KR](https://github.com/google/fonts/tree/ff5f6bca9517e1875f133deba6cc680c1212a936/ofl/notosanskr)의 글자 일부를 뽑고 이름을 **Afterstrike Korean**으로 바꾼 글꼴입니다. [SIL OFL 1.1](OFL.txt)의 고지를 유지합니다. 빌드 시 글꼴을 HTML에 직접 넣으므로 외부 글꼴 서버가 필요 없습니다.

뷰어 문구를 수정해서 새 한글 음절이 생기면 저장소 루트에서 다음과 같이 다시 생성하세요. 평소 `npm run build`에는 Python이 필요 없습니다.

```sh
python -m pip install fonttools brotli
curl -fL 'https://raw.githubusercontent.com/google/fonts/ff5f6bca9517e1875f133deba6cc680c1212a936/ofl/notosanskr/NotoSansKR%5Bwght%5D.ttf' -o NotoSansKR.ttf
python tools/subset-korean-font.py NotoSansKR.ttf
npm run build
```

원본 TTF는 저장소에 커밋할 필요가 없습니다.
