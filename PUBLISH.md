# Publish 가이드 — 사용자가 직접 실행 (5분)

## 1) GitHub에 repo 생성 + push

### Option A: gh CLI 사용 (권장)
```bash
# gh 설치 (없으면)
sudo apt install gh   # 또는 brew install gh

# 로그인 (브라우저 열림)
gh auth login

# repo 생성 + push (한 줄)
cd /home/jaemo/av-blocks
gh repo create jaemojeong/av-blocks --public --source=. --remote=origin --push --description "Copy-paste UI blocks for audio-visual model inspection. shadcn-style."
```

### Option B: GitHub 웹에서 직접
1. https://github.com/new → name: `av-blocks` → public → **README/license/gitignore 추가 X** (이미 있음) → Create
2. 그 후:
```bash
cd /home/jaemo/av-blocks
git remote add origin https://github.com/jaemojeong/av-blocks.git
git branch -M main
git push -u origin main
```

## 2) GitHub Pages enable (docs gallery 호스팅)

repo Settings → Pages → Source: **Deploy from a branch** → Branch: **main** → Folder: **/docs** → Save

→ `https://jaemojeong.github.io/av-blocks/` 에서 갤러리 라이브.

## 3) NPM publish

```bash
cd /home/jaemo/av-blocks

# npm 계정 없으면 https://www.npmjs.com/signup 가입 + 2FA 활성화
npm login        # 브라우저로 OAuth 또는 username/password + OTP

# 이름 충돌 확인
npm view av-blocks   # "404 Not Found" 나와야 publish 가능
# 만약 av-blocks가 점유되어 있으면 package.json의 "name"을 바꿔야 함
# 예: "name": "@jaemojeong/av-blocks"  (scoped) 또는 "av-inspect-blocks"

# publish (scoped면 --access public 필수)
npm publish --access public
```

확인:
```bash
npm view av-blocks
# 새 머신에서 동작 테스트
npx av-blocks list
npx av-blocks add frame-strip-player
```

## 4) (선택) 첫 release tag

```bash
git tag v0.1.0
git push --tags
gh release create v0.1.0 --notes "Initial release: 5 av-blocks (frame-strip-player, per-class-table, similarity-heatmap, prediction-chips, gt-modality-badges) + npx CLI"
```

## 트러블슈팅

- **`av-blocks` 이름 점유**: `package.json` `"name"` 변경 + `scripts/cli.mjs`의 `BASE` URL은 GitHub repo 그대로 두면 됨
- **2FA OTP 거부**: TOTP 시간 동기화 확인 (`date` 명령 + 시계 sync)
- **publish 후 npx 캐시**: `npx --no-cache av-blocks list` 또는 `npm cache clean --force`
- **GitHub Pages 빈 페이지**: docs 폴더 안 index.html 있는지, Pages 빌드 5분 대기

## 후속 (publish 직후 권장)

1. README badges 추가:
   ```md
   ![npm](https://img.shields.io/npm/v/av-blocks)
   ![downloads](https://img.shields.io/npm/dm/av-blocks)
   ![license](https://img.shields.io/npm/l/av-blocks)
   ```
2. GitHub repo Topics 추가 (Settings 옆 톱니): `audio-visual`, `multimodal`, `clip`, `clap`, `evaluation`, `visualization`, `shadcn`, `copy-paste-components`, `ml-research`, `llp`, `ave`
3. Twitter/X에 한 번 announce (선택)
