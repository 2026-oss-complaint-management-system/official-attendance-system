# 공인출석계 시스템

민원 접수 프로젝트를 개선하여 공인출석계 시스템으로 재구성한다.
이 프로젝트의 목표는 한동대학교의 공인출석계 신청 및 승인 절차를 온라인으로 간소화해 학생과 교수님의 편의성을 높인다.
학생-공인출석계를 제출하는 사람
팀 교수님- 팀의 학생이 공인출석계의 1차 승인
강의 교수님-최종 공인출석계 승인

1 - 전체 시스템 구성도 및 주요 사용 기술
Frontend:React (vite), React Router DOM (SPA 라우팅 및 역할 기반 접근 제어)
Style: Tailwind CSS
Data & API:
mockapi.io (REST API): 학생 및 교수 계정 정보, 회원가입/로그인 인증, 교수별 소속 RC 및 담당 과목 데이터 관리
localStorage: 로그인 세션, 공인출석계 신청 및 승인 상태, 교수 대시보드에서 추가한 강의 목록 영속성 유지
Deployment: GitHub Organization Repository 연동 Vercel 자동 배포 (CI/CD)


2 - 페이지 구성 및 Routing 구조
권한 제어
App.jsx 내부에서 react-router-dom과 ProtectedRoute 컴포넌트를 활용하여 localStorage에 저장된 로그인 정보(학생/교수)에 따라 페이지 접근 권한을 제어한다. 또한 교수의 경우 팀 교수와 강의 교수로 구분하여, 팀 교수는 담당 팀 학생의 공인출석계를 1차 승인하고 강의 교수는 담당 강의에 해당하는 신청 건을 최종 승인하도록 대시보드를 구성하였다.
반복 사용되는 핵심 컴포넌트
StatCard
 전체 신청, 승인 대기, 1차 승인 완료, 최종 승인 완료, 반려 등의 건수를 역할별로 시각화하는 통계 카드이다.
ComplaintTable
 공인출석계 신청 목록을 테이블로 출력하며, showActions 값에 따라 학생용 조회 화면과 교수용 승인 관리 화면으로 재사용된다.
ComplaintForm
 학생이 공인출석계 신청에 필요한 강의 정보, 결석 일자, 신청 사유 및 증빙자료 등을 입력할 수 있도록 구성한 폼 컴포넌트이다.
ComplaintDetail
 개별 공인출석계의 상세 신청 내용과 증빙자료를 확인할 수 있는 컴포넌트이다.
StatusBadge
 공인출석계의 승인 진행 상태를 색상과 텍스트로 구분하여 시각적으로 표시하는 컴포넌트이다.
 데이터 레이어
별도의 백엔드 서버 대신 MockAPI.io, localStorage, IndexedDB를 결합하여 비동기 데이터 처리를 구현하였다. MockAPI.io는 학생 및 교수의 회원가입과 로그인 정보를 관리하고, localStorage는 공인출석계 신청 내역 및 추가 강의 정보를 저장하며, IndexedDB는 첨부된 증빙자료 파일을 저장하는 데 사용된다.
CRUD 흐름
C (Create, 생성)
 학생이 RaiseComplaint 페이지에서 공인출석계 신청 폼을 작성하고 증빙자료를 첨부하여 제출하면 createComplaint()를 통해 새로운 신청 건이 승인 대기(Pending) 상태로 저장된다.
R (Read, 조회)
 Dashboard, ProfessorDashboard, AdminDashboard가 마운트되면 useEffect 내부에서 신청 데이터를 불러오고, 로그인한 사용자의 이메일, 담당 팀 및 담당 강의 정보를 기준으로 데이터를 필터링하여 useState에 저장한 후 신청 목록과 통계를 화면에 나타낸다.
U (Update, 수정)
 팀 교수가 ProfessorDashboard에서 신청 내용을 검토하고 1차 승인(In Progress)하면 해당 신청 건이 담당 강의 교수의 AdminDashboard에 전달됨. 이후 강의 교수가 최종 승인(Resolved) 또는 반려(Rejected) 처리를 진행하며, handleStatusChange()가 updateComplaintStatus(id, newStatus)를 호출하여 저장소와 로컬 상태를 갱신한다.
D (삭제 기능 Delete 대신 반영 기능 Reflect로 흐름 제어)
 공인출석계 신청 이력을 유지하기 위해 삭제 대신 승인 상태 변경을 중심으로 흐름을 제어함. 변경된 상태(승인 대기, 1차 승인 완료, 최종 승인 완료, 반려)는 학생이 Dashboard 및 MyComplaints 페이지를 다시 조회할 때 신청 내역과 통계에 반영된다.




UI/UX Design & Implementation
UI/UX 설계 및 CSS Framework
기존 오픈소스의 Tailwind CSS 기반을 유지하되 영문 민원 용어를 제거하고 한동대 학사 체계(RC, 학번, 1/2전공, 이수구분)에 맞춘 한국어 UI로 통일했다.

반응형 웹 구현
Desktop에서는 좌측 Sidebar과 4열 통계 카드가 표시되고, Tablet/Mobile에서는 카드가 1~2열로 재배치되며 테이블(ComplaintTable)에 overflow-x-auto를 적용해 깨짐을 방지함. 

UX 개선 비교표
개선 항목 -         기존 UI/UX-                                개선 내용 -                                  개선 이유
언어 및 필드   영문 민원 템플릿                   한국어 통일 및 RC, 학번, 결석일 적용             한동대 학사 환경에 맞는 직관성 확보 
결재 단계 표시      단순 상태                승인 대기 > 1차 승인 완료 > 최종 승인 완료                2단계 결재 진행 상황 한눈에 파악
제출 후 동선     제출 후 폼 화면 정체             제출 완료 alert 후 홈 자동 이동                    중복 제출 방지 및 자연스러운 화면 전환
권한별 제어       단일 관리자가 모든 상태 변경    팀·강의 교수별 허용 상태 제한 및 최종 승인 건 잠금         승인 권한 충돌 및 오작동 방지






## 원본 오픈소스
[민원관리 시스템](https://github.com/indreshharshan/Complaint-Management-System.git)

## 실행 방법
```bash
npm install
npm run dev
```

### Running the Application

The application will be available at `http://localhost:5173/`

### Demo Credentials

**Student Login:**
- Email: `student@example.com`
- Password: `any password`

**Admin Login:**
- Email: `admin@example.com`
- Password: `any password`

## 주요 변경 사항
- **ProfessorDashboard.jsx 추가**: 팀교수님이 사용할 대시보드를 추가하였다.
- **Comlaint form 개조**: 학생이 제출하는 form을 공인출석계 양식에 맞추었다.

## Vercel URL
[Vercel URL](https://official-attendance-system.vercel.app/)



이예찬 - Open API를 탐색해 프로젝트에 적절히 활용할 만한 API 소스를 찾았다. 기존 학생의 민원 제출 폼을 재구성하여 한동대학교 공인출석계 양식에 맞는 폼으로 개선했다. 로그인 및 회원가입 기능을 추가했다. 학생별로 각 id로 로그인을 하면 해당 id페이지로 넘어가게 하고 교수님 페이지에서 학생의 상세 신청 내역을 확인할 수 있는 기능과 pdf 미리보기 기능을 추가했다.
노희수 - 기존 학생·관리자 단일 승인 구조에 ProfessorDashboard.jsx를 추가해 팀 교수(1차 승인)와 강의 교수(최종 승인)의 2단계 결재 시스템으로 확장하고, 팀 교수는 1차 승인까지만 처리할 수 있도록 승인 권한을 분리했다. 로그인한 교수 계정에 따라 본인 담당 팀과 강의의 신청 건만 필터링되도록 구현했으며, 교수 대시보드에서 새 강의를 등록하면 학생 신청 폼에 실시간으로 반영되는 동적 연동과 localStorage 기반 데이터 영속성을 적용했다. 또한 Navbar, Sidebar, Profile, ComplaintTable 등 전 페이지의 UI/UX를 한동대 학사 체계에 맞춰 한국어로 통일하고, 출석계 제출 후 홈으로 자동 이동이 되도록 개선했다. 마지막으로 최종 발표 자료와 보고서 편집을 담당했다. 



