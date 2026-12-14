# 🐑📦 새해 나이 배달

화면을 톡톡 누를 때마다 장면이 넘어가는 새해 축하 링크예요.
띵동 → 양 택배기사 등장 → 반품 불가 경고 → 상자 개봉 → 나이 +1 → 수령증 도장 → 새해 인사

## ✏️ 내용 바꾸기

`config.js` 파일 하나만 고치면 돼요.

1. GitHub 저장소에서 `config.js`를 눌러요.
2. 오른쪽 위 연필(✏️ Edit) 버튼을 눌러요.
3. 따옴표 `" "` 안의 글자만 바꿔요. (따옴표, 쉼표는 지우지 마세요)
4. 아래 **Commit changes** 버튼을 누르면 저장 끝! 배포 사이트도 1분 안에 자동으로 바뀌어요.

## 🔗 사람마다 다르게 보내기

링크 뒤에 값을 붙이면 `config.js`를 안 고쳐도 돼요.

```
https://내사이트주소/?to=민지&age=26&from=초현
https://내사이트주소/?to=엄마&age=55&from=딸&msg=엄마 사랑해
```

| 값 | 뜻 |
|---|---|
| `to` | 받는 사람 |
| `age` | 새해 나이 |
| `from` | 보내는 사람 |
| `msg` | 마지막 축하 메시지 |

## 🚀 배포하기 (Vercel, 무료)

1. https://vercel.com 에 들어가서 **Continue with GitHub**로 가입해요.
2. **Add New… → Project**를 눌러요.
3. 목록에서 이 저장소 옆 **Import**를 눌러요. (안 보이면 *Adjust GitHub App Permissions*에서 이 저장소를 허용)
4. 설정은 건드리지 말고 **Deploy**를 눌러요.
5. 끝나면 `https://○○○.vercel.app` 주소가 생겨요. 이게 보낼 링크예요!

이후로는 GitHub에서 파일을 고칠 때마다 자동으로 다시 배포돼요.

### 다른 방법
- **Netlify**: https://app.netlify.com → *Add new site → Import an existing project → GitHub* → 저장소 선택 → *Deploy*.
- **GitHub Pages**: 저장소를 Public으로 바꾼 뒤 *Settings → Pages → Branch: main / root → Save*. (무료 계정은 공개 저장소에서만 돼요)

## 📁 파일 구성
- `index.html` 장면 구조
- `style.css` 색, 그림, 애니메이션
- `script.js` 탭하면 넘어가는 동작
- `config.js` ← 여기만 고치면 돼요
