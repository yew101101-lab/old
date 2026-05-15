graph TD
    %% 스타일 정의
    classDef main fill:#f9f,stroke:#333,stroke-width:4px;
    classDef sub fill:#bbf,stroke:#333,stroke-width:2px;
    classDef action fill:#dfd,stroke:#333,stroke-width:2px;

    %% 계층 구조
    Home["🏠 홈 (박스형 메뉴)"]:::main
    
    %% 핵심 서비스 경로
    Home --> Education["🎨 배우기 (교육 신청)"]:::sub
    Home --> Performance["🎭 구경하기 (공연 예약)"]:::sub
    Home --> Info["📍 찾아오기 (도서관 안내)"]:::sub
    Home --> Support["❓ 물어보기 (고객 지원)"]:::sub

    %% 교육 상세 경로 (직진형)
    Education --> SeniorEdu["👴 어르신 교육 (추천)"]:::sub
    Education --> GeneralEdu["👥 일반/가족 교육"]:::sub
    
    SeniorEdu --> Gayageum["🎵 시니어 가야금 교실"]:::action
    SeniorEdu --> Embroidery["🧵 전통 자수 배우기"]:::action

    %% 도서관 안내 (구어체 적용)
    Info --> Map["🗺️ 오시는 길"]:::sub
    Info --> Rest["☕ 쉬어가는 곳 (카페/식당)"]:::sub
    Info --> Rent["🏢 공간 빌려쓰기 (대관)"]:::sub

    %% 예약 액션
    Gayageum --> Reserve["✅ 지금 바로 예약하기 (스티키 버튼)"]:::action