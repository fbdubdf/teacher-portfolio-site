# teacher-portfolio-site

정보교사 개인 소개 사이트의 **정적 판(코드·글)**입니다. 소개·경력, 만든 수업 도구 목록, 교실 도구 모음(타이머·이름 뽑기·모둠), 기술 동향 카드, 지식 지도 같은 페이지를 HTML·CSS·자바스크립트만으로 만들었습니다.

실제 사이트는 https://cmhong95.com 입니다.

## 들어 있는 것
| 파일 | 내용 |
|---|---|
| `public/index.html`, `public/en/index.html` | 소개 첫 화면(한국어, 영어 경력 요약) |
| `public/tools.html`, `public/site-map.js` | 만든 도구 모음과 사이트 지도 |
| `public/teacher-tools.*` | 교실 도구(타이머·이름 뽑기·모둠·자리, 명단은 기기에만 저장) |
| `public/tech-trends.*` | 기술 동향 카드 |
| `public/knowledge-map.*`, `public/km-*.js` | 지식 지도 |
| `public/contact.html`, `public/404.html` | 연락·편집 원칙, 없는 주소 |
| `public/site.*`, `public/home.*`, `public/reveal.*`, `public/kit.min.css` | 공통 화면·움직임·디자인 키트 |

## 보기
```bash
python3 -m http.server 8000 --directory public
# 브라우저에서 http://127.0.0.1:8000/
```

## 이 판에서 뺀 것
사진·영상·화면 캡처 전부(학생 작품·얼굴 사진 포함, 그래서 그림 자리는 비어 보임), 학생 이름, 본인 메일(연락은 사이트 링크로), 광고·방문 통계 코드, 배포·서버 설정, 비공개 폴더, 이력서 PDF와 이력서 페이지, 처리방침, 블로그·수업 자료실·보고서·갤러리(실제 사이트로 연결), 시험 관련 사이트 링크, 서버 장비 이름.

## 라이선스
| 대상 | 라이선스 |
|---|---|
| 코드(`public/`의 `.js`·`.css`, HTML 구조) | MIT (`LICENSE`) |
| 페이지 글(소개·경력·도구 소개 등 본문) | CC BY-NC-SA 4.0 (`LICENSE-CONTENT`) |

남의 코드·글꼴·그림은 들어 있지 않습니다.

---

## English summary

**teacher-portfolio-site** is the static code-and-text version of an informatics teacher's personal site: profile and career, a catalogue of classroom tools he built, a classroom toolbox (timer, name picker, groups), tech-trend cards and a knowledge map, built with plain HTML, CSS and JavaScript.
The live site is https://cmhong95.com. This version leaves out all photos and videos, student names, contact e-mail, ads and analytics, deployment/server settings, the résumé, the blog and learning library, and links to exam-related sites.

- View: `python3 -m http.server 8000 --directory public`
- License: MIT for code, CC BY-NC-SA 4.0 for page text.

만든 사람: https://cmhong95.com
