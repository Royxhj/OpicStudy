/* 서베이 변형 질문: 실제 시험에 나올 만한 다른 질문을 기존 답변·스토리에 연결
   [영어 질문, 한국어 해석, 활용할 답변(같은 주제의 번호 또는 '주제id-번호'), 고치는 법, 영어 첫 문장] */
window.VARIANTS = {
home: [
  ["Tell me about your favorite room in your home. What does it look like, and why do you like it?", '집에서 제일 좋아하는 방을 말해주세요. 어떻게 생겼고 왜 좋아하나요?', 0, '집 전체 대신 거실 하나로 좁혀요. 남향 창문 → 처음엔 휑했음 → 지금 소파·TV 순서는 그대로.', "My favorite room is definitely the living room, mostly because of the big south-facing window."],
  ["Who do you live with? Tell me about the people you live with and what you do together.", '누구와 사나요? 함께 사는 사람들과 무엇을 함께 하는지 말해주세요.', 1, '가족 소개 두 문장을 먼저 넣고, 평일·주말 루틴을 "같이 하는 일" 중심으로 말해요.', "I live with my wife, Seoyun, and our two boys, who are eleven and nine."],
  ["Tell me about the home you lived in when you were a child. How was it different from your home now?", '어릴 때 살던 집은 어땠나요? 지금 집과 어떻게 다른가요?', 3, '"이사 올 때 vs 지금" 비교 틀을 "어릴 적 마당 있는 집 vs 지금 아파트"로 바꿔요. 부모님 댁은 마당 있는 주택이에요.', "When I was a kid, we lived in a house with a yard, which was totally different from my apartment now."],
  ["Have you ever had a problem with a neighbor? Tell me what happened and how you dealt with it.", '이웃과 문제가 있었던 적이 있나요? 무슨 일이 있었고 어떻게 해결했나요?', 2, '세탁기 홍수 이야기의 초점을 아래층 이웃으로 옮겨요. 사과하고 수리비를 낸 결말을 강조.', "Actually, the biggest issue I've ever had with a neighbor started with my washing machine."],
  ["Tell me about when you first moved into your current home. What was it like?", '지금 집에 처음 이사 왔을 때 이야기를 해주세요. 어땠나요?', 0, '묘사 답변의 "처음엔 휑했다" 부분을 이야기의 중심으로. 친구의 "호텔방 같다" 농담이 포인트.', "We moved into this apartment about three years ago, and honestly, it looked pretty empty at first."]
],
movie: [
  ["Tell me about a memorable movie you saw. What was it about, and why was it so memorable?", '기억에 남는 영화를 말해주세요. 무슨 내용이었고 왜 기억에 남나요?', 2, '"최근" 대신 "기억에 남는"으로 첫 문장만 바꾸고 나머지는 그대로.', "The most memorable movie I've seen lately is Exhuma, a Korean thriller."],
  ["Who do you usually go to the movies with? Tell me about that person.", '보통 누구와 영화를 보러 가나요? 그 사람에 대해 말해주세요.', 0, '아내가 스릴러를 못 보고 눈을 가리는 장면을 앞으로. 그다음 좋아하는 장르.', "I usually go with my wife, Seoyun, even though she can't stand thrillers."],
  ["Describe the movie theater you usually go to. Where is it, and what does it look like?", '자주 가는 영화관을 묘사해 주세요. 어디에 있고 어떻게 생겼나요?', 1, '루틴의 예매·정중앙 좌석 디테일을 극장 묘사로 돌려요. 큰 화면, 편한 좌석, 팝콘 냄새를 추가.', "The theater I go to most is a big multiplex about fifteen minutes from my place."],
  ["Tell me about something unexpected that happened when you were watching a movie in a theater.", '극장에서 영화를 보다가 예상치 못한 일이 있었던 경험을 말해주세요.', 4, '첫 극장 경험의 "너무 붐벼서 통로에 서서 봤다"를 사건으로 키워요.', "Something I'll never forget happened at the very first movie I saw in a theater."]
],
park: [
  ["Tell me about a park you went to when you were a child. What was it like?", '어릴 때 가던 공원은 어땠나요?', 3, '변화 답변의 "옛날 공원" 부분을 길게 쓰고, 마지막에만 지금과 비교.', "When I was a kid, the park near my house was really simple, just a small playground and a few benches."],
  ["Who do you usually go to the park with? What do you do together?", '보통 누구와 공원에 가나요? 함께 무엇을 하나요?', 4, '연 날리기 이야기를 "아들들과 함께 하는 일"의 예시로 써요.', "These days, I mostly go to the park with my two boys."],
  ["Tell me about a problem or something unexpected that happened at a park.", '공원에서 문제가 생기거나 예상치 못한 일이 있었던 경험을 말해주세요.', 4, '나무에 걸린 연과 낚시 할아버지 스토리. 연이 걸리는 순간부터 시작해요.', "Last Sunday, our kite got stuck in a tree, and I had no idea what to do."],
  ["What do people usually do at parks in your country?", '한국 사람들은 공원에서 주로 무엇을 하나요?', 0, '"나"를 "사람들"로 바꿔요. 자전거·피크닉·치킨 배달 디테일은 그대로.', "In Seoul, parks along the Han River are packed with people biking, having picnics, and ordering fried chicken."]
],
cafe: [
  ["When did you start going to cafés? Tell me how you got into it.", '카페에 언제부터 다니기 시작했나요? 계기를 말해주세요.', 1, '변화 답변의 "15년 전 카페" 부분을 내 대학 시절 경험으로 바꿔요.', "I started going to cafés in college, back when coffee was kind of a luxury."],
  ["Who do you usually go to cafés with? Tell me about that person.", '보통 누구와 카페에 가나요? 그 사람에 대해 말해주세요.', 4, '아내와의 한옥 카페 데이트를 그대로. 첫 문장만 사람 중심으로.', "When I get the chance, my favorite person to go to a café with is my wife, Seoyun."],
  ["Tell me about a problem you had at a café.", '카페에서 문제가 생겼던 경험을 말해주세요.', 3, '라테를 노트북에 쏟은 이야기 그대로. "기억에 남는"을 "문제"로만 바꿔요.', "The worst thing that's ever happened to me at a café was spilling a whole latte on my laptop."],
  ["What do you usually order at a café, and why?", '카페에서 주로 무엇을 주문하나요? 왜요?', 2, '"얼죽아" 농담을 맨 앞으로. 출근길·점심 후 루틴을 주문 이야기로.', "I always order an iced Americano, even in January."]
],
music: [
  ["Tell me about the last time you went to a concert or live performance.", '마지막으로 콘서트나 공연에 간 경험을 말해주세요.', 'concert-4', '공연·콘서트 주제의 올림픽공원 페스티벌 답변을 그대로 써요.', "The last live performance I went to was an outdoor music festival at Olympic Park."],
  ["Do you play any musical instruments? Tell me about it.", '악기를 연주하나요? 말해주세요.', 4, '거실 생일 연주 이야기. 대학 때 기타 → 큰아들이 배우기 시작 → 같이 연주.', "I play the guitar a little. I picked it up in college and started playing again with my older son."],
  ["Who is your favorite singer? Why do you like him or her?", '좋아하는 가수는 누구인가요? 왜 좋아하나요?', 0, '장르 설명은 줄이고 아이유 부분을 길게. 가사를 직접 쓴다는 점이 핵심.', "My all-time favorite singer is IU, mostly because she writes a lot of her own lyrics."],
  ["Is there a song that is special to you? Tell me why.", '특별한 의미가 있는 노래가 있나요? 이유를 말해주세요.', 2, '사촌 형과 방을 같이 쓰던 이야기. 형이 매일 틀던 노래 한 곡으로 좁혀요.', "One song that's really special to me is one my cousin used to play every night when we shared a room."]
],
jog: [
  ["What do you need for jogging? Tell me about the things you bring or wear.", '조깅할 때 무엇이 필요한가요? 챙기거나 입는 것을 말해주세요.', 0, '루틴 답변에 러닝화·이어폰·스트레칭 디테일을 먼저. 장소와 시간은 뒤로.', "Honestly, jogging doesn't need much, just a good pair of running shoes and my wireless earbuds."],
  ["Tell me about a difficult moment you had while jogging or running.", '조깅이나 달리기 중 힘들었던 순간을 말해주세요.', 4, '10km 대회 후반부 힘들었던 순간을 앞에 두고, 아들들 팻말로 마무리.', "The hardest moment I've ever had running was during my first 10K race."],
  ["Jogging has become popular in your country. Why do you think so?", '한국에서 조깅이 인기를 끌고 있어요. 이유가 뭐라고 생각하나요?', 'hike-3', '등산 변화 답변의 "젊은 층 유행" 틀을 러닝 크루·인스타 인증으로 바꿔요.', "Running used to be something only serious athletes did in Korea, but now it's a huge trend among young people."],
  ["Tell me about the last time you went jogging.", '마지막으로 조깅한 경험을 말해주세요.', 0, '루틴을 "이틀 전"의 한 번으로 바꿔 과거형으로 말해요.', "I last went jogging just two days ago, along the stream near my apartment."]
],
domestic: [
  ["Tell me about a memorable trip you took in your country.", '국내에서 기억에 남는 여행을 말해주세요.', 4, '전주 여행. 비빔밥에 고추장 다섯 숟가락 넣은 장면을 클라이맥스로.', "My most memorable trip in Korea was to Jeonju last summer with my family."],
  ["Tell me about a problem you had while traveling in your country.", '국내 여행 중 겪은 문제를 말해주세요.', 1, '어릴 적 경주에서 길 잃은 이야기를 "문제"로. 첫 문장만 바꿔요.', "The biggest problem I've had on a trip in Korea was when I got lost in Gyeongju as a kid."],
  ["What do you prepare before taking a trip in your country?", '국내 여행 전에 무엇을 준비하나요?', 2, '루틴의 KTX 예매·호텔 찾기·맛집 검색을 준비 단계 순서로.', "Before a trip, the first thing I do is book KTX tickets about a week in advance."],
  ["Who do you usually travel with in your country?", '국내 여행은 보통 누구와 가나요?', 2, '가족 소개로 시작하고 아이들이 좋아하는 것 중심으로 루틴을 풀어요.', "I almost always travel with my family, my wife and our two boys."]
],
overseas: [
  ["Tell me about the most recent trip you took abroad.", '가장 최근 해외여행을 말해주세요.', 0, '교토 묘사를 "1년 전 여행"으로 과거형 이야기로 바꿔요.', "My most recent trip abroad was to Kyoto, Japan, about a year ago with my family."],
  ["Tell me about a memorable trip abroad. What made it so special?", '기억에 남는 해외여행을 말해주세요. 무엇이 특별했나요?', 4, '첫 해외여행 방콕. "넷 다 비행기가 처음"을 특별한 이유로.', "My most memorable trip abroad was my very first one, to Bangkok with three college friends."],
  ["What do you usually do when you travel abroad? Tell me about your activities.", '해외여행 가면 주로 무엇을 하나요?', 0, '교토 디테일(옛 거리, 신사, 음식)을 "내가 여행지에서 늘 하는 일"로 일반화.', "When I travel abroad, I like to walk around old neighborhoods and try local food."],
  ["Which country would you like to visit in the future? Why?", '앞으로 가보고 싶은 나라는 어디인가요? 왜요?', 'biztrip-0', '출장으로만 가본 독일을 "가족과 놀러 가고 싶다"로. 박람회 때 본 크리스마스 마켓 등.', "I'd love to visit Germany just for fun someday, since I've only ever been there for work."]
],
staycation: [
  ["Who do you usually spend your vacation at home with? What do you do together?", '집에서 휴가를 보낼 때 누구와 보내나요? 함께 무엇을 하나요?', 4, '거실 캠핑 이야기를 "가족과 함께 하는 일"의 예로.', "I spend most of my vacations at home with my wife and our two boys."],
  ["Tell me about the people you like to meet during a vacation at home.", '집에서 휴가를 보낼 때 만나고 싶은 사람들을 말해주세요.', 1, '추석 답변. 부모님, 남동생 부부(아이 없음)를 소개하고 함께한 일로.', "During holidays, the people I see most are my parents and my younger brother and his wife."],
  ["Tell me about a vacation at home that didn't go as planned.", '계획대로 되지 않았던 집콕 휴가 경험을 말해주세요.', 4, '장마로 캠핑이 취소된 부분을 앞으로. "계획이 틀어졌지만 더 좋았다" 결말.', "Last summer, our camping trip got rained out, so we ended up camping in our living room."],
  ["What did you do during vacations when you were a child?", '어릴 때 방학이나 휴가에는 무엇을 했나요?', 'holiday-1', '명절·휴일의 어린 시절 설날 답변(강원도 조부모님 댁, 썰매 사고)을 그대로. 첫 문장만 "어릴 때 휴가"로.', "When I was a kid, every holiday meant a long drive to my grandparents' place in the countryside."]
],
biztrip: [
  ["Tell me about your first business trip. Where did you go, and what was it like?", '첫 출장 이야기를 해주세요. 어디에 갔고 어땠나요?', 0, '뒤셀도르프 박람회 묘사를 "처음 갔을 때 놀랐던 것"으로 과거형.', "My first business trip was to the MEDICA trade show in Düsseldorf, and I was completely blown away."],
  ["Tell me about a problem you had on a business trip.", '출장 중 겪은 문제를 말해주세요.', 3, '독일 폭설 스토리. 결항 소식부터 시작해요.', "The biggest problem I've had on a business trip was a snowstorm in Germany."],
  ["What do you do to prepare for a business trip?", '출장 준비는 어떻게 하나요?', 1, '보안 담당이라 출장용 노트북부터 챙기는 루틴을 준비 단계 순서로.', "Because I work in cybersecurity, my preparation always starts with my laptop."],
  ["Who do you usually go on business trips with?", '출장은 보통 누구와 가나요?', 0, '박람회 부스를 함께 지키는 동료들 이야기로. 팀장 Daniel 캐릭터를 써도 좋아요.', "I usually go with a few coworkers, since a trade show booth needs a lot of hands."]
],
work: [
  ["Tell me about a problem you had at work and how you solved it.", '회사에서 겪은 문제와 해결 과정을 말해주세요.', 2, '미국 보안 심사 마감 전날 이야기. "거의 망할 뻔한" 순간을 앞으로.', "The biggest problem I've had at work was the night before a big deadline, when we almost failed a security review."],
  ["Tell me about your first job. What was it like?", '첫 직장은 어땠나요?', 3, '변화 답변의 "옛날 회사 문화"를 아빠 대신 내 신입 시절 경험으로.', "My first job was about fifteen years ago, and the work culture was totally different back then."],
  ["Describe your boss. What is he or she like?", '상사를 묘사해 주세요. 어떤 사람인가요?', 4, '동료 답변의 팀장 Daniel 부분을 길게. 위기 때 침착한 일화.', "My boss, Daniel, is in his fifties, and he's the calmest person I've ever met."],
  ["Describe your office or your desk.", '사무실이나 내 자리를 묘사해 주세요.', 0, '회사 소개는 한 문장으로 줄이고 개방형 사무실·카드키 방·관제실 화면 묘사를 길게.', "Our Seoul office has an open layout, but my team works in a separate room with a keycard lock."]
],
concert: [
  ["Tell me about a memorable concert you went to.", '기억에 남는 콘서트를 말해주세요.', 2, '고등학생 때 몰래 간 록 페스티벌. 첫 문장만 "기억에 남는"으로.', "The most memorable concert I've ever been to was a rock festival I sneaked off to in high school."],
  ["Who do you usually go to concerts with?", '콘서트는 보통 누구와 가나요?', 4, '아내와 간 올림픽공원 페스티벌. 아이들은 부모님께 맡긴 부분 포함.', "These days, I usually go to concerts with my wife, Seoyun."],
  ["Who is your favorite singer or band? Tell me about them.", '좋아하는 가수나 밴드는 누구인가요?', 'music-0', '음악감상 주제의 아이유 답변을 그대로 써요.', "My favorite singer is IU, and I've been a fan for years."],
  ["Tell me about a problem you had at a concert.", '콘서트에서 겪은 문제를 말해주세요.', 2, '록 페스티벌의 하루 종일 비 → 진흙탕 → 부모님께 들킨 부분을 문제로.', "One time, it rained all day at a festival, and the whole field turned into mud."]
],
tv: [
  ["Who do you usually watch TV with? What do you talk about?", '보통 누구와 TV를 보나요? 무슨 이야기를 하나요?', 3, '아이들 재운 뒤 아내와 드라마 보는 부분을 중심으로.', "Most nights, I watch TV with my wife after the kids go to bed."],
  ["Tell me about the first TV show you remember watching.", '기억나는 첫 TV 프로그램을 말해주세요.', 4, '일요일 아침 로봇 만화와 남동생과의 자리 싸움 그대로.', "The first show I really remember is a giant robot cartoon that aired on Sunday mornings."],
  ["Tell me about a time you stayed up late watching a show.", '프로그램을 보느라 늦게까지 깨어 있었던 적을 말해주세요.', 2, '폭싹 속았수다를 몰아 본 밤으로. 루틴 답변의 "한 편만"이 무너지는 장면을 섞어요.', "I have to admit, I once stayed up until 3 a.m. watching a drama called When Life Gives You Tangerines."],
  ["Tell me about your favorite TV character.", '좋아하는 TV 속 인물을 말해주세요.', 0, '솔로지옥 설명은 짧게, 출연자 한 명을 골라 성격과 장면을 묘사해요.', "My favorite person on TV right now is actually a contestant on a dating show called Single's Inferno."]
],
beach: [
  ["Tell me about the first time you went to the beach.", '처음 해변에 간 기억을 말해주세요.', 2, '매년 여름 해운대 가족 여행을 배경으로, 해파리 사건은 짧게.', "My earliest beach memories are from Haeundae, where my family went every summer."],
  ["Tell me about a problem you had at the beach.", '해변에서 겪은 문제를 말해주세요.', 2, '해파리에 쏘인 이야기를 그대로. 첫 문장만 "문제"로.', "The worst thing that's ever happened to me at the beach was getting stung by a jellyfish."],
  ["What do you prepare before going to the beach?", '해변 가기 전에 무엇을 준비하나요?', 1, '루틴의 아이스박스·돗자리·스피커·선크림을 준비물 목록으로 먼저.', "Before heading to the beach, I pack a cooler with drinks and snacks, a big mat, and lots of sunscreen."],
  ["Who do you usually go to the beach with?", '해변에는 보통 누구와 가나요?', 4, '가족 당일치기와 모래성 미션. 친구들과 가는 루틴도 한 문장 덧붙여요.', "Lately, I usually go to the beach with my family, and my boys always have a mission."]
],
cook: [
  ["Tell me about a cooking mistake or problem you had.", '요리하다 실수하거나 문제가 생긴 경험을 말해주세요.', 2, '부모님 결혼기념일 갈비찜 태운 이야기. 불을 올린 실수를 중심으로.', "The biggest cooking disaster I've had was when I tried to make a whole Korean feast for my parents."],
  ["Who do you usually cook for?", '보통 누구를 위해 요리하나요?', 1, '토요일 밀프렙을 "가족 일주일 반찬"으로. 아이들 반응을 넣어요.', "I mostly cook for my family, especially on Saturday evenings."],
  ["Describe your kitchen and the cooking tools you use.", '주방과 사용하는 조리 도구를 묘사해 주세요.', 'home-0', '집 묘사의 오픈 키친 부분을 확대. 가스레인지, 밥솥, 큰 프라이팬 등.', "Our kitchen is small but open, and I only use the basics, a gas stove, a rice cooker, and one big frying pan."],
  ["Tell me about the most recent meal you cooked.", '가장 최근에 만든 요리를 말해주세요.', 0, '김치볶음밥 만드는 순서를 "지난 주말에 만든 과정"으로 과거형.', "The last thing I cooked was my signature kimchi fried rice, just this past weekend."]
],
bike: [
  ["Tell me about a memorable bike ride you had.", '기억에 남는 자전거 라이딩을 말해주세요.', 0, '토요일 아침 한강 라이딩 중 하루를 골라 과거형. 편의점 컵라면이 포인트.', "One ride I really remember was a Saturday morning along the Han River last spring."],
  ["What do you need before riding a bike? Tell me about your gear.", '자전거 타기 전에 무엇이 필요한가요? 장비를 말해주세요.', 0, '회색 하이브리드 자전거 설명을 앞으로. 헬멧·물병·라이트를 추가.', "My gear is pretty simple: a gray hybrid bike, a helmet, and a water bottle."],
  ["Who do you usually ride your bike with?", '자전거는 보통 누구와 타나요?', 0, '혼자 타는 이유(조용한 아침)를 말하고, 가끔 아들들과 타는 이야기를 덧붙여요.', "I usually ride alone on Saturday mornings, but sometimes my boys come along."],
  ["Tell me about the last time you rode your bike.", '마지막으로 자전거를 탄 경험을 말해주세요.', 4, '밤 라이딩 펑크 이야기. "두어 달 전" 대신 "최근"으로.', "The last time I rode my bike, I got a flat tire about ten kilometers from home."]
],
gym: [
  ["Tell me about a problem or injury you had at the gym.", '헬스장에서 겪은 문제나 부상을 말해주세요.', 4, '자존심 때문에 허리 다친 이야기 그대로.', "I once hurt my back at the gym, and honestly, it was all because of my ego."],
  ["Why do you go to the gym? How did you start?", '왜 헬스장에 다니나요? 어떻게 시작했나요?', 2, '첫 직장 때 동료 따라 등록한 이야기에 지금 다니는 이유(건강, 스트레스)를 붙여요.', "I started going to the gym right after I got my first job, mostly because all my coworkers seemed to work out."],
  ["Who do you work out with? Do you have a trainer or a workout partner?", '누구와 운동하나요? 트레이너나 운동 친구가 있나요?', 1, '혼자 분할 루틴을 하는 이유를 말하고, 처음엔 PT를 받았던 이야기로.', "I mostly work out alone, but when I first started, I had a personal trainer."],
  ["Tell me about the last time you went to the gym.", '마지막으로 헬스장에 간 경험을 말해주세요.', 1, '루틴 중 하루(수요일 하체 날)를 골라 과거형으로.', "The last time I went to the gym was Wednesday, which is leg day, so I was dreading it."]
],
pet: [
  ["Tell me about a problem you had with your pet.", '반려동물 때문에 겪은 문제를 말해주세요.', 2, '뭉치가 사라진 날 스토리. 대문이 열린 순간부터.', "The scariest problem we've had with Mungchi was the day he disappeared."],
  ["When did you first get your pet? Tell me how it happened.", '반려동물을 처음 데려온 건 언제인가요? 어떻게 데려왔나요?', 0, '묘사 답변의 "보호소에서 입양, 처음엔 말썽꾸러기" 부분을 길게.', "My parents adopted Mungchi from a shelter about eight years ago."],
  ["Describe the place where your pet lives.", '반려동물이 사는 곳을 묘사해 주세요.', 0, '부모님 댁 마당 있는 주택. 마당에 구멍 파던 이야기를 연결.', "Mungchi lives with my parents in their house, and he basically owns the yard."],
  ["What do you usually do with your pet on weekends?", '주말에 반려동물과 주로 무엇을 하나요?', 1, '돌봄 루틴 중 일요일 산책·목욕 부분을 그대로.', "Every Sunday, I take over Mungchi duty from my mom."]
],
hike: [
  ["Tell me about the first time you went hiking.", '처음 등산한 경험을 말해주세요.', 0, '북한산을 얕보고 운동화에 물 한 병만 들고 간 부분을 이야기로.', "The first time I climbed Bukhansan, I totally underestimated it."],
  ["Tell me about a problem you had while hiking.", '등산 중 겪은 문제를 말해주세요.', 4, '아차산에서 작은아들이 10분 만에 불평한 부분을 문제로.', "On our last hike, my younger son started complaining after just ten minutes."],
  ["What do you prepare before going hiking?", '등산 전에 무엇을 준비하나요?', 2, '루틴의 배낭 싸기(물 두 병, 재킷, 헤드랜턴, 김밥·오이)를 먼저.', "The night before a hike, I check the weather and pack my backpack."],
  ["Who do you usually go hiking with?", '보통 누구와 등산하나요?', 1, '친구 민지와 한라산 간 이야기를 "함께 다니는 사람" 소개로.', "I usually go hiking with my friend Minji, who's way fitter than I am."]
],
camp: [
  ["Tell me about a problem you had while camping.", '캠핑 중 겪은 문제를 말해주세요.', 3, '텐트가 수영장이 된 밤 그대로. 첫 문장만 "문제"로.', "The biggest problem I've had camping was the night our tent turned into a swimming pool."],
  ["What do you need for camping? Tell me about your camping gear.", '캠핑에 무엇이 필요한가요? 캠핑 장비를 말해주세요.', 0, '루틴의 "장비는 거의 내 것" 부분을 길게. 텐트, 타프, 버너, 아이스박스.', "Since most of the gear is mine, I'm in charge of the tent, the chairs, and the stove."],
  ["Who do you usually go camping with?", '캠핑은 보통 누구와 가나요?', 0, '대학 친구 둘 소개 → 역할 분담 루틴.', "I usually go camping with two friends from college."],
  ["Tell me about the most recent camping trip you went on.", '가장 최근 캠핑을 말해주세요.', 4, '작년 10월 첫 가족 캠핑 그대로. "처음" 대신 "최근"으로.', "My most recent camping trip was last October, and it was my first one with my whole family."]
],
read: [
  ["When did you start reading? Tell me about the first books you liked.", '언제부터 책을 읽었나요? 처음 좋아한 책을 말해주세요.', 0, '해리 포터 부분을 길게. 엄마가 불 끄라고 한 장면.', "I got hooked on reading as a kid, thanks to the Harry Potter series."],
  ["Where do you usually get your books? Tell me about a library or bookstore you go to.", '책은 주로 어디서 구하나요? 자주 가는 도서관이나 서점을 말해주세요.', 'library-0', '돌발 도서관 묘사 답변을 그대로 써요. 전자책 이야기를 한 문장 더해요.', "I get most of my books from the public library near my apartment, or as e-books."],
  ["Who is your favorite writer? Why do you like him or her?", '좋아하는 작가는 누구인가요? 왜 좋아하나요?', 0, '유발 하라리와 사피엔스를 중심으로. 어린 시절 판타지는 짧게.', "My favorite writer is Yuval Noah Harari, the guy who wrote Sapiens."],
  ["Have you ever read a book with someone or recommended a book to someone?", '누군가와 함께 책을 읽거나 책을 추천한 적이 있나요?', 4, '큰아들과 원더 같이 읽기 그대로.', "Recently, I read a book called Wonder together with my older son."]
],
sns: [
  ["Tell me about a problem you had related to social media or messages.", 'SNS나 메시지 때문에 겪은 문제를 말해주세요.', 'bank-2', '엄마가 당할 뻔한 문자 사기 스토리. 보안 담당이라 바로 알아챈 장면.', "The scariest thing I've seen online was a text scam that almost fooled my mom."],
  ["What kinds of things do you post on social media?", 'SNS에 주로 무엇을 올리나요?', 0, '인스타 부분 중 "한 달에 한두 번, 여행·음식 사진"을 앞으로.', "I don't post very often, maybe once or twice a month, mostly travel photos and food."],
  ["Who do you follow on social media? Why?", 'SNS에서 누구를 팔로우하나요? 왜요?', 2, '인스타 묘사 중 스토리·피드에 나오는 친구·요리·여행 계정을 중심으로.', "I mostly follow my friends, a few cooking accounts, and some travel creators."],
  ["What are the good and bad points of social media?", 'SNS의 장단점은 무엇인가요?', 3, '변화 답변을 장점(연결) vs 단점(모르는 사람 콘텐츠, 시간 낭비)으로 재배치.', "Social media has some great points, but honestly, the bad points are getting bigger."]
],
sportswatch: [
  ["Tell me about the last game you watched. Who did you watch it with?", '마지막으로 본 경기를 말해주세요. 누구와 봤나요?', 2, '야구장 루틴(응원석, 치킨·맥주, 응원가)을 지난 경기 하루로 과거형.', "The last game I watched was an LG Twins game at Jamsil a few weeks ago."],
  ["Who do you usually watch sports with?", '스포츠는 보통 누구와 보나요?', 2, '아들들·동료와 함께 가는 이야기로. 팀 회식 직관(키스캠)을 살짝 언급.', "I usually go to games with my boys or with people from work."],
  ["Describe the stadium you usually go to.", '자주 가는 경기장을 묘사해 주세요.', 4, '처음 잠실에서 본 초록 잔디·조명 묘사를 지금 시점의 묘사로.', "Jamsil Baseball Stadium is huge, and the moment you walk out of the tunnel, the grass looks unbelievably green."],
  ["Do you play any sports yourself? Tell me about it.", '직접 하는 운동이 있나요?', 'jog-0', '조깅 루틴 답변을 써요. "보는 것만큼 하는 것도 좋아한다"로 연결.', "I mostly watch baseball, but the sport I actually do myself is jogging."]
],
yoga: [
  ["Why did you start doing yoga?", '요가를 왜 시작했나요?', 0, '루틴 답변의 "허리 때문에 시작" 부분을 앞으로 길게.', "I started yoga about a year ago because of my back."],
  ["Tell me about a difficult moment you had while doing yoga.", '요가하면서 힘들었던 순간을 말해주세요.', 1, '첫 수업에서 발끝을 못 잡은 이야기 그대로.', "The hardest moment I've had in yoga was in my very first class."],
  ["Tell me about your yoga teacher.", '요가 선생님에 대해 말해주세요.', 2, '요가원 묘사에 선생님 묘사(차분함, 초보에게 친절)를 더해요.', "My yoga teacher is calm and patient, which is exactly what a beginner like me needed."],
  ["Who do you do yoga with?", '누구와 요가하나요?', 4, '작은아들과 집에서 한 요가 이야기 그대로.', "I usually do yoga alone, but a few months ago my younger son decided to join me."]
],
swim: [
  ["Tell me about a problem you had related to swimming.", '수영과 관련해 겪은 문제를 말해주세요.', 0, '구민체육센터 수강 신청 전쟁을 문제로.', "The hardest part of swimming for me isn't the swimming. It's getting into a class."],
  ["Tell me about the first time you swam in the ocean.", '처음 바다에서 수영한 경험을 말해주세요.', 1, '해운대에서 부표까지 못 가 창피했던 이야기 → 수영을 배운 계기.', "The first time I tried to swim in the ocean, I couldn't even make it to the buoy."],
  ["What do you need to prepare before swimming?", '수영 전에 무엇을 준비해야 하나요?', 2, '수영장 묘사의 샤워·수모 필수 규칙을 준비물 목록으로.', "Before getting in the pool, you have to shower and put on a swim cap. It's mandatory."],
  ["Who do you swim with?", '누구와 수영하나요?', 4, '작은아들에게 물에 뜨는 법 가르친 이야기.', "I usually swim alone in my morning class, but a couple of summers ago I taught my younger son to float."]
],
game: [
  ["Tell me about the first game you played.", '처음 해본 게임을 말해주세요.', 1, '변화 답변의 오락실(한 판 100원) 부분을 이야기로.', "The first games I played were at an arcade in front of my elementary school."],
  ["Tell me about a problem you had because of games.", '게임 때문에 생긴 문제를 말해주세요.', 3, '친구 결혼식에 늦을 뻔한 밤 그대로.', "The worst problem games ever caused was when my friend almost missed his own wedding."],
  ["Who do you usually play games with?", '보통 누구와 게임하나요?', 0, '대학 친구들과 금요일 밤 롤. 가족과의 레이싱 게임을 한 문장 덧붙여요.', "I usually play with my college friends every Friday night."],
  ["Describe the place where you play games.", '게임하는 장소를 묘사해 주세요.', 0, 'PC방 묘사를 길게(시끄러움, 연기, 컵라면). 지금은 집 컴퓨터.', "Back in college, I basically lived at a PC bang, which is a Korean internet café."]
]
};
