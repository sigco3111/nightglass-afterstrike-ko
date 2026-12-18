# Nightglass · Afterstrike 한글판

**Three.js로 만든 3D 이펙트 11개를 브라우저에서 감상하는 뷰어입니다.** 캐릭터 없이 이펙트와 배경만 보여 줍니다. 장면을 돌려 보거나, 재생 중에 멈춰 타격 순간을 한 프레임씩 살펴볼 수 있습니다. 이펙트를 Three.js 게임에 가져다 쓸 수 있는 모듈도 별도로 빌드됩니다.

[GitHub Pages에서 열기](https://sigco3111.github.io/nightglass-afterstrike-ko/) · [로컬에서 실행하기](#실행하기) · [조작법](#조작법) · [이펙트 목록](#이펙트-목록) · [게임에 연결하기](#게임에-연결하기) · [영문 원본](README.en.md)

> 이펙트에 강한 섬광과 화면 흔들림이 있습니다. 장면 설정에서 카메라 이동을 끄고 흔들림을 줄일 수 있습니다.

## 실행 화면

한글판을 Chromium에서 실행해 직접 캡처한 화면입니다.

**Afterstrike II · 합창 광선포 (데스크톱)**

![데스크톱에서 열린 Afterstrike II 한글판. 3D 안뜰, 여섯 개의 이펙트 썸네일, 재생 위치가 보입니다.](docs/screenshots/afterstrike-ii-ko.webp)

**Afterstrike III · 정오의 칼날 (모바일 화면)**

<img src="docs/screenshots/afterstrike-iii-ko.webp" width="300" alt="모바일에서 열린 Afterstrike III 한글판. 푸른 이펙트와 하단의 한글 이펙트 카드 다섯 개가 보입니다.">

## 실행하기

빌드에는 **Node.js 22.12 이상**을 권장합니다. 뷰어는 **WebGL 2와 하드웨어 가속**을 지원하는 브라우저에서 실행하세요.

한글판 소스 폴더에서 다음을 실행합니다.

```sh
npm ci
npm run build
```

`dist/index.html`을 브라우저에서 열면 됩니다. Three.js, 셰이더, 한글 글꼴, 썸네일, 소리 합성 코드가 HTML 한 파일에 들어 있어 빌드 후에는 오프라인에서도 실행됩니다. 첫 진입 화면은 **III**입니다. 화면 상단의 **II / III**를 눌러 모음을 바꿀 수 있습니다. 브라우저 정책상 소리는 사용자가 화면을 누르거나 단축키를 입력한 후에 재생될 수 있습니다.

### GitHub Pages에 올리는 경우

이 저장소의 Pages는 `gh-pages` 브랜치의 `/docs`에서 서비스합니다. 업데이트할 때는 빌드한 `dist/index.html`을 해당 브랜치의 `docs/index.html`에 반영합니다. 다른 저장소에 배포할 때도 빌드 결과를 사이트의 루트에 놓으면 됩니다. 원본 브랜치의 `source/`를 그대로 제공하는 방식은 작동하지 않습니다. 모음 전환은 `?set=ii`와 `?set=iii`를 사용하므로 저장소 이름이 포함된 하위 경로에서도 별도 기본 경로 설정이 필요 없습니다.

## 조작법

터치 화면에서는 이펙트 썸네일을 눌러 재생하고, 재생 바를 움직여 원하는 순간으로 이동하세요. 장면을 드래그하면 시점을 돌릴 수 있습니다.

| 동작 | Afterstrike III | Afterstrike II |
| --- | --- | --- |
| 이펙트 선택·재생 | `1`~`5` 또는 썸네일 | `1`~`6` 또는 썸네일 |
| 같은 이펙트 다시 시전 | 장면 누르기 또는 `Enter` | 장면을 눌러 위치 지정, `Space`는 중앙에 시전 |
| 재생·일시정지 | `Space` | `K` |
| 전체 재생 | `A` | `L`로 전체 재생 → 한 이펙트 반복 → 한 번 재생 전환 |
| 한 프레임씩 이동(24fps) | `,` / `.` | `,` / `.` |
| 이전·다음 타격 지점 | `[` / `]` | `[` / `]` |
| 배경 숨기기 | **이펙트만** 또는 `I` | **이펙트만** |

공통으로 스크롤은 확대·축소, `R`은 시점 초기화, `C`는 장면 설정, `M`은 소리, `H`는 조작부 표시·숨기기, `F`는 전체 화면입니다. II의 **시점 비교**에서는 게임 시점과 자유 시점을 함께 볼 수 있습니다. `D`는 카메라 이동을 켜고 끕니다. 기기와 창 크기에 따라 일부 버튼은 단축키나 장면 설정으로 제공됩니다.

## 이펙트 목록

### Afterstrike III · 5개 무대, 69개 타격 마커

| 이펙트 | 길이 | 장면 |
| --- | ---: | --- |
| [추락하는 왕관 · Crownfall](source/iii/fx/crown.mjs) | 5초 | 사슬에 끌려 내려온 청동 왕관이 젖은 돌바닥을 내리쳐 균열을 냅니다. |
| [정오의 칼날 · Razor Noon](source/iii/fx/razor.mjs) | 5초 | 소금 평원을 튕겨 가는 원반 세 개의 궤적에서 푸른 가시가 솟아납니다. |
| [숨은 바느질 · Slipstitch](source/iii/fx/slip.mjs) | 4.25초 | 타일 사이를 누비는 바늘이 분홍 실을 당기고, 이음새를 따라 초록 균열이 번집니다. |
| [찰나의 참격 · Split Second](source/iii/fx/split.mjs) | 5초 | 초승달 모양의 칼날 네 개가 다리 위를 교차하며 다리 상판을 조각내 들어 올립니다. |
| [여운의 종 · Afterbell](source/iii/fx/afterbell.mjs) | 6.75초 | 종이 두 번 울리고 물기둥 일곱 개가 차례로 솟은 뒤, 종이 호수로 가라앉습니다. |

### Afterstrike II · 안뜰을 공유하는 이펙트 6개, 타격 마커 21개

| 이펙트 | 장면 |
| --- | --- |
| [비단 참격 · Silk Reaver](source/fx/silk.mjs) | 붉은 검격 두 번에 이어 대각선으로 크게 벱니다. |
| [합창 광선포 · Choir Rail](source/fx/rail.mjs) | 푸른 광선이 세 관문을 관통합니다. |
| [종이 폭풍 · Paper Tempest](source/fx/paper.mjs) | 종이학들이 소용돌이치다 보랏빛 불꽃으로 흩어집니다. |
| [단층 기관 · Fault Engine](source/fx/fault.mjs) | 용암처럼 달아오른 큐브가 조립된 뒤 바닥에 떨어집니다. |
| [가시 쇄도 · Thorn Rush](source/fx/thorn.mjs) | 가시 채찍이 세 번 내리치며 붉은 꽃잎을 흩뿌립니다. |
| [별빛 가오리 · Star Manta](source/fx/manta.mjs) | 별로 이루어진 가오리가 부서지는 파도 속으로 뛰어듭니다. |

## 구현된 시스템 상세

- **모음과 장면 전환:** HTML에 II와 III의 화면 틀을 각각 넣고, 시작할 때 URL의 `set` 값에 맞는 뷰어만 엽니다. II는 안뜰 하나에서 여섯 이펙트를 보여 주며, III는 이펙트마다 별도의 배경을 사용합니다. II의 시점 비교는 같은 순간을 게임 시점과 자유 시점으로 나란히 그립니다.
- **재생과 타격 지점:** 타임라인의 작은 표시가 타격 지점입니다. `[`와 `]`로 앞뒤 표시로 이동하고, 쉼표와 마침표로 24fps 기준 한 프레임씩 살펴봅니다. II는 이펙트마다 5초이고, III의 다섯 장면은 합계 26초입니다.
- **소리:** 녹음 파일을 내려받는 대신 이펙트별 스테레오 신호를 합성합니다. 재생 위치를 바꾸거나 멈추면 화면과 소리가 같은 타임라인을 따릅니다. 브라우저가 소리를 허용하기 전에는 화면만 먼저 열릴 수 있습니다.
- **그래픽 설정:** III에서 해상도·반사·그림자·노출을 바꿀 수 있습니다. 터치 중심 환경에서는 기본 해상도와 반사 렌더 크기를 낮추고, 장면 캐시는 데스크톱 모드의 최대 5개 대신 2개를 유지합니다. 시스템의 동작 줄이기 설정을 감지하면 III는 기본 카메라 이동과 타격 흔들림을 끄고, II는 기본 재생과 흔들림을 끕니다.

## 기술 상세

| 구성 | 역할 |
| --- | --- |
| `source/index.html`, `source/index.mjs` | 한 파일에 내장한 II/III 화면을 쿼리에 따라 선택합니다. |
| `source/stage/`, `source/iii/stage/` | Three.js 장면, 카메라, 반사와 후처리를 구성합니다. III의 `studio.mjs`는 쓰지 않는 장면이 캐시에서 밀려나면 이펙트 자원을 해제합니다. |
| `source/fx/`, `source/iii/fx/` | GLSL과 이펙트 동작, 타격 지점, Web Audio용 소리 합성을 관리합니다. |
| `source/ko.mjs`, `source/fonts/` | 원본 ID와 별개인 한국어 표시 이름과 오프라인용 한글 글꼴을 관리합니다. |
| `tools/build.mjs` | Rolldown으로 Three.js까지 묶어 뷰어 HTML을 만들고, 게임 연동 모듈에서는 Three.js를 외부 의존성으로 남깁니다. |

### 확인 범위

Chromium에서 데스크톱과 390×844 터치 화면을 확인했습니다. 모바일 크기에서는 이펙트 11개를 모두 재생·일시정지하고 모음을 전환했습니다. 공개 GitHub Pages 주소의 390×844 터치 화면에서도 같은 11개를 모두 확인했습니다. 로컬 HTML 직접 열기에서도 동작했습니다. 실제 iPhone Safari와 스피커 출력은 별도로 검증하지 않았습니다.

## 게임에 연결하기

뷰어의 표시 이름만 번역했습니다. **이펙트 ID, 모듈 경로, 타격 콜백과 좌표계는 원본과 같습니다.** 프로젝트에 `three@0.187.0`을 설치하고 원하는 빌드 모듈을 복사하세요. 모듈은 GLSL과 소리 생성기를 포함하고, 장면·카메라·렌더링 루프는 게임에서 제공합니다.

```js
import { createPlayer } from './afterstrike-iii.mjs'

const attacks = createPlayer(scene, {
  onHit({ kind, position, radius }) {
    if (kind === 'plunge') applyHit(position, radius)
  }
})

attacks.warm('afterbell')
attacks.cast('afterbell', target, { scale: 0.8, yaw: Math.PI / 4 })
```

매 프레임 `attacks.update(deltaSeconds)`를 호출하고, 장면을 정리할 때는 `attacks.dispose()`로 해제합니다. 이 예제에는 소리가 연결되어 있지 않습니다. [Web Audio 예제](docs/Afterstrike-III.md#a-game-loop-with-sound)를 참고하세요.

| 모음 | 빌드 파일 | 패키지 가져오기 | 타격 콜백 |
| --- | --- | --- | --- |
| [III 연동 가이드(영문)](docs/Afterstrike-III.md) | `dist/afterstrike-iii.mjs` | `nightglass-afterstrike/iii` | `onHit` (월드 좌표) |
| [II 연동 가이드(영문)](docs/Integration.md) | `dist/afterstrike-ii.mjs` | `nightglass-afterstrike` | `onStrike` (부모 좌표) |

로컬 패키지 설치가 필요하면 이 폴더에서 `npm pack`으로 만든 `.tgz`를 게임 프로젝트에 설치하세요. 기존 `/player`, `/synth`, `/glsl/*` 경로는 계속 II를 가리킵니다.

### 빌드와 검증

| 명령 | 결과 |
| --- | --- |
| `npm run build` | 뷰어 HTML, 게임 연동 모듈 2개, 타격 위치 JSON 2개 생성 |
| `npm run audio` | `dist/sounds/`에 48kHz 스테레오 WAV 11개와 III 통합 음원 생성 |
| `npm test` | 셰이더 패킹, 지오메트리, 타격·재생 위치, 리소스 해제, 음원과 한글 빌드 검증 |

`source/ko.mjs`는 화면 표시용 이름, 두 컬렉션의 템플릿과 `viewer.mjs`는 버튼·상태·접근성 문구를 담당합니다. 한글 문구에 새 글자가 들어가면 [글꼴 갱신 방법](source/fonts/README.md)을 참고하세요.

## 원작과 라이선스

- 원작: [Kevin Ngo · Nightglass Afterstrike](https://github.com/kevintngo/nightglass-afterstrike), [MIT 라이선스](LICENSE). [Three.js MIT 고지](docs/Three-LICENSE.txt)도 함께 유지합니다.
- 한글 글꼴: Noto Sans KR을 뷰어에 필요한 글자로 줄인 Afterstrike Korean. [SIL OFL 1.1](source/fonts/OFL.txt)이 적용됩니다. 빌드한 HTML에도 두 MIT 고지와 글꼴 라이선스가 포함됩니다.
- 원작 비교 영상에 나온 Muse 참고 영상과 ElevenLabs 대체 음원은 이 저장소의 배포물에 포함되지 않습니다. 뷰어는 별도 API 키나 녹음 파일 없이 동작합니다.
