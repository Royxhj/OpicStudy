/* OPIc AL 6-6 예시답변 데이터
   p: [구조라벨, English, 한국어]  /  v: [표현, 뜻]
   구조: 과거경험 MP-Body-Conclusion · 묘사/비교 MP-Past-Present-Conclusion
         RP11 Opening-Q1-Q2-Q3 · RP12 Opening-Suggestion1(NO)-Suggestion2(YES) */
window.TOPICS = [
{
  id: 'intro', group: '기본', icon: '👋', title: '자기소개',
  desc: '1번 문제. 채점에 크게 반영되지 않지만 첫인상과 워밍업용. 40~60초로 짧고 자연스럽게.',
  items: [{
    t: '자기소개', q: "Let's start the interview now. Tell me a little bit about yourself.",
    qk: '인터뷰를 시작하겠습니다. 자신에 대해 조금 말해주세요.',
    tip: '외운 티를 줄이려면 이름·나이 나열보다 "요즘 나"의 한 장면으로 시작하세요. 성격도 대조(외향적이지만 혼자 시간도 중요)로.',
    p: [
      ['MP', "Oh, sure. So, I'm Hwanjun, and I'm in my early forties. I'm in charge of cybersecurity at Samsung Medison, a company in Seoul that makes ultrasound machines. I've been working in security for over fifteen years now.", '아, 네. 저는 환준이고 40대 초반이에요. 서울에 있는 초음파 기기 만드는 회사, 삼성메디슨에서 사이버보안을 담당하고 있어요. 보안 일을 한 지 15년이 넘었어요.'],
      ['Body', "To be honest, my job can get pretty hectic, especially when a big hacking incident is in the news. My coworkers always joke that I live on coffee during those weeks. But I find it really rewarding, because I'm protecting machines that doctors use on real patients.", '솔직히 제 일은 꽤 정신없을 때가 있어요, 특히 큰 해킹 사고가 뉴스에 나올 때요. 동료들은 그 기간에 제가 커피로 연명한다고 놀려요. 그래도 의사들이 실제 환자에게 쓰는 기기를 지키는 일이라 보람이 커요.'],
      ['Body', "Personality-wise, I'd say I'm pretty outgoing. I love meeting new people. I'm married to my wife, Seoyun, and we have two boys, who are eleven and nine. So our home is never quiet, and that's why I really value my alone time. After the kids go to bed, I usually unwind by listening to music or going for a jog by the river.", '성격으로 보면 꽤 외향적인 편이에요. 새로운 사람 만나는 걸 좋아하죠. 아내 서윤이랑 열한 살, 아홉 살 두 아들이 있어요. 그래서 집이 조용할 날이 없고, 그만큼 혼자만의 시간을 정말 소중하게 생각해요. 애들이 잠들면 보통 음악을 듣거나 강변에서 조깅하며 긴장을 풀어요.'],
      ['Conclusion', "And on weekends, I'm a total movie buff. So yeah, that's pretty much me in a nutshell.", '그리고 주말엔 완전 영화광이에요. 네, 간단히 말하면 그게 저예요.']
    ],
    v: [['in my early forties', '40대 초반인'], ['be in charge of', '~을 담당하다'], ['ultrasound machine', '초음파 기기'], ['be married to', '~와 결혼한 상태다'], ['hectic', '정신없이 바쁜'], ['live on coffee', '커피로 버티다(연명하다)'], ['rewarding', '보람 있는'], ['personality-wise', '성격 면에서 (명사+wise = ~면에서)'], ['value my alone time', '혼자만의 시간을 소중히 여기다'], ['unwind', '긴장을 풀다, 쉬다'], ['movie buff', '영화광'], ['in a nutshell', '간단히 말해서']]
  }]
},
{
  id: 'home', group: '서베이', icon: '🏠', title: '거주지 (아파트)',
  desc: '서베이: 개인 주택/아파트에 홀로 거주. 묘사 → 루틴 → 변화(비교)로 자주 콤보 출제.',
  items: [{
    t: '묘사', q: 'You indicated that you live in an apartment. Describe your home. What does it look like? How many rooms are there?',
    qk: '아파트에 산다고 하셨는데, 집을 묘사해 주세요. 어떻게 생겼고 방은 몇 개인가요?',
    tip: '묘사도 과거→현재 대조로 풀면 고급 답변이 됩니다. 친구의 반응(타인의 감정)까지 넣어 디테일을 높였어요.',
    p: [
      ['MP', "So I live in a three-bedroom apartment on the 12th floor with my family, and honestly, the best part is the living room window. It faces south, so I get tons of sunlight all day.", '저는 가족이랑 12층에 있는 방 세 개짜리 아파트에 살아요. 솔직히 제일 좋은 건 거실 창문이에요. 남향이라 하루 종일 햇빛이 엄청 들어와요.'],
      ['Past', "But I've got to say, it didn't always look this nice. When we first moved in, the place was kind of empty and gloomy. We'd just moved from a smaller place, so we barely had any furniture, and my friend who came over said it looked like a hotel room nobody stayed in.", '그런데 처음부터 이렇게 괜찮았던 건 아니에요. 처음 이사 왔을 때는 좀 휑하고 우중충했어요. 더 작은 집에서 옮겨 와서 가구도 거의 없었는데, 놀러 온 친구가 아무도 안 묵는 호텔방 같다고 했을 정도예요.'],
      ['Present', "These days, though, it's totally different. We've got a comfy gray sofa, a TV mounted on the wall, and a compact open kitchen. The boys share the biggest room, and I turned the smallest room into a home office slash workout room, which is my favorite spot now.", '그런데 요즘은 완전히 달라요. 편한 회색 소파, 벽걸이 TV, 아담한 오픈 키친이 있어요. 제일 큰 방은 두 아들이 같이 쓰고, 제일 작은 방은 홈오피스 겸 운동방으로 바꿨는데, 지금 제일 좋아하는 공간이에요.'],
      ['Conclusion', "It's not huge, but it's just the right size for the four of us. It's kind of our little sanctuary after a long day.", '크진 않지만 네 식구한테 딱 맞는 크기예요. 긴 하루 끝의 작은 안식처 같은 곳이죠.']
    ],
    v: [['face south', '남향이다'], ['tons of', '엄청 많은'], ["I've got to say", '솔직히 말하자면 (= I gotta say)'], ['gloomy', '우중충한, 어두운'], ['barely', '거의 ~않다'], ['come over', '(집에) 놀러 오다'], ['mounted on the wall', '벽에 설치된'], ['compact', '아담한, 작고 알찬'], ['slash', 'A 겸 B (A slash B)'], ['sanctuary', '안식처']]
  }, {
    t: '루틴', q: 'What do you usually do at home? Tell me about your routine at home on weekdays and on weekends.',
    qk: '집에서 주로 무엇을 하나요? 평일과 주말의 집에서의 루틴을 말해주세요.',
    tip: '루틴은 평일 vs 주말 대조가 기본 뼈대. 시간 순서 표현(first, then, after that)으로 흐름을 보여주세요.',
    p: [
      ['MP', "Well, my routine at home is like night and day on weekdays and weekends.", '음, 제 집에서의 루틴은 평일과 주말이 정말 극과 극이에요.'],
      ['A', "On weekdays, I'm always in a rush in the morning. I grab a quick coffee and get ready in like twenty minutes. When I get home, I'm worn out, but I have dinner with my family, help the boys with their homework, and then kick back on the sofa. My wife and I usually binge-watch a show before we call it a day.", '평일 아침엔 늘 바빠요. 커피 한 잔 대충 마시고 20분 만에 준비해요. 집에 오면 녹초지만 가족이랑 저녁을 먹고 아이들 숙제를 봐준 다음 소파에 늘어져요. 보통 잠들기 전에 아내랑 드라마를 몰아봐요.'],
      ['B', "Weekends are a whole different story, though. I don't set an alarm, unless I'm going for a ride, and I make a proper brunch for the family. Then we catch up on household chores, like doing the laundry and vacuuming. And in the evening, we sometimes have friends over for drinks.", '하지만 주말은 완전히 다른 얘기예요. 자전거 타러 나가는 날이 아니면 알람 없이 일어나서 가족들 먹을 브런치를 제대로 만들어요. 그다음 빨래나 청소기 돌리기 같은 밀린 집안일을 같이 해요. 그리고 저녁엔 가끔 친구 몇 명을 불러서 한잔해요.'],
      ['Conclusion', "So yeah, weekdays are about surviving, and weekends are about recharging.", '그러니까 평일은 버티는 날이고, 주말은 재충전하는 날이에요.']
    ],
    v: [['like night and day', '극과 극인, 완전히 다른'], ['in a rush', '서둘러, 바쁜'], ['kick back', '편히 쉬다'], ['binge-watch', '몰아서 보다'], ['call it a day', '하루를 마무리하다'], ['a whole different story', '완전히 다른 이야기'], ['set an alarm', '알람을 맞추다'], ['catch up on', '밀린 것을 하다'], ['household chores', '집안일'], ['have friends over', '친구를 집에 초대하다']]
  }, {
    t: '과거경험', q: 'Have you ever had any problems at home? Tell me about a problem you had at home and how you dealt with it.',
    qk: '집에서 문제가 있었던 적이 있나요? 어떤 문제였고 어떻게 해결했는지 말해주세요.',
    tip: 'Problem 유형 과거경험. MP에서 "무슨 일 + 언제"를 바로 말하고, 감정(당황→안도)과 아래층 이웃의 반응(타인의 감정)을 넣었어요.',
    p: [
      ['MP', "Oh, yeah. My washing machine flooded my bathroom, and this was just last winter. It was a total nightmare.", '아, 네. 세탁기 때문에 욕실이 물바다가 됐는데, 바로 지난겨울 일이에요. 완전 악몽이었죠.'],
      ['Body', "So I'd started a load of laundry and gone out to grab some groceries. When I came back, there was water all over the bathroom floor, and it was starting to leak into the hallway. I totally panicked. Then, to make things worse, my downstairs neighbor knocked on my door. She was pretty upset because water was dripping from her ceiling.", '빨래를 돌려놓고 장 보러 나갔었어요. 돌아왔더니 욕실 바닥이 온통 물이었고 복도로 새기 시작하고 있었어요. 완전 패닉이었죠. 설상가상으로 아래층 이웃이 문을 두드렸어요. 천장에서 물이 떨어진다고 꽤 화가 나 있었어요.'],
      ['Body', "I apologized like a hundred times, turned off the water valve, and called a repairman right away. It turned out the drain hose had come loose. He fixed it in ten minutes, and luckily, the damage downstairs wasn't serious.", '백 번은 사과하고, 수도 밸브를 잠그고, 바로 수리기사를 불렀어요. 알고 보니 배수 호스가 빠져 있었더라고요. 10분 만에 고쳤고, 다행히 아래층 피해도 심하지 않았어요.'],
      ['Conclusion', "Now I never leave the house while the washer is running. Lesson learned.", '이제는 세탁기 돌릴 때 절대 외출 안 해요. 교훈을 얻었죠.']
    ],
    v: [['a total nightmare', '완전 악몽'], ['a load of laundry', '빨래 한 번(분량)'], ['leak', '새다'], ['to make things worse', '설상가상으로'], ['drip', '(물이) 뚝뚝 떨어지다'], ['right away', '즉시'], ['it turned out (that)', '알고 보니 ~였다'], ['come loose', '헐거워지다, 빠지다'], ['lesson learned', '교훈을 얻었다']]
  }, {
    t: '비교', q: 'Tell me about any changes in your home since you first moved in. How is it different now from before?',
    qk: '처음 이사 온 이후로 집에 생긴 변화에 대해 말해주세요. 예전과 지금은 어떻게 다른가요?',
    tip: '비교 질문의 정석 구조 MP → Past → Present → Conclusion. 계기(재택근무)를 넣으면 논리적 흐름이 생겨요.',
    p: [
      ['MP', "The biggest change is that my apartment has become a workspace, not just a place to sleep. And I have to say, I'm really happy about it.", '가장 큰 변화는 제 집이 그냥 잠자는 곳이 아니라 일하는 공간이 됐다는 거예요. 정말이지 아주 만족해요.'],
      ['Past', "Back when I moved in three years ago, the wallpaper was this old yellowish color, and the kitchen cabinets were kind of falling apart. We were swamped with the boys, so we didn't really care.", '3년 전 이사 왔을 땐 벽지가 누런 옛날 색이었고 주방 수납장은 좀 망가져 가고 있었어요. 애들 키우느라 바빠서 별로 신경 안 썼죠.'],
      ['Present', "But then my company started letting us work from home twice a week, so I gave the place a makeover. With our landlord's okay, I repainted the walls white, replaced the lights with warm LEDs, and set up a proper desk in the smallest room. My mom visited last month and said she couldn't believe it was the same apartment.", '그런데 회사에서 주 2회 재택근무를 허용하면서 집을 싹 꾸몄어요. 집주인 허락을 받고 벽을 흰색으로 다시 칠하고, 조명을 따뜻한 LED로 바꾸고, 제일 작은 방에 제대로 된 책상을 들였어요. 지난달 엄마가 오셔서 같은 집이라고 믿기지 않는다고 하셨어요.'],
      ['Conclusion', "It cost me a fair amount of money, but it was totally worth it. Now I actually look forward to coming home.", '돈이 꽤 들었지만 충분히 그럴 가치가 있었어요. 이제는 집에 오는 게 기다려져요.']
    ],
    v: [['back when', '~했던 그때'], ['fall apart', '망가지다, 허물어지다'], ['work from home', '재택근무하다'], ['give ~ a makeover', '~을 새단장하다'], ['replace A with B', 'A를 B로 교체하다'], ['set up', '설치하다, 마련하다'], ['a fair amount of', '꽤 많은'], ['totally worth it', '완전히 그럴 가치가 있는'], ['look forward to ~ing', '~을 고대하다']]
  }, {
    t: '과거경험', q: 'Tell me about something you did recently to make your home better. What did you do, and how did it turn out?',
    qk: '최근에 집을 더 좋게 만들려고 한 일에 대해 말해주세요. 무엇을 했고, 결과는 어땠나요?',
    tip: '최근 경험 유형. 계기(아들들 방이 좁음) → 과정(밤늦게 이층침대 조립, 나사가 남음) → 결과(위층 쟁탈전, 가위바위보). 남은 나사 디테일이 웃음 포인트예요.',
    p: [
      ['MP', "Just last month, I put together a bunk bed for my two boys, and it was a much bigger job than I expected.", '바로 지난달에 두 아들을 위해 이층침대를 조립했는데, 생각보다 훨씬 큰일이었어요.'],
      ['Body', "My sons share a room, and with two beds, two desks, and a mountain of toys, there was barely any space to walk. So my wife suggested a bunk bed. We ordered one online, and it arrived in five huge boxes. I started after the boys went to bed, thinking it would take an hour. It took four. The instructions were just pictures, and at one point I built the whole ladder upside down.", '아들들이 방을 같이 쓰는데, 침대 두 개에 책상 두 개, 장난감이 산더미라 걸어 다닐 공간이 거의 없었어요. 그래서 아내가 이층침대를 제안했죠. 온라인으로 주문했더니 커다란 상자 다섯 개로 왔어요. 아이들이 잠든 뒤에 한 시간이면 되겠지 하고 시작했는데 네 시간이 걸렸어요. 설명서는 그림뿐이었고, 한번은 사다리를 통째로 거꾸로 조립하기도 했어요.'],
      ['Body', "When I finally finished at two in the morning, I had six screws left over. I still don't know where they were supposed to go. But I shook the bed as hard as I could, and it didn't move, so I decided it was fine.", '새벽 2시에 드디어 끝냈는데 나사가 여섯 개 남았어요. 어디에 들어가야 했는지 아직도 몰라요. 그래도 침대를 힘껏 흔들어 봤는데 꿈쩍도 안 해서 괜찮다고 결론 내렸어요.'],
      ['Conclusion', "The next morning, the boys were so excited that they fought over the top bunk. In the end, they agreed to switch every month after a game of rock-paper-scissors. Their room feels twice as big now, and honestly, I feel like a real dad.", '다음 날 아침 아이들은 너무 신나서 위층을 두고 싸웠어요. 결국 가위바위보를 하고 한 달씩 바꾸기로 합의했어요. 이제 방이 두 배는 넓어 보이고, 솔직히 진짜 아빠가 된 기분이에요.']
    ],
    v: [['put together', '조립하다'], ['bunk bed', '이층침대'], ['barely', '거의 ~않다'], ['a mountain of', '산더미 같은'], ['upside down', '거꾸로'], ['left over', '남은'], ['be supposed to', '~하기로 되어 있다'], ['fight over', '~을 두고 싸우다'], ['in the end', '결국'], ['switch', '바꾸다, 교대하다'], ['rock-paper-scissors', '가위바위보']]
  }]
},
{
  id: 'movie', group: '서베이', icon: '🎬', title: '영화보기',
  desc: '서베이: 여가 활동 – 영화보기. 좋아하는 장르/배우, 루틴, 최근 경험, 과거와 비교가 빈출.',
  items: [{
    t: '묘사', q: 'What kinds of movies do you like to watch? Who is your favorite actor or actress, and why?',
    qk: '어떤 종류의 영화를 좋아하나요? 좋아하는 배우는 누구이고 이유는 무엇인가요?',
    tip: 'MP를 "영화 좋아해요"(포괄적)가 아니라 "스릴러, 특히 반전"(구체적)으로. 대조: 배우의 상반된 연기 폭.',
    p: [
      ['MP', "I'm really into thrillers, especially the ones with a crazy plot twist at the end.", '저는 스릴러를 정말 좋아해요, 특히 마지막에 엄청난 반전이 있는 거요.'],
      ['Body', "I love that feeling when the movie keeps me on the edge of my seat for two hours. My wife, Seoyun, on the other hand, can't stand them. She always covers her eyes and asks me what happened, which kind of ruins the mood, but it's also pretty cute.", '두 시간 내내 손에 땀을 쥐게 하는 그 느낌이 너무 좋아요. 반면에 아내 서윤이는 스릴러를 못 견뎌해요. 항상 눈을 가리고 무슨 일 있었냐고 물어보는데, 분위기가 좀 깨지긴 해도 귀엽기도 해요.'],
      ['Body', "As for my favorite actor, it's definitely Song Kang-ho. He starred in Parasite, which won Best Picture at the Oscars. What I love about him is his range. One minute he's this goofy, ordinary dad, and the next minute he's genuinely terrifying. His acting is so natural that I forget he's acting.", '좋아하는 배우는 단연 송강호예요. 아카데미 작품상을 받은 기생충에 출연했죠. 제가 좋아하는 건 그의 연기 폭이에요. 한순간엔 어리숙한 평범한 아빠였다가, 다음 순간엔 진짜 무서운 사람이 돼요. 연기가 너무 자연스러워서 연기라는 걸 잊게 돼요.'],
      ['Conclusion', "So whenever a new movie of his comes out, I make sure to see it on opening weekend.", '그래서 그의 새 영화가 나오면 개봉 주말에 꼭 챙겨 봐요.']
    ],
    v: [['be into', '~에 빠져 있다, 좋아하다'], ['plot twist', '반전'], ['keep me on the edge of my seat', '손에 땀을 쥐게 하다'], ["can't stand", '견디지 못하다'], ['ruin the mood', '분위기를 깨다'], ['star in', '~에 주연하다'], ['range', '(연기의) 폭'], ['goofy', '어리숙한, 우스꽝스러운'], ['one minute ~, the next minute ~', '한순간 ~하다가 다음 순간 ~하다'], ['make sure to', '반드시 ~하다']]
  }, {
    t: '루틴', q: 'Tell me what you usually do when you go to the movies. What do you do before and after watching a movie?',
    qk: '영화를 보러 갈 때 주로 무엇을 하나요? 영화 보기 전과 후에 무엇을 하나요?',
    tip: '루틴은 Before → During → After 순서로. 끝에 "그 대화가 영화만큼 재밌다"처럼 감정 한 줄로 마무리.',
    p: [
      ['MP', "I go to the movies about twice a month, and I've got a pretty set routine.", '저는 한 달에 두 번 정도 영화를 보러 가는데, 꽤 정해진 루틴이 있어요.'],
      ['Body', "Before I go, I check the reviews online to make sure it's worth watching. Then I book tickets through an app, because popular movies sell out fast. I'm super picky about seats, so I always try to get one right in the middle.", '가기 전에 온라인 리뷰를 확인해서 볼 만한지 확인해요. 그다음 인기 영화는 금방 매진되니까 앱으로 예매해요. 좌석에 엄청 까다로워서 항상 정중앙 자리를 잡으려고 해요.'],
      ['Body', "On the day, I meet a friend about thirty minutes early, and we grab popcorn at the concession stand. Watching a movie without popcorn just doesn't feel right to me.", '당일엔 친구를 30분 일찍 만나서 매점에서 팝콘을 사요. 팝콘 없이 영화 보는 건 뭔가 허전하거든요.'],
      ['Conclusion', "And afterward, we always go for a drink and talk about the movie. Sometimes we get into a heated debate about the ending. To me, that part is just as fun as the movie itself.", '그리고 끝나면 항상 한잔하면서 영화 얘기를 해요. 가끔 결말 때문에 열띤 논쟁을 벌이기도 해요. 제겐 그 시간이 영화만큼 재밌어요.']
    ],
    v: [['a set routine', '정해진 루틴'], ['worth watching', '볼 만한'], ['sell out', '매진되다'], ['picky about', '~에 까다로운'], ['concession stand', '(극장) 매점'], ["doesn't feel right", '뭔가 허전하다/이상하다'], ['go for a drink', '한잔하러 가다'], ['get into a heated debate', '열띤 논쟁을 벌이다'], ['just as ~ as', '~만큼 ~한']]
  }, {
    t: '과거경험', q: 'Tell me about the most recent movie you saw. What was it about, who did you go with, and how did you feel about it?',
    qk: '최근에 본 영화에 대해 말해주세요. 무슨 내용이었고, 누구와 갔으며, 어땠나요?',
    tip: 'Recent 유형. 첫 문장에 "무엇 + 언제"를 바로. 기대 vs 실제(대조)와 친구의 반응을 넣었어요.',
    p: [
      ['MP', "The last movie I saw was a Korean thriller called Exhuma, and that was, like, two weeks ago. I went with my coworker, and it was way better than I expected.", '마지막으로 본 영화는 파묘라는 한국 스릴러인데, 한 2주 전이었어요. 회사 동료랑 갔는데 기대보다 훨씬 좋았어요.'],
      ['Body', "To be honest, I wasn't that excited at first. It's an occult movie about digging up an old grave, and I usually don't like scary stuff with ghosts. But my coworker kept saying it was a must-see, so I gave in.", '솔직히 처음엔 별로 안 끌렸어요. 오래된 묘를 파내는 오컬트 영화인데, 저는 원래 귀신 나오는 무서운 건 안 좋아하거든요. 그런데 동료가 꼭 봐야 한다고 계속 그래서 넘어갔죠.'],
      ['Body', "And wow, the atmosphere was intense from the very first scene. The acting was amazing, and there was this one scene that gave me goosebumps. The funny thing is, my coworker, who'd been bragging about how brave he was, actually screamed out loud. The whole row turned around and looked at us.", '그런데 와, 첫 장면부터 분위기가 강렬했어요. 연기도 대단했고, 소름 돋는 장면이 하나 있었어요. 웃긴 건, 자기는 겁 없다고 자랑하던 동료가 실제로 소리를 질렀다는 거예요. 그 줄 사람들이 전부 돌아봤어요.'],
      ['Conclusion', "So yeah, it ended up being one of my favorite movies this year. And I'm never letting him forget that scream.", '네, 결국 올해 최고의 영화 중 하나가 됐어요. 그리고 그 비명은 평생 놀려먹을 거예요.']
    ],
    v: [['way better than I expected', '기대보다 훨씬 좋은'], ['dig up', '파내다'], ['a must-see', '꼭 봐야 할 것'], ['give in', '(설득에) 넘어가다, 굴복하다'], ['intense', '강렬한'], ['give me goosebumps', '소름 돋게 하다'], ['brag about', '~을 자랑하다'], ['scream out loud', '크게 소리 지르다'], ['end up being', '결국 ~가 되다']]
  }, {
    t: '비교', q: 'How has the way people watch movies changed compared to the past? What are the differences?',
    qk: '사람들이 영화를 보는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: 'Past → Present 대조를 명확한 시간 표현(back in the day / these days)으로 표시하세요. 원인(OTT, 가격)까지 말하면 AL.',
    p: [
      ['MP', "I'd say the biggest change is that people don't really need to go to the theater anymore.", '가장 큰 변화는 사람들이 더 이상 굳이 극장에 갈 필요가 없어졌다는 거예요.'],
      ['Past', "Back in the day, if you wanted to see a new movie, the theater was pretty much your only option. If you missed it, you had to wait months for the DVD. So going to the movies was kind of a big deal. I remember my whole family dressing up to go see a movie on holidays.", '예전에는 새 영화를 보려면 극장이 거의 유일한 선택지였어요. 놓치면 DVD 나올 때까지 몇 달을 기다려야 했죠. 그래서 영화 보러 가는 건 꽤 큰 이벤트였어요. 명절에 온 가족이 차려입고 영화 보러 갔던 기억이 나요.'],
      ['Present', "These days, thanks to streaming services like Netflix, people can watch movies anytime, anywhere, even on the subway. On top of that, ticket prices have gone up a lot. So now people only go to the theater for big blockbusters that are worth seeing on a huge screen.", '요즘은 넷플릭스 같은 스트리밍 서비스 덕분에 언제 어디서나, 심지어 지하철에서도 영화를 볼 수 있어요. 게다가 티켓 가격도 많이 올랐어요. 그래서 이제는 큰 화면으로 볼 가치가 있는 블록버스터만 극장에서 봐요.'],
      ['Conclusion', "I still love the theater experience, but I have to admit, I've been going a lot less myself.", '저는 여전히 극장 경험을 좋아하지만, 저도 훨씬 덜 가게 된 건 인정할 수밖에 없네요.']
    ],
    v: [['back in the day', '예전에는'], ['pretty much', '거의'], ['a big deal', '큰일, 중요한 일'], ['dress up', '차려입다'], ['thanks to', '~덕분에'], ['anytime, anywhere', '언제 어디서나'], ['on top of that', '게다가'], ['go up', '오르다'], ['I have to admit', '인정할 수밖에 없다']]
  }, {
    t: '과거경험', q: 'Tell me about the first movie you saw in a theater. When was it, who were you with, and what do you remember about it?',
    qk: '극장에서 처음 본 영화에 대해 말해주세요. 언제, 누구와 봤고, 무엇이 기억나나요?',
    tip: '처음 경험 유형. 배경(아홉 살, 아빠와 시내 극장) → 그때 극장 풍경(지정석 없음, 통로에 선 사람들) → 클라이맥스(공룡 장면에서 아빠 팔 뒤에 숨음) → 지금 아들들과 연결. 옛날 극장 디테일이 비교 답변과도 이어져요.',
    p: [
      ['MP', "The first movie I ever saw in a theater was Jurassic Park, back in 1993. I was nine, and I went with my dad.", '극장에서 처음 본 영화는 1993년 쥬라기 공원이었어요. 아홉 살 때 아빠랑 갔어요.'],
      ['Body', "Back then, theaters were really different. We took the bus to a big old theater downtown, and there were no assigned seats. You just ran in and grabbed whatever seat you could find. It was packed like sardines, and some people were standing in the aisles. My dad bought me a bag of dried squid, which is still my favorite movie snack.", '그때는 극장이 정말 달랐어요. 버스를 타고 시내의 크고 오래된 극장에 갔는데 지정석이 없었어요. 그냥 뛰어 들어가서 찾을 수 있는 아무 자리나 잡는 거예요. 콩나물시루처럼 꽉 차서 통로에 서서 보는 사람들도 있었어요. 아빠가 마른 오징어를 한 봉지 사주셨는데, 지금도 제일 좋아하는 영화 간식이에요.'],
      ['Body', "When the T. rex showed up for the first time, the whole theater went silent. Then it roared, and I hid my face behind my dad's arm for the rest of the scene. I peeked through his fingers, though, because I didn't want to miss anything.", '티라노사우루스가 처음 나왔을 때 극장 전체가 조용해졌어요. 그러다 그게 포효하는데, 저는 그 장면 내내 아빠 팔 뒤에 얼굴을 숨겼어요. 그래도 하나도 놓치기 싫어서 아빠 손가락 사이로 몰래 봤어요.'],
      ['Conclusion', "That movie is the reason I fell in love with the big screen. And last year, I showed it to my sons at home, and my younger one hid behind my arm in the exact same scene. It felt like history repeating itself.", '그 영화 때문에 큰 화면에 빠지게 됐어요. 그리고 작년에 집에서 아들들한테 그 영화를 보여줬는데, 작은아들이 정확히 같은 장면에서 제 팔 뒤에 숨더라고요. 역사가 반복되는 느낌이었어요.']
    ],
    v: [['back then', '그 당시에는'], ['assigned seat', '지정석'], ['grab a seat', '자리를 잡다'], ['aisle', '통로'], ['dried squid', '마른 오징어'], ['show up', '나타나다'], ['go silent', '조용해지다'], ['roar', '포효하다'], ['peek', '몰래 보다, 엿보다'], ['fall in love with', '~에 푹 빠지다'], ['history repeating itself', '역사가 반복되는 것']]
  }]
},
{
  id: 'park', group: '서베이', icon: '🌳', title: '공원가기',
  desc: '서베이: 여가 활동 – 공원가기. 자주 가는 공원 묘사, 공원에서 하는 일, 기억에 남는 경험.',
  items: [{
    t: '묘사', q: 'Describe one of the parks you often go to. Where is it, and what does it look like?',
    qk: '자주 가는 공원 하나를 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '낮 vs 밤 대조로 장소 묘사를 입체적으로. 감각 묘사(색, 소리, 냄새)가 디테일 점수를 올립니다.',
    p: [
      ['MP', "The park I go to the most is Gwangnaru Han River Park, in Gangdong. It's only a ten-minute walk from my place, so I'm there almost every weekend.", '가장 자주 가는 공원은 강동에 있는 광나루 한강공원이에요. 집에서 걸어서 10분이라 거의 매주 주말에 가요.'],
      ['Body', "The park runs along the Han River, so you get this wide-open view of the water and the city skyline. There's a long biking path stretching for miles, and huge grassy areas where people set up tents and have picnics.", '공원이 한강을 따라 쭉 이어져 있어서 강과 도시 스카이라인이 탁 트이게 보여요. 몇 킬로미터씩 이어진 자전거 길이 있고, 사람들이 텐트 치고 피크닉하는 넓은 잔디밭이 있어요.'],
      ['Body', "During the day, it's pretty calm, just joggers and families. But in the evening, it's a completely different vibe. The sky turns orange and pink, the bridges light up, and people sit on mats eating fried chicken and listening to music. It's lively and relaxing at the same time.", '낮에는 조깅하는 사람이나 가족들뿐이라 꽤 조용해요. 그런데 저녁엔 분위기가 완전히 달라요. 하늘이 주황색, 분홍색으로 물들고 다리에 불이 켜지고, 사람들이 돗자리에 앉아 치킨 먹으며 음악을 들어요. 활기차면서도 편안해요.'],
      ['Conclusion', "So whenever I'm stressed out, I just grab a coffee and take a stroll there. It's my go-to spot for clearing my head.", '그래서 스트레스 받을 때마다 커피 한 잔 들고 거기서 산책해요. 머리 식히러 가는 저만의 단골 장소예요.']
    ],
    v: [['run along', '~을 따라 이어지다'], ['wide-open view', '탁 트인 전망'], ['stretch for miles', '길게 뻗어 있다'], ['set up a tent', '텐트를 치다'], ['vibe', '분위기'], ['light up', '불이 켜지다, 환해지다'], ['take a stroll', '산책하다'], ['go-to spot', '단골 장소'], ['clear my head', '머리를 식히다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at a park. Give me some background, then tell me what happened.',
    qk: '공원에서 있었던 기억에 남는 경험을 말해주세요. 배경을 먼저 말하고 무슨 일이 있었는지 알려주세요.',
    tip: 'Memorable 유형. MP에 "언제 + 무슨 일 + 한 줄 감정"을 다 넣고, Body에서 기대→반전(비)→반전(웃음)의 대조로 스토리를 만드세요.',
    p: [
      ['MP', "Alright, so this was last spring, during cherry blossom season. My friends and I had a picnic at the park, and it turned into a total disaster, but in the best way.", '좋아요, 이건 작년 봄 벚꽃 시즌이었어요. 친구들이랑 공원에서 피크닉을 했는데 완전 엉망이 됐어요, 근데 좋은 쪽으로요.'],
      ['Body', "We'd spent the whole morning making sandwiches and kimbap. When we got there, the cherry blossoms were in full bloom, and it was absolutely gorgeous. We found a perfect spot under a big tree and laid out our mat.", '아침 내내 샌드위치랑 김밥을 쌌어요. 도착했을 때 벚꽃이 만개해서 정말 아름다웠어요. 큰 나무 아래 완벽한 자리를 찾아서 돗자리를 깔았죠.'],
      ['Body', "But right as we were about to eat, the sky got dark, and it started pouring. The forecast said sunny all day! We tried to cover the food with our jackets, but we were soaked within seconds. One of my friends, who'd spent an hour on her hair, was so mad she couldn't even speak.", '그런데 막 먹으려는 순간 하늘이 어두워지더니 비가 쏟아졌어요. 일기예보는 하루 종일 맑다고 했는데요! 재킷으로 음식을 덮었지만 몇 초 만에 흠뻑 젖었어요. 머리 하는 데 한 시간 쓴 친구는 너무 화가 나서 말도 못 했어요.'],
      ['Conclusion', "We ended up eating soggy sandwiches under a convenience store roof, and we couldn't stop laughing. Looking back, it's one of my favorite memories.", '결국 편의점 처마 밑에서 눅눅한 샌드위치를 먹었는데, 웃음이 멈추질 않았어요. 돌이켜보면 가장 좋아하는 추억 중 하나예요.']
    ],
    v: [['turn into', '~로 변하다'], ['in full bloom', '(꽃이) 만개한'], ['gorgeous', '아주 아름다운'], ['lay out', '펼치다'], ['be about to', '막 ~하려던 참이다'], ['pour', '(비가) 쏟아지다'], ['soaked', '흠뻑 젖은'], ['end up ~ing', '결국 ~하게 되다'], ['soggy', '눅눅한'], ['looking back', '돌이켜보면']]
  }, {
    t: '루틴', q: 'What do you usually do when you go to the park? When do you go, and who do you go with?',
    qk: '공원에 가면 보통 무엇을 하나요? 언제, 누구와 가나요?',
    tip: '루틴 유형. 평일 저녁(혼자) vs 주말(가족)로 나눠 말하면 구조가 깔끔해요. 치킨 배달, 돗자리 같은 한강공원 디테일이 점수를 올려요.',
    p: [
      ['MP', "I go to the Han River park so often that it's basically my second living room. What I do there depends on whether it's a weekday or the weekend.", '한강공원에 너무 자주 가서 거의 제 두 번째 거실이에요. 거기서 뭘 하는지는 평일이냐 주말이냐에 따라 달라요.'],
      ['Body', "Once or twice a week, on a weekday evening, I go alone after dinner. I put in my earbuds and walk along the river for about forty minutes. Then I sit on the steps by the water and just watch the city lights for a while. It's my way of switching off from work. If it's really hot, I grab an ice cream from the convenience store on the way back.", '일주일에 한두 번은 평일 저녁에 밥 먹고 혼자 가요. 이어폰 끼고 강을 따라 40분쯤 걸어요. 그리고 물가 계단에 앉아서 한동안 도시 불빛을 그냥 바라봐요. 그게 일에서 스위치를 끄는 제 방법이에요. 정말 더우면 돌아오는 길에 편의점에서 아이스크림을 하나 사요.'],
      ['Body', "On weekends, it's a family thing. Seoyun and I bring a big mat, a portable speaker, and a soccer ball for the boys, and we stake out a spot on the grass around five. While the boys run around kicking the ball, we order fried chicken. The delivery guy calls, and you just walk to a pickup zone near the parking lot. We eat, talk, and stay until the sun goes down.", '주말엔 가족 나들이예요. 서윤이랑 큰 돗자리, 휴대용 스피커, 아이들 축구공을 챙겨서 5시쯤 잔디밭에 자리를 잡아요. 아들들이 공을 차며 뛰어다니는 동안 치킨을 시켜요. 배달 기사님이 전화하면 주차장 근처 배달존으로 걸어가면 돼요. 먹고 수다 떨다가 해 질 때까지 있어요.'],
      ['Conclusion', "So whether I'm alone or with my family, the park is where I recharge. I seriously don't know how people survive in cities without a river.", '그래서 혼자든 가족이랑이든 공원은 제가 재충전하는 곳이에요. 강 없는 도시에서 사람들이 어떻게 사는지 정말 모르겠어요.']
    ],
    v: [['depend on', '~에 따라 다르다'], ['earbuds', '이어폰'], ['for a while', '한동안'], ['switch off', '스위치를 끄다, 긴장을 풀다'], ['on the way back', '돌아오는 길에'], ['a family thing', '가족 행사, 가족끼리 하는 일'], ['stake out a spot', '자리를 잡다'], ['pickup zone', '배달존, 수령 장소'], ['the sun goes down', '해가 지다'], ['recharge', '재충전하다']]
  }, {
    t: '비교', q: 'How have parks in your country changed compared to the past? What are the differences?',
    qk: '당신 나라의 공원은 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. Past(동네 놀이터·운동기구, 공원이 드묾) → Present(한강공원, 반려견 놀이터, 야시장) → 단점(쓰레기·주말 인파)으로 균형.',
    p: [
      ['MP', "Parks in Seoul have gone from simple places to sit down into full-on entertainment spaces.", '서울의 공원은 그냥 앉아 쉬는 곳에서 완전한 놀이 공간으로 바뀌었어요.'],
      ['Past', "When I was a kid, the parks in my neighborhood were pretty basic. There was a small playground with a slide, some benches, and those outdoor exercise machines that only older people used. The Han River area wasn't that nice either. My dad says it was mostly concrete, and people didn't really go there to hang out.", '어렸을 때 동네 공원은 꽤 단순했어요. 미끄럼틀 있는 작은 놀이터, 벤치 몇 개, 그리고 어르신들만 쓰던 야외 운동기구가 있었어요. 한강 주변도 별로 좋지 않았어요. 아빠 말로는 거의 콘크리트뿐이라 사람들이 놀러 가는 곳이 아니었대요.'],
      ['Present', "Now the Han River parks are packed with things to do. There are bike rentals, swimming pools in summer, dog parks, and even night markets with food trucks on weekends. You can borrow a tent for free in some areas. There are also lots of small, pretty parks built on old railway lines, like the Gyeongui Line Forest Park. The downside is that on nice weekends, it's so crowded that finding a spot is a battle, and people leave a lot of trash behind.", '지금 한강공원엔 할 게 넘쳐요. 자전거 대여, 여름엔 수영장, 반려견 놀이터, 주말엔 푸드트럭 야시장까지 있어요. 어떤 구역에선 그늘막 텐트도 칠 수 있어요. 경의선 숲길처럼 옛 철길 위에 만든 작고 예쁜 공원도 많아요. 단점은 날씨 좋은 주말엔 너무 붐벼서 자리 잡기가 전쟁이고, 사람들이 쓰레기를 많이 두고 간다는 거예요.'],
      ['Conclusion', "All in all, I think it's one of the best changes in Seoul. Parks used to be for kids and the elderly, but now they're for everyone.", '전반적으로 서울에서 가장 좋은 변화 중 하나라고 생각해요. 공원은 예전엔 아이들과 어르신들 거였는데, 이젠 모두의 공간이에요.']
    ],
    v: [['full-on', '완전한, 본격적인'], ['basic', '기본적인, 단순한'], ['slide', '미끄럼틀'], ['outdoor exercise machine', '야외 운동기구'], ['hang out', '놀다, 시간을 보내다'], ['be packed with', '~로 가득하다'], ['night market', '야시장'], ['railway line', '철길'], ['a battle', '전쟁(같은 일)'], ['leave ~ behind', '~을 두고 가다']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you went to a park. What did you do there, and who were you with?',
    qk: '최근에 공원에 간 일에 대해 말해주세요. 거기서 무엇을 했고 누구와 함께였나요?',
    tip: '최근 경험 유형. 배경(지난 일요일, 연날리기) → 문제(연이 나무에 걸림) → 해결(낯선 할아버지의 낚싯대) → 결론. 루틴 답변의 주말 가족 나들이와 이어지게 했어요.',
    p: [
      ['MP', "The last time I went to the park was just last Sunday. I took my two boys to Gwangnaru Han River Park to fly a kite for the first time.", '최근에 공원에 간 건 바로 지난 일요일이었어요. 두 아들을 데리고 광나루 한강공원에 처음으로 연을 날리러 갔어요.'],
      ['Body', "My older son had made a kite at school, and he was dying to try it. It was a perfect day for it, sunny and really windy. It took us a few tries, but once the kite got up in the air, the boys were screaming with excitement. For about ten minutes, it was the best afternoon ever.", '큰아들이 학교에서 연을 만들어 와서 너무 날려보고 싶어 했어요. 날씨가 맑고 바람도 세서 딱 좋은 날이었어요. 몇 번 실패했지만 연이 한번 하늘로 올라가니까 아이들이 신나서 소리를 질렀어요. 한 10분 동안은 최고의 오후였죠.'],
      ['Body', "Then a strong wind pushed the kite straight into a tall tree, and it got stuck. My younger son started crying, and I was jumping like an idiot trying to reach the string. Then an old man who was fishing nearby walked over with his long fishing rod and pulled the kite down in about five seconds.", '그런데 강한 바람이 연을 큰 나무 쪽으로 곧장 밀어붙이더니 걸려버렸어요. 작은아들은 울기 시작했고, 저는 줄에 닿으려고 바보처럼 펄쩍펄쩍 뛰었어요. 그때 근처에서 낚시하시던 할아버지가 긴 낚싯대를 들고 오시더니 5초 만에 연을 끌어내려 주셨어요.'],
      ['Conclusion', "The boys thanked him about twenty times, and we bought him a coffee. Now, every time we go to the park, they look for the fishing grandpa.", '아이들은 할아버지께 스무 번은 고맙다고 했고, 저희는 커피를 한 잔 사드렸어요. 이제 공원에 갈 때마다 아이들은 낚시 할아버지를 찾아요.']
    ],
    v: [['fly a kite', '연을 날리다'], ['be dying to', '~하고 싶어 죽겠다'], ['take a few tries', '몇 번 시도하다'], ['up in the air', '공중에'], ['scream with excitement', '신나서 소리 지르다'], ['get stuck', '걸리다, 꼼짝 못 하게 되다'], ['like an idiot', '바보처럼'], ['reach', '~에 닿다'], ['fishing rod', '낚싯대'], ['pull ~ down', '~을 끌어내리다']]
  }]
},
{
  id: 'cafe', group: '서베이', icon: '☕', title: '카페가기',
  desc: '서베이: 여가 활동 – 카페/커피전문점 가기. 좋아하는 카페 묘사, 카페 문화의 변화(비교).',
  items: [{
    t: '묘사', q: 'Describe your favorite café. What does it look like, and why do you like it?',
    qk: '좋아하는 카페를 묘사해 주세요. 어떻게 생겼고 왜 좋아하나요?',
    tip: '"겉보기엔 별로지만 안에 들어가면"처럼 묘사 안에서도 대조를 넣으세요. 사장님과의 관계(사람)가 들어가면 생생해져요.',
    p: [
      ['MP', "My favorite café is a real hidden gem, a tiny coffee shop tucked away in an alley near my office. It's called Slow Morning, and I've been going there for about two years.", '제가 제일 좋아하는 카페는 진짜 숨은 명소인데, 회사 근처 골목에 숨어 있는 작은 커피숍이에요. 이름이 슬로우 모닝인데, 2년째 다니고 있어요.'],
      ['Body', "From the outside, it doesn't look like much. But once you step inside, it's super cozy. It's got wooden floors, warm lighting, and plants hanging from the ceiling. There are only about eight tables, so it never gets too noisy, and they play soft jazz that really sets the mood.", '밖에서 보면 별거 없어 보여요. 그런데 안에 들어가면 정말 아늑해요. 나무 바닥, 따뜻한 조명, 천장에 매달린 식물들이 있어요. 테이블이 여덟 개 정도라 절대 시끄럽지 않고, 잔잔한 재즈가 분위기를 살려줘요.'],
      ['Body', "But the main reason I love it is the coffee. The owner roasts the beans himself, and his hand-drip coffee is out of this world. And he remembers my usual order, so I feel like a regular at a neighborhood spot.", '하지만 제일 좋아하는 이유는 커피예요. 사장님이 직접 원두를 볶는데 핸드드립이 정말 끝내줘요. 그리고 제 단골 메뉴를 기억하셔서 동네 단골이 된 기분이에요.'],
      ['Conclusion', "I usually go there on Saturday afternoons with a book. It's the perfect place to recharge.", '주로 토요일 오후에 책 한 권 들고 가요. 재충전하기 완벽한 곳이에요.']
    ],
    v: [['tucked away', '구석에 숨어 있는'], ["doesn't look like much", '별거 없어 보이다'], ['step inside', '안으로 들어가다'], ['cozy', '아늑한'], ['set the mood', '분위기를 조성하다'], ['out of this world', '기가 막히게 좋은'], ['usual order', '늘 시키는 메뉴'], ['regular', '단골손님'], ['recharge', '재충전하다']]
  }, {
    t: '비교', q: 'How have cafés in your country changed over the years? Compare cafés in the past with cafés today.',
    qk: '당신 나라의 카페는 수년간 어떻게 변했나요? 과거와 현재의 카페를 비교해주세요.',
    tip: 'Past/Present 각각에 "용도·분위기·사람들의 행동"을 대응시키면 비교가 선명해져요. 한국 고유 개념(카공족)은 짧게 풀어서 설명.',
    p: [
      ['MP', "Cafés in Korea have gone from simple coffee shops to kind of cultural spaces.", '한국의 카페는 단순한 커피숍에서 일종의 문화 공간으로 바뀌었어요.'],
      ['Past', "About fifteen years ago, cafés were mostly just places to grab a coffee or meet friends for a quick chat. There weren't that many of them, and coffee was seen as a bit of a luxury. My parents still think paying five dollars for coffee is crazy.", '15년 전쯤엔 카페가 주로 커피 한 잔 사거나 친구랑 잠깐 수다 떠는 곳이었어요. 그렇게 많지도 않았고, 커피는 약간 사치품처럼 여겨졌어요. 저희 부모님은 아직도 커피에 5천 원 쓰는 게 말도 안 된다고 생각하세요.'],
      ['Present', "Nowadays, there's a café on literally every corner, and people use them for everything. Students study there for hours, and office workers have meetings or work remotely there. We even have a word, cagongjok, for people who study at cafés. And a lot of new cafés focus on unique interiors so people can post photos on Instagram.", '요즘은 말 그대로 모퉁이마다 카페가 있고, 사람들은 온갖 용도로 써요. 학생들은 몇 시간씩 공부하고, 직장인들은 회의를 하거나 원격 근무를 해요. 카페에서 공부하는 사람들을 부르는 카공족이라는 말도 있어요. 그리고 많은 새 카페들이 인스타그램에 사진 올리기 좋게 독특한 인테리어에 집중해요.'],
      ['Conclusion', "So these days, it's less about the coffee and more about the experience.", '그래서 요즘은 커피 자체보다 경험이 더 중요해졌어요.']
    ],
    v: [['go from A to B', 'A에서 B로 바뀌다'], ['grab a coffee', '커피 한 잔 하다'], ['be seen as', '~로 여겨지다'], ['a bit of a luxury', '약간의 사치'], ['literally', '말 그대로'], ['on every corner', '모퉁이마다, 어디에나'], ['work remotely', '원격 근무하다'], ['less about A and more about B', 'A보다는 B가 중요한']]
  }, {
    t: '루틴', q: 'How often do you go to cafés? What do you usually do there, and what do you usually order?',
    qk: '카페에 얼마나 자주 가나요? 거기서 보통 무엇을 하고 무엇을 주문하나요?',
    tip: '루틴 유형. 평일(출근 전 테이크아웃) → 점심 후(동료와) → 주말(혼자 독서·업무)로 시간대별 정리. "얼죽아" 같은 한국 문화 한 줄이 재밌어요.',
    p: [
      ['MP', "I go to a café at least once a day, sometimes twice. For me, it's less about the coffee and more about the routine.", '저는 카페에 최소 하루 한 번, 가끔은 두 번 가요. 저한텐 커피 자체보다 루틴이 더 중요해요.'],
      ['Body', "On weekdays, I grab an iced Americano on my way to the office. Even in January, it has to be iced. In Korea, there's actually a joke that says, 'Iced Americano, even if I freeze to death.' After lunch, my coworkers and I usually go to a café near the office, and whoever loses rock-paper-scissors pays for everyone. I've lost way too many times this year.", '평일엔 출근길에 아이스 아메리카노를 사요. 1월에도 아이스여야 해요. 한국엔 실제로 "얼어 죽어도 아이스 아메리카노"라는 농담이 있어요. 점심 먹고 나면 보통 동료들이랑 회사 근처 카페에 가는데, 가위바위보에서 진 사람이 다 사요. 저는 올해 너무 많이 졌어요.'],
      ['Body', "On Saturday afternoons, I go to my favorite café, Slow Morning, by myself. I usually order a hand-drip coffee and a slice of cake, sit by the window, and read or plan my week for about two hours. Sometimes I bring my laptop and work on side projects. The owner knows my order, so I don't even have to say it anymore.", '토요일 오후엔 제일 좋아하는 카페인 슬로우 모닝에 혼자 가요. 보통 핸드드립 커피랑 케이크 한 조각을 시키고 창가에 앉아 두 시간쯤 책을 읽거나 한 주 계획을 세워요. 가끔 노트북을 가져가서 개인 프로젝트를 하기도 해요. 사장님이 제 주문을 알아서 이젠 말할 필요도 없어요.'],
      ['Conclusion', "I know I probably spend too much money on coffee. But those quiet hours at the café keep me going, so I think it's worth it.", '커피에 돈을 너무 많이 쓴다는 건 알아요. 그래도 카페에서의 조용한 시간이 저를 버티게 해주니까 그만한 가치가 있다고 생각해요.']
    ],
    v: [['less about A and more about B', 'A보다는 B가 중요한'], ['on my way to', '~로 가는 길에'], ['freeze to death', '얼어 죽다'], ['rock-paper-scissors', '가위바위보'], ['pay for everyone', '다 같이 계산하다(쏘다)'], ['way too many', '너무나 많은'], ['hand-drip coffee', '핸드드립 커피'], ['side project', '개인 프로젝트'], ['keep someone going', '~를 버티게 하다'], ["it's worth it", '그만한 가치가 있다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at a café. What happened?',
    qk: '카페에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 발표 직전 카페에서 슬라이드 점검(배경) → 팔꿈치로 라테를 쏟음(사건·패닉) → 옆 테이블 낯선 사람의 도움(타인) → 따뜻한 결말. 감정 단어를 장면마다 넣어요.',
    p: [
      ['MP', "My most memorable café experience was the day I spilled a whole latte on my laptop, an hour before a big presentation.", '제일 기억에 남는 카페 경험은 중요한 발표 한 시간 전에 노트북에 라테 한 잔을 통째로 쏟은 날이에요.'],
      ['Body', "I was working at a café near my office, going over my slides one last time. I reached for my phone, and my elbow knocked over my cup. The latte poured right onto the keyboard, and the screen went black. I just froze. All my slides were on that laptop, and I hadn't saved them to the cloud.", '회사 근처 카페에서 마지막으로 슬라이드를 점검하고 있었어요. 폰을 집으려다 팔꿈치로 컵을 쳤어요. 라테가 키보드 위로 쏟아졌고 화면이 꺼졌어요. 그냥 얼어버렸어요. 슬라이드가 전부 그 노트북에 있었는데 클라우드에 저장을 안 해놨거든요.'],
      ['Body', "As luck would have it, a guy at the next table jumped up, grabbed a pile of napkins, and told me to turn the laptop upside down right away. It turned out he repaired computers for a living. He took the battery out, dried everything with a hair dryer from the café's restroom, and twenty minutes later, it turned back on. I almost hugged him.", '운 좋게도 옆 테이블 남자분이 벌떡 일어나서 냅킨을 한 움큼 집더니 노트북을 당장 뒤집으라고 했어요. 알고 보니 컴퓨터 수리가 직업인 분이었어요. 배터리를 빼고 카페 화장실 드라이기로 전부 말려주셨는데, 20분 뒤에 다시 켜졌어요. 거의 껴안을 뻔했어요.'],
      ['Conclusion', "I made it to the presentation just in time. I wanted to pay him back, but he only let me buy him a coffee. Now I save everything to the cloud, and I never put drinks next to my laptop.", '발표에 딱 맞춰 도착했어요. 보답하고 싶었는데 커피 한 잔만 사게 해주셨어요. 지금은 모든 걸 클라우드에 저장하고, 노트북 옆엔 절대 음료를 두지 않아요.']
    ],
    v: [['spill', '쏟다'], ['go over', '점검하다, 검토하다'], ['reach for', '~을 집으려고 손을 뻗다'], ['knock over', '쳐서 넘어뜨리다'], ['freeze', '얼어붙다'], ['jump up', '벌떡 일어나다'], ['upside down', '거꾸로'], ['for a living', '생계로, 직업으로'], ['just in time', '딱 맞춰'], ['pay ~ back', '~에게 보답하다']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you went to a café. Where did you go, who were you with, and what did you do?',
    qk: '최근에 카페에 간 일에 대해 말해주세요. 어디에, 누구와 가서 무엇을 했나요?',
    tip: '최근 경험 유형. 배경(아이들이 할머니 댁에 간 토요일, 아내와 데이트) → 카페 묘사(한옥 카페) → 대화 내용 → 깨달음. 혼자 가는 회사 근처 카페(묘사 답변)와 대비돼요.',
    p: [
      ['MP', "The last time I went to a café was two weeks ago, and it was actually a little date with my wife, which doesn't happen very often these days.", '최근에 카페에 간 건 2주 전인데, 사실 아내와의 작은 데이트였어요. 요즘은 그런 일이 자주 없거든요.'],
      ['Body', "My parents offered to take the boys for a Saturday afternoon, so Seoyun and I suddenly had three free hours. We didn't know what to do with ourselves. In the end, we went to a café in an old hanok, a traditional Korean house, near Anguk Station. It had a small courtyard with a tree in the middle, and we sat on the wooden floor with our shoes off.", '부모님이 토요일 오후에 아이들을 봐주시겠다고 해서, 서윤이랑 갑자기 세 시간이 생겼어요. 뭘 해야 할지 모르겠더라고요. 결국 안국역 근처에 있는 오래된 한옥 카페에 갔어요. 가운데 나무가 한 그루 있는 작은 마당이 있었고, 신발을 벗고 나무 마루에 앉았어요.'],
      ['Body', "I ordered a hot latte, and she got a citron tea. At first, we just talked about the boys, their school and their homework, out of habit. But after a while, we started talking about other things, like where we want to travel when the kids are older. It felt like we were dating again.", '저는 따뜻한 라테를, 아내는 유자차를 시켰어요. 처음엔 습관처럼 아이들 학교며 숙제 얘기만 했어요. 그런데 좀 지나니까 아이들이 크면 어디로 여행 가고 싶은지 같은 다른 얘기도 하게 됐어요. 다시 연애하는 기분이었어요.'],
      ['Conclusion', "It was just coffee, but it totally made my day, and it reminded me that we need time for just the two of us. Now we're trying to do it once a month, and my parents are happy to help.", '그냥 커피 한 잔이었지만 그날 하루가 정말 행복했고, 둘만의 시간이 필요하다는 걸 깨닫게 해줬어요. 이제 한 달에 한 번은 그러려고 하고, 부모님도 기꺼이 도와주세요.']
    ],
    v: [['offer to', '~하겠다고 제안하다'], ['know what to do with oneself', '무엇을 할지 알다'], ['courtyard', '안마당'], ["with one's shoes off", '신발을 벗고'], ['citron tea', '유자차'], ['out of habit', '습관적으로'], ['after a while', '잠시 후에'], ['date', '데이트하다, 사귀다'], ['remind A that', 'A에게 ~을 상기시키다'], ['just the two of us', '우리 둘만']]
  }]
},
{
  id: 'music', group: '서베이', icon: '🎧', title: '음악감상',
  desc: '서베이: 취미 – 음악 감상하기. 좋아하는 장르/가수, 듣는 시간·장소, 음악에 관심 갖게 된 계기.',
  items: [{
    t: '묘사', q: 'What kind of music do you like? Who are your favorite singers or musicians?',
    qk: '어떤 종류의 음악을 좋아하나요? 좋아하는 가수나 뮤지션은 누구인가요?',
    tip: '장르 대조(R&B의 부드러움 vs 인디의 날것)로 취향을 구체화. 마지막에 "내 인생의 사운드트랙"처럼 감정 한 줄.',
    p: [
      ['MP', "I listen to pretty much everything depending on my mood, but I'm mostly into R&B and indie music.", '기분에 따라 거의 다 듣지만, 주로 R&B와 인디 음악을 좋아해요.'],
      ['Body', "R&B is smooth and emotional, so when I listen to it, all my stress just melts away. Indie music is the opposite. It has this raw, honest feel that you don't usually find in mainstream pop.", 'R&B는 부드럽고 감성적이라 들으면 스트레스가 싹 녹아요. 인디는 그 반대예요. 주류 팝에선 잘 느낄 수 없는 날것의, 솔직한 느낌이 있어요.'],
      ['Body', "My all-time favorite singer is IU. She writes a lot of her own lyrics, and they're so relatable. She sings about growing up, loneliness, and love in a really honest way. My wife actually thinks her songs are too sad, but to me, that's exactly what makes them comforting.", '제 인생 가수는 아이유예요. 가사를 직접 많이 쓰는데 정말 공감돼요. 성장, 외로움, 사랑에 대해 정말 솔직하게 노래하거든요. 사실 아내는 노래가 너무 슬프다고 하는데, 저한테는 바로 그 점이 위로가 돼요.'],
      ['Conclusion', "I've been a fan since her debut, back in my twenties, so her music is kind of the soundtrack of my life.", '데뷔 때부터, 그러니까 20대 때부터 팬이라서 그녀의 음악은 제 인생의 사운드트랙 같아요.']
    ],
    v: [['depending on my mood', '기분에 따라'], ['melt away', '(스트레스 등이) 녹아 없어지다'], ['raw', '날것의, 꾸밈없는'], ['mainstream', '주류의'], ['all-time favorite', '인생 최애'], ['relatable', '공감되는'], ['comforting', '위로가 되는'], ['soundtrack of my life', '내 인생의 배경음악']]
  }, {
    t: '루틴', q: 'When and where do you usually listen to music? What device do you use?',
    qk: '주로 언제, 어디서 음악을 듣나요? 어떤 기기를 사용하나요?',
    tip: '아침→출근→업무→밤 시간 순서 + 상황별로 다른 음악(대조). 기기명은 구체적으로.',
    p: [
      ['MP', "No joke, I listen to music pretty much all day. It's a huge part of my routine.", '농담 아니고 저는 거의 하루 종일 음악을 들어요. 일상의 큰 부분이에요.'],
      ['Body', "In the morning, I put on some upbeat music while I'm getting ready. It really gets me in a good mood. Then on my way to work, I always have my wireless earbuds in. My commute is about forty minutes by subway, and music makes the ride go by a lot faster. I've got a bunch of playlists for different moods, like Morning Boost and Rainy Day.", '아침엔 준비하면서 신나는 음악을 틀어요. 기분이 정말 좋아지거든요. 출근길엔 항상 무선 이어폰을 껴요. 지하철로 40분 정도 걸리는데 음악 덕분에 훨씬 빨리 가요. 기분별 플레이리스트가 여러 개 있는데, Morning Boost, Rainy Day 같은 거요.'],
      ['Body', "At work, it's a different story. I listen to calm instrumental music because lyrics distract me. It helps me tune out the office noise. And at night, I connect my phone to a Bluetooth speaker and play some chill R&B before bed.", '회사에선 얘기가 달라요. 가사가 있으면 집중이 안 돼서 잔잔한 연주곡을 들어요. 사무실 소음을 차단하는 데 도움이 돼요. 그리고 밤엔 휴대폰을 블루투스 스피커에 연결해서 자기 전에 잔잔한 R&B를 틀어요.'],
      ['Conclusion', "So yeah, I can't imagine a day without music. It's like my constant companion.", '네, 음악 없는 하루는 상상할 수 없어요. 늘 함께하는 친구 같아요.']
    ],
    v: [['put on', '(음악을) 틀다'], ['upbeat', '신나는, 경쾌한'], ['get me in a good mood', '기분 좋게 만들다'], ['commute', '통근(길)'], ['go by (a lot) faster', '(시간이) 훨씬 빨리 가다'], ['a bunch of', '여러 개의'], ['distract', '주의를 산만하게 하다'], ['tune out', '무시하다, 차단하다'], ['constant companion', '늘 함께하는 친구']]
  }, {
    t: '과거경험', q: 'How did you first get interested in music? Was there a person or event that got you interested? Tell me in detail.',
    qk: '처음 어떻게 음악에 관심을 갖게 되었나요? 계기가 된 사람이나 사건이 있었나요? 자세히 말해주세요.',
    tip: 'First experience 유형. MP 첫 문장 = 토픽(계기 인물) + 언제. 타인(사촌 형)의 감정과 나의 감정을 함께 넣었어요.',
    p: [
      ['MP', "When I was in middle school, my older cousin, Taeho, got me into music. He lived with us for a few years while he went to college in Seoul.", '중학생 때 사촌 형 태호가 저를 음악에 빠지게 했어요. 서울에서 대학 다니는 몇 년 동안 우리 집에서 같이 살았거든요.'],
      ['Body', "Back then, he shared a room with my brother and me, and he used to play CDs all the time. At first, it drove me up the wall because I just wanted to sleep. But after a while, I caught myself humming along to his songs. That's how I discovered a lot of artists I still love today.", '그때 형이 저랑 동생 방을 같이 썼는데, 맨날 CD를 틀었어요. 처음엔 자고 싶어서 미칠 것 같았어요. 그런데 얼마 지나니까 제가 그 노래들을 흥얼거리고 있더라고요. 그렇게 지금도 좋아하는 아티스트들을 많이 알게 됐어요.'],
      ['Body', "Then for my fifteenth birthday, he gave me his old MP3 player full of his favorite songs. He said, 'Now you can stop stealing my music.' I was so touched. I carried that thing everywhere.", '그러다 열다섯 살 생일에 형이 자기 최애곡으로 꽉 찬 오래된 MP3를 줬어요. "이제 내 음악 훔쳐 듣지 마"라고 하면서요. 정말 감동받았어요. 그걸 어디든 들고 다녔죠.'],
      ['Conclusion', "So I really owe my love of music to him. Whenever I hear those old songs, it takes me right back to that little room.", '그래서 제가 음악을 사랑하게 된 건 정말 형 덕분이에요. 그 옛날 노래들을 들으면 그 작은 방으로 바로 돌아가는 기분이에요.']
    ],
    v: [['get ~ into', '~를 ...에 빠지게 하다'], ['used to', '~하곤 했다'], ['drive me up the wall', '미치게 하다, 돌게 만들다'], ['catch myself ~ing', '나도 모르게 ~하고 있다'], ['hum along', '따라 흥얼거리다'], ['touched', '감동받은'], ['owe A to B', 'A는 B 덕분이다'], ['take me right back to', '~로 바로 돌아가게 하다']]
  }, {
    t: '비교', q: 'How has the way people listen to music changed compared to the past?',
    qk: '사람들이 음악을 듣는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. 사촌 형의 CD·MP3(기존 설정과 연결) → 스트리밍·알고리즘 추천 → 잃어버린 것(앨범을 통째로 듣던 경험)으로 의견 마무리.',
    p: [
      ['MP', "The way I listen to music has changed completely. I went from carefully choosing a few songs to having almost every song in the world in my pocket.", '제가 음악을 듣는 방식은 완전히 바뀌었어요. 몇 곡을 신중하게 고르던 데서, 세상 거의 모든 노래를 주머니에 넣고 다니게 됐어요.'],
      ['Past', "When I was in middle school, my cousin had a stack of CDs, and buying a new album was a big deal. You'd listen to the whole thing from start to finish and read every word in the booklet. Then MP3 players came out, but you still had to download songs one by one and put them on the player with a cable. My player only held about a hundred songs, so I had to choose very carefully.", '중학생 때 사촌 형한테 CD가 한 무더기 있었는데, 새 앨범을 사는 건 큰일이었어요. 앨범을 처음부터 끝까지 다 듣고 속지의 글자를 하나하나 읽었죠. 그다음 MP3 플레이어가 나왔지만, 여전히 노래를 한 곡씩 다운받아서 케이블로 옮겨야 했어요. 제 플레이어는 100곡 정도밖에 안 들어가서 아주 신중하게 골라야 했어요.'],
      ['Present', "Now I pay a monthly fee for a streaming app, and I can listen to millions of songs anywhere. The app even makes playlists for me based on what I like, and honestly, it's scary how well it knows my taste. But because there's so much, I rarely listen to a full album anymore. I skip songs after ten seconds if they don't grab me right away.", '지금은 스트리밍 앱에 월정액을 내고 어디서든 수백만 곡을 들어요. 앱이 제 취향에 맞춰 플레이리스트까지 만들어주는데, 솔직히 제 취향을 너무 잘 알아서 무서워요. 그런데 너무 많다 보니 이젠 앨범을 통째로 듣는 일이 거의 없어요. 바로 꽂히지 않으면 10초 만에 넘겨요.'],
      ['Conclusion', "So it's way more convenient now, but I kind of miss the excitement of unwrapping a new CD with my cousin.", '그래서 지금이 훨씬 편하지만, 사촌 형이랑 새 CD 포장을 뜯던 그 설렘이 좀 그리워요.']
    ],
    v: [['go from A to B', 'A에서 B로 바뀌다'], ['a stack of', '한 무더기의'], ['a big deal', '큰일, 중요한 일'], ['from start to finish', '처음부터 끝까지'], ['one by one', '하나씩'], ['monthly fee', '월정액'], ['based on', '~을 바탕으로'], ['taste', '취향'], ['grab someone', '~의 마음을 사로잡다'], ['unwrap', '포장을 뜯다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had related to music. What happened, and why was it special?',
    qk: '음악과 관련된 기억에 남는 경험에 대해 말해주세요. 무슨 일이 있었고 왜 특별했나요?',
    tip: '기억에 남는 경험 유형. 계기(큰아들이 기타를 배움) → 비밀 연습(아내 생일 서프라이즈) → 클라이맥스(실수했지만 끝까지) → 감정. 사촌 태호 형 이야기(계기 답변)와 세대가 이어지는 구조예요.',
    p: [
      ['MP', "My most memorable music moment wasn't at a concert. It was in my living room last spring, when my older son and I played a song for my wife's birthday.", '가장 기억에 남는 음악 순간은 콘서트가 아니었어요. 작년 봄, 큰아들이랑 아내 생일에 노래를 연주해준 우리 집 거실이었어요.'],
      ['Body', "My son had started learning guitar a few months before, and I used to play a little in college. So we decided to surprise Seoyun with her favorite song, an old ballad. For three weeks, we practiced in his room with the door closed whenever she went out. We told her we were doing homework, and I'm pretty sure she didn't believe us.", '아들이 몇 달 전부터 기타를 배우기 시작했고, 저도 대학 때 조금 쳤었거든요. 그래서 서윤이가 제일 좋아하는 옛날 발라드로 깜짝 선물을 하기로 했어요. 3주 동안 아내가 나갈 때마다 문을 닫고 아들 방에서 연습했어요. 숙제한다고 둘러댔는데, 아내는 분명 안 믿었을 거예요.'],
      ['Body', "On her birthday, after the cake, we brought out our guitars. My son was so nervous that his hands were shaking, and he messed up the first chord. But he didn't stop. He just kept going, and my younger son sang along way too loudly. By the second verse, my wife was crying and laughing at the same time.", '생일날 케이크를 먹고 나서 기타를 꺼냈어요. 아들은 너무 긴장해서 손이 떨렸고 첫 코드부터 틀렸어요. 그래도 멈추지 않고 계속 쳤고, 작은아들은 너무 큰 소리로 따라 불렀어요. 2절쯤 되니까 아내는 울면서 웃고 있었어요.'],
      ['Conclusion', "It wasn't a perfect performance, but it's the best concert I've ever been part of. My cousin Taeho got me into music, and now I'm passing it on to my kids.", '완벽한 연주는 아니었지만 제가 참여한 최고의 콘서트였어요. 사촌 태호 형이 저를 음악에 빠지게 했는데, 이제 제가 그걸 아이들에게 물려주고 있어요.']
    ],
    v: [['surprise A with B', 'A를 B로 깜짝 놀라게 하다'], ['ballad', '발라드'], ['with the door closed', '문을 닫은 채로'], ['bring out', '꺼내 오다'], ['mess up', '망치다, 실수하다'], ['chord', '코드, 화음'], ['keep going', '계속하다'], ['sing along', '따라 부르다'], ['verse', '(노래의) 절'], ['at the same time', '동시에'], ['pass ~ on to', '~을 …에게 물려주다']]
  }]
},
{
  id: 'jog', group: '서베이', icon: '🏃', title: '걷기·조깅',
  desc: '서베이: 운동 – 조깅/걷기. 언제·어디서·누구와, 처음 시작한 계기, 조깅 vs 헬스장 비교.',
  items: [{
    t: '루틴', q: 'When and where do you usually jog? Who do you jog with?',
    qk: '주로 언제, 어디서 조깅하나요? 누구와 함께 하나요?',
    tip: '혼자 vs 러닝크루 대조로 "누구와"에 답하세요. 루틴 질문에서도 감정 마무리(sleep like a baby).',
    p: [
      ['MP', "I usually jog two or three times a week, in the evening after work, along the stream near my apartment.", '저는 주 2~3회, 퇴근 후 저녁에 아파트 근처 하천을 따라 조깅해요.'],
      ['Body', "Mornings just don't work for me because I'm too sleepy, so I go around 8 p.m. The track is flat, and there are streetlights all the way, so it's safe even at night. I normally run about five kilometers, which takes around thirty minutes. Before I start, I always stretch to avoid getting injured.", '아침엔 너무 졸려서 안 맞고, 저녁 8시쯤 나가요. 트랙이 평평하고 가로등이 쭉 있어서 밤에도 안전해요. 보통 5km 정도 뛰는데 30분쯤 걸려요. 시작 전엔 다치지 않도록 항상 스트레칭을 해요.'],
      ['Body', "On weekdays, I run alone because I like to clear my mind. But once or twice a month, on a weekend, I join a running crew. Running with other people totally changes things. Everyone pushes each other, so I end up running way faster than usual.", '평일엔 생각 정리를 하고 싶어서 혼자 뛰어요. 하지만 한 달에 한두 번은 주말에 러닝크루에 참여해요. 다른 사람들과 뛰면 완전히 달라요. 서로 자극을 주니까 평소보다 훨씬 빨리 뛰게 돼요.'],
      ['Conclusion', "After a good run, I feel so refreshed, and I sleep like a baby.", '제대로 뛰고 나면 정말 상쾌하고, 아기처럼 푹 자요.']
    ],
    v: [["doesn't work for me", '나한테 안 맞다'], ['all the way', '쭉, 내내'], ['avoid getting injured', '부상을 피하다'], ['clear my mind', '생각을 정리하다'], ['running crew', '러닝 모임'], ['push each other', '서로 자극을 주다'], ['way faster than usual', '평소보다 훨씬 빠르게'], ['refreshed', '상쾌한'], ['sleep like a baby', '푹 자다']]
  }, {
    t: '과거경험', q: 'When did you first get into jogging? Was there someone or something that got you interested? Tell me in detail.',
    qk: '처음 조깅에 관심을 갖게 된 건 언제인가요? 계기가 된 사람이나 일이 있었나요? 자세히 말해주세요.',
    tip: 'First experience 유형. 첫 문장에 바로 "언제 + 계기". 건강검진 결과(사실) + 충격(감정) + 의사·친구의 반응(타인).',
    p: [
      ['MP', "I got into jogging about two years ago, right after a pretty shocking health checkup.", '2년 전쯤, 꽤 충격적인 건강검진 직후에 조깅을 시작했어요.'],
      ['Body', "Back then, I was working crazy hours and eating junk food every night. I didn't think much of it until my checkup results came back. My blood pressure and cholesterol were way too high for my age. The doctor looked at me and said, 'You're forty, but your body is sixty.' That really hit me hard.", '그땐 야근을 미친 듯이 하고 매일 밤 정크푸드를 먹었어요. 검진 결과가 나오기 전까진 별생각 없었죠. 혈압이랑 콜레스테롤이 나이에 비해 너무 높았어요. 의사가 저를 보더니 "마흔인데 몸은 예순이네요"라고 했어요. 정말 충격이 컸어요.'],
      ['Body', "So I asked a friend who's a marathon runner for advice. She told me to start small, just jogging for ten minutes a day. The first week was brutal. I was out of breath after five minutes. But little by little, I could run longer, and I started to actually enjoy it.", '그래서 마라톤 하는 친구한테 조언을 구했어요. 하루 10분 조깅부터 작게 시작하라고 하더라고요. 첫 주는 정말 힘들었어요. 5분 만에 숨이 찼어요. 그런데 조금씩 더 오래 뛸 수 있게 됐고, 진짜로 즐기게 됐어요.'],
      ['Conclusion', "Last month, my results were totally normal. My doctor was impressed, and to tell you the truth, so was I.", '지난달 결과는 완전히 정상이었어요. 의사도 놀라워했고, 사실 저도 그랬어요.']
    ],
    v: [['health checkup', '건강검진'], ['work crazy hours', '엄청 오래 일하다'], ["didn't think much of it", '대수롭지 않게 여겼다'], ['hit me hard', '크게 충격을 주다'], ['start small', '작게 시작하다'], ['brutal', '혹독한, 매우 힘든'], ['out of breath', '숨이 찬'], ['little by little', '조금씩'], ['so was I', '나도 그랬다']]
  }, {
    t: '비교', q: 'How do you think jogging is different from working out at a gym? Please compare the two.',
    qk: '조깅과 헬스장 운동은 어떻게 다르다고 생각하나요? 두 가지를 비교해 주세요.',
    tip: 'Non-Time 비교 구조: General MP → A → B → Conclusion. A와 B를 같은 기준(비용·장소·재미)으로 맞대응시키세요.',
    p: [
      ['MP', "Jogging and working out at a gym? Well, there's a huge difference, and I've done both, so I can tell you.", '조깅이랑 헬스장 운동이요? 음, 차이가 엄청 커요. 둘 다 해봤으니 말씀드릴 수 있어요.'],
      ['A', "Let's start with jogging. It's free, and you can do it anywhere, anytime. All you need is a pair of running shoes. It's mostly about endurance. And since you're outside, you get fresh air and nice scenery, so it never gets boring.", '조깅부터 할게요. 무료고 언제 어디서나 할 수 있어요. 러닝화 한 켤레만 있으면 돼요. 주로 지구력 운동이에요. 그리고 밖에서 하니까 신선한 공기와 좋은 경치가 있어서 절대 지루하지 않아요.'],
      ['B', "Moving on to the gym, it's a completely different experience. It costs money, like fifty dollars a month, but you can build muscle with all kinds of machines. The downside is that it gets really crowded after work, and running on a treadmill while staring at a wall feels like forever.", '헬스장으로 넘어가면 완전히 다른 경험이에요. 한 달에 5~6만 원 정도 돈이 들지만, 온갖 기구로 근육을 키울 수 있어요. 단점은 퇴근 후엔 엄청 붐비고, 벽 보면서 러닝머신 뛰는 건 영원처럼 느껴진다는 거예요.'],
      ['Conclusion', "So for me, jogging wins. But if your goal is getting stronger, the gym is probably the way to go.", '그래서 저한텐 조깅이 이겨요. 하지만 목표가 근력 강화라면 헬스장이 답일 거예요.']
    ],
    v: [['all you need is', '~만 있으면 된다'], ['endurance', '지구력'], ['scenery', '경치'], ['moving on to', '~로 넘어가면'], ['build muscle', '근육을 키우다'], ['the downside is', '단점은'], ['treadmill', '러닝머신'], ['feel like forever', '영원처럼 느껴지다'], ['the way to go', '최선의 방법']]
  }, {
    t: '묘사', q: 'Describe the place where you usually jog. Where is it, and what does it look like?',
    qk: '주로 조깅하는 장소를 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '묘사 유형. 위치 → 길의 모습(평평한 트랙, 가로등) → 주변 풍경(계절별) → 사람들 → 단점. 기존 루틴 답변의 "집 근처 하천"과 같은 장소예요.',
    p: [
      ['MP', "I usually jog along a small stream within walking distance of my apartment. It's nothing fancy, but it's my favorite place in the whole neighborhood.", '보통 집에서 걸어갈 수 있는 작은 하천을 따라 조깅해요. 화려한 곳은 아니지만 동네 전체에서 제일 좋아하는 곳이에요.'],
      ['Body', "It's about five minutes from my place, and it eventually connects to the Han River. There's a path on each side of the stream: a soft rubber track for walking and running, and a separate lane for bikes. The track is completely flat, and there are streetlights all the way, so it's bright even at night. Every kilometer, there's a little sign that tells you how far you've gone, which is super motivating.", '집에서 5분 정도 거리고, 쭉 가면 한강이랑 이어져요. 하천 양쪽에 길이 있는데, 걷기·달리기용 푹신한 고무 트랙이랑 자전거 전용 도로가 따로 있어요. 트랙은 완전히 평평하고 가로등이 쭉 있어서 밤에도 밝아요. 1km마다 얼마나 왔는지 알려주는 작은 표지판이 있어서 엄청 동기부여가 돼요.'],
      ['Body', "What I love most is the scenery. In spring, the whole path is lined with cherry blossoms. In summer, you can see ducks and even herons standing in the water. There are also benches, outdoor exercise machines, and public restrooms along the way. In the evenings, it's full of people: older couples walking, kids on scooters, and serious runners in neon shoes.", '제일 좋은 건 경치예요. 봄엔 길 전체에 벚꽃이 늘어서요. 여름엔 오리랑 물속에 서 있는 왜가리까지 볼 수 있어요. 가는 길에 벤치, 야외 운동기구, 공중화장실도 있어요. 저녁엔 사람들로 가득해요. 산책하는 노부부, 킥보드 타는 아이들, 형광색 운동화 신은 진지한 러너들까지요.'],
      ['Conclusion', "The only downside is that it gets a little crowded around eight. But honestly, running with other people around keeps me from quitting early.", '유일한 단점은 8시쯤 좀 붐빈다는 거예요. 그래도 솔직히 주변에 다른 사람들이 달리고 있으니 일찍 그만두지 않게 돼요.']
    ],
    v: [['stream', '하천, 개울'], ['nothing fancy', '화려하지 않은 것'], ['connect to', '~와 이어지다'], ['rubber track', '고무 트랙'], ['separate lane', '전용 도로'], ['all the way', '끝까지 쭉'], ['motivating', '동기부여가 되는'], ['be lined with', '~이 늘어서 있다'], ['heron', '왜가리'], ['keep A from -ing', 'A가 ~하지 않게 하다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while jogging or running. What happened?',
    qk: '조깅이나 달리기를 하다가 있었던 기억에 남는 경험에 대해 말해주세요. 무슨 일이 있었나요?',
    tip: '기억에 남는 경험 유형. 배경(첫 10km 대회) → 위기(7km에서 다리에 쥐) → 반전(아들들의 손팻말) → 결과·감정. 건강검진 계기 답변과 자연스럽게 이어져요.',
    p: [
      ['MP', "The most memorable run I've had was my first 10K race last fall, mostly because of a sign my sons made.", '가장 기억에 남는 달리기는 작년 가을 첫 10km 대회였는데, 주로 아들들이 만든 팻말 때문이에요.'],
      ['Body', "After jogging for about a year, I signed up for a race along the Han River. My goal was simple: finish in under an hour without walking. The first five kilometers felt great. I was passing people and thinking, Wow, I'm actually good at this.", '1년쯤 조깅을 하고 나서 한강을 따라 달리는 대회에 신청했어요. 목표는 단순했어요. 걷지 않고 한 시간 안에 완주하기. 처음 5km는 정말 좋았어요. 사람들을 제치면서 와, 나 이거 진짜 잘하네 싶었죠.'],
      ['Body', "Then, at around seven kilometers, I got a terrible cramp in my calf. I had to slow down to a walk, and to make matters worse, people I had passed earlier started passing me. I was about to give up. But near the finish line, I saw my wife and my boys holding a big sign that said, GO DAD, YOU ARE NOT OLD. I laughed so hard that I forgot about the pain and ran the last kilometer.", '그런데 7km쯤에서 종아리에 심하게 쥐가 났어요. 걷는 속도로 늦춰야 했는데, 설상가상으로 아까 제가 제친 사람들이 저를 제치기 시작했어요. 포기하기 직전이었어요. 그런데 결승선 근처에서 아내랑 아들들이 아빠 힘내, 아빠 안 늙었어라고 쓴 큰 팻말을 들고 있는 게 보였어요. 너무 웃겨서 아픈 것도 잊고 마지막 1km를 뛰었어요.'],
      ['Conclusion', "I finished in sixty-four minutes, so I missed my goal. But that sign is now on our fridge, and I'm training for a half marathon next year.", '64분에 들어와서 목표는 못 이뤘어요. 하지만 그 팻말은 지금 우리 집 냉장고에 붙어 있고, 저는 내년 하프 마라톤을 준비하고 있어요.']
    ],
    v: [['sign up for', '~에 신청하다'], ['in under an hour', '한 시간 안에'], ['pass', '앞지르다, 제치다'], ['cramp', '쥐, 경련'], ['calf', '종아리'], ['slow down to a walk', '걷는 속도로 늦추다'], ['be about to', '막 ~하려던 참이다'], ['give up', '포기하다'], ['finish line', '결승선'], ['train for', '~을 위해 훈련하다'], ['half marathon', '하프 마라톤']]
  }]
},
{
  id: 'domestic', group: '서베이', icon: '🚄', title: '국내여행',
  desc: '서베이: 휴가/출장 – 국내 여행. 좋아하는 여행지 묘사, 어린 시절 여행, 기억에 남는 여행.',
  items: [{
    t: '묘사', q: 'Where do you like to travel in your country? Describe the place and tell me why you like it.',
    qk: '국내에서 어디로 여행 가는 걸 좋아하나요? 그곳을 묘사하고 좋아하는 이유를 말해주세요.',
    tip: '자연·음식·분위기 세 가지로 묶으면 구조가 명확해져요. 한국 음식은 짧은 영어 설명을 붙이세요.',
    p: [
      ['MP', "Whenever I want a short getaway, I always end up going to Gangneung. It's a coastal city on the east coast, only about two hours from Seoul by KTX.", '짧게 떠나고 싶을 때면 늘 강릉에 가게 돼요. 동해안의 바닷가 도시인데, 서울에서 KTX로 두 시간밖에 안 걸려요.'],
      ['Body', "First of all, the ocean is incredible. The water is crystal clear, and the beaches are wide and clean. My favorite thing is watching the sunrise at Jeongdongjin. It's absolutely breathtaking.", '우선 바다가 정말 멋져요. 물이 수정처럼 맑고 해변이 넓고 깨끗해요. 제일 좋아하는 건 정동진에서 일출 보는 거예요. 정말 숨이 멎을 만큼 아름다워요.'],
      ['Body', "Gangneung is also famous for its coffee street, a whole street lined with cafés right by the beach. You can sip on great coffee while looking out at the waves. And you have to try chodang sundubu, a soft tofu dish made with seawater. It's mild, but it's to die for. My dad, who hates tofu, actually asked for seconds.", '강릉은 커피 거리로도 유명한데, 해변 바로 옆에 카페가 줄지어 있는 거리예요. 파도를 보면서 맛있는 커피를 마실 수 있어요. 그리고 초당순두부는 꼭 드셔야 해요. 바닷물로 만든 부드러운 두부 요리인데, 순하지만 끝내줘요. 두부 싫어하는 아빠도 한 그릇 더 달라고 하셨어요.'],
      ['Conclusion', "So Gangneung has everything I want: nature, great food, and a laid-back vibe. I always come back fully recharged.", '그래서 강릉엔 제가 원하는 게 다 있어요. 자연, 맛있는 음식, 여유로운 분위기요. 갔다 오면 늘 완전히 재충전돼요.']
    ],
    v: [['getaway', '짧은 휴가, 여행'], ['coastal city', '해안 도시'], ['crystal clear', '수정처럼 맑은'], ['breathtaking', '숨 막히게 아름다운'], ['lined with', '~이 줄지어 있는'], ['sip on', '홀짝이다'], ['look out at', '~을 내다보다'], ['mild', '순한'], ['ask for seconds', '한 그릇 더 달라고 하다'], ['laid-back', '느긋한, 여유로운']]
  }, {
    t: '과거경험', q: 'Tell me about a trip you took in your country when you were a child. Where did you go, and what happened?',
    qk: '어린 시절 국내에서 갔던 여행에 대해 말해주세요. 어디에 갔고 무슨 일이 있었나요?',
    tip: 'Childhood 유형. 어린 나의 감정 vs 지금 돌아본 감정(대조), 부모님의 반응을 함께 넣으세요.',
    p: [
      ['MP', "When I was about eight, my family went on a summer trip to Gyeongju, and that's the trip where I got lost for the first time.", '여덟 살쯤에 가족이랑 경주로 여름 여행을 갔는데, 그게 제가 처음으로 길을 잃은 여행이에요.'],
      ['Body', "Gyeongju is an ancient city full of temples and royal tombs. I'll admit, as a kid, I thought it was boring. I just wanted to go to a water park. So at Bulguksa Temple, while my parents were taking pictures, I wandered off to chase a dragonfly.", '경주는 절과 왕릉이 가득한 오래된 도시예요. 인정하자면 어렸을 땐 지루하다고 생각했어요. 그냥 워터파크에 가고 싶었거든요. 그래서 불국사에서 부모님이 사진 찍는 동안 잠자리를 쫓아 혼자 돌아다녔어요.'],
      ['Body', "When I looked up, my parents were gone. I was terrified and started crying. Thank goodness, a monk found me and took me to the information center, and they made an announcement. My mom came running, and she was crying even harder than I was. My dad pretended to be calm, but his hands were shaking.", '고개를 들어보니 부모님이 사라졌어요. 너무 무서워서 울기 시작했어요. 천만다행으로 스님 한 분이 저를 발견해서 안내소에 데려다주셨고, 안내 방송을 했어요. 엄마가 뛰어오셨는데 저보다 더 울고 계셨어요. 아빠는 침착한 척했지만 손이 떨리고 있었어요.'],
      ['Conclusion', "Back then, it was the scariest day of my life. But now, it's a story my family laughs about every holiday.", '그때는 인생에서 가장 무서운 날이었어요. 하지만 지금은 명절마다 가족들이 웃으며 하는 이야기가 됐어요.']
    ],
    v: [['get lost', '길을 잃다'], ['ancient', '고대의, 아주 오래된'], ['royal tomb', '왕릉'], ['wander off', '(무리에서) 혼자 떨어져 돌아다니다'], ['terrified', '겁에 질린'], ['make an announcement', '안내 방송을 하다'], ['come running', '달려오다'], ['pretend to', '~하는 척하다'], ['laugh about', '~을 웃으며 이야기하다']]
  }, {
    t: '루틴', q: 'What do you usually do when you travel in your country? Tell me how you prepare and what you do during the trip.',
    qk: '국내여행을 할 때 보통 무엇을 하나요? 어떻게 준비하고 여행 중엔 무엇을 하는지 말해주세요.',
    tip: '루틴 유형. 준비(KTX 예매·숙소·맛집 검색) → 여행 중(맛집·카페·산책) → 돌아와서(사진 정리). 해외여행 준비 루틴과 겹치지 않게 "가볍게" 떠나는 스타일로 대비시켰어요.',
    p: [
      ['MP', "When my family travels in Korea, we keep it light and simple. We usually go for just two days, and our trips are basically built around food.", '우리 가족은 국내여행을 할 땐 가볍고 단순하게 가요. 보통 1박 2일만 가고, 여행은 거의 음식 위주로 짜여 있어요.'],
      ['Body', "About a week before, I book four KTX tickets on the app, because good times sell out fast on weekends. Then I find a family room in a small hotel near the station. The part I spend the most time on is the food list. I search blogs and maps for local restaurants, and I always pick the ones with lots of locals, not tourists. Seoyun packs for the boys, and I just bring a small backpack.", '일주일쯤 전에 앱으로 KTX 네 자리를 예매해요. 주말엔 좋은 시간대가 빨리 매진되거든요. 그리고 역 근처 작은 호텔의 가족실을 찾아요. 제일 시간을 많이 쓰는 건 맛집 리스트예요. 블로그랑 지도에서 현지 식당을 찾는데, 관광객 말고 현지인이 많은 곳을 꼭 골라요. 아이들 짐은 서윤이가 싸고, 저는 작은 백팩 하나만 챙겨요.'],
      ['Body', "Once we get there, we don't really have a schedule. We eat a big local breakfast, walk around the old town or the beach, and stop at a café whenever the boys get tired. In the evening, we usually find a traditional market and try street food, which the boys love. Before we head home, we always buy something the city is famous for, like bread from Daejeon or fish cakes from Busan, for my parents.", '도착하면 딱히 일정이 없어요. 현지 아침을 든든히 먹고, 구시가지나 바닷가를 걷다가 아이들이 지치면 카페에 들러요. 저녁엔 보통 전통시장을 찾아가 아이들이 정말 좋아하는 길거리 음식을 먹어요. 집에 가기 전엔 항상 대전 빵이나 부산 어묵처럼 그 도시에서 유명한 걸 부모님 드리려고 사요.'],
      ['Conclusion', "It's not a fancy way to travel, but it won't break the bank, it's easy, and we always come back feeling refreshed, and a little heavier.", '화려한 여행 방식은 아니지만 돈도 많이 안 들고 쉽고, 항상 다 같이 상쾌해져서 돌아와요. 몸무게도 조금 늘어서요.']
    ],
    v: [['keep it light', '가볍게 하다'], ['be built around', '~ 위주로 짜이다'], ['sell out', '매진되다'], ['spend the most time on', '~에 시간을 가장 많이 쓰다'], ['local', '현지의; 현지인'], ['pack', '짐을 싸다'], ['old town', '구시가지'], ['stop at', '~에 들르다'], ['street food', '길거리 음식'], ['refreshed', '상쾌한, 재충전된']]
  }, {
    t: '비교', q: 'How has domestic travel in your country changed compared to the past?',
    qk: '당신 나라의 국내여행은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(가족 차로 꽉 막힌 고속도로, 유명 관광지 위주) → Present(KTX, 감성 숙소, SNS 핫플, 소도시 여행) → 의견.',
    p: [
      ['MP', "Domestic travel in Korea has changed a lot. It used to be about famous places, but now it's more about finding your own special spot.", '한국의 국내여행은 많이 변했어요. 예전엔 유명한 곳 위주였는데, 지금은 나만의 특별한 장소를 찾는 게 더 중요해요.'],
      ['Past', "When I was young, family trips meant piling into my dad's car and sitting in traffic for hours. We went to the same famous places as everyone else, like Gyeongju or Haeundae, and took the same photo in front of the same sign. We stayed in big condos, and we ate at whatever restaurant was closest to the parking lot.", '어렸을 땐 가족여행이라고 하면 아빠 차에 우르르 타서 몇 시간씩 길에 갇혀 있는 거였어요. 경주나 해운대처럼 다들 가는 유명한 곳에 가서 같은 간판 앞에서 같은 사진을 찍었어요. 큰 콘도에 묵었고 주차장에서 제일 가까운 식당에서 밥을 먹었어요.'],
      ['Present', "Now, thanks to the KTX, you can get to Busan in under three hours, so even a day trip is possible. People find places on Instagram, so small towns with one pretty café or a cute bookstore suddenly become popular. There are also lots of stylish small guesthouses, some in renovated old hanok houses. A lot of people also travel alone now, which was pretty rare before.", '지금은 KTX 덕분에 부산까지 세 시간도 안 걸려서 당일치기도 가능해요. 사람들이 인스타그램에서 장소를 찾다 보니, 예쁜 카페나 귀여운 서점 하나 있는 소도시가 갑자기 인기를 얻어요. 개조한 한옥 같은 감성적인 작은 숙소도 많아요. 혼자 여행하는 사람도 많아졌는데, 예전엔 꽤 드문 일이었어요.'],
      ['Conclusion', "I like that travel has become more personal. The only problem is that once a place goes viral, it gets crowded really fast.", '여행이 더 개인 취향에 맞게 바뀐 게 좋아요. 문제는 어떤 곳이 한번 뜨면 순식간에 붐빈다는 거예요.']
    ],
    v: [['domestic travel', '국내여행'], ['pile into', '~에 우르르 타다'], ['sit in traffic', '차가 막혀 꼼짝 못 하다'], ['under three hours', '세 시간이 안 되는'], ['day trip', '당일치기 여행'], ['renovated', '개조한, 리모델링한'], ['hanok', '한옥'], ['rare', '드문'], ['personal', '개인 취향의'], ['go viral', '입소문이 나다, 뜨다']]
  }, {
    t: '과거경험', q: 'Tell me about the most recent trip you took in your country. Where did you go, who did you go with, and what did you do?',
    qk: '가장 최근에 다녀온 국내여행에 대해 말해주세요. 어디로 누구와 가서 무엇을 했나요?',
    tip: '최근 경험 유형. 배경(지난여름 전주, 가족) → 활동(한복 입고 한옥마을, 비빔밥 만들기 체험) → 에피소드(작은아들이 고추장을 잔뜩) → 결론. 루틴 답변(KTX·맛집·시장)과 같은 방식으로 다녀온 여행이에요.',
    p: [
      ['MP', "The most recent trip I took in Korea was to Jeonju last summer, with my wife and my two boys.", '가장 최근에 다녀온 국내여행은 작년 여름 아내, 두 아들과 함께 간 전주예요.'],
      ['Body', "Jeonju is famous for its hanok village, with hundreds of traditional houses, and for bibimbap. We took the KTX, and it was less than two hours from Seoul. On the first day, we rented hanbok, traditional Korean clothes, and walked around the village. The boys complained about the outfits at first, but once people started taking pictures of them, they suddenly loved it.", '전주는 수백 채의 한옥이 모인 한옥마을과 비빔밥으로 유명해요. KTX를 탔는데 서울에서 두 시간도 안 걸렸어요. 첫날엔 한복을 빌려 입고 마을을 돌아다녔어요. 아이들은 처음엔 옷이 불편하다고 투덜댔는데, 사람들이 사진을 찍기 시작하니까 갑자기 엄청 좋아하더라고요.'],
      ['Body', "The highlight was a bibimbap cooking class. Each of us got a big brass bowl and a dozen toppings. My younger son decided that more red pepper paste meant more delicious, so he put in about five spoonfuls. He took one bite, turned bright red, and drank a whole bottle of water. We were all crying with laughter.", '하이라이트는 비빔밥 만들기 체험이었어요. 각자 큰 놋그릇과 열두 가지 고명을 받았어요. 작은아들은 고추장이 많을수록 맛있다고 생각해서 다섯 숟가락쯤 넣었어요. 한 입 먹더니 얼굴이 새빨개져서 물 한 병을 다 마셨어요. 다들 웃다가 울었어요.'],
      ['Conclusion', "It was only two days, but it was the perfect family trip. And now, every time we have bibimbap at home, my son reminds everyone to go easy on the red pepper paste.", '고작 이틀이었지만 완벽한 가족 여행이었어요. 그리고 이제 집에서 비빔밥을 먹을 때마다 아들이 고추장은 조금만 넣으라고 모두에게 일러줘요.']
    ],
    v: [['be famous for', '~로 유명하다'], ['less than', '~도 안 되는, ~미만'], ['rent', '빌리다, 대여하다'], ['complain about', '~에 대해 불평하다'], ['outfit', '옷, 복장'], ['highlight', '하이라이트, 가장 좋았던 부분'], ['red pepper paste', '고추장'], ['take a bite', '한 입 먹다'], ['turn bright red', '새빨개지다'], ['cry with laughter', '웃다가 눈물이 나다'], ['go easy on', '~을 적당히 하다']]
  }]
},
{
  id: 'overseas', group: '서베이', icon: '✈️', title: '해외여행',
  desc: '서베이: 휴가/출장 – 해외 여행. 방문한 나라 묘사, 여행 준비 루틴, 여행 중 문제 경험.',
  items: [{
    t: '묘사', q: 'Tell me about a country you have visited. What was it like? What did you see there?',
    qk: '방문했던 나라에 대해 말해주세요. 어땠나요? 무엇을 봤나요?',
    tip: '한국과의 대조(쓰레기통은 없는데 깨끗하다)가 AL다운 관찰. 가족의 반응을 섞어 디테일을 살리세요.',
    p: [
      ['MP', "One country that really left an impression on me is Japan, especially Kyoto. I went there with my family about a year ago.", '정말 인상 깊었던 나라는 일본, 특히 교토예요. 1년 전쯤 가족이랑 갔어요.'],
      ['Body', "Kyoto used to be the capital of Japan, so it's full of old temples, shrines, and wooden houses. Walking down the old streets felt like traveling back in time. The most famous spot is Fushimi Inari Shrine, with thousands of bright orange gates lined up along a mountain path. We went at 7 a.m. to beat the crowds, and my older son complained the whole way, but even he admitted it was worth it.", '교토는 예전에 일본의 수도였어서 오래된 절, 신사, 목조 주택이 가득해요. 옛 거리를 걷는 게 시간 여행 같았어요. 가장 유명한 곳은 후시미 이나리 신사인데, 산길을 따라 주황색 문 수천 개가 줄지어 있어요. 사람들 피하려고 아침 7시에 갔는데, 큰아들이 내내 투덜댔지만 결국 그럴 만했다고 인정했어요.'],
      ['Body', "What surprised me the most was how clean everything was. There were barely any trash cans, but somehow there was no trash on the streets either. In Korea, it's kind of the opposite. And people were super quiet on the subway.", '가장 놀라웠던 건 모든 게 정말 깨끗했다는 거예요. 쓰레기통이 거의 없는데 이상하게 길에 쓰레기도 없었어요. 한국은 좀 반대잖아요. 그리고 지하철에서 사람들이 정말 조용했어요.'],
      ['Conclusion', "Overall, Kyoto had such a calm, peaceful vibe. I'd love to go back in the fall when the leaves change color.", '전체적으로 교토는 정말 차분하고 평화로운 분위기였어요. 단풍 드는 가을에 꼭 다시 가고 싶어요.']
    ],
    v: [['leave an impression on', '~에게 인상을 남기다'], ['used to be', '예전에 ~였다'], ['travel back in time', '시간을 거슬러 가다'], ['beat the crowds', '인파를 피하다'], ['complain the whole way', '내내 투덜대다'], ['worth it', '그럴 만한 가치가 있는'], ['barely any', '거의 없는'], ['the opposite', '정반대'], ['leaves change color', '단풍이 들다']]
  }, {
    t: '루틴', q: 'What do you usually do to prepare for a trip abroad? Describe your preparation process step by step.',
    qk: '해외여행을 위해 보통 어떻게 준비하나요? 준비 과정을 단계별로 설명해주세요.',
    tip: '순서 연결어(First → Next → About a week before → The night before)가 핵심. 나(계획형) vs 친구(즉흥형) 대조로 개성을.',
    p: [
      ['MP', "I'm a total planner, so I start preparing at least a month in advance. My best friend is the complete opposite. She packs the night before and figures everything out when she lands.", '저는 완전 계획형이라 최소 한 달 전부터 준비해요. 제일 친한 친구는 완전 반대예요. 전날 밤에 짐 싸고 도착해서 다 알아서 해결해요.'],
      ['Body', "First, I book my flight and accommodations. I compare prices on a few websites to get the best deal, and I go for hotels close to a subway station because it saves a lot of time.", '먼저 항공권과 숙소를 예약해요. 몇 개 사이트에서 가격을 비교해서 제일 좋은 조건을 찾고, 시간이 많이 절약되니까 지하철역 가까운 호텔을 골라요.'],
      ['Body', "Next, I make a rough itinerary. I don't plan every minute, but I list a few must-see places and restaurants for each day. Then about a week before, I take care of the practical stuff, like exchanging money, buying travel insurance, and getting an eSIM. The night before, I pack using a checklist so I don't forget my passport or charger.", '다음으로 대략적인 일정을 짜요. 분 단위로 짜진 않지만 날마다 꼭 가볼 곳과 식당 몇 개를 정해요. 그리고 일주일 전쯤 환전, 여행자 보험, eSIM 같은 실질적인 것들을 처리해요. 전날 밤엔 여권이나 충전기를 안 빠뜨리게 체크리스트를 보며 짐을 싸요.'],
      ['Conclusion', "It might sound like a lot of work, but for me, planning is half the fun.", '일이 많아 보일 수도 있지만, 저한텐 계획하는 게 재미의 절반이에요.']
    ],
    v: [['a planner', '계획형 인간'], ['in advance', '미리'], ['the complete opposite', '정반대'], ['figure out', '알아내다, 해결하다'], ['accommodations', '숙소'], ['get the best deal', '가장 좋은 조건으로 사다'], ['go for', '~을 고르다'], ['itinerary', '여행 일정'], ['must-see', '꼭 봐야 할'], ['half the fun', '재미의 절반']]
  }, {
    t: '과거경험', q: 'Tell me about an unexpected problem you had while traveling abroad. What happened, and how did you deal with it?',
    qk: '해외여행 중 예상치 못한 문제가 있었던 경험을 말해주세요. 무슨 일이었고 어떻게 대처했나요?',
    tip: 'Problem 유형 (RP13에도 그대로 활용 가능). 감정 변화(패닉→침착→안도)와 도와준 사람의 반응이 핵심.',
    p: [
      ['MP', "I got pickpocketed in Barcelona about three years ago. It was my second day there, and I'll never forget that feeling.", '3년 전쯤 바르셀로나에서 소매치기를 당했어요. 도착 이틀째였는데, 그 기분은 절대 못 잊어요.'],
      ['Body', "I was on a packed subway heading to the Sagrada Familia, staring at the map on my phone. When I got off, I reached for my wallet, and it was gone. My heart just sank. It had my credit cards and most of my cash.", '사그라다 파밀리아로 가는 꽉 찬 지하철에서 휴대폰 지도만 보고 있었어요. 내려서 지갑을 찾았는데 없었어요. 심장이 철렁했죠. 신용카드랑 현금 대부분이 들어 있었거든요.'],
      ['Body', "At first, I totally panicked. But then I tried to calm down. I called my bank right away to block my cards, and then went to a police station to file a report for my insurance claim. The officer was surprisingly kind. He said it happens to tourists every single day and gave me tips to stay safe. Luckily, I'd left my passport and a backup card in the hotel safe.", '처음엔 완전 패닉이었어요. 그래도 진정하려고 했어요. 바로 은행에 전화해서 카드를 정지하고, 보험 청구용으로 경찰서에 가서 신고했어요. 경찰관이 의외로 친절했어요. 관광객들한테 매일 일어나는 일이라며 안전 팁도 알려줬어요. 다행히 여권이랑 예비 카드는 호텔 금고에 두고 왔었어요.'],
      ['Conclusion', "It was one of those days I'd rather forget, but it taught me a big lesson: never keep all your valuables in one place.", '다시 떠올리기도 싫은 날이었지만 큰 교훈을 얻었어요. 귀중품을 절대 한곳에 다 두지 말 것.']
    ],
    v: [['get pickpocketed', '소매치기를 당하다'], ['packed', '꽉 찬'], ['head to', '~로 향하다'], ['reach for', '~을 찾으려고 손을 뻗다'], ['my heart sank', '가슴이 철렁했다'], ['calm down', '진정하다'], ['block my cards', '카드를 정지하다'], ['file a report', '신고하다'], ['insurance claim', '보험 청구'], ['valuables', '귀중품']]
  }, {
    t: '비교', q: 'How has traveling abroad changed compared to the past? What are the biggest differences?',
    qk: '해외여행은 과거와 비교해 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: '비교 유형. 부모님 첫 해외여행(단체 패키지·종이 지도) → 지금(저가항공·앱·번역기·자유여행) → 의견. 부모님 일화(타인)가 Past를 생생하게 해요.',
    p: [
      ['MP', "Traveling abroad used to be a once-in-a-lifetime event in Korea, but now it's something people do almost every year.", '한국에서 해외여행은 예전엔 일생에 한 번 있는 일이었는데, 지금은 거의 매년 하는 일이 됐어요.'],
      ['Past', "My parents' first trip abroad was in their forties, a group package tour to Southeast Asia. They followed a guide with a little flag everywhere and visited about five places a day. My mom says half the time was spent in souvenir shops the guide got commissions from. They didn't speak English, so they stuck to the group the whole time.", '부모님의 첫 해외여행은 40대 때 동남아 단체 패키지였어요. 작은 깃발을 든 가이드를 어디든 따라다녔고 하루에 다섯 군데쯤 갔대요. 엄마 말로는 시간의 절반은 가이드가 수수료를 받는 기념품 가게에서 보냈대요. 영어를 못 하셔서 내내 단체에 붙어 다니셨어요.'],
      ['Present', "Now there are lots of budget airlines, so a flight to Japan can be cheaper than a KTX ticket to Busan on a holiday. Most people travel on their own. You book everything on your phone, use translation apps to read menus, and find your way with map apps. Even my parents are more independent now. On their package tour to Da Nang last year, they skipped a group dinner, found a local restaurant with a map app, and my mom used a translation app to bargain at the market.", '지금은 저가항공이 많아서 명절엔 일본 가는 비행기가 부산 가는 KTX보다 쌀 때도 있어요. 대부분 자유여행을 해요. 폰으로 다 예약하고, 번역 앱으로 메뉴를 읽고, 지도 앱으로 길을 찾아요. 이제는 부모님도 훨씬 독립적이세요. 작년 다낭 패키지여행 때는 단체 저녁을 빼고 지도 앱으로 현지 식당을 찾아가셨고, 엄마는 번역 앱으로 시장에서 흥정까지 하셨대요.'],
      ['Conclusion', "So traveling abroad has become much easier and more independent. The only downside is that some famous places have turned into tourist traps.", '그래서 해외여행은 훨씬 쉽고 자유로워졌어요. 단점은 유명한 곳 중엔 관광객 바가지 장소가 된 데도 있다는 거예요.']
    ],
    v: [['once-in-a-lifetime', '일생에 한 번뿐인'], ['package tour', '패키지여행'], ['souvenir shop', '기념품 가게'], ['commission', '수수료'], ['stick to', '~에 붙어 있다'], ['budget airline', '저가항공'], ['on one\'s own', '혼자서, 스스로'], ['translation app', '번역 앱'], ['bargain', '흥정하다'], ['independent', '자유로운, 독립적인']]
  }, {
    t: '과거경험', q: 'Tell me about your first trip abroad. Where did you go, who did you go with, and what was it like?',
    qk: '첫 해외여행에 대해 말해주세요. 어디로 누구와 갔고, 어땠나요?',
    tip: '처음 경험 유형. 배경(대학 4학년, 친구 셋, 방콕) → 첫인상(더위·소음·냄새) → 실수 에피소드(툭툭 바가지) → 배운 점. 계획파가 된 이유로 마무리하면 루틴 답변과 연결돼요.',
    p: [
      ['MP', "My first trip abroad was to Bangkok, Thailand, back when I was a senior in college. I went with three friends, and none of us had ever been on a plane before.", '첫 해외여행은 대학교 4학년 때 간 태국 방콕이었어요. 친구 세 명이랑 갔는데, 넷 다 비행기를 타본 적이 없었어요.'],
      ['Body', "We saved money from part-time jobs for a whole semester, and we booked the cheapest flight we could find, which left at one in the morning. The moment we stepped out of the airport, the heat hit us like a wall. Everything was loud and colorful, and the whole city smelled like grilled meat and flowers. I remember thinking, I'm really not in Korea anymore.", '한 학기 내내 아르바이트로 돈을 모아서 찾을 수 있는 제일 싼 비행기표를 샀는데, 새벽 1시 출발이었어요. 공항을 나서는 순간 더위가 벽처럼 확 덮쳤어요. 모든 게 시끄럽고 알록달록했고, 도시 전체에서 고기 굽는 냄새와 꽃향기가 났어요. 아, 나 진짜 한국이 아니구나 생각했던 게 기억나요.'],
      ['Body', "Of course, we made every rookie mistake. On the first night, we took a tuk-tuk without agreeing on the price first. The driver took us to three different suit shops before finally dropping us at our hotel, and then he charged us four times the normal price. We were too tired to argue.", '당연히 초보가 할 실수는 다 했어요. 첫날 밤에 가격을 미리 정하지 않고 툭툭을 탔어요. 기사가 양복점을 세 군데나 들른 뒤에야 호텔에 내려줬고, 원래 가격의 네 배를 받았어요. 너무 피곤해서 따질 힘도 없었어요.'],
      ['Conclusion', "Looking back, that trip is probably why I became such a careful planner. But it also gave me my love of travel. We still talk about that tuk-tuk driver every time we get together.", '돌이켜 보면 그 여행 때문에 제가 이렇게 꼼꼼한 계획파가 된 것 같아요. 그래도 여행을 좋아하게 된 것도 그 여행 덕분이에요. 지금도 모일 때마다 그 툭툭 기사 이야기를 해요.']
    ],
    v: [['senior', '(대학) 4학년'], ['part-time job', '아르바이트'], ['step out of', '~에서 나오다'], ['hit A like a wall', 'A를 벽처럼 덮치다'], ['rookie mistake', '초보적인 실수'], ['agree on', '~에 합의하다'], ['drop A at B', 'A를 B에 내려주다'], ['charge', '(요금을) 청구하다'], ['too tired to', '너무 피곤해서 ~할 수 없는'], ['argue', '따지다, 언쟁하다'], ['looking back', '돌이켜 보면'], ['get together', '모이다']]
  }]
},
{
  id: 'staycation', group: '서베이', icon: '🛋️', title: '집에서 보내는 휴가',
  desc: '서베이: 휴가 – 집에서 보내는 휴가. 휴가 때 하는 일, 함께 보내는 사람, 기억에 남는 휴가.',
  items: [{
    t: '루틴', q: 'What do you usually do when you have a vacation at home? Who do you spend time with?',
    qk: '집에서 휴가를 보낼 때 주로 무엇을 하나요? 누구와 시간을 보내나요?',
    tip: '휴가 초반(아무것도 안 함) vs 후반(미뤄둔 일)으로 대조. "누구와"에 가족·친구를 구체적으로.',
    p: [
      ['MP', "I know it sounds boring, but staying home during my vacation is one of my favorite things. My job is stressful, so I just want to recharge without any plans.", '지루하게 들리겠지만, 휴가 때 집에 있는 걸 정말 좋아해요. 일이 스트레스가 많아서 아무 계획 없이 재충전하고 싶거든요.'],
      ['Body', "For the first couple of days, I do absolutely nothing. I sleep in, order delivery food, and binge-watch dramas. It sounds lazy, I know, but it's exactly what I need.", '처음 이틀 정도는 정말 아무것도 안 해요. 늦잠 자고, 배달 음식 시키고, 드라마를 몰아봐요. 게을러 보이는 거 알지만, 딱 제가 필요한 거예요.'],
      ['Body', "After that, I get to the things I've been putting off. I clean out my closet or try a new recipe from YouTube. Last time I made pasta from scratch, and it actually turned out pretty good. I also visit my parents' place for dinner. My mom always cooks way too much, so I come back with tons of side dishes.", '그 후엔 미뤄뒀던 일들을 해요. 옷장을 정리하거나 유튜브에서 본 새 레시피를 따라 해요. 지난번엔 파스타를 처음부터 직접 만들었는데 꽤 잘 됐어요. 그리고 부모님 댁에 가서 저녁을 먹어요. 엄마는 늘 음식을 너무 많이 하셔서 반찬을 잔뜩 싸 와요.'],
      ['Conclusion', "So by the end of the vacation, I feel totally refreshed and ready to go back to work. Well, almost ready.", '그래서 휴가가 끝날 때쯤엔 완전히 상쾌해져서 복귀할 준비가 돼요. 음, 거의요.']
    ],
    v: [['recharge', '재충전하다'], ['order delivery food', '배달 음식을 시키다'], ['get to', '(미뤄둔 일에) 착수하다'], ['put off', '미루다'], ['clean out', '싹 정리하다'], ['from scratch', '처음부터 직접'], ['turn out', '(결과가) ~로 되다'], ['side dishes', '반찬'], ['refreshed', '상쾌한, 기운을 되찾은']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable vacation you spent at home. What did you do, and why was it special?',
    qk: '집에서 보낸 기억에 남는 휴가에 대해 말해주세요. 무엇을 했고 왜 특별했나요?',
    tip: '"화려한 해외여행 vs 소박한 집 휴가" 대조로 결론에 메시지를 주세요. 작은아들의 행동처럼 웃긴 디테일 하나가 기억에 남아요.',
    p: [
      ['MP', "Let me think. The most memorable one was last Chuseok, which is a big Korean holiday, kind of like Thanksgiving. My whole family spent it at my parents' place in Seoul.", '음, 생각해 보면 가장 기억에 남는 건 작년 추석이에요. 추수감사절 같은 한국의 큰 명절이죠. 온 가족이 서울 부모님 댁에서 보냈어요.'],
      ['Body', "Usually, we spend Chuseok going back and forth between my parents' place and my wife's parents' place. But that year, my father-in-law was a bit under the weather, so my in-laws decided to rest at home, and we spent the whole holiday at my parents'. And since I live nearby, I ended up helping out a lot.", '보통 추석엔 저희 부모님 댁과 처가를 오가며 보내요. 그런데 그해엔 장인어른이 몸이 좀 안 좋으셔서 처가는 집에서 쉬시기로 했고, 저희는 연휴 내내 부모님 댁에 있었어요. 제가 근처에 살아서 결국 많이 돕게 됐죠.'],
      ['Body', "We spent the whole morning making songpyeon, which are half-moon-shaped rice cakes. My younger son made these really weird-looking ones, and he was so proud of them that we all burst out laughing. In the evening, we sat around the table, ate way too much, and played Korean card games until midnight.", '아침 내내 반달 모양 떡인 송편을 빚었어요. 작은아들이 정말 이상하게 생긴 걸 만들었는데, 너무 자랑스러워해서 다 같이 빵 터졌어요. 저녁엔 상에 둘러앉아 과식하고 자정까지 화투를 쳤어요.'],
      ['Conclusion', "It wasn't fancy like a trip abroad, but I hadn't had that much quality time with my family in years. It reminded me that the simplest moments are often the most meaningful.", '해외여행처럼 화려하진 않았지만, 몇 년 만에 가족과 그렇게 진짜 의미 있는 시간을 보냈어요. 가장 소박한 순간이 가장 의미 있다는 걸 다시 깨달았어요.']
    ],
    v: [['under the weather', '몸이 좀 안 좋은'], ['nearby', '근처에'], ['help out', '거들다'], ['half-moon-shaped', '반달 모양의'], ['burst out laughing', '빵 터지다'], ['sit around the table', '상에 둘러앉다'], ['quality time', '(소중한 사람과의) 의미 있는 시간'], ['remind me that', '~을 다시 깨닫게 하다'], ['meaningful', '의미 있는']]
  }, {
    t: '묘사', q: 'Describe your home and the place where you like to relax most when you spend your vacation at home.',
    qk: '집에서 휴가를 보낼 때, 당신의 집과 가장 쉬기 좋아하는 공간을 묘사해 주세요.',
    tip: '묘사 유형. 집 전체 간단히 → 가장 좋아하는 공간(소파 + 창가) 집중 묘사 → 휴가용으로 바꾸는 디테일(조명·이불·간식) → 감정. 가구 답변의 회색 소파와 연결돼요.',
    p: [
      ['MP', "When I'm on vacation at home, I basically live in one corner of my apartment: my gray sofa by the window.", '집에서 휴가를 보낼 땐 거의 집 한구석에서만 살아요. 창가에 있는 회색 소파요.'],
      ['Body', "Our place is a pretty ordinary apartment, with three bedrooms, a living room, and a kitchen. It's nothing special, but the living room gets a lot of sunlight in the afternoon. My sofa is right next to the big window, and from there, I can see a little bit of the Han River between two buildings. On a clear day, it's simply the best view I could ask for.", '우리 집은 방 세 개, 거실, 주방이 있는 평범한 아파트예요. 특별할 건 없지만 거실에 오후 햇빛이 많이 들어요. 소파가 큰 창문 바로 옆에 있는데, 거기서 건물 두 개 사이로 한강이 살짝 보여요. 맑은 날엔 이보다 좋은 경치는 바랄 게 없어요.'],
      ['Body', "On vacation, while the boys are at school, I turn that corner into my own little resort. I bring my thick blanket from the bedroom, set up a small side table with snacks and drinks, and put my laptop on it for movies. I also turn on a warm lamp and a candle that smells like the ocean. My phone stays on silent, and work notifications are completely off.", '휴가 때는 애들이 학교 간 사이에 그 구석을 나만의 작은 리조트로 바꿔요. 침실에서 두꺼운 이불을 가져오고, 작은 사이드 테이블에 간식이랑 음료를 놓고, 영화 볼 노트북도 올려둬요. 따뜻한 조명이랑 바다 향 나는 초도 켜요. 폰은 무음이고 업무 알림은 완전히 꺼둬요.'],
      ['Conclusion', "It's not a fancy beach in Bali, but lying there with the sun coming in feels like a real vacation to me.", '발리의 멋진 해변은 아니지만, 햇살 들어오는 거기 누워 있으면 저한텐 진짜 휴가 같아요.']
    ],
    v: [['corner', '구석'], ['get a lot of sunlight', '햇빛이 많이 들다'], ['the best ~ I could ask for', '바랄 수 있는 최고의 ~'], ['turn A into B', 'A를 B로 바꾸다'], ['side table', '사이드 테이블'], ['on silent', '무음으로'], ['notification', '알림'], ['come in', '들어오다'], ['feel like', '~같이 느껴지다']]
  }, {
    t: '비교', q: 'How is spending a vacation at home different from traveling somewhere? Which do you prefer, and why?',
    qk: '집에서 휴가를 보내는 것과 어딘가로 여행 가는 것은 어떻게 다른가요? 어느 쪽을 더 좋아하고 왜 그런가요?',
    tip: '두 대상 비교 유형. 여행(장점→단점) → 집콕 휴가(장점→단점) → 내 선택(상황에 따라 다름). "On the other hand / Whereas" 같은 대조 연결어를 쓰세요.',
    p: [
      ['MP', "Traveling and staying home are completely different kinds of vacation, and honestly, which one I prefer depends on how tired I am.", '여행과 집에 있는 건 완전히 다른 종류의 휴가예요. 솔직히 어느 쪽이 좋은지는 제가 얼마나 지쳤는지에 달려 있어요.'],
      ['Body', "Traveling is exciting. You see new places, try new food, and make memories you'll talk about for years. But it's also exhausting. You have to plan everything, pack, deal with airports, and spend a fortune. Last time I went to Japan, I walked about twenty thousand steps a day, and I came back more tired than before I left.", '여행은 신나요. 새로운 곳을 보고, 새로운 음식을 먹고, 몇 년이고 이야기할 추억을 만들어요. 하지만 그만큼 피곤해요. 모든 걸 계획하고, 짐 싸고, 공항을 오가고, 돈도 엄청 써요. 지난번 일본 갔을 땐 하루에 2만 보쯤 걸어서 떠나기 전보다 더 지쳐서 돌아왔어요.'],
      ['Body', "Staying home, on the other hand, is pure rest. There are no schedules, no lines, and no budget. I can sleep as long as I want and finally do the things I've been putting off. The downside is that it can feel a little boring, and if I'm not careful, the whole week disappears on the sofa and I feel like I wasted my vacation.", '반면에 집에 있는 건 순수한 휴식이에요. 일정도, 줄도, 예산도 없어요. 원하는 만큼 자고 미뤄뒀던 일들을 드디어 할 수 있어요. 단점은 좀 지루할 수 있다는 거고, 조심하지 않으면 일주일이 소파 위에서 사라져서 휴가를 낭비한 기분이 들어요.'],
      ['Conclusion', "So these days, I mix the two. If I have a week off, I travel for three days and then spend the rest at home recovering from the trip.", '그래서 요즘은 둘을 섞어요. 일주일 휴가가 있으면 사흘은 여행하고, 나머지는 집에서 여행 피로를 푸는 데 써요.']
    ],
    v: [['depend on', '~에 달려 있다'], ['make memories', '추억을 만들다'], ['exhausting', '진이 빠지는'], ['deal with', '처리하다, 상대하다'], ['on the other hand', '반면에'], ['pure rest', '순수한 휴식'], ['put off', '미루다'], ['if I\'m not careful', '조심하지 않으면'], ['have a week off', '일주일 쉬다'], ['recover from', '~에서 회복하다']]
  }, {
    t: '과거경험', q: 'Tell me about the last vacation you spent at home. What did you do, and how was it?',
    qk: '최근에 집에서 보낸 휴가에 대해 말해주세요. 무엇을 했고 어땠나요?',
    tip: '최근 경험 유형. 배경(여름휴가, 장마로 캠핑 취소) → 대안(거실 캠핑: 텐트·랜턴·마시멜로) → 에피소드(전자레인지 마시멜로 폭발) → 결론. 추석 답변(기억에 남는 휴가)과 겹치지 않는 소재예요.',
    p: [
      ['MP', "My last vacation at home was this past summer, and it turned into an indoor camping trip in our living room.", '최근 집에서 보낸 휴가는 지난여름이었는데, 우리 집 거실에서 하는 실내 캠핑이 됐어요.'],
      ['Body', "We had actually planned to go camping in Gapyeong, but it rained nonstop for the whole week. The boys were so disappointed that I felt terrible. So my wife had an idea. We pushed the sofa against the wall and set up our real tent right in the middle of the living room. We turned off all the lights, hung a camping lantern from the ceiling, and played a sound of a campfire on the TV.", '원래 가평으로 캠핑을 가려고 했는데, 일주일 내내 비가 쉬지 않고 왔어요. 아이들이 너무 실망해서 마음이 정말 안 좋았어요. 그때 아내가 아이디어를 냈어요. 소파를 벽 쪽으로 밀고 거실 한가운데에 진짜 텐트를 쳤어요. 불을 다 끄고 천장에 캠핑 랜턴을 매달고, TV로 모닥불 소리를 틀었어요.'],
      ['Body', "Since we couldn't have a real fire, we tried to make s'mores in the microwave. Nobody told me that marshmallows explode in there. One of them puffed up to the size of a tennis ball and covered the whole microwave. The boys thought it was the best thing they'd ever seen.", '진짜 불을 피울 수 없어서 전자레인지로 스모어를 만들어 보려 했어요. 마시멜로가 전자레인지에서 터진다는 걸 아무도 말 안 해줬어요. 하나가 테니스공만 하게 부풀더니 전자레인지 안을 다 덮어버렸어요. 아이들은 살면서 본 것 중에 최고라고 생각했죠.'],
      ['Conclusion', "We slept in the tent for three nights, and my back still remembers it. But when I asked the boys what the best part of summer was, they both said the living room camping.", '사흘 밤을 텐트에서 잤는데, 제 허리가 아직도 기억해요. 그래도 아이들한테 여름에 뭐가 제일 좋았냐고 물었더니 둘 다 거실 캠핑이라고 했어요.']
    ],
    v: [['turn into', '~으로 바뀌다'], ['nonstop', '쉬지 않고'], ['disappointed', '실망한'], ['push A against B', 'A를 B 쪽으로 밀다'], ['set up a tent', '텐트를 치다'], ['hang', '매달다'], ['microwave', '전자레인지'], ['explode', '터지다, 폭발하다'], ['puff up', '부풀다'], ['the size of', '~만 한 크기'], ['the best part of', '~의 가장 좋은 점']]
  }]
},
{
  id: 'biztrip', group: '서베이', icon: '🧳', title: '출장',
  desc: '서베이: 휴가/출장 – 국내·해외 출장. 직장인이라면 고르기 좋은 주제예요. 회사·업무 답변(보안 담당, 삼성메디슨)과 소재를 공유해요.',
  items: [{
    t: '묘사', q: 'You indicated that you go on business trips. Tell me about a place you have traveled to for work. What was it like?',
    qk: '출장을 간다고 하셨는데, 업무로 가본 곳에 대해 말해주세요. 어떤 곳이었나요?',
    tip: '장소 묘사 = 행사장(규모·분위기) vs 도시(차분함·구시가지)의 대조. 내 역할(병원들의 보안 질문에 답하기)을 한 문장 넣으면 직장 답변과 이어져요. 아들들 초콜릿 이야기로 가족을 살짝 연결.',
    p: [
      ['MP', "The place I've been to most for work is Düsseldorf, in Germany. Every November, the world's biggest medical trade fair, MEDICA, is held there, and my company always has a big booth.", '업무로 가장 많이 가본 곳은 독일 뒤셀도르프예요. 매년 11월에 세계 최대 의료기기 박람회인 메디카가 거기서 열리는데, 저희 회사가 항상 큰 부스를 내요.'],
      ['Body', "The fair itself is huge. There are about seventeen halls, and each one is the size of several soccer fields, packed with everything from hospital beds to surgical robots. Our booth shows off our newest ultrasound machines, and my job is to answer questions from hospitals about security, like how we protect patient data. In fact, these days almost every hospital asks about it.", '박람회 자체가 엄청 커요. 전시관이 열일곱 개쯤 되는데 하나하나가 축구장 몇 개 크기고, 병원 침대부터 수술 로봇까지 온갖 게 꽉 차 있어요. 저희 부스는 최신 초음파 기기를 선보이고, 제 일은 환자 데이터를 어떻게 보호하는지 같은 보안 질문에 병원 관계자들에게 답하는 거예요. 실제로 요즘은 거의 모든 병원이 그걸 물어봐요.'],
      ['Body', "The city is the opposite of the fair. It's calm and pretty, with a long walkway along the Rhine River and an old town full of small breweries. After a long day at the booth, my team usually goes there for a local dark beer and a giant pork knuckle. The first time I ordered one, I couldn't believe it was for just one person.", '도시는 박람회와 정반대예요. 라인강을 따라 긴 산책로가 있고 작은 양조장이 가득한 구시가지가 있어서 차분하고 예뻐요. 부스에서 긴 하루를 보내고 나면 팀원들이랑 보통 거기 가서 그 지역 흑맥주에 커다란 돼지 족발 요리를 먹어요. 처음 시켰을 땐 그게 1인분이라는 게 믿기지 않았어요.'],
      ['Conclusion', "It's exhausting, but I always come back with new ideas. And my boys always ask for German chocolate, so half my suitcase is full of it on the way home.", '정말 피곤하지만 늘 새로운 아이디어를 얻어서 돌아와요. 그리고 아들들이 독일 초콜릿을 꼭 사 오라고 해서 돌아오는 길엔 캐리어 절반이 초콜릿이에요.']
    ],
    v: [['trade fair', '박람회'], ['be held', '열리다, 개최되다'], ['booth', '부스'], ['the size of', '~만 한 크기'], ['show off', '선보이다, 자랑하다'], ['patient data', '환자 데이터'], ['walkway', '산책로'], ['old town', '구시가지'], ['brewery', '양조장'], ['pork knuckle', '독일식 족발'], ['exhausting', '진이 빠지는']]
  }, {
    t: '루틴', q: 'What do you usually do when you go on a business trip? Describe what you do from preparing for the trip until you come back.',
    qk: '출장을 가면 주로 무엇을 하나요? 준비부터 돌아올 때까지 하는 일을 설명해 주세요.',
    tip: '루틴 = 준비(보안 담당자다운 출장용 노트북·사생활 보호 필름·공용 와이파이 금지) → 출장 중(긴 하루·시차 때문에 아침 시간에 영상통화) → 돌아와서(노트북 점검·시차 적응). 직업이 드러나는 디테일이 기억에 남아요.',
    p: [
      ['MP', "Because I work in cybersecurity, my business trip routine is a little different from most people's, and it starts with my laptop.", '사이버보안 일을 하다 보니 제 출장 루틴은 남들과 좀 다른데, 노트북에서부터 시작해요.'],
      ['Body', "I never take my regular work laptop abroad. Instead, I borrow a clean travel laptop from my team that has almost no data on it. I also put a privacy screen on my phone, and I never connect to public Wi-Fi at airports or hotels. My coworkers tease me for being paranoid, but that's literally my job. Then I pack light, just a carry-on, because waiting for luggage is a waste of time.", '평소 쓰는 업무용 노트북은 절대 해외에 안 가져가요. 대신 팀에서 데이터가 거의 없는 깨끗한 출장용 노트북을 빌려요. 휴대폰엔 사생활 보호 필름을 붙이고, 공항이나 호텔의 공용 와이파이엔 절대 접속 안 해요. 동료들은 제가 너무 예민하다고 놀리는데, 그게 말 그대로 제 일이거든요. 그리고 짐은 기내용 가방 하나로 가볍게 싸요. 수하물 기다리는 건 시간 낭비니까요.'],
      ['Body', "During the trip, my days are long. I have breakfast at the hotel around seven, spend the day in meetings or at our booth, and usually have dinner with customers. Because of the time difference, I video call my family right before bed, which is breakfast time in Seoul. My younger son always holds up his cereal bowl and asks what I ate.", '출장 중엔 하루가 길어요. 7시쯤 호텔에서 아침을 먹고, 하루 종일 회의나 부스에 있다가, 저녁은 보통 고객들이랑 먹어요. 시차 때문에 자기 직전에 가족이랑 영상통화를 하는데, 서울은 그때가 아침 시간이에요. 작은아들은 늘 시리얼 그릇을 들어 보이면서 아빠는 뭐 먹었냐고 물어요.'],
      ['Conclusion', "When I get back, my team checks the travel laptop for anything strange before it goes back on the shelf. And then I spend about three days fighting jet lag.", '돌아오면 출장용 노트북을 선반에 다시 올려놓기 전에 팀에서 이상한 게 없는지 점검해요. 그리고 사흘 정도는 시차랑 싸워요.']
    ],
    v: [['abroad', '해외로'], ['privacy screen', '사생활 보호 필름'], ['public Wi-Fi', '공용 와이파이'], ['tease', '놀리다'], ['paranoid', '지나치게 걱정하는, 예민한'], ['pack light', '짐을 가볍게 싸다'], ['carry-on', '기내용 가방'], ['a waste of time', '시간 낭비'], ['time difference', '시차'], ['video call', '영상통화(하다)'], ['jet lag', '시차증']]
  }, {
    t: '비교', q: 'How have business trips changed compared to the past? What are the biggest differences?',
    qk: '출장은 과거와 비교해 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: '비교 유형. Past(두 시간 회의에도 비행기, 출장 = 혜택, 팀장님의 보스턴 2박 3일 일화) → Present(팬데믹 후 화상회의, 꼭 필요할 때만, 예산 엄격, 안전 브리핑) → 아빠로서의 개인 의견으로 마무리.',
    p: [
      ['MP', "Business trips have changed a lot since I started working, mostly because of video calls.", '제가 일을 시작한 뒤로 출장은 많이 변했는데, 주로 화상통화 때문이에요.'],
      ['Past', "When I was a junior employee, about fifteen years ago, we flew overseas for almost everything, even a two-hour meeting. My team leader once flew to Boston and back in three days just to shake hands with a partner company. Trips were also kind of a perk. You got to see a new city, and the company paid for nice dinners.", '15년 전쯤 제가 신입이었을 땐 두 시간짜리 회의에도 해외로 날아갔어요. 팀장님은 협력사랑 악수 한 번 하려고 2박 3일로 보스턴에 다녀오신 적도 있어요. 출장은 일종의 혜택이기도 했어요. 새로운 도시도 구경하고, 회사가 근사한 저녁도 사줬으니까요.'],
      ['Present', "After the pandemic, most meetings moved online. Now we only travel when we really need to be there, like a trade fair or a security inspection at a factory. The company is also much stricter about budgets, so we fly economy and stay at simpler hotels. On the other hand, companies care more about safety now. Before I leave, I get a security briefing about the country, and our travel app keeps track of where I am in case something happens.", '팬데믹 이후로 회의는 대부분 온라인으로 옮겨갔어요. 지금은 박람회나 공장 보안 점검처럼 꼭 현장에 있어야 할 때만 가요. 회사도 예산에 훨씬 엄격해져서 이코노미석을 타고 더 간소한 호텔에 묵어요. 반면에 안전은 더 신경 써요. 떠나기 전에 그 나라에 대한 보안 브리핑을 받고, 출장 앱이 무슨 일이 생길 경우를 대비해 제 위치를 계속 확인해요.'],
      ['Conclusion', "So there are fewer trips, and they're less glamorous, but they're more meaningful. And from my point of view as a dad of two boys, I'm happy to spend more nights at home.", '그래서 출장은 줄고 덜 화려해졌지만 더 의미 있어졌어요. 그리고 아들 둘 아빠 입장에서는 집에서 자는 날이 많아진 게 좋아요.']
    ],
    v: [['junior employee', '신입·하급 직원'], ['fly overseas', '해외로 날아가다'], ['shake hands with', '~와 악수하다'], ['partner company', '협력사'], ['perk', '혜택, 특전'], ['move online', '온라인으로 옮겨가다'], ['inspection', '점검'], ['strict about', '~에 엄격한'], ['security briefing', '보안 브리핑'], ['keep track of', '~을 계속 파악하다'], ['glamorous', '화려한'], ['meaningful', '의미 있는']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable business trip you have had. What happened, and why was it memorable?',
    qk: '기억에 남는 출장에 대해 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: 'Problem 유형. 약속(작은아들 생일 저녁) → 폭설로 결항(위기) → 공항 바닥에서 밤샘 → 마지막 한 자리(반전) → 정장 차림으로 식당 도착(감동). 지키지 못할 약속은 안 하려고 아들에게 말하지 않은 디테일이 포인트.',
    p: [
      ['MP', "The most memorable business trip was two years ago, when I almost missed my younger son's birthday because of a snowstorm in Germany.", '가장 기억에 남는 출장은 2년 전, 독일 폭설 때문에 작은아들 생일을 놓칠 뻔했던 출장이에요.'],
      ['Body', "I'd been at the trade fair in Düsseldorf for a week, and I'd promised him I'd be home for his birthday dinner. But when I took the train to Frankfurt for my flight, every flight had been canceled because of heavy snow. Hundreds of people were lined up at the counter, and the airline gave us nothing but a blanket and a bottle of water. I ended up sleeping on the floor next to a family from Brazil.", '뒤셀도르프 박람회에 일주일 있었는데, 아들한테 생일 저녁엔 꼭 집에 가겠다고 약속했어요. 그런데 비행기를 타려고 기차로 프랑크푸르트에 갔더니 폭설로 모든 항공편이 결항됐더라고요. 수백 명이 카운터 앞에 줄을 섰고, 항공사는 담요 한 장이랑 물 한 병 말고는 아무것도 안 줬어요. 결국 브라질에서 온 가족 옆 바닥에서 잤어요.'],
      ['Body', "At five in the morning, I checked the app again and found one seat left on a flight through Munich. I grabbed it without even looking at the price. I didn't tell my son, because I didn't want to make a promise I couldn't keep. I landed in Seoul at five p.m. and took a taxi straight to the restaurant, still in my wrinkled suit.", '새벽 5시에 앱을 다시 봤더니 뮌헨 경유 항공편에 딱 한 자리가 남아 있었어요. 가격도 안 보고 바로 잡았어요. 지키지 못할 약속을 하기 싫어서 아들한텐 말하지 않았어요. 오후 5시에 서울에 내려서 구겨진 정장 차림 그대로 택시를 타고 식당으로 직행했어요.'],
      ['Conclusion', "When I walked in, my son screamed and ran to hug me, and my wife just laughed and shook her head. He gave me the biggest piece of cake. I've been on a lot of trips, but that taxi ride is the one I'll never forget.", '들어가자마자 아들이 소리를 지르며 달려와 안겼고, 아내는 그냥 웃으면서 고개를 저었어요. 아들은 제일 큰 케이크 조각을 저한테 줬어요. 출장을 많이 다녔지만 그 택시는 절대 잊지 못할 거예요.']
    ],
    v: [['snowstorm', '폭설, 눈보라'], ['promise', '약속하다'], ['be canceled', '취소되다, 결항되다'], ['line up', '줄을 서다'], ['nothing but', '~밖에 없는'], ['end up -ing', '결국 ~하게 되다'], ['grab', '잡다, 얼른 차지하다'], ['without even -ing', '~하지도 않고'], ["a promise I couldn't keep", '지키지 못할 약속'], ['land', '착륙하다'], ['wrinkled', '구겨진'], ["shake one's head", '고개를 젓다']]
  }]
},
{
  id: 'work', group: '서베이', icon: '💼', title: '회사·업무',
  desc: '배경 설문: 직장인(일하고 있음). 회사·사무실 묘사, 하루 업무 루틴, 기억에 남는 프로젝트가 자주 나와요.',
  items: [{
    t: '묘사', q: 'You indicated that you work at a company. Tell me about your company. What does it do, and what does your office look like?',
    qk: '회사에 다닌다고 하셨는데, 회사에 대해 말해주세요. 무슨 일을 하는 회사이고 사무실은 어떻게 생겼나요?',
    tip: '회사 소개는 짧게(무슨 회사 + 내 역할), 묘사는 사무실 공간에 집중. 보안팀 전용 방·관제 화면 같은 디테일 + "처음엔 싫었는데 지금은 좋다"(과거/현재 대조) + 다른 회사 다니는 친구의 반응.',
    p: [
      ['MP', "I work for Samsung Medison. It's part of the Samsung group, and we make medical equipment, mainly ultrasound machines that hospitals use to check on babies and internal organs. I'm in charge of cybersecurity, so my job is to protect our company systems and the machines themselves from hackers.", '저는 삼성메디슨에 다녀요. 삼성 계열사인데, 의료기기, 주로 병원에서 태아나 장기를 볼 때 쓰는 초음파 기기를 만들어요. 저는 사이버보안 담당이라, 회사 시스템과 기기 자체를 해커로부터 지키는 게 제 일이에요.'],
      ['Body', "Our Seoul office has an open layout, with long white desks and no cubicles. But my team works in a separate room with a keycard lock, because we deal with a lot of sensitive information. On one wall, there are big screens that show what's happening on our network in real time, so it kind of looks like a control room in a movie.", '서울 사무실은 칸막이 없이 긴 흰색 책상이 놓인 개방형 구조예요. 그런데 저희 팀은 민감한 정보를 많이 다뤄서 카드키로 잠기는 별도의 방에서 일해요. 한쪽 벽엔 네트워크 상황을 실시간으로 보여주는 큰 화면들이 있어서, 좀 영화 속 관제실 같아요.'],
      ['Body', "I'm not gonna lie, when I first joined, I didn't like that room. It felt cold and way too quiet, and I missed chatting with people from other teams. But now I actually like it, because I can focus without any interruptions, and my team is really close. My friend who works at a game company says it sounds like a spy movie, and he's a little jealous.", '솔직히 처음 입사했을 땐 그 방이 별로였어요. 차갑고 너무 조용했고, 다른 팀 사람들이랑 수다 떠는 게 그리웠거든요. 그런데 지금은 오히려 좋아요. 방해 없이 집중할 수 있고, 팀원들끼리도 정말 끈끈하거든요. 게임 회사에 다니는 친구는 첩보 영화 같다며 좀 부러워해요.'],
      ['Conclusion', "So it's not perfect, but it's a pretty nice place to spend nine hours a day.", '그래서 완벽하진 않지만, 하루 아홉 시간을 보내기엔 꽤 괜찮은 곳이에요.']
    ],
    v: [['medical equipment', '의료기기'], ['internal organs', '내장 기관, 장기'], ['be in charge of', '~을 담당하다'], ['open layout', '개방형 구조'], ['cubicle', '칸막이 자리'], ['keycard', '카드키'], ['sensitive information', '민감한 정보'], ['in real time', '실시간으로'], ['control room', '관제실'], ['interruption', '방해, 중단']]
  }, {
    t: '루틴', q: 'Tell me about what you usually do at work. Describe a typical workday from beginning to end.',
    qk: '회사에서 주로 무엇을 하나요? 일반적인 하루 업무를 처음부터 끝까지 설명해 주세요.',
    tip: '오전(회의) vs 오후(집중 업무)로 나누면 구조가 깔끔해요. 시간 표현(At ten, After lunch, Around six)으로 흐름을 보여주세요.',
    p: [
      ['MP', "A typical day for me is basically checking for threats in the morning and working on projects in the afternoon.", '제 일반적인 하루는 기본적으로 오전엔 위협 점검, 오후엔 프로젝트 업무예요.'],
      ['Body', "I get to the office around nine and start with a coffee while checking the security alerts from overnight. Most of them are nothing, but I have to make sure. At ten, my team has a quick stand-up meeting where everyone shares what they're working on. Then I usually meet with the developers who build the software for our ultrasound machines, to review the security of new features before they're released.", '9시쯤 출근해서 커피 마시며 밤사이 들어온 보안 경보를 확인하면서 시작해요. 대부분은 별일 아니지만 확인은 해야 하거든요. 10시엔 팀 전체가 각자 하는 일을 공유하는 짧은 스탠드업 회의를 해요. 그다음엔 보통 초음파 기기 소프트웨어를 만드는 개발자들을 만나서, 새 기능이 출시되기 전에 보안을 검토해요.'],
      ['Body', "After lunch, which I usually eat with my coworkers at a nearby Korean restaurant, I finally get some time to focus. I analyze logs, update our security rules, and write reports. Sometimes I even send fake phishing emails to our employees as training, to see who clicks. That's when I put my headphones on, and nobody bothers me. Around six, I wrap things up and make a to-do list for the next day.", '보통 동료들이랑 근처 한식집에서 점심을 먹고 나면, 드디어 집중할 시간이 생겨요. 로그를 분석하고, 보안 규칙을 업데이트하고, 보고서를 써요. 가끔은 훈련용으로 직원들한테 가짜 피싱 메일을 보내서 누가 클릭하는지 보기도 해요. 그때 헤드폰을 끼면 아무도 방해 안 해요. 6시쯤 일을 마무리하고 다음 날 할 일 목록을 만들어요.'],
      ['Conclusion', "Some days, I'm totally swamped, especially when a new threat is in the news, and sometimes my phone rings at 2 a.m. But most days are pretty manageable. And I'm lucky my team is really nice.", '특히 새로운 위협이 뉴스에 나오면 미친 듯이 바쁘고, 가끔은 새벽 2시에 전화가 오기도 해요. 그래도 대부분은 꽤 할 만해요. 그리고 팀원들이 정말 좋아서 운이 좋아요.']
    ],
    v: [['typical', '일반적인, 전형적인'], ['stand-up meeting', '짧은 일일 회의'], ['work on', '~을 작업하다'], ['security alert', '보안 경보'], ['make sure', '확인하다'], ['release', '출시하다'], ['analyze', '분석하다'], ['phishing email', '피싱 메일'], ['bother', '방해하다'], ['wrap things up', '일을 마무리하다'], ['to-do list', '할 일 목록'], ['manageable', '감당할 만한']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable project or experience you had at work. What happened, and why was it memorable?',
    qk: '회사에서 있었던 기억에 남는 프로젝트나 경험을 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: 'Memorable + Problem. 위기(마감 전날 보안 허점 발견) → 밤샘 → 성공의 감정 곡선. 평소 침착한 팀장님이 서성이는 모습(타인의 감정)이 디테일 포인트.',
    p: [
      ['MP', "The most memorable project was getting our new ultrasound machine through a cybersecurity review for the U.S. market last spring, because we almost failed the night before the deadline.", '가장 기억에 남는 프로젝트는 작년 봄 새 초음파 기기의 미국 시장 사이버보안 심사를 통과시킨 일이에요. 마감 전날 밤 거의 망할 뻔했거든요.'],
      ['Body', "In the U.S., a medical device has to prove it's secure before it can be sold. We'd been working on the documents and tests for three months. But at 11 p.m. the night before the deadline, a tester found a security hole in the software that connects the machine to the hospital network. Everybody panicked. My manager, who's usually super calm, was literally pacing around the office.", '미국에선 의료기기가 판매되기 전에 보안이 안전하다는 걸 증명해야 해요. 석 달 동안 서류와 테스트를 준비해 왔어요. 그런데 마감 전날 밤 11시에 테스터가 기기를 병원 네트워크에 연결하는 소프트웨어에서 보안 허점을 발견했어요. 다들 패닉이었죠. 평소 엄청 침착한 팀장님이 말 그대로 사무실을 왔다 갔다 하셨어요.'],
      ['Body', "So we ordered pizza and stayed up all night. The developers fixed the code, and I tested it again and again and rewrote our security report. At 6 a.m., we ran the last test, and it passed. We submitted everything just in time, and a few months later, the machine was approved.", '그래서 피자를 시켜놓고 밤을 새웠어요. 개발자들은 코드를 고치고, 저는 테스트를 몇 번이고 다시 돌리면서 보안 보고서를 새로 썼어요. 아침 6시에 마지막 테스트를 했는데 통과했어요. 아슬아슬하게 전부 제출했고, 몇 달 뒤에 기기가 승인됐어요.'],
      ['Conclusion', "I was completely wiped out, but I've never felt so proud of my team. Now, whenever we have a tough deadline, someone says, 'Remember pizza night,' and we all laugh.", '완전히 녹초가 됐지만, 그렇게 팀이 자랑스러웠던 적은 없었어요. 지금도 빡빡한 마감이 있으면 누군가 "피자 나이트 기억하지?"라고 해서 다 같이 웃어요.']
    ],
    v: [['medical device', '의료기기'], ['prove', '증명하다'], ['security hole', '보안 허점'], ['panic', '당황하다, 패닉에 빠지다'], ['pace around', '서성이다'], ['stay up all night', '밤을 새우다'], ['pass', '통과하다'], ['just in time', '아슬아슬하게 제때'], ['be approved', '승인되다'], ['tough deadline', '빡빡한 마감']]
  }, {
    t: '비교', q: 'How has the way people work in your country changed compared to the past? Compare your workplace with how people worked before.',
    qk: '당신 나라에서 일하는 방식은 과거와 비교해 어떻게 변했나요? 지금 직장과 예전 방식을 비교해 주세요.',
    tip: '비교 유형. 아빠 세대(야근·회식 강요·연공서열) → 지금(유연근무·재택·수평 문화) → 남은 문제(일과 삶의 경계). 아빠 이야기(타인)로 Past를 살려요.',
    p: [
      ['MP', "The way people work in Korea has changed so much that my dad sometimes says my job doesn't look like a real job.", '한국에서 일하는 방식이 너무 많이 바뀌어서, 아빠는 가끔 제 일이 진짜 일 같지 않다고 하세요.'],
      ['Past', "When my dad worked at a big company, people worked six days a week, and nobody went home before the boss. Company dinners happened almost every week, and you had to drink whether you wanted to or not. Everything was about seniority. Young employees didn't speak up in meetings, and you called everyone by their title, like 'Manager Kim.'", '아빠가 대기업에 다니실 땐 주 6일 일했고, 아무도 상사보다 먼저 퇴근하지 않았대요. 회식이 거의 매주 있었고, 원하든 원치 않든 술을 마셔야 했대요. 모든 게 연차 중심이었어요. 신입은 회의에서 의견을 말하지 않았고, 모두를 "김 부장님"처럼 직함으로 불렀대요.'],
      ['Present', "At my company, we have flexible hours, so I can start anywhere between eight and ten. We work from home twice a week, and company dinners are rare and totally optional. We even call each other by our English names, so I call my team leader 'Daniel.' People are encouraged to share ideas, no matter how junior they are. The downside is that with work chats on our phones, it's hard to fully switch off at night.", '우리 회사는 유연근무제라서 8시에서 10시 사이 아무 때나 출근할 수 있어요. 일주일에 두 번 재택근무를 하고, 회식은 드물고 완전히 자율이에요. 서로 영어 이름으로 불러서, 저는 팀장님을 "다니엘"이라고 불러요. 연차가 낮아도 아이디어를 내라고 장려해요. 단점은 폰에 업무 메신저가 있어서 밤에 완전히 꺼지기가 어렵다는 거예요.'],
      ['Conclusion', "So all in all, work is much more flexible and fair now. My dad is a little jealous, but he also thinks we're too soft.", '그래서 전반적으로 일은 훨씬 유연하고 공정해졌어요. 아빠는 좀 부러워하시면서도 우리가 너무 무르다고 생각하세요.']
    ],
    v: [['six days a week', '주 6일'], ['company dinner', '회식'], ['whether ~ or not', '~하든 안 하든'], ['seniority', '연공서열, 연차'], ['speak up', '의견을 말하다'], ['title', '직함'], ['flexible hours', '유연근무제'], ['work from home', '재택근무하다'], ['optional', '선택적인, 자율의'], ['junior', '연차가 낮은'], ['switch off', '(일에서) 완전히 벗어나다']]
  }, {
    t: '묘사', q: 'Tell me about the people you work with. What are they like, and how do you get along with them?',
    qk: '함께 일하는 사람들에 대해 말해주세요. 어떤 사람들이고, 어떻게 지내나요?',
    tip: '사람 묘사 유형. 팀 전체 소개 → 인물 2명(팀장 Daniel, 커피 중독 막내) → 관계·분위기. 인물마다 특징 하나 + 에피소드 하나면 충분해요. 회사 묘사·루틴 답변의 팀 이야기와 이어져요.',
    p: [
      ['MP', "I work with about ten people on the security team, and honestly, they're one of the main reasons I like my job.", '보안팀에서 열 명쯤 같이 일하는데, 솔직히 제가 일을 좋아하는 주된 이유 중 하나가 그 사람들이에요.'],
      ['Body', "My team leader, Daniel, is in his fifties, and he's the calmest person I've ever met. When something goes wrong, like a server attack at midnight, everyone panics except him. He just says, Okay, let's look at the facts, and somehow that calms everyone down. I've learned a lot from watching him handle pressure.", '팀장님 Daniel은 50대인데, 제가 만나본 사람 중에 제일 침착해요. 한밤중에 서버 공격 같은 일이 터지면 다들 당황하는데 팀장님만 안 그래요. 그냥 자, 사실부터 보자 하시는데, 그 말에 왠지 모두가 진정돼요. 팀장님이 압박을 다루는 걸 보면서 많이 배웠어요.'],
      ['Body', "Then there's our youngest member, Jiwoo, who joined two years ago. She's brilliant at analyzing malware, but she's also completely addicted to coffee. She drinks at least four iced Americanos a day, even in winter. We joke that if she ever quits coffee, our whole security system will go down.", '그리고 2년 전에 들어온 막내 지우 씨가 있어요. 악성코드 분석은 정말 뛰어난데, 완전히 커피 중독이기도 해요. 한겨울에도 아이스 아메리카노를 하루에 최소 네 잔은 마셔요. 지우 씨가 커피를 끊으면 우리 보안 시스템 전체가 다운될 거라고 농담해요.'],
      ['Conclusion', "Because our work can be stressful, we really look out for each other. We have lunch together almost every day, and once a month we go out for dinner, usually Korean barbecue. They're not just coworkers to me. They're more like a second family.", '일이 스트레스가 많다 보니 서로 정말 잘 챙겨요. 거의 매일 같이 점심을 먹고, 한 달에 한 번은 보통 고깃집으로 회식을 가요. 저한텐 그냥 동료가 아니에요. 제2의 가족에 더 가까워요.']
    ],
    v: [['team leader', '팀장'], ['calm ~ down', '~을 진정시키다'], ['panic', '당황하다, 겁에 질리다'], ['handle pressure', '압박을 견디다·다루다'], ['brilliant at', '~에 뛰어난'], ['malware', '악성코드'], ['be addicted to', '~에 중독되다'], ['go down', '다운되다, 멈추다'], ['look out for each other', '서로 챙기다'], ['coworker', '동료'], ['a second family', '제2의 가족']]
  }]
},
{
  id: 'concert', group: '서베이', icon: '🎤', title: '공연·콘서트',
  desc: '서베이: 여가 활동 – 공연보기/콘서트보기. 좋아하는 공연·공연장 묘사, 공연 전후 루틴, 첫 공연 경험이 빈출.',
  items: [{
    t: '묘사', q: 'You indicated that you go to concerts. What kind of concerts do you like? Tell me about a concert venue you often go to.',
    qk: '콘서트에 간다고 하셨는데, 어떤 콘서트를 좋아하나요? 자주 가는 공연장에 대해 말해주세요.',
    tip: '작은 클럽 vs 큰 경기장 공연의 대조가 핵심. 감각 묘사(계단에서 들리는 베이스, 어두운 조명)로 장소를 생생하게.',
    p: [
      ['MP', "I'm mostly into indie and R&B concerts, and the venue I go to the most is a small live club in Hongdae.", '저는 주로 인디와 R&B 공연을 좋아하고, 가장 자주 가는 공연장은 홍대의 작은 라이브 클럽이에요.'],
      ['Body', "It's in a basement, so when you walk down the stairs, you can already hear the bass. It only holds about two hundred people, and there are no seats, so everyone stands right in front of the stage. The lighting is dim, and the walls are covered with posters of bands that have played there.", '지하에 있어서 계단을 내려가면 벌써 베이스 소리가 들려요. 2백 명 정도밖에 안 들어가고 좌석이 없어서 다들 무대 바로 앞에 서 있어요. 조명은 어둑하고, 벽은 거기서 공연한 밴드들의 포스터로 덮여 있어요.'],
      ['Body', "What I love is how close you are to the musicians. Unlike big stadium concerts, where the singer looks like a tiny dot, here you can see their faces and even chat with them after the show. The sound isn't always perfect, and it gets really hot and crowded, but the energy is amazing.", '제가 좋아하는 건 뮤지션과 정말 가깝다는 거예요. 가수가 작은 점처럼 보이는 큰 경기장 공연과 달리, 여기선 얼굴도 보이고 공연 후에 이야기도 나눌 수 있어요. 음향이 늘 완벽하진 않고 엄청 덥고 붐비지만, 에너지가 대단해요.'],
      ['Conclusion', "Tickets are usually only about thirty dollars, too, so I go at least once a month.", '티켓도 보통 3~4만 원 정도라서, 최소 한 달에 한 번은 가요.']
    ],
    v: [['venue', '공연장, 장소'], ['basement', '지하'], ['bass', '베이스(저음)'], ['hold', '(인원을) 수용하다'], ['dim', '어둑한'], ['covered with', '~로 덮인'], ['unlike', '~와 달리'], ['a tiny dot', '작은 점'], ['crowded', '붐비는'], ['at least', '최소한']]
  }, {
    t: '루틴', q: 'What do you usually do before and after a concert? Describe your routine.',
    qk: '콘서트 전후에 주로 무엇을 하나요? 루틴을 설명해 주세요.',
    tip: 'Before → During → After. "예전엔 다 찍었는데 지금은 안 찍는다"(used to)로 과거/현재 대조를 넣었어요.',
    p: [
      ['MP', "Going to a concert is kind of a whole-day event for me, and I have a routine I always follow.", '콘서트 가는 건 저한텐 하루 종일 걸리는 행사 같은 거라서, 늘 따르는 루틴이 있어요.'],
      ['Body', "A few days before, I listen to the band's latest album over and over so I can sing along. On the day, I go to the venue early to line up, because it's first come, first served for spots near the stage. While I'm waiting, I chat with other fans in line. It's funny how quickly you make friends when you love the same music.", '며칠 전부터 따라 부를 수 있도록 그 밴드의 최신 앨범을 반복해서 들어요. 당일엔 무대 근처 자리가 선착순이라 일찍 가서 줄을 서요. 기다리면서 줄 선 다른 팬들이랑 수다를 떨어요. 같은 음악을 좋아하면 정말 금방 친해지는 게 신기해요.'],
      ['Body', "During the concert, I try not to film too much. I used to record every single song on my phone, but I never watched those videos again. So now I just take a couple of pictures and enjoy the moment.", '공연 중엔 너무 많이 찍지 않으려고 해요. 예전엔 모든 곡을 휴대폰으로 녹화했는데, 그 영상들을 다시 본 적이 없어요. 그래서 이제는 사진 몇 장만 찍고 그 순간을 즐겨요.'],
      ['Conclusion', "Afterward, my friends and I grab a late-night bite, like tteokbokki, and talk about our favorite moments. And on the way home, I listen to the setlist again. It's like the concert keeps going.", '끝나면 친구들이랑 떡볶이 같은 야식을 먹으면서 가장 좋았던 순간을 얘기해요. 그리고 집에 가는 길엔 세트리스트를 다시 들어요. 공연이 계속되는 느낌이에요.']
    ],
    v: [['whole-day event', '하루 종일 걸리는 행사'], ['over and over', '반복해서'], ['sing along', '따라 부르다'], ['line up', '줄을 서다'], ['first come, first served', '선착순'], ['spot', '자리'], ['film', '촬영하다'], ['enjoy the moment', '순간을 즐기다'], ['grab a bite', '간단히 먹다'], ['setlist', '공연 곡 목록']]
  }, {
    t: '과거경험', q: 'Tell me about the first concert or performance you ever went to. When was it, who did you go with, and what was it like?',
    qk: '처음 가본 콘서트나 공연에 대해 말해주세요. 언제였고, 누구와 갔으며, 어땠나요?',
    tip: 'First experience. MP에 "언제 + 누구와 + 반전 포인트(부모님 몰래)"를 다 넣어 첫 30초에 호기심을 끌어요. 결말의 반전(뉴스에 찍힘)이 기억에 남는 디테일.',
    p: [
      ['MP', "My first concert was a rock festival when I was in high school, and I went with my best friend without telling our parents.", '제 첫 콘서트는 고등학생 때 간 록 페스티벌이었는데, 제일 친한 친구랑 부모님 몰래 갔어요.'],
      ['Body', "It was a two-day outdoor festival in Incheon. We'd saved our allowance for months to buy tickets, and we told our parents we were studying at the library. I know, terrible. It rained all day, and the ground turned into mud, but nobody cared. Everyone was jumping and screaming, and we got completely soaked.", '인천에서 이틀 동안 열린 야외 페스티벌이었어요. 몇 달 동안 용돈을 모아서 티켓을 샀고, 부모님께는 도서관에서 공부한다고 했어요. 알아요, 최악이죠. 하루 종일 비가 와서 바닥이 진흙탕이 됐는데 아무도 신경 안 썼어요. 다들 뛰고 소리 질렀고, 저희는 완전히 흠뻑 젖었어요.'],
      ['Body', "The best part was when the headliner played their biggest hit, and fifty thousand people sang along in the rain. I got goosebumps. But then, on the way home, my mom called. She'd seen me in the TV news coverage of the festival. Busted!", '최고의 순간은 헤드라이너가 최고 히트곡을 불렀을 때 5만 명이 빗속에서 떼창을 한 거예요. 소름이 돋았어요. 그런데 집에 가는 길에 엄마한테 전화가 왔어요. 페스티벌 TV 뉴스에서 저를 보신 거예요. 딱 걸렸죠!'],
      ['Conclusion', "I was grounded for a month, but you know what? It was totally worth it. That night is when I fell in love with live music.", '한 달 동안 외출 금지를 당했지만, 그거 아세요? 완전히 그럴 가치가 있었어요. 그날 밤 라이브 음악과 사랑에 빠졌거든요.']
    ],
    v: [['allowance', '용돈'], ['turn into mud', '진흙탕이 되다'], ['soaked', '흠뻑 젖은'], ['headliner', '메인 출연자'], ['biggest hit', '최고 히트곡'], ['get goosebumps', '소름이 돋다'], ['news coverage', '뉴스 보도'], ['busted', '딱 걸린'], ['be grounded', '외출 금지를 당하다'], ['fall in love with', '~와 사랑에 빠지다']]
  }, {
    t: '비교', q: 'How have concerts and performances changed compared to the past? What are the differences?',
    qk: '콘서트와 공연은 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. Past(현장 줄서기 예매, 사진 금지, 종이 티켓) → Present(광클 티켓팅, 암표, 폰 촬영, 온라인 생중계) → 의견.',
    p: [
      ['MP', "Concerts themselves are still about the music, but almost everything around them has changed, especially getting tickets.", '콘서트 자체는 여전히 음악이 중심이지만, 그 주변의 거의 모든 게 바뀌었어요. 특히 티켓 구하는 거요.'],
      ['Past', "My wife told me that when she was in high school, she camped out in front of a ticket office overnight to get tickets for her favorite boy band. You paid in cash and got a paper ticket that she still keeps in a box. During the show, nobody filmed anything. You just watched and remembered.", '아내 말로는 고등학생 때 좋아하는 보이밴드 표를 사려고 매표소 앞에서 밤새 줄을 섰대요. 현금으로 내고 종이 티켓을 받았는데, 아내는 아직도 그걸 상자에 보관하고 있어요. 공연 중엔 아무도 촬영을 안 했대요. 그냥 보고 기억했대요.'],
      ['Present', "Now, it's all online, and it's a war. Tickets go on sale at 8 p.m., and popular shows sell out in under a minute. People even go to PC bangs because the internet is faster there. Then resellers sell the tickets for five times the price, which drives me crazy. During the show, half the crowd is filming on their phones. On the bright side, if you can't get a ticket, many concerts are now streamed live online.", '지금은 다 온라인이고 전쟁이에요. 저녁 8시에 예매가 열리면 인기 공연은 1분도 안 돼 매진돼요. 인터넷이 빠르다고 PC방까지 가는 사람도 있어요. 그다음엔 되팔이들이 다섯 배 가격에 파는데, 정말 화가 나요. 공연 중엔 관객 절반이 폰으로 촬영해요. 좋은 점은 표를 못 구해도 이제 많은 콘서트가 온라인으로 생중계된다는 거예요.'],
      ['Conclusion', "So concerts are easier to access but much harder to get into. I sometimes wish I could go back to my wife's high school days, even if I had to wait all night.", '그래서 콘서트는 접하기는 쉬워졌는데 들어가기는 훨씬 어려워졌어요. 밤새 기다려야 하더라도 아내가 고등학생이던 시절로 돌아가고 싶을 때가 있어요.']
    ],
    v: [['camp out', '밤새 줄을 서다, 노숙하다'], ['ticket office', '매표소'], ['film', '촬영하다'], ['go on sale', '판매가 시작되다'], ['sell out', '매진되다'], ['reseller', '되팔이, 암표상'], ['drive me crazy', '나를 미치게 하다'], ['crowd', '관객, 군중'], ['on the bright side', '좋은 점은'], ['stream live', '생중계하다']]
  }, {
    t: '과거경험', q: 'Tell me about the most recent concert or performance you went to. Who did you go with, and what was it like?',
    qk: '가장 최근에 간 콘서트나 공연에 대해 말해주세요. 누구와 갔고 어땠나요?',
    tip: '최근 경험 유형. 배경(올림픽공원 야외 페스티벌, 아내와) → 분위기(돗자리·노을) → 하이라이트(비 오는데 떼창) → 결론. 집(강동)에서 가까운 올림픽공원이라 설정과도 잘 맞아요.',
    p: [
      ['MP', "The most recent concert I went to was an outdoor music festival at Olympic Park last May, and I went with my wife.", '가장 최근에 간 콘서트는 지난 5월 올림픽공원에서 열린 야외 음악 페스티벌이었고, 아내랑 갔어요.'],
      ['Body', "Olympic Park is only about fifteen minutes from our apartment, so it felt like a concert in our own backyard. We left the boys with my parents and got there around three. There were people everywhere, sitting on mats on the grass with wine and chicken. We found a spot near the main stage and just relaxed while indie bands played.", '올림픽공원은 우리 집에서 15분 거리라 꼭 우리 집 뒷마당에서 하는 콘서트 같았어요. 아이들은 부모님께 맡기고 3시쯤 도착했어요. 사람들이 잔디밭 곳곳에 돗자리를 깔고 와인이랑 치킨을 먹고 있었어요. 메인 무대 근처에 자리를 잡고 인디 밴드들 공연을 들으면서 그냥 쉬었어요.'],
      ['Body', "The best moment came at night. Right when the headliner started, it began to rain. Nobody left, though. Everyone put on cheap plastic raincoats and started singing along even louder. Thousands of people were jumping in the rain, and the stage lights were shining through the raindrops. It was absolutely magical.", '최고의 순간은 밤에 왔어요. 메인 가수가 시작하자마자 비가 오기 시작했어요. 그런데 아무도 안 떠났어요. 다들 싸구려 비닐 우비를 입고 더 크게 따라 불렀어요. 수천 명이 빗속에서 뛰고 있었고, 무대 조명이 빗방울 사이로 빛났어요. 정말 마법 같았어요.'],
      ['Conclusion', "We got home soaking wet and worn out, but my wife said it was the most fun we'd had in years. We already have tickets for next year.", '흠뻑 젖고 녹초가 돼서 집에 왔지만, 아내는 몇 년 만에 제일 재밌었다고 했어요. 내년 표도 벌써 샀어요.']
    ],
    v: [['outdoor', '야외의'], ["in one's own backyard", '바로 집 앞에서'], ['leave A with B', 'A를 B에게 맡기다'], ['find a spot', '자리를 잡다'], ['headliner', '메인 출연자'], ['put on', '입다, 걸치다'], ['raincoat', '우비'], ['sing along', '따라 부르다'], ['magical', '마법 같은'], ['soaking wet', '흠뻑 젖은'], ['in years', '몇 년 만에']]
  }]
},
{
  id: 'tv', group: '서베이', icon: '📺', title: 'TV·리얼리티쇼',
  desc: '서베이: 여가 활동 – TV 보기/리얼리티쇼 시청. 좋아하는 프로그램 묘사, TV 시청 방식의 변화, 최근 본 프로그램.',
  items: [{
    t: '묘사', q: 'You indicated that you like watching TV shows. What kind of shows do you like, and what is your favorite one?',
    qk: 'TV 프로그램 보는 걸 좋아한다고 하셨는데, 어떤 프로그램을 좋아하고 가장 좋아하는 건 무엇인가요?',
    tip: '프로그램 설명은 짧게, "왜 좋은지"에 집중. 친구들(단톡방) vs 엄마(시간 낭비)의 상반된 반응이 대조 + 타인의 감정.',
    p: [
      ['MP', "I'm hooked on reality shows, especially dating shows, and my favorite these days is Single's Inferno.", '저는 리얼리티 쇼, 특히 연애 프로그램에 푹 빠져 있는데, 요즘 제일 좋아하는 건 솔로지옥이에요.'],
      ['Body', "It's a Korean dating show on Netflix where a group of single men and women are stuck on a deserted island called 'Inferno.' Couples who match can leave the island for a night and go to a fancy hotel called 'Paradise.' It sounds silly, I know, but it's so addictive.", '넷플릭스의 한국 연애 프로그램인데, 싱글 남녀들이 "지옥도"라는 무인도에 갇혀 있어요. 서로 매칭된 커플은 하룻밤 섬을 떠나 "천국도"라는 고급 호텔에 갈 수 있어요. 유치하게 들리는 거 알지만, 정말 중독성 있어요.'],
      ['Body', "What I love is the drama. Everyone looks perfect, but they get jealous, confused, and awkward just like normal people. My friends and I even have a group chat just for the show, where we argue about who should end up together. My mom, on the other hand, thinks it's a total waste of time, which kind of makes it even more fun to watch.", '제가 좋아하는 건 그 드라마틱한 전개예요. 다들 완벽해 보이는데, 보통 사람들처럼 질투하고 헷갈려하고 어색해해요. 친구들이랑은 이 프로그램 전용 단톡방까지 있어서 누가 이어져야 하는지 논쟁해요. 반면 엄마는 완전 시간 낭비라고 생각하시는데, 그래서 오히려 더 재밌어요.'],
      ['Conclusion', "So it's definitely a guilty pleasure, but after a stressful day, it's exactly what I need.", '그래서 확실히 남몰래 즐기는 낙이지만, 스트레스 받은 날엔 딱 필요한 거예요.']
    ],
    v: [['be hooked on', '~에 푹 빠지다'], ['dating show', '연애 프로그램'], ['stuck on', '~에 갇힌'], ['deserted island', '무인도'], ['silly', '유치한, 바보 같은'], ['addictive', '중독성 있는'], ['awkward', '어색한'], ['end up together', '결국 이어지다'], ['a waste of time', '시간 낭비'], ['guilty pleasure', '남몰래 즐기는 낙']]
  }, {
    t: '비교', q: 'How have TV shows or the way people watch TV changed compared to the past?',
    qk: 'TV 프로그램이나 사람들이 TV를 보는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: '영화 비교 답변과 겹치지 않게 "가족이 함께 보던 TV → 각자 보는 화면"에 초점. 리모컨 쟁탈전 같은 장면 하나가 Past를 생생하게 만들어요.',
    p: [
      ['MP', "The biggest change is that we don't watch TV on the TV's schedule anymore. We watch whatever we want, whenever we want.", '가장 큰 변화는 이제 방송 시간표에 맞춰 TV를 보지 않는다는 거예요. 원하는 걸, 원할 때 봐요.'],
      ['Past', "When I was a kid, my whole family would gather in the living room at 8 p.m. to watch the evening drama. If you missed an episode, that was it. You had to hear what happened from your friends at school the next day. And we always fought over the remote, especially my dad, who always wanted to watch baseball.", '어렸을 땐 온 가족이 저녁 8시에 거실에 모여 일일 드라마를 봤어요. 한 회를 놓치면 그걸로 끝이었어요. 다음 날 학교에서 친구들한테 무슨 일이 있었는지 들어야 했죠. 그리고 늘 리모컨 쟁탈전이 있었어요. 특히 야구만 보려는 아빠랑요.'],
      ['Present', "Now, everyone in my family watches different shows on their own phones or tablets. My parents watch YouTube, my boys watch anime on their tablets, and my wife and I binge-watch reality shows on Netflix. Shows also drop all their episodes at once, so people finish a whole season in one weekend. And Korean shows like Squid Game are watched all over the world now.", '지금은 가족 모두가 각자 휴대폰이나 태블릿으로 다른 프로그램을 봐요. 부모님은 유튜브, 아들들은 태블릿으로 애니메이션, 저랑 아내는 넷플릭스로 리얼리티 쇼를 몰아봐요. 프로그램도 전 회차를 한 번에 공개해서 주말 한 번에 한 시즌을 다 봐요. 그리고 오징어 게임 같은 한국 프로그램을 이제 전 세계가 봐요.'],
      ['Conclusion', "It's way more convenient, but sometimes I miss the days when the whole family watched the same show and talked about it together.", '훨씬 편리해졌지만, 가끔은 온 가족이 같은 프로그램을 보며 함께 이야기하던 시절이 그리워요.']
    ],
    v: [['gather', '모이다'], ['episode', '(방송) 회차'], ['that was it', '그걸로 끝이었다'], ['fight over the remote', '리모컨 쟁탈전을 하다'], ['binge-watch', '몰아보다'], ['drop', '(작품을) 공개하다'], ['at once', '한꺼번에'], ['all over the world', '전 세계에서']]
  }, {
    t: '과거경험', q: 'Tell me about a TV show you watched recently that was memorable. What was it about, and why was it memorable?',
    qk: '최근에 본 기억에 남는 TV 프로그램에 대해 말해주세요. 무슨 내용이었고 왜 기억에 남나요?',
    tip: 'Recent 유형. 기대(지루할 것) vs 실제(매회 울었다)의 대조, 그리고 엄마에게 전화한 행동과 엄마의 당황한 반응이 핵심 디테일.',
    p: [
      ['MP', "Recently, I watched a drama called When Life Gives You Tangerines, and I'm not gonna lie, I cried in almost every episode.", '최근에 폭싹 속았수다라는 드라마를 봤는데, 솔직히 거의 매회 울었어요.'],
      ['Body', "It's a Netflix series about a woman from Jeju Island, and it follows her whole life, from the 1950s to today: her dreams, her marriage, and her relationship with her mom and her kids. At first, I thought it would be too slow and old-fashioned, but after the first episode, I couldn't stop.", '제주도 출신 여성에 관한 넷플릭스 시리즈인데, 1950년대부터 지금까지 그녀의 일생을 따라가요. 꿈, 결혼, 엄마와 아이들과의 관계까지요. 처음엔 너무 느리고 옛날 얘기일 줄 알았는데, 첫 회를 보고 나서 멈출 수가 없었어요.'],
      ['Body', "What really got me was how much it reminded me of my own mom. There's a scene where the mother gives up her own dream so her daughter can go to college. I called my mom right after that episode just to say thank you, and she was so confused. She said, 'Are you okay? Did something happen?'", '정말 와닿았던 건 우리 엄마가 많이 생각났다는 거예요. 엄마가 딸을 대학에 보내려고 자기 꿈을 포기하는 장면이 있어요. 그 회를 보자마자 그냥 고맙다고 말하려고 엄마한테 전화했는데, 엄마가 엄청 당황하셨어요. "괜찮아? 무슨 일 있어?"라고 하시더라고요.'],
      ['Conclusion', "So it wasn't just a TV show for me. It made me appreciate my family a lot more.", '그래서 저한텐 그냥 드라마가 아니었어요. 가족에게 훨씬 더 감사하게 만들어 줬어요.']
    ],
    v: [['follow', '(이야기가) ~을 따라가다'], ['old-fashioned', '구식의, 옛날 느낌의'], ["couldn't stop", '멈출 수 없었다'], ['what really got me', '정말 와닿았던 건'], ['remind me of', '~을 생각나게 하다'], ['give up', '포기하다'], ['confused', '당황한, 혼란스러운'], ['appreciate', '감사하게 여기다']]
  }, {
    t: '루틴', q: 'When and where do you usually watch TV? Who do you watch it with, and what device do you use?',
    qk: '보통 언제 어디서 TV를 보나요? 누구와 보고, 어떤 기기를 쓰나요?',
    tip: '루틴 유형. 평일(출퇴근·저녁 식사 중 폰/노트북) → 주말(소파에서 몰아보기) → 가족과(본가에서 야구). 기기·장소·사람을 모두 넣으면 질문의 모든 요소에 답한 거예요.',
    p: [
      ['MP', "I don't actually watch much on a real TV anymore. Most of my 'TV time' happens on my phone or my laptop.", '사실 요즘은 진짜 TV로는 별로 안 봐요. 제 "TV 시간"은 대부분 폰이나 노트북에서 일어나요.'],
      ['Body', "On weekdays, I watch short clips on my phone on the subway, like highlights from variety shows. After the kids go to bed, my wife and I watch one episode of whatever drama we're into. We try to stop at one episode, but if it ends on a cliffhanger, we usually fail.", '평일엔 지하철에서 폰으로 예능 하이라이트 같은 짧은 클립을 봐요. 애들이 잠들면 아내랑 빠져 있는 드라마를 한 편 봐요. 한 편에서 멈추려고 하는데, 궁금하게 끝나면 보통 실패해요.'],
      ['Body', "Weekends are when I binge-watch. On Saturday nights, the whole family watches a variety show together on the sofa with a big bowl of popcorn. After the boys go to bed, Seoyun and I watch dating shows and argue about who should end up with who. And when I visit my parents on Sundays, I watch baseball with my dad, because that's the only time he lets anyone touch the remote.", '주말이 몰아보는 날이에요. 토요일 밤엔 온 가족이 소파에서 큰 팝콘 한 그릇이랑 예능을 같이 봐요. 애들이 자러 가면 서윤이랑 연애 프로그램을 보며 누가 누구랑 이어져야 하는지로 싸워요. 그리고 일요일에 부모님 댁에 가면 아빠랑 야구를 보는데, 아빠가 리모컨을 남한테 허락하는 유일한 때예요.'],
      ['Conclusion', "So I watch something almost every day, just not on a TV. I guess my TV is more or less a big monitor now.", '그래서 거의 매일 뭔가를 보긴 하는데, TV로는 아니에요. 제 TV는 이제 거의 큰 모니터인 셈이죠.']
    ],
    v: [['clip', '짧은 영상'], ['variety show', '예능 프로그램'], ['be into', '~에 빠져 있다'], ['cliffhanger', '궁금하게 끝나는 장면'], ['binge-watch', '몰아보다'], ['variety show', '예능'], ['end up with', '~와 이어지다'], ['end up with', '~와 이어지다'], ['remote', '리모컨'], ['I guess', '~인 셈이다, ~인 것 같다']]
  }, {
    t: '과거경험', q: 'Tell me about a TV show you liked when you were a child. Who did you watch it with, and what do you remember about it?',
    qk: '어릴 때 좋아했던 TV 프로그램에 대해 말해주세요. 누구와 봤고, 무엇이 기억나나요?',
    tip: '어린 시절 경험 유형. 배경(TV 한 대, 주말 저녁) → 기억(동생과 채널 싸움, 아빠의 리모컨) → 에피소드(만화 끝나자마자 뉴스) → 지금과 비교. 비교 답변의 TV 스케줄 이야기와 이어져요.',
    p: [
      ['MP', "When I was a kid, my favorite show was a Sunday morning cartoon about a giant robot, and watching it was basically a weekly war with my younger brother.", '어릴 때 제일 좋아한 프로그램은 거대 로봇이 나오는 일요일 아침 만화였는데, 그걸 보는 건 거의 매주 남동생과의 전쟁이었어요.'],
      ['Body', "Back then, we had only one TV, and it was in the living room. The cartoon started at eight, and the rule was simple: whoever woke up first got the best spot right in front of the screen. So my brother and I would set alarms and race out of our room in our pajamas. We once fought so loudly that my dad unplugged the TV, and we missed the whole episode.", '그때는 TV가 거실에 딱 한 대 있었어요. 만화는 8시에 시작했는데, 규칙은 간단했어요. 먼저 일어나는 사람이 화면 바로 앞 명당을 차지하는 거예요. 그래서 동생이랑 알람을 맞춰 놓고 잠옷 바람으로 방에서 뛰쳐나갔어요. 한번은 너무 시끄럽게 싸워서 아빠가 TV 코드를 뽑아버리셨고, 그 회를 통째로 놓쳤어요.'],
      ['Body', "And the moment the cartoon ended, my dad took over the remote for the news. If you missed an episode, that was it. There were no reruns on your phone. You just had to ask your friends at school what happened.", '그리고 만화가 끝나는 순간 아빠가 리모컨을 가져가서 뉴스를 트셨어요. 한 회를 놓치면 그걸로 끝이었어요. 휴대폰으로 다시 보기 같은 건 없었죠. 학교에서 친구들한테 무슨 일이 있었는지 물어봐야 했어요.'],
      ['Conclusion', "Now my sons can watch anything, anytime, on their own tablets, and they never fight over the TV. It's convenient, but part of me misses those Sunday morning races.", '이제 우리 아들들은 각자 태블릿으로 언제든 뭐든 볼 수 있어서 TV 때문에 싸울 일이 없어요. 편하긴 한데, 그 일요일 아침 달리기가 조금은 그리워요.']
    ],
    v: [['cartoon', '만화'], ['whoever', '~하는 사람은 누구든'], ['set an alarm', '알람을 맞추다'], ['race out of', '~에서 뛰쳐나가다'], ["in one's pajamas", '잠옷 바람으로'], ['unplug', '플러그를 뽑다'], ['episode', '(방송의) 회'], ['take over', '넘겨받다, 차지하다'], ['remote', '리모컨'], ['that was it', '그걸로 끝이었다'], ['rerun', '재방송'], ['part of me', '내 마음 한편으로는']]
  }]
},
{
  id: 'beach', group: '서베이', icon: '🏖️', title: '해변가기',
  desc: '서베이: 여가 활동 – 해변 가기. 자주 가는 해변 묘사, 해변에서 하는 일, 어린 시절 해변 경험이 빈출.',
  items: [{
    t: '묘사', q: 'You indicated that you like going to the beach. Describe a beach you often go to. Where is it, and what does it look like?',
    qk: '해변에 가는 걸 좋아한다고 하셨는데, 자주 가는 해변을 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '"해운대처럼 화려하진 않지만"으로 대조하며 시작. 서해 특징(썰물, 갯벌)과 석양 + 비행기 같은 독특한 디테일 하나가 AL 포인트.',
    p: [
      ['MP', "The beach I go to most often is Eurwangni Beach near Incheon Airport. It's only about an hour from Seoul, so it's perfect for a quick day trip.", '제가 가장 자주 가는 해변은 인천공항 근처 을왕리 해수욕장이에요. 서울에서 한 시간 정도라 짧은 당일치기로 딱이에요.'],
      ['Body', "It's not a huge, fancy beach like Haeundae. It's pretty small and calm, with soft sand and a row of seafood restaurants along the shore. Since it's on the West Sea, the tide goes way out in the afternoon, and you can walk really far onto the mudflats. Kids love digging for crabs there.", '해운대처럼 크고 화려한 해변은 아니에요. 꽤 작고 잔잔하고, 고운 모래에 해안을 따라 해산물 식당이 줄지어 있어요. 서해라서 오후엔 물이 멀리까지 빠져서 갯벌로 꽤 멀리 걸어갈 수 있어요. 아이들은 거기서 게 잡는 걸 정말 좋아해요.'],
      ['Body', "The best time to go is at sunset. The sky turns this deep orange, and you can see planes taking off from the airport right over the water. It's kind of romantic. The only downside is that on summer weekends, the traffic to get there is terrible, and the parking lot fills up by ten.", '가장 좋은 때는 해 질 녘이에요. 하늘이 진한 주황색으로 물들고, 바다 바로 위로 공항에서 이륙하는 비행기가 보여요. 좀 낭만적이에요. 유일한 단점은 여름 주말엔 가는 길이 엄청 막히고 주차장이 10시면 꽉 찬다는 거예요.'],
      ['Conclusion', "So I usually borrow my dad's car and go on a day off during the week, eat some grilled clams, watch the sunset, and drive home feeling totally relaxed.", '그래서 보통 아빠 차를 빌려서 평일에 휴가를 내고 가서 조개구이 먹고, 석양 보고, 완전히 느긋한 기분으로 운전해서 돌아와요.']
    ],
    v: [['day trip', '당일치기 여행'], ['a row of', '한 줄로 늘어선'], ['shore', '해안, 물가'], ['the tide goes out', '물이 빠지다(썰물)'], ['mudflat', '갯벌'], ['dig for', '~을 찾아 파다'], ['take off', '이륙하다'], ['fill up', '꽉 차다'], ['day off', '쉬는 날'], ['grilled clams', '조개구이']]
  }, {
    t: '루틴', q: 'What do you usually do when you go to the beach? Who do you go with, and what do you bring?',
    qk: '해변에 가면 주로 무엇을 하나요? 누구와 가고 무엇을 챙겨 가나요?',
    tip: '준비물 → 해변에서 → 저녁 순서. 말과 행동이 다른 친구(발만 담근다더니 제일 먼저 수영) 같은 웃긴 디테일이 대조 역할을 해요.',
    p: [
      ['MP', "When I go to the beach, I usually go with two or three close friends, and our goal is basically to do nothing.", '해변엔 보통 친한 친구 두세 명이랑 가는데, 목표는 기본적으로 아무것도 안 하는 거예요.'],
      ['Body', "Before we leave, we pack a cooler with drinks and snacks, a big mat, a portable speaker, and lots of sunscreen. Once we get there, we find a spot, set up a beach umbrella, and just lie around listening to music. When it gets too hot, we jump in the water. My friend Junho always says he'll just put his feet in, and then he's the first one swimming.", '출발 전에 아이스박스에 음료랑 간식, 큰 돗자리, 휴대용 스피커, 선크림을 잔뜩 챙겨요. 도착하면 자리를 잡고 파라솔을 펴고 음악 들으면서 그냥 누워 있어요. 너무 더우면 물에 뛰어들어요. 친구 준호는 항상 발만 담근다고 하는데, 제일 먼저 수영하고 있어요.'],
      ['Body', "In the evening, we eat at a seafood restaurant. Grilled clams are a must. Then, if it's allowed, we set off some small fireworks on the sand, which is a classic Korean beach thing.", '저녁엔 해산물 식당에서 먹어요. 조개구이는 필수예요. 그리고 허용되는 곳이면 모래사장에서 작은 폭죽을 터뜨리는데, 한국 해변의 국룰이에요.'],
      ['Conclusion', "We usually come back sunburned and covered in sand, but super happy. It's the best way to recharge.", '보통 햇볕에 타고 모래투성이가 돼서 돌아오지만 엄청 행복해요. 최고의 재충전 방법이에요.']
    ],
    v: [['cooler', '아이스박스'], ['portable speaker', '휴대용 스피커'], ['sunscreen', '선크림'], ['beach umbrella', '파라솔'], ['lie around', '빈둥거리며 누워 있다'], ['jump in', '뛰어들다'], ['a must', '필수'], ['set off (some) fireworks', '폭죽을 터뜨리다'], ['sunburned', '햇볕에 탄'], ['covered in sand', '모래투성이인']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at the beach when you were young. What happened?',
    qk: '어렸을 때 해변에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: 'Childhood 유형. 자랑하다(show off) → 사고 → 엄마(걱정 반 화 반)·사촌들(놀림)의 반응. "be supposed to"는 자연스러운 고급 표현.',
    p: [
      ['MP', "When I was about twelve, I got stung by a jellyfish at Haeundae Beach, and it was the most painful and most embarrassing day of my childhood.", '열두 살쯤 해운대에서 해파리에 쏘였는데, 어린 시절 가장 아프고 가장 창피한 날이었어요.'],
      ['Body', "My family went to Busan every summer. That year, I was showing off to my cousins by floating way out past the buoys on a rubber tube, even though I couldn't swim. Out of nowhere, I felt this burning pain on my leg, like someone had touched me with something hot. I screamed so loudly that everyone on the beach turned around.", '우리 가족은 매년 여름 부산에 갔어요. 그해 저는 수영도 못 하면서 사촌들한테 자랑하려고 튜브를 타고 부표 너머 멀리까지 나갔어요. 난데없이 누가 뜨거운 걸 갖다 댄 것처럼 다리가 타는 듯이 아팠어요. 너무 크게 비명을 질러서 해변에 있던 모든 사람이 돌아봤어요.'],
      ['Body', "A lifeguard came running and carried me back to the shore. He poured seawater, not fresh water, on my leg, which I didn't know you were supposed to do. My mom was half worried and half angry, because she'd told me a hundred times not to go out so far. And my cousins? They laughed at my red, swollen leg for the rest of the trip.", '안전요원이 달려와서 저를 해변으로 데려갔어요. 다리에 맹물이 아니라 바닷물을 부어줬는데, 그렇게 해야 하는 줄 몰랐어요. 엄마는 너무 멀리 가지 말라고 백 번은 말했던 터라 반은 걱정하고 반은 화가 나셨어요. 사촌들은요? 여행 내내 빨갛게 부은 제 다리를 보고 웃었어요.'],
      ['Conclusion', "I still have a tiny scar from it. Now, whenever I go to the beach, I always check for jellyfish warnings first.", '아직도 작은 흉터가 있어요. 이제는 해변에 갈 때마다 해파리 주의보부터 확인해요.']
    ],
    v: [['get stung', '쏘이다'], ['jellyfish', '해파리'], ['show off', '자랑하다, 뽐내다'], ['buoy', '부표'], ['burning pain', '타는 듯한 통증'], ['come running', '달려오다'], ['be supposed to', '~해야 하는 것이다'], ['swollen', '부은'], ['scar', '흉터'], ['warning', '주의보, 경고']]
  }, {
    t: '비교', q: 'How have beaches in your country changed compared to the past? What are the differences?',
    qk: '당신 나라의 해변은 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. Past(여름 한철, 바가지, 파라솔 강매) → Present(사계절 여행지, 서핑·카페, 깨끗한 해변) → 아쉬움(물가). 해운대 어린 시절 기억과 연결돼요.',
    p: [
      ['MP', "Korean beaches used to be places you only went to for a few weeks in summer, but now they're popular all year round.", '한국 해변은 예전엔 여름 몇 주만 가는 곳이었는데, 지금은 일 년 내내 인기가 많아요.'],
      ['Past', "When I went to Haeundae as a kid, the beach was packed so tightly with umbrellas that you could barely see the sand. Everything was a rip-off. You had to rent a parasol and a tube from the vendors, and a bowl of instant noodles cost three times the normal price. Once August was over, the beaches were empty, and most shops just closed.", '어렸을 때 해운대에 가면 파라솔이 너무 빽빽해서 모래가 거의 안 보였어요. 전부 바가지였어요. 상인들한테 파라솔이랑 튜브를 빌려야 했고, 컵라면 하나가 평소의 세 배였어요. 8월이 지나면 해변은 텅 비었고 대부분 가게가 그냥 문을 닫았어요.'],
      ['Present', "Now, places like Yangyang on the east coast are popular for surfing even in spring and fall. There are cool beach cafés, guesthouses, and even beach bars with DJs. The beaches are a lot cleaner, too, because local governments crack down on trash and illegal vendors. People also go in winter just to walk on the beach and watch the sunrise.", '지금은 동해안 양양 같은 곳이 봄가을에도 서핑으로 인기예요. 멋진 해변 카페, 게스트하우스, DJ가 있는 비치 바까지 있어요. 지자체가 쓰레기랑 불법 노점을 단속해서 해변도 훨씬 깨끗해졌어요. 겨울엔 그냥 해변을 걷고 일출을 보러 가는 사람들도 있어요.'],
      ['Conclusion', "So beaches have become nicer and more fun, but the thing is, a drink at a beach café can still feel like a rip-off.", '그래서 해변은 더 좋아지고 재밌어졌지만, 문제는 해변 카페 음료 한 잔이 여전히 바가지처럼 느껴질 때가 있다는 거예요.']
    ],
    v: [['all year round', '일 년 내내'], ['packed (so tightly) with', '~로 (빽빽하게) 꽉 찬'], ['barely', '거의 ~ 못하다'], ['rip-off', '바가지'], ['vendor', '상인, 노점상'], ['tube', '튜브'], ['east coast', '동해안'], ['local government', '지자체'], ['crack down on', '~을 단속하다'], ['illegal', '불법의']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you went to the beach. Where did you go, who did you go with, and what happened?',
    qk: '최근에 해변에 간 일에 대해 말해주세요. 어디에 누구와 갔고, 무슨 일이 있었나요?',
    tip: '최근 경험 유형. 배경(지난 8월, 을왕리, 가족) → 활동(모래성 쌓기 대회) → 반전(밀물에 모래성이 사라짐) → 결론(노을). 친구들과 가는 루틴 답변과 다르게 가족 버전이에요.',
    p: [
      ['MP', "The last time I went to the beach was in August, when I took my family to Eurwangni Beach for the day.", '최근에 해변에 간 건 8월이었고, 가족을 데리고 을왕리 해수욕장에 당일치기로 갔어요.'],
      ['Body', "I borrowed my dad's car, and we left early to beat the traffic. The boys had one mission that day: to build the biggest sandcastle on the beach. They set up a whole construction site with buckets and shovels, and my wife and I were their workers. For two hours, I carried water back and forth until my arms were dead.", '아빠 차를 빌려서 차 막히기 전에 일찍 출발했어요. 그날 아이들한테는 미션이 하나 있었어요. 해변에서 제일 큰 모래성을 짓는 거요. 양동이랑 삽으로 공사장을 통째로 차렸고, 아내랑 저는 일꾼이었어요. 두 시간 동안 팔이 빠질 때까지 물을 이리저리 날랐어요.'],
      ['Body', "The castle was amazing. It had towers, walls, and even a moat. Other kids came over to look at it. But we built it way too close to the water, and none of us thought about the tide. When it came in, one wave knocked down a tower, and within ten minutes the whole thing was gone. My younger son was heartbroken.", '모래성은 정말 멋졌어요. 탑도 있고 성벽도 있고 해자까지 있었어요. 다른 아이들도 구경하러 왔어요. 그런데 물에 너무 가까이 지었고, 아무도 밀물을 생각 못 했어요. 물이 들어오자 파도 한 번에 탑이 무너졌고, 10분도 안 돼서 전부 사라졌어요. 작은아들은 정말 속상해했어요.'],
      ['Conclusion', "But then the sun started to set, and the sky turned pink and orange. We sat on the sand eating fried shrimp, and he forgot all about the castle. On the way home, both boys were asleep before we even hit the highway.", '그런데 해가 지기 시작하면서 하늘이 분홍빛, 주황빛으로 물들었어요. 모래사장에 앉아 새우튀김을 먹다 보니 아들은 모래성을 까맣게 잊었어요. 집에 오는 길엔 고속도로에 들어서기도 전에 두 아이 다 잠들었어요.']
    ],
    v: [['for the day', '당일치기로'], ['beat the traffic', '교통 체증을 피하다'], ['sandcastle', '모래성'], ['back and forth', '왔다 갔다'], ['moat', '해자'], ['tide', '조수, 밀물과 썰물'], ['knock down', '무너뜨리다'], ['within', '~ 이내에'], ['heartbroken', '몹시 상심한'], ['start to set', '(해가) 지기 시작하다'], ['forget all about', '~을 까맣게 잊다']]
  }]
},
{
  id: 'cook', group: '서베이', icon: '🍳', title: '요리하기',
  desc: '서베이: 취미 – 요리하기. 자신 있는 요리 묘사, 요리 루틴(장보기~설거지), 기억에 남는 요리 경험이 빈출.',
  items: [{
    t: '묘사', q: 'You indicated that you enjoy cooking. What kinds of dishes do you like to cook? Describe one of your specialties.',
    qk: '요리를 즐긴다고 하셨는데, 어떤 요리를 즐겨 하나요? 자신 있는 요리 하나를 설명해 주세요.',
    tip: '요리 과정 묘사는 순서 연결어(First, then, After that, The final touch)가 핵심. 비결(묵은지)처럼 나만의 포인트를 넣으세요.',
    p: [
      ['MP', "I'm not a professional or anything, but my specialty is kimchi fried rice, and my friends say it's the best they've ever had.", '전문가는 전혀 아니지만, 제 주특기는 김치볶음밥이에요. 친구들은 먹어본 것 중 최고래요.'],
      ['Body', "The secret is using really old, sour kimchi. Fresh kimchi just doesn't have enough flavor. First, I fry some bacon or Spam until it's crispy, then add the chopped kimchi and a spoonful of sugar to balance out the sourness. After that, I add cold rice, a little gochujang, and sesame oil, and stir everything together on high heat.", '비결은 푹 익은 신 김치를 쓰는 거예요. 새 김치는 맛이 충분하지 않거든요. 먼저 베이컨이나 스팸을 바삭하게 볶고, 잘게 썬 김치랑 신맛을 잡아줄 설탕 한 숟가락을 넣어요. 그다음 찬밥, 고추장 약간, 참기름을 넣고 센 불에서 다 같이 볶아요.'],
      ['Body', "The final touch is a fried egg on top with a runny yolk, plus some seaweed flakes. When you break the yolk and mix it in, it's just heaven. And it only takes about fifteen minutes, which is perfect for a busy weeknight. My boys love it too, so I make a big pan for all four of us.", '마무리는 반숙 계란 프라이를 위에 올리고 김가루를 뿌리는 거예요. 노른자를 터뜨려서 섞으면 그냥 천국이에요. 그리고 15분 정도밖에 안 걸려서 바쁜 평일 저녁에 딱이에요. 아들들도 좋아해서 네 식구 먹을 만큼 크게 한 판 만들어요.'],
      ['Conclusion', "Whenever my friends come over, they ask me to make it. It's simple, but it never fails.", '친구들이 놀러 올 때마다 그걸 해달라고 해요. 간단하지만 절대 실패하지 않아요.']
    ],
    v: [['specialty', '주특기, 자신 있는 요리'], ['sour', '신'], ['flavor', '맛, 풍미'], ['crispy', '바삭한'], ['chopped', '잘게 썬'], ['balance out', '균형을 맞추다'], ['stir', '젓다, 볶다'], ['on high heat', '센 불에서'], ['the final touch', '마무리'], ['runny yolk', '흐르는 노른자(반숙)'], ['it never fails', '절대 실패하지 않는다']]
  }, {
    t: '루틴', q: 'When and how often do you cook? Tell me about your cooking routine, from getting ingredients to cleaning up.',
    qk: '언제, 얼마나 자주 요리하나요? 재료 준비부터 정리까지 요리 루틴을 말해주세요.',
    tip: '질문이 "장보기~정리"까지 묻으니 그 순서 그대로. 요리(재밌음) vs 설거지(최악)의 대조, 엄마에게 배운 팁(타인)을 넣었어요.',
    p: [
      ['MP', "I cook about three or four times a week, mostly on Saturday evenings and weekday evenings.", '저는 일주일에 서너 번 요리하는데, 주로 토요일 저녁과 평일 저녁이에요.'],
      ['Body', "On Saturday evenings, I do meal prep for the week. Right after our family trip to the supermarket, I spend about two hours cooking big batches of things like stir-fried pork, seasoned vegetables, and soup. I divide everything into containers and put them in the fridge, so I can just heat them up after work.", '토요일 저녁엔 일주일 치 밀프렙을 해요. 가족이랑 마트에서 장을 보고 오자마자 두 시간 정도 제육볶음, 나물, 국 같은 걸 대량으로 만들어요. 다 용기에 나눠 담아 냉장고에 넣어두면 퇴근 후 데우기만 하면 돼요.'],
      ['Body', "To be honest, cooking is fun, but cleaning up is the worst. There are always a ton of pots and pans. So I try to clean as I go, washing things while something's simmering. My mom taught me that trick, and it really saves time.", '솔직히 요리는 재밌는데 정리가 최악이에요. 냄비랑 프라이팬이 항상 산더미예요. 그래서 뭔가 끓이는 동안 설거지를 하면서 그때그때 치우려고 해요. 엄마가 알려주신 요령인데 시간이 정말 절약돼요.'],
      ['Conclusion', "Meal prepping takes a big chunk of my Saturday evening, but I save a lot of money and eat way healthier than when I used to order delivery every night.", '밀프렙이 토요일 저녁의 상당 부분을 차지하지만, 매일 밤 배달시키던 때보다 돈도 많이 아끼고 훨씬 건강하게 먹어요.']
    ],
    v: [['meal prep', '밀프렙(식사 미리 준비)'], ['supermarket', '마트, 대형 슈퍼'], ['big batch', '대량'], ['stir-fried pork', '제육볶음'], ['seasoned vegetables', '나물'], ['divide into', '~로 나누다'], ['heat up', '데우다'], ['clean as I go', '그때그때 치우다'], ['simmer', '보글보글 끓이다'], ['a big chunk of', '~의 상당 부분']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable cooking experience. Maybe something went wrong, or you made something special for someone.',
    qk: '기억에 남는 요리 경험을 말해주세요. 뭔가 잘못됐거나, 누군가를 위해 특별한 걸 만들었을 수도 있어요.',
    tip: 'Memorable + Problem. 자신감 → 실수(불 올림) → 대참사 → 아빠(빵 터짐)·엄마(수습)의 다른 반응 → 따뜻한 결말. 마지막 한 줄 교훈으로 마무리.',
    p: [
      ['MP', "Last year, I tried to cook a full Korean dinner for my parents' anniversary, and it turned into a small kitchen disaster.", '작년에 부모님 결혼기념일에 한식 한 상을 차려드리려다가 작은 부엌 대참사가 났어요.'],
      ['Body', "I'd planned a whole menu: galbi-jjim, japchae, and seaweed soup. I'd watched tons of YouTube videos, so I was feeling pretty confident. But I underestimated how long the galbi would take, so I turned up the heat to speed things up. Big mistake. The bottom of the pot burned, the whole apartment filled with smoke, and then the fire alarm went off.", '갈비찜, 잡채, 미역국까지 메뉴를 다 짰어요. 유튜브 영상을 엄청 봐서 꽤 자신 있었죠. 그런데 갈비찜이 얼마나 오래 걸리는지 얕봐서 빨리 하려고 불을 올렸어요. 큰 실수였죠. 냄비 바닥이 타고, 집 안이 연기로 가득 차더니 화재경보기가 울렸어요.'],
      ['Body', "My parents arrived right in the middle of it, with me waving a towel at the alarm. My dad just burst out laughing. My mom took over, saved the part of the galbi that wasn't burned, and we finished cooking together. It ended up being a really fun evening.", '부모님이 딱 그 와중에 도착하셨는데, 저는 경보기에 수건을 흔들고 있었어요. 아빠는 그냥 빵 터지셨어요. 엄마가 넘겨받아서 안 탄 갈비를 살려냈고, 같이 요리를 마무리했어요. 결국 정말 즐거운 저녁이 됐어요.'],
      ['Conclusion', "The food wasn't perfect, but my parents said it was the most memorable anniversary dinner they've ever had. Lesson learned: good food takes time.", '음식은 완벽하지 않았지만, 부모님은 지금까지 가장 기억에 남는 기념일 저녁이었다고 하셨어요. 교훈: 좋은 음식엔 시간이 필요하다.']
    ],
    v: [['anniversary', '기념일'], ['feel confident', '자신감이 있다'], ['underestimate', '과소평가하다'], ['turn up the heat', '불을 올리다'], ['speed things up', '속도를 내다'], ['burn', '타다'], ['go off', '(경보가) 울리다'], ['wave', '흔들다'], ['burst out laughing', '빵 터지다'], ['take over', '넘겨받다'], ['end up being', '결국 ~가 되다']]
  }, {
    t: '비교', q: 'How is cooking at home different from eating out? Which do you prefer, and why?',
    qk: '집에서 요리하는 것과 외식하는 것은 어떻게 다른가요? 어느 쪽을 더 좋아하고 왜 그런가요?',
    tip: '두 대상 비교. 집밥(돈·건강·성취감 vs 시간·설거지) → 외식(편리·맛 vs 비용·건강) → 내 결론(평일 집밥, 주말 외식). 밀프렙 루틴과 연결돼요.',
    p: [
      ['MP', "Cooking at home and eating out both have their pros and cons, but for my lifestyle, cooking at home wins most of the time.", '집에서 요리하는 것과 외식은 둘 다 장단점이 있지만, 제 생활 방식에선 대부분 집밥이 이겨요.'],
      ['Body', "The biggest advantage of cooking at home is money. Eating out in Seoul has gotten so expensive that a simple lunch costs about ten dollars, while I can make five meals for that price. It's also healthier, because I control how much salt and oil goes in. Plus, there's a real sense of achievement when a dish turns out well. The downside is time. Shopping, cooking, and washing the dishes can easily take two hours.", '집밥의 가장 큰 장점은 돈이에요. 서울에서 외식이 너무 비싸져서 간단한 점심도 만 원 정도인데, 저는 그 돈으로 다섯 끼를 만들 수 있어요. 소금이랑 기름을 얼마나 넣을지 제가 정하니까 더 건강하기도 해요. 게다가 요리가 잘되면 진짜 성취감이 있어요. 단점은 시간이에요. 장보기, 요리, 설거지까지 하면 금방 두 시간이에요.'],
      ['Body', "Eating out, on the other hand, is all about convenience and variety. I can try food I'd never make myself, like Vietnamese pho or Spanish paella, and there's no cleaning up afterward. It's also more social, since it's the easiest way to catch up with friends. But if I ate out every day, my wallet and my stomach would both suffer.", '반면에 외식은 편리함과 다양성이 핵심이에요. 베트남 쌀국수나 스페인 파에야처럼 제가 절대 안 만들 음식을 먹어볼 수 있고, 먹고 나서 치울 것도 없어요. 친구들 만나는 제일 쉬운 방법이라 더 사교적이기도 해요. 그래도 매일 외식하면 지갑이랑 위장 둘 다 고생할 거예요.'],
      ['Conclusion', "So my rule is simple: home-cooked meals on weekdays, and eating out on weekends, with my family or with friends. It keeps both my budget and my social life healthy.", '그래서 제 규칙은 간단해요. 평일엔 집밥, 주말엔 가족이나 친구들이랑 외식. 그러면 예산도 인간관계도 건강하게 유지돼요.']
    ],
    v: [['pros and cons', '장단점'], ['win', '이기다, 낫다'], ['advantage', '장점'], ['sense of achievement', '성취감'], ['turn out well', '잘되다'], ['wash the dishes', '설거지하다'], ['variety', '다양성'], ['clean up', '치우다'], ['catch up with', '~와 근황을 나누다'], ['suffer', '고생하다']]
  }, {
    t: '과거경험', q: 'How did you first learn to cook? Who taught you, and what was the first dish you made?',
    qk: '처음에 어떻게 요리를 배우게 됐나요? 누가 가르쳐 줬고 처음 만든 요리는 무엇이었나요?',
    tip: '계기·처음 경험 유형. 배경(대학 때 자취 직전) → 엄마의 특훈(김치볶음밥, 신 김치가 비결) → 첫 실패(설탕과 소금 혼동) → 지금(특기 요리, 아들들). 묘사 답변의 특기 요리와 이어지는 계기 답변이에요.',
    p: [
      ['MP', "I learned to cook from my mom, right before I moved out for college, and the first dish she taught me was kimchi fried rice, which is still my specialty.", '대학 때문에 집을 나가기 직전에 엄마한테 요리를 배웠어요. 처음 가르쳐 주신 게 김치볶음밥인데, 지금도 제 특기 요리예요.'],
      ['Body', "My mom was worried that I'd live on instant noodles, so she gave me a one-week cooking boot camp. Every night, she stood next to me in the kitchen. She told me the secret was old, sour kimchi, and frying it in butter before adding the rice. She also made me write everything down in a little notebook.", '엄마는 제가 라면만 먹고 살까 봐 걱정하셔서 일주일짜리 요리 특훈을 해주셨어요. 매일 밤 부엌에서 제 옆에 서 계셨어요. 비결은 오래 묵은 신 김치고, 밥을 넣기 전에 김치를 버터에 볶는 거라고 하셨어요. 전부 작은 공책에 받아 적게도 하셨고요.'],
      ['Body', "My first attempt on my own was a disaster. In my tiny college room, I mixed up the sugar and the salt, because they were in identical jars. It was so salty that I couldn't even swallow it. I called my mom, and she laughed so hard that she couldn't talk.", '혼자 처음 해본 건 완전히 망했어요. 좁은 자취방에서 설탕이랑 소금 통이 똑같이 생겨서 헷갈렸거든요. 너무 짜서 삼키지도 못했어요. 엄마한테 전화했더니 너무 웃으셔서 말을 못 하셨어요.'],
      ['Conclusion', "I still have that notebook, with all her notes and a few kimchi stains. And now my older son keeps asking me to teach him, so I think it's time to start a new notebook.", '그 공책은 엄마 메모랑 김칫국물 얼룩까지 그대로 아직 갖고 있어요. 그리고 요즘 큰아들이 자꾸 가르쳐 달라고 해서, 새 공책을 시작할 때가 된 것 같아요.']
    ],
    v: [['move out', '(집에서) 나가다, 독립하다'], ['specialty', '특기, 전문 요리'], ['live on', '~만 먹고 살다'], ['boot camp', '특훈, 집중 훈련'], ['sour', '신, 시큼한'], ['fry', '볶다, 튀기다'], ['write ~ down', '~을 받아 적다'], ["on one's own", '혼자서'], ['mix up', '혼동하다'], ['identical', '똑같은'], ['swallow', '삼키다'], ['stain', '얼룩']]
  }]
},
{
  id: 'bike', group: '서베이', icon: '🚴', title: '자전거',
  desc: '서베이: 운동 – 자전거. 언제·어디서 타는지, 처음 배운 경험, 자전거 문화의 변화가 빈출.',
  items: [{
    t: '루틴', q: 'You indicated that you ride a bike. When and where do you usually ride? What kind of bike do you have?',
    qk: '자전거를 탄다고 하셨는데, 주로 언제, 어디서 타나요? 어떤 자전거를 가지고 있나요?',
    tip: '언제·어디서·어떤 자전거를 MP와 Body 앞부분에서 모두 답하세요. "한강 라면" 같은 한국적 디테일 + 단점(빠른 그룹 라이더) 대조.',
    p: [
      ['MP', "I usually ride my bike along the Han River on Saturday mornings, and it's honestly my favorite part of the week.", '저는 보통 토요일 아침에 한강을 따라 자전거를 타는데, 솔직히 일주일 중 가장 좋아하는 시간이에요.'],
      ['Body', "I have a gray hybrid bike that I bought about two years ago. It's light and comfortable, and it didn't break the bank, but it's good enough for long rides. I usually leave home around six, before it gets too hot and crowded, and ride about thirty kilometers, from my neighborhood past Jamsil to Banpo Bridge and back.", '2년 전쯤 산 회색 하이브리드 자전거가 있어요. 가볍고 편하고, 큰돈 들지 않았는데도 장거리 타기엔 충분해요. 너무 덥고 붐비기 전인 6시쯤 집을 나서서, 우리 동네에서 잠실을 지나 반포대교까지 왕복 30km 정도 타요.'],
      ['Body', "The path is wide, flat, and separated from cars, so it feels really safe. Halfway, I always stop at a convenience store by the river and have a cup of instant ramen while looking at the water. It's kind of a Han River tradition. The only thing I'm not a huge fan of is that some people ride really fast in groups, which can be a little scary.", '길이 넓고 평평하고 차도와 분리돼 있어서 정말 안전하게 느껴져요. 중간에 꼭 강변 편의점에 들러서 강을 보며 컵라면을 먹어요. 일종의 한강 전통이죠. 유일하게 별로인 건 어떤 사람들이 무리 지어 엄청 빨리 달린다는 거예요. 좀 무서울 때가 있어요.'],
      ['Conclusion', "By the time I get home, I'm tired but refreshed. So yeah, it's the perfect way to start the weekend.", '집에 도착할 때쯤이면 피곤하지만 상쾌해요. 그러니까 주말을 시작하는 완벽한 방법이에요.']
    ],
    v: [['hybrid bike', '하이브리드 자전거'], ['good enough for', '~하기에 충분한'], ['long ride', '장거리 라이딩'], ['and back', '왕복으로'], ['separated from', '~와 분리된'], ['halfway', '중간에'], ['tradition', '전통'], ['in groups', '무리 지어'], ['by the time', '~할 무렵'], ['refreshed', '상쾌한']]
  }, {
    t: '과거경험', q: 'Tell me about how you first learned to ride a bike. Who taught you, and what happened?',
    qk: '처음 자전거를 배운 경험을 말해주세요. 누가 가르쳐 줬고 무슨 일이 있었나요?',
    tip: 'First experience + Childhood. 대사 인용("Don\'t let go!")이 장면을 살려요. 결론에서 "지금 생각하니 아빠가 얼마나 인내심 있었는지"로 현재 시점의 감정 추가.',
    p: [
      ['MP', "My dad taught me how to ride a bike when I was eight, in the parking lot of our apartment complex, and it took way longer than either of us expected.", '여덟 살 때 아파트 주차장에서 아빠가 자전거 타는 법을 가르쳐 주셨는데, 둘 다 예상한 것보다 훨씬 오래 걸렸어요.'],
      ['Body', "He took off the training wheels and held the back of my seat while I pedaled. Every time I wobbled, I'd yell, 'Don't let go!' And he kept saying, 'I won't, I won't.' This went on for about two weeks, every evening after he came home from work. I fell so many times that my knees were always covered in bandages.", '아빠가 보조 바퀴를 떼고 제가 페달을 밟는 동안 안장 뒤를 잡아주셨어요. 흔들릴 때마다 저는 "놓지 마!"라고 소리쳤고, 아빠는 계속 "안 놔, 안 놔"라고 하셨어요. 아빠가 퇴근하고 오신 저녁마다 2주 정도 그렇게 했어요. 하도 넘어져서 무릎엔 늘 반창고가 덕지덕지 붙어 있었어요.'],
      ['Body', "Then one evening, I was pedaling and chatting with him, and when I turned around, I saw him standing way behind me, waving. He'd let go a long time before, and I hadn't even noticed! I was so shocked that I immediately fell over. But then I got up and rode around the parking lot again and again, screaming with joy.", '그러다 어느 날 저녁 페달을 밟으며 아빠랑 얘기하다가 뒤를 돌아봤는데, 아빠가 저 멀리 뒤에 서서 손을 흔들고 계셨어요. 한참 전에 손을 놓으셨는데 저는 눈치도 못 챈 거예요! 너무 놀라서 바로 넘어졌어요. 그래도 다시 일어나서 신나서 소리 지르며 주차장을 몇 바퀴고 돌았어요.'],
      ['Conclusion', "Now that I'm older, I realize how patient my dad was. Whenever I ride along the river, I kind of think of him.", '나이가 들고 나니 아빠가 얼마나 인내심이 많으셨는지 알겠어요. 강변에서 자전거를 탈 때마다 아빠 생각이 좀 나요.']
    ],
    v: [['training wheels', '(자전거) 보조 바퀴'], ['pedal', '페달을 밟다'], ['wobble', '흔들리다, 비틀거리다'], ['let go', '(잡은 것을) 놓다'], ['go on', '계속되다'], ['covered in bandages', '반창고투성이인'], ['fall over', '넘어지다'], ['scream with joy', '기뻐서 소리 지르다'], ['now that', '이제 ~이니까'], ['patient', '인내심 있는']]
  }, {
    t: '비교', q: 'How has cycling in your country changed over the years? Compare the past and the present.',
    qk: '당신 나라의 자전거 문화는 수년간 어떻게 변했나요? 과거와 현재를 비교해 주세요.',
    tip: 'Past(아이들 놀이, 위험한 도로) → Present(자전거길, 따릉이) 대조. 결론에 단점(아무 데나 버려진 공유 자전거)을 하나 넣어 균형을 맞추세요.',
    p: [
      ['MP', "Cycling in Korea has changed from a kids' activity into a really popular hobby and even a way to commute.", '한국에서 자전거는 아이들 놀이에서 정말 인기 있는 취미, 심지어 출퇴근 수단으로 바뀌었어요.'],
      ['Past', "When I was young, bikes were mostly something kids rode around the neighborhood. There weren't many bike lanes, so riding on the road was pretty dangerous. The only adults who rode bikes were delivery workers or really serious cyclists.", '제가 어렸을 땐 자전거는 대부분 아이들이 동네에서 타는 거였어요. 자전거 도로가 별로 없어서 차도에서 타는 건 꽤 위험했어요. 자전거 타는 어른은 배달원이나 정말 진지한 사이클리스트뿐이었어요.'],
      ['Present', "Now, there are bike paths along almost every river, and you can even ride all the way from Seoul to Busan on a national bike route. Seoul also has a public bike-sharing service called Ttareungyi. You just scan a QR code with your phone and ride for about a dollar an hour. A lot of my coworkers use it to get from the subway station to the office.", '지금은 거의 모든 강을 따라 자전거길이 있고, 국토종주 자전거길로 서울에서 부산까지 쭉 탈 수도 있어요. 서울엔 따릉이라는 공공 자전거 공유 서비스도 있어요. 휴대폰으로 QR코드만 찍으면 한 시간에 천 원 정도로 탈 수 있어요. 제 동료들도 많이들 지하철역에서 회사까지 그걸 타고 와요.'],
      ['Conclusion', "There are still some problems, like people leaving shared bikes everywhere, but overall I think it's a great change for both our health and the environment.", '공유 자전거를 아무 데나 두는 사람들처럼 아직 문제도 있지만, 전체적으로 건강과 환경 모두에 아주 좋은 변화라고 생각해요.']
    ],
    v: [['commute', '통근하다'], ['bike lane', '자전거 도로'], ['serious cyclist', '진지한(전문) 자전거 애호가'], ['bike path', '자전거길'], ['all the way', '쭉, 끝까지'], ['bike-sharing', '자전거 공유'], ['scan', '스캔하다, 찍다'], ['get from A to B', 'A에서 B로 가다'], ['leave ~ everywhere', '~을 아무 데나 두다']]
  }, {
    t: '묘사', q: 'Describe the place where you usually ride your bike. What does it look like?',
    qk: '주로 자전거를 타는 장소를 묘사해 주세요. 어떻게 생겼나요?',
    tip: '묘사 유형. 한강 자전거길 전체 모습 → 구간별 풍경(잠실 지나 반포까지) → 편의 시설(편의점·라면) → 사람들 → 감정. 루틴 답변의 "동네에서 반포까지" 코스와 같아요.',
    p: [
      ['MP', "I usually ride along the bike path on the Han River, and if you ask me, it's one of the best things about living in Seoul.", '저는 보통 한강 자전거길을 따라 타는데, 제 생각엔 서울에 사는 것의 가장 좋은 점 중 하나예요.'],
      ['Body', "The path runs along both sides of the river for more than forty kilometers. It's wide, smooth, and completely separated from car traffic, with a yellow line down the middle so bikes going in opposite directions don't crash. On one side, you have the river, and on the other side, there are grassy parks, sports fields, and huge apartment buildings in the distance.", '길은 강 양쪽을 따라 40km 넘게 이어져요. 넓고 매끄럽고 차도랑 완전히 분리돼 있고, 가운데 노란 선이 있어서 반대 방향 자전거끼리 부딪히지 않아요. 한쪽엔 강이 있고, 다른 쪽엔 잔디 공원, 운동장, 그리고 멀리 거대한 아파트들이 보여요.'],
      ['Body', "My favorite part is the stretch past Jamsil, where you ride right under Lotte World Tower and then under one bridge after another all the way to Banpo. Every few kilometers, there's a rest area with a convenience store, benches, and bike racks. A lot of riders stop there for instant noodles from the ramen machine. It's kind of a Han River tradition. On weekend mornings, you see everyone from serious cyclists in full gear to couples on rental bikes.", '제일 좋아하는 구간은 잠실을 지나는 길인데, 롯데월드타워 바로 아래를 지나 반포까지 다리 밑을 하나씩 계속 지나가요. 몇 km마다 편의점, 벤치, 자전거 거치대가 있는 쉼터가 있어요. 많은 라이더들이 거기서 라면 기계로 끓인 라면을 먹으려고 멈춰요. 일종의 한강 전통이에요. 주말 아침엔 풀 장비를 갖춘 진지한 사이클리스트부터 대여 자전거 탄 커플까지 다 보여요.'],
      ['Conclusion', "Riding there early in the morning, with the cool wind and the sun on the water, is the best way I know to start a weekend.", '시원한 바람 맞으며 물 위로 햇살이 비치는 이른 아침에 거길 달리는 게 제가 아는 주말을 시작하는 가장 좋은 방법이에요.']
    ],
    v: [['bike path', '자전거길'], ['run along', '~을 따라 이어지다'], ['be separated from', '~와 분리되다'], ['opposite direction', '반대 방향'], ['in the distance', '멀리'], ['stretch', '구간'], ['one after another', '잇달아, 하나씩 계속'], ['rest area', '쉼터, 휴게소'], ['bike rack', '자전거 거치대'], ['full gear', '풀 장비']]
  }, {
    t: '과거경험', q: 'Tell me about a problem you had while riding your bike. What happened, and how did you deal with it?',
    qk: '자전거를 타다가 겪은 문제에 대해 말해주세요. 무슨 일이 있었고 어떻게 해결했나요?',
    tip: '문제 해결 유형. 배경(밤 라이딩, 집까지 10km) → 문제(펑크, 수리 키트 없음, 휴대폰 배터리 5%) → 해결(배터리 꺼지기 전 아내에게 문자 → 두 시간 동안 끌고 걷기 → 편의점에서 충전) → 교훈. 아빠가 가르쳐 준 계기 답변과 겹치지 않아요.',
    p: [
      ['MP', "A couple of months ago, I got a flat tire on the Han River bike path at night, about ten kilometers from home, and it turned into a very long walk.", '두어 달 전에 밤에 한강 자전거길에서 펑크가 났는데, 집까지 10km쯤 남은 데서 그랬어요. 그게 아주 긴 산책이 돼버렸죠.'],
      ['Body', "I'd gone for a quick evening ride after work, and I was feeling great. Then, near Ttukseom, I heard a loud pop, and my back tire went completely flat. Normally I carry a repair kit, but that day I'd left it at home. To make things worse, my phone battery was at five percent.", '퇴근 후에 가볍게 저녁 라이딩을 나갔는데 컨디션이 정말 좋았어요. 그런데 뚝섬 근처에서 펑 소리가 크게 나더니 뒷바퀴가 완전히 주저앉았어요. 평소엔 수리 키트를 갖고 다니는데 그날은 집에 두고 왔어요. 설상가상으로 휴대폰 배터리가 5%였어요.'],
      ['Body', "I quickly texted my wife where I was before my phone died. Then I had no choice but to push my bike all the way home. It took almost two hours. Halfway there, I stopped at a convenience store, bought a sports drink, and asked the clerk to let me charge my phone for a bit. When I finally got home around midnight, Seoyun was waiting at the door, half worried and half laughing.", '휴대폰이 꺼지기 전에 얼른 아내한테 위치를 문자로 보냈어요. 그러고는 자전거를 끌고 집까지 가는 수밖에 없었어요. 거의 두 시간 걸렸어요. 중간쯤에 편의점에 들러 이온음료를 사고, 직원분께 휴대폰을 잠깐 충전하게 해달라고 부탁했어요. 자정쯤 드디어 집에 도착하니 서윤이가 반은 걱정하고 반은 웃으면서 문 앞에서 기다리고 있었어요.'],
      ['Conclusion', "I learned that the hard way. Now I check my repair kit and my battery before every ride, no matter how short it is. I even taught my older son how to fix a flat, just in case.", '호되게 배웠죠. 이제는 아무리 짧은 라이딩이라도 나가기 전에 수리 키트랑 배터리를 꼭 확인해요. 혹시 몰라서 큰아들한테 펑크 때우는 법까지 가르쳐 줬어요.']
    ],
    v: [['get a flat tire', '타이어 펑크가 나다'], ['go flat', '바람이 빠지다'], ['repair kit', '수리 키트'], ['to make things worse', '설상가상으로'], ['die', '(배터리가) 나가다'], ['have no choice but to', '~할 수밖에 없다'], ['all the way', '줄곧, 끝까지'], ['halfway', '중간쯤에'], ['charge', '충전하다'], ['learn the hard way', '호되게 배우다'], ['no matter how', '아무리 ~해도'], ['just in case', '혹시 모르니까']]
  }]
},
{
  id: 'gym', group: '서베이', icon: '🏋️', title: '헬스',
  desc: '서베이: 운동 – 헬스. 다니는 헬스장 묘사, 운동 루틴, 처음 헬스장에 간 경험이 빈출.',
  items: [{
    t: '묘사', q: 'You indicated that you go to the gym. Describe the gym you go to. What does it look like, and what equipment does it have?',
    qk: '헬스장에 다닌다고 하셨는데, 다니는 헬스장을 묘사해 주세요. 어떻게 생겼고 어떤 기구가 있나요?',
    tip: '공간을 입구 → 안쪽 → 옆 순서로 이동하며 묘사하면 듣는 사람이 그림을 그릴 수 있어요. 퇴근 시간 붐빔(단점) → 그래서 점심에 간다(해결).',
    p: [
      ['MP', "I go to a 24-hour gym right below my office building, and I'll be the first to admit, the location is the only reason I signed up.", '회사 건물 바로 아래 있는 24시간 헬스장에 다니는데, 인정하자면 위치가 등록한 유일한 이유예요.'],
      ['Body', "It's on the basement floor, so there are no windows, but it's bright and clean. As soon as you walk in, there's a row of treadmills facing a wall of TVs. In the back, there's a big free-weight area with dumbbells and squat racks, and next to that, a small stretching zone with yoga mats and foam rollers. They also have showers and lockers, which is super convenient.", '지하층이라 창문은 없지만 밝고 깨끗해요. 들어가자마자 TV 벽을 마주한 러닝머신이 한 줄로 있어요. 안쪽엔 덤벨과 스쿼트 랙이 있는 넓은 프리웨이트 구역이 있고, 그 옆에 요가 매트와 폼롤러가 있는 작은 스트레칭 존이 있어요. 샤워실과 사물함도 있어서 정말 편해요.'],
      ['Body', "The downside is that it gets packed right after work. Between six and eight, you have to wait for every machine, and some guys spend forever on one bench just looking at their phones. That's why I usually go during lunch, when it's almost empty.", '단점은 퇴근 직후엔 꽉 찬다는 거예요. 6시에서 8시 사이엔 모든 기구를 기다려야 하고, 어떤 사람들은 벤치 하나 차지하고 휴대폰만 보면서 한참 있어요. 그래서 저는 거의 텅 빈 점심시간에 주로 가요.'],
      ['Conclusion', "It's not fancy, but it has everything I need, and I can't really use 'it's too far' as an excuse.", '고급스럽진 않지만 필요한 건 다 있고, "너무 멀어서"를 핑계로 댈 수도 없어요.']
    ],
    v: [['sign up', '등록하다'], ['basement floor', '지하층'], ['a row of', '한 줄로 늘어선'], ['facing', '~을 마주한'], ['free-weight area', '프리웨이트 구역'], ['squat rack', '스쿼트 랙'], ['foam roller', '폼롤러'], ['packed', '꽉 찬'], ['spend forever', '한참을 보내다'], ['excuse', '핑계']]
  }, {
    t: '루틴', q: 'Tell me about your workout routine. What do you do at the gym, and how often do you go?',
    qk: '운동 루틴에 대해 말해주세요. 헬스장에서 무엇을 하고, 얼마나 자주 가나요?',
    tip: '요일별 분할(월/수/금)로 구조화. 처음 vs 지금 무게(과거/현재 대조) + 트레이너 친구의 조언(타인)으로 깊이를 더하세요.',
    p: [
      ['MP', "I go to the gym three times a week, and I follow a simple split routine: upper body, lower body, and cardio.", '일주일에 세 번 헬스장에 가고, 상체, 하체, 유산소로 나눈 간단한 분할 루틴을 따라요.'],
      ['Body', "On Mondays, I focus on my upper body, with bench presses, rows, and shoulder presses. Wednesdays are leg day, and I'm not a huge fan of it, because squats are brutal. And on Fridays, I do about forty minutes of cardio on the rowing machine or the stair climber. Every session starts with ten minutes of stretching and a light warm-up, so I don't get hurt.", '월요일엔 벤치프레스, 로우, 숄더프레스로 상체에 집중해요. 수요일은 하체 날인데, 스쿼트가 너무 힘들어서 별로 안 좋아해요. 그리고 금요일엔 로잉머신이나 천국의 계단으로 40분 정도 유산소를 해요. 다치지 않게 매번 10분 스트레칭과 가벼운 워밍업으로 시작해요.'],
      ['Body', "I keep track of all my weights in an app, so I can see my progress. When I started, I could barely bench forty kilograms, but now I can do sixty. My friend who's a trainer says the most important thing isn't how heavy you lift, but how consistent you are.", '앱에 무게를 전부 기록해서 발전한 걸 볼 수 있어요. 처음엔 벤치프레스 40kg도 겨우 했는데, 지금은 60kg을 해요. 트레이너인 친구는 얼마나 무겁게 드느냐가 아니라 얼마나 꾸준하냐가 제일 중요하대요.'],
      ['Conclusion', "So I try not to skip, even when I'm tired. Usually, the hardest part is just getting through the door.", '그래서 피곤해도 빠지지 않으려고 해요. 보통 제일 어려운 건 그냥 헬스장 문을 통과하는 거예요.']
    ],
    v: [['split routine', '분할 루틴'], ['upper body', '상체'], ['cardio', '유산소 운동'], ['leg day', '하체 운동하는 날'], ['brutal', '혹독한'], ['warm-up', '준비 운동'], ['keep track of', '기록하다, 추적하다'], ['progress', '발전, 진척'], ['consistent', '꾸준한'], ['skip', '빼먹다'], ['get through the door', '문을 통과하다(일단 가다)']]
  }, {
    t: '과거경험', q: 'Tell me about the first time you went to a gym. What was it like?',
    qk: '처음 헬스장에 갔던 때에 대해 말해주세요. 어땠나요?',
    tip: 'First experience. 창피한 실수(기구 반대로 앉음)와 다음 날 근육통 같은 구체적 장면이 핵심. 결론은 "창피했지만 자랑스러운 습관의 시작"으로 대조.',
    p: [
      ['MP', "The first time I went to a gym was right after I started my first job, and I was completely lost.", '처음 헬스장에 간 건 첫 직장을 시작한 직후였는데, 완전히 길을 잃은 기분이었어요.'],
      ['Body', "I signed up because all my coworkers seemed to be working out, and I felt left out. But when I walked in, I had no idea how to use anything. All the machines looked like torture devices. I tried to look confident, so I sat on a machine and started pushing, but I was doing it backwards. The guy next to me kindly said, 'Um, I think you're supposed to face the other way.' I wanted to disappear.", '동료들이 다 운동하는 것 같아서 소외감에 등록했어요. 그런데 들어가 보니 뭘 어떻게 쓰는지 전혀 몰랐어요. 기구들이 다 고문 도구처럼 보였어요. 자신 있어 보이려고 기구에 앉아서 밀기 시작했는데, 반대로 하고 있었어요. 옆에 있던 분이 친절하게 "음, 반대 방향을 보고 앉으셔야 할 것 같아요"라고 했어요. 사라지고 싶었어요.'],
      ['Body', "Also, I didn't stretch, and I did way too much. The next day, I was so sore that I couldn't lift my arms to wash my hair. My coworkers laughed when I walked into the office like a robot.", '게다가 스트레칭도 안 하고 너무 많이 했어요. 다음 날 근육통이 너무 심해서 머리 감으려고 팔도 못 들었어요. 제가 로봇처럼 사무실에 걸어 들어오니까 동료들이 웃었어요.'],
      ['Conclusion', "After that, I booked a few sessions with a personal trainer to learn the basics. Looking back, it was embarrassing, but it was the start of a habit I'm really proud of now.", '그 후 기초를 배우려고 PT를 몇 번 받았어요. 돌이켜보면 창피했지만, 지금 정말 자랑스러운 습관의 시작이었어요.']
    ],
    v: [['completely lost', '완전히 헤매는'], ['feel left out', '소외감을 느끼다'], ['have no idea', '전혀 모르다'], ['torture device', '고문 도구'], ['backwards', '거꾸로, 반대로'], ['be supposed to', '~해야 한다'], ['face the other way', '반대쪽을 보다'], ['sore', '(근육이) 쑤시는'], ['the basics', '기초'], ['habit', '습관']]
  }, {
    t: '비교', q: 'How have gyms in your country changed compared to the past? What are the differences?',
    qk: '당신 나라의 헬스장은 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. Past(동네 헬스장, 낡은 기구, 아저씨들) → Present(24시간, 앱, PT, 오운완 인증) → 의견(비싼 PT, 장기 회원권 주의).',
    p: [
      ['MP', "Gyms in Korea have changed from sweaty places for bodybuilders into something more like a lifestyle brand.", '한국의 헬스장은 보디빌더들의 땀 냄새 나는 곳에서 라이프스타일 브랜드 같은 곳으로 바뀌었어요.'],
      ['Past', "When my dad went to the gym in the nineties, it was usually a small place on the second floor above a restaurant. The machines were old and rusty, the music was loud trance, and the only people there were middle-aged men lifting heavy weights and grunting. There were no trainers to help you. You just watched the other guys and copied them.", '아빠가 90년대에 헬스장에 다니셨을 땐 보통 식당 위 2층에 있는 작은 곳이었대요. 기구는 낡고 녹슬었고, 음악은 시끄러운 트랜스였고, 무거운 걸 들며 끙끙거리는 중년 남자들뿐이었대요. 도와줄 트레이너도 없었어요. 그냥 다른 사람들을 보고 따라 했대요.'],
      ['Present', "Now, many gyms are open twenty-four hours, and you get in by scanning a QR code on your phone. They're bright and clean, with modern machines, showers, and even free workout clothes and towels. Lots of people, including women and older people, sign up for personal training sessions. There's also a big trend of posting a selfie after every workout on Instagram with the hashtag that means 'today's workout done.'", '지금은 24시간 운영하는 헬스장이 많고, 폰으로 QR코드를 찍고 들어가요. 밝고 깨끗하고, 최신 기구, 샤워실, 심지어 무료 운동복이랑 수건까지 있어요. 여성이랑 어르신까지 많은 사람들이 PT를 등록해요. 운동할 때마다 인스타그램에 "오운완(오늘 운동 완료)" 해시태그로 셀카를 올리는 유행도 커요.'],
      ['Conclusion', "So gyms are much nicer and more welcoming now. The only problem is the price. Personal training can cost a fortune, so I stick to working out on my own.", '그래서 헬스장은 훨씬 좋아지고 들어가기 편해졌어요. 문제는 가격이에요. PT는 엄청 비싸서 저는 혼자 운동하는 걸 고수해요.']
    ],
    v: [['sweaty', '땀투성이의'], ['rusty', '녹슨'], ['lift weights', '웨이트를 들다'], ['grunt', '끙끙거리다'], ['copy', '따라 하다'], ['scan a QR code', 'QR코드를 찍다'], ['sign up for', '~을 등록하다'], ['personal training', 'PT, 개인 트레이닝'], ['welcoming', '환영하는 분위기의'], ['cost a fortune', '엄청 비싸다'], ['on one\'s own', '혼자서']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at the gym. Maybe something went wrong. What happened?',
    qk: '헬스장에서 있었던 기억에 남는 경험에 대해 말해주세요. 뭔가 잘못된 일이었을 수도 있어요. 무슨 일이 있었나요?',
    tip: '문제 유형. 배경(20대 신입 옆에서 무리) → 사고(데드리프트 중 허리 삐끗) → 결과(한 달 물리치료, 아들들이 신발 신겨줌) → 교훈(나이 인정). 40대다운 셀프 디스가 자연스러워요.',
    p: [
      ['MP', "My most memorable gym experience is the day I hurt my back because of my ego. It was about a year ago, and I still feel a little embarrassed about it.", '가장 기억에 남는 헬스장 경험은 자존심 때문에 허리를 다친 날이에요. 1년쯤 전인데, 지금 생각해도 좀 창피해요.'],
      ['Body', "I was doing deadlifts at my usual weight, which was pretty light. Then a young guy, maybe in his twenties, started lifting right next to me, and he was lifting almost twice as much. Something in me said, I can do that too. So I added more weight than I'd ever tried.", '평소 무게로 데드리프트를 하고 있었는데, 꽤 가벼운 무게였어요. 그런데 20대쯤 돼 보이는 젊은 친구가 바로 옆에서 거의 두 배 무게를 들기 시작했어요. 마음속에서 나도 할 수 있어라는 소리가 들렸죠. 그래서 한 번도 안 해본 무게를 끼웠어요.'],
      ['Body', "The first rep was fine. On the second one, I felt a sharp pain in my lower back, and I couldn't stand up straight. I had to walk to the locker room like an old man. For the next month, I went to physical therapy twice a week, and my sons had to help me put on my socks in the morning. They thought it was hilarious.", '첫 번째는 괜찮았어요. 두 번째에 허리 아래쪽에 찌릿한 통증이 오더니 허리를 펼 수가 없었어요. 노인처럼 탈의실까지 걸어가야 했어요. 그 뒤 한 달 동안 일주일에 두 번 물리치료를 받았고, 아침마다 아들들이 양말 신는 걸 도와줘야 했어요. 애들은 그게 엄청 웃기다고 생각했죠.'],
      ['Conclusion', "It taught me an important lesson. I'm in my forties, not my twenties, and the gym isn't a competition. Now I focus on good form and stretching, and I don't even look at the weights other people are lifting.", '덕분에 중요한 교훈을 얻었어요. 저는 20대가 아니라 40대고, 헬스장은 시합장이 아니라는 거요. 이제는 정확한 자세랑 스트레칭에 집중하고, 다른 사람이 드는 무게는 쳐다보지도 않아요.']
    ],
    v: [["hurt one's back", '허리를 다치다'], ['ego', '자존심, 자아'], ['embarrassed', '창피한'], ['twice as much', '두 배만큼'], ['rep', '(운동) 1회 반복'], ['sharp pain', '날카로운 통증'], ['lower back', '허리 아래쪽'], ['stand up straight', '똑바로 서다'], ['physical therapy', '물리치료'], ['hilarious', '아주 웃긴'], ["in one's forties", '40대인'], ['form', '(운동) 자세']]
  }]
},
{
  id: 'pet', group: '서베이', icon: '🐕', title: '반려동물',
  desc: '서베이: 취미 – 애완동물 기르기. 반려동물 묘사, 돌보는 루틴, 기억에 남는 경험. (부모님 댁 강아지 설정)',
  items: [{
    t: '묘사', q: 'You indicated that you have a pet. Tell me about your pet. What does it look like, and what is its personality like?',
    qk: '반려동물이 있다고 하셨는데, 반려동물에 대해 말해주세요. 어떻게 생겼고 성격은 어떤가요?',
    tip: '묘사 = 비교 전략. 어릴 때(말썽꾸러기) → 지금(신사)으로 Past/Present 대조. 포기하려던 아빠가 지금은 최고의 팬이 된 반전이 타인의 감정 포인트.',
    p: [
      ['MP', "My family has a dog named Mungchi. He's a tiny white Pomeranian, and he's eight years old. He literally looks like a little cotton ball with legs. He lives with my parents, but I visit him almost every weekend.", '우리 가족에겐 뭉치라는 강아지가 있어요. 작은 하얀 포메라니안이고 여덟 살이에요. 진짜 말 그대로 다리 달린 작은 솜뭉치 같아요. 부모님이랑 살지만 저는 거의 매주 주말에 보러 가요.'],
      ['Past', "When we first adopted him from a shelter, he was a total troublemaker. He chewed up shoes, dug holes in the yard, and barked at every delivery person. My dad was so stressed that he almost gave up on him. I remember visiting one day and finding my new sneakers by the door completely destroyed.", '보호소에서 처음 입양했을 땐 완전 말썽꾸러기였어요. 신발을 물어뜯고, 마당에 구멍을 파고, 택배 기사님마다 짖었어요. 아빠는 스트레스를 너무 받아서 거의 포기하실 뻔했어요. 어느 날 부모님 댁에 갔다가 현관에 벗어 둔 새 운동화가 완전히 박살 나 있던 게 기억나요.'],
      ['Present', "But these days, he's a real gentleman. He's calm, super loyal, and follows my mom everywhere. When I visit, he runs to the door and jumps around like crazy, and then he lies next to me on the sofa all afternoon. And my dad, the one who wanted to give up on him, is now his biggest fan. He even takes him for a walk twice a day.", '그런데 요즘은 진짜 신사예요. 차분하고, 엄청 충직하고, 엄마를 어디든 따라다녀요. 제가 가면 문으로 달려와서 미친 듯이 뛰어오르고, 오후 내내 소파에서 제 옆에 누워 있어요. 그리고 포기하려던 아빠가 이제는 최고의 팬이에요. 하루에 두 번씩 산책도 시켜주세요.'],
      ['Conclusion', "He's not a puppy anymore, and he's starting to slow down a little, which makes me sad. But he's honestly the heart of our family.", '이제 강아지가 아니고 조금씩 기운이 떨어지는 게 보여서 슬퍼요. 그래도 뭉치는 정말 우리 가족의 중심이에요.']
    ],
    v: [['Pomeranian', '포메라니안'], ['cotton ball', '솜뭉치'], ['adopt', '입양하다'], ['shelter', '보호소'], ['troublemaker', '말썽꾸러기'], ['chew up', '물어뜯다'], ['bark at', '~에게 짖다'], ['give up on', '~을 포기하다'], ['loyal', '충직한'], ['like crazy', '미친 듯이'], ['take ~ for a walk', '~을 산책시키다'], ['the heart of', '~의 중심']]
  }, {
    t: '루틴', q: 'What do you usually do to take care of your pet? Describe what you do with your pet on a typical day.',
    qk: '반려동물을 돌보기 위해 주로 무엇을 하나요? 반려동물과 보내는 일반적인 하루를 설명해 주세요.',
    tip: '산책 → 목욕 → 빗질 → 놀이 순서. 뭉치가 싫어하는 것(목욕)과 좋아하는 것(간식)의 대조, 엄마의 잔소리(통통해진다)로 타인 추가.',
    p: [
      ['MP', "Since Mungchi lives with my parents, my mom handles most of the daily care, but on weekends, I take over.", '뭉치는 부모님 댁에 살아서 평소 돌봄은 대부분 엄마가 하시지만, 주말엔 제가 넘겨받아요.'],
      ['Body', "On Sundays, I take him for a long walk around the park near my parents' house. He loves sniffing every single tree, so a thirty-minute walk usually turns into an hour. After that, I give him a bath, which he hates. He always tries to escape and shakes water all over me.", '일요일엔 부모님 댁 근처 공원에서 긴 산책을 시켜요. 나무 하나하나 다 냄새 맡는 걸 좋아해서 30분 산책이 보통 한 시간이 돼요. 그다음엔 목욕을 시키는데, 뭉치가 정말 싫어해요. 늘 도망가려 하고 저한테 물을 온통 털어요.'],
      ['Body', "Then I brush his fur, because Pomeranians shed like crazy. Seriously, there's white fur on everything in my parents' house. In the afternoon, we play tug-of-war with his favorite rope toy, and I give him a few treats, even though my mom says he's getting chubby.", '그다음 털을 빗겨줘요. 포메라니안은 털이 엄청 빠지거든요. 진짜로 부모님 집엔 모든 데 하얀 털이 있어요. 오후엔 제일 좋아하는 밧줄 장난감으로 줄다리기를 하고, 엄마가 통통해진다고 하셔도 간식을 몇 개 줘요.'],
      ['Conclusion', "Taking care of him is a lot of work, but spending time with him is the most relaxing part of my week.", '돌보는 게 일이 많긴 하지만, 뭉치와 보내는 시간이 일주일 중 가장 편안한 시간이에요.']
    ],
    v: [['handle', '처리하다, 맡다'], ['take over', '넘겨받다'], ['sniff', '냄새 맡다'], ['turn into', '~이 되다'], ['give ~ a bath', '~을 목욕시키다'], ['escape', '도망치다'], ['brush fur', '털을 빗기다'], ['shed', '털이 빠지다'], ['tug-of-war', '줄다리기'], ['treats', '간식'], ['chubby', '통통한']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had with your pet. What happened?',
    qk: '반려동물과 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: 'Memorable + Problem. 실종(공포) → 가족이 흩어져 수색 → 치킨집 앞에서 발견(웃긴 반전) → 안도. "like nothing had happened"(과거완료)가 고급 포인트.',
    p: [
      ['MP', "The scariest day with Mungchi was about two years ago, when he went missing for almost a whole day.", '뭉치와 있었던 가장 무서운 날은 2년 전쯤, 뭉치가 거의 하루 종일 사라졌던 날이에요.'],
      ['Body', "My mom had left the front gate open by accident while taking out the trash, and he just slipped out. By the time she noticed, he was gone. She called me crying, and I left work early to help. We split up and searched the whole neighborhood, calling his name. My dad even printed out posters and put them on every lamppost.", '엄마가 쓰레기를 버리다가 실수로 대문을 열어둬서 뭉치가 슬쩍 빠져나갔어요. 엄마가 알아챘을 땐 이미 없었어요. 엄마가 울면서 전화하셔서 저는 조퇴하고 도우러 갔어요. 흩어져서 이름을 부르며 동네를 다 뒤졌어요. 아빠는 전단지까지 뽑아서 가로등마다 붙이셨어요.'],
      ['Body', "By midnight, we still hadn't found him, and we were all heartbroken. Then, around 1 a.m., someone posted on a neighborhood app that a white dog was sitting in front of a fried chicken restaurant two streets away. Of course he was! When we got there, he was just sitting there wagging his tail like nothing had happened.", '자정까지도 못 찾아서 다들 가슴이 무너졌어요. 그런데 새벽 1시쯤 누군가 동네 앱에 두 블록 떨어진 치킨집 앞에 하얀 개가 앉아 있다고 올렸어요. 역시나였죠! 가보니 뭉치가 아무 일 없었다는 듯 꼬리를 흔들며 앉아 있었어요.'],
      ['Conclusion', "We were so relieved that we all cried. Since then, my mom triple-checks the gate. And Mungchi? He still gets excited every time he smells fried chicken.", '너무 안도해서 다 같이 울었어요. 그 후로 엄마는 대문을 세 번씩 확인하세요. 뭉치는요? 아직도 치킨 냄새만 맡으면 신나 해요.']
    ],
    v: [['go missing', '실종되다'], ['by accident', '실수로'], ['slip out', '슬쩍 빠져나가다'], ['leave work early', '조퇴하다'], ['split up', '흩어지다'], ['lamppost', '가로등'], ['heartbroken', '가슴이 무너진'], ['wag', '(꼬리를) 흔들다'], ['like nothing had happened', '아무 일 없었다는 듯'], ['relieved', '안도한'], ['triple-check', '세 번씩 확인하다']]
  }, {
    t: '비교', q: 'How has the way people in your country treat their pets changed compared to the past?',
    qk: '당신 나라 사람들이 반려동물을 대하는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(마당 개, 잔반, "애완동물") → Present("반려동물", 가족 같은 존재, 펫 호텔·보험·유모차) → 우리 집 뭉치 이야기로 개인화.',
    p: [
      ['MP', "In Korea, pets have gone from being animals that live outside to full members of the family.", '한국에서 반려동물은 밖에서 사는 동물에서 완전한 가족 구성원으로 바뀌었어요.'],
      ['Past', "When my parents were kids, most dogs lived in the yard on a chain, and their job was to guard the house. They ate leftovers from the family's dinner, and nobody took them to the vet unless they were really sick. Even the word people used, aewan-dongmul, basically meant 'an animal for fun.'", '부모님 어렸을 땐 대부분 개가 마당에 묶여 살았고, 집 지키는 게 일이었대요. 가족이 먹고 남은 음식을 먹었고, 정말 아프지 않으면 아무도 동물병원에 데려가지 않았대요. 사람들이 쓰던 "애완동물"이라는 말 자체도 기본적으로 "재미로 기르는 동물"이라는 뜻이었어요.'],
      ['Present', "Now people say banryeo-dongmul, which means 'companion animal.' Dogs live inside, sleep on beds, and eat special organic food. There are pet hotels, pet insurance, dog cafés, and even strollers for dogs. You see more dog strollers in my neighborhood than baby strollers these days. My parents are a perfect example. My dad used to say dogs belong outside, but now Mungchi sleeps on his bed, and my dad even buys him birthday cakes.", '지금은 "반려동물"이라고 하는데, 함께 사는 동물이라는 뜻이에요. 개들이 집 안에서 살고, 침대에서 자고, 유기농 사료를 먹어요. 펫 호텔, 펫 보험, 애견 카페, 심지어 개 유모차도 있어요. 요즘 우리 동네엔 아기 유모차보다 개 유모차가 더 많이 보여요. 부모님이 딱 좋은 예예요. 아빠는 개는 밖에 있어야 한다고 하셨는데, 지금은 뭉치가 아빠 침대에서 자고 아빠가 생일 케이크까지 사주세요.'],
      ['Conclusion', "I think it's a really positive change. Pets give us so much love, so they deserve to be treated like family.", '정말 긍정적인 변화라고 생각해요. 반려동물은 우리한테 사랑을 많이 주니까, 가족처럼 대우받을 자격이 있어요.']
    ],
    v: [['full member', '완전한 구성원'], ['on a chain', '묶여서'], ['guard', '지키다'], ['leftovers', '남은 음식'], ['vet', '동물병원, 수의사'], ['companion animal', '반려동물'], ['pet insurance', '펫 보험'], ['stroller', '유모차'], ['belong outside', '밖에 있어야 한다'], ['deserve to', '~할 자격이 있다']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you had to take care of your pet by yourself. What happened?',
    qk: '반려동물을 혼자 돌봐야 했던 때에 대해 말해주세요. 무슨 일이 있었나요?',
    tip: '경험 유형. 배경(부모님 제주 여행, 뭉치가 일주일 우리 집에) → 아들들의 돌봄 당번표 → 문제(첫날 밤 침대에 실례, 밤새 낑낑) → 결과(아이들이 책임감을 배움). 부모님과 사는 뭉치 설정과 맞아요.',
    p: [
      ['MP', "Last spring, my parents went on a trip to Jeju for a week, so Mungchi came to stay with us. It was the first time we'd ever taken care of him on our own.", '작년 봄에 부모님이 일주일 동안 제주도 여행을 가셔서 뭉치가 우리 집에 와 있었어요. 우리끼리 뭉치를 돌본 건 그때가 처음이었어요.'],
      ['Body', "My boys were beyond excited. They made a care schedule and stuck it on the fridge: my older son was in charge of walks, and my younger son was in charge of food and water. They even argued about who got to sleep next to him.", '아들들은 말도 못 하게 신났어요. 돌봄 당번표를 만들어서 냉장고에 붙였는데, 큰아들은 산책 담당, 작은아들은 밥이랑 물 담당이었어요. 누가 뭉치 옆에서 잘지를 두고 다투기까지 했어요.'],
      ['Body', "But the first night was a disaster. Mungchi was confused in a new place, so he whined at the door all night, looking for my mom. Then, at around three in the morning, he peed on our bed. I ended up washing sheets at dawn while my wife held him and tried to calm him down. By the third day, though, he got used to us and followed the boys everywhere.", '그런데 첫날 밤은 엉망이었어요. 뭉치가 낯선 곳이라 혼란스러웠는지 엄마를 찾으면서 밤새 현관에서 낑낑댔어요. 그러다 새벽 3시쯤 우리 침대에 쉬를 했어요. 결국 저는 새벽에 이불을 빨고, 아내는 뭉치를 안고 달랬어요. 그래도 사흘째부터는 우리한테 적응해서 아이들을 졸졸 따라다녔어요.'],
      ['Conclusion', "When my parents came back, the boys were actually sad to say goodbye. I think that week taught them that having a pet isn't just fun. It's a real responsibility. Now they keep asking for their own dog, and I keep saying, Maybe someday.", '부모님이 돌아오시자 아이들은 진심으로 헤어지기 아쉬워했어요. 그 일주일 동안 반려동물을 키우는 게 재미만 있는 게 아니라 진짜 책임이라는 걸 배운 것 같아요. 이제 아이들은 자기 강아지를 키우자고 계속 조르고, 저는 계속 언젠가는이라고 해요.']
    ],
    v: [['take care of', '~을 돌보다'], ["on one's own", '스스로, 혼자서'], ['beyond excited', '말할 수 없이 신난'], ['be in charge of', '~을 담당하다'], ['get to', '~하게 되다, ~할 기회를 얻다'], ['confused', '혼란스러운'], ['whine', '낑낑대다'], ['pee', '쉬하다, 소변을 보다'], ['at dawn', '새벽에'], ['get used to', '~에 익숙해지다'], ['responsibility', '책임']]
  }]
},
{
  id: 'hike', group: '서베이', icon: '⛰️', title: '등산·하이킹',
  desc: '서베이: 운동 – 하이킹/트레킹. 자주 가는 산 묘사와 기억에 남는 산행이 단골. 공원·지형 돌발 답변과 묘사를 공유할 수 있어요.',
  items: [{
    t: '묘사', q: 'You indicated that you enjoy hiking. Describe a mountain or trail you like to go to. Where is it, and what is it like?',
    qk: '하이킹을 즐긴다고 하셨는데, 자주 가는 산이나 등산로를 묘사해 주세요. 어디에 있고 어떤 곳인가요?',
    tip: '산 이름 + 위치로 MP를 구체적으로. 처음 갔을 때(헉헉댄 과거) → 지금(단골)의 대조, 정상 풍경 묘사로 어휘를 보여주세요.',
    p: [
      ['MP', "The mountain I go to the most is Bukhansan, which is right on the northern edge of Seoul. What I love about it is that you can be in the middle of the city and on a rocky peak within an hour.", '제가 제일 자주 가는 산은 서울 북쪽 끝에 있는 북한산이에요. 제일 좋은 점은 도심 한복판에서 한 시간 안에 바위 봉우리 위에 설 수 있다는 거예요.'],
      ['Past', "The first time I went, though, I totally underestimated it. I wore sneakers and brought just one bottle of water. The last part near the top is basically a steep rock face with metal railings, and I was out of breath the whole way. An older man passed me in sandals and said, 'Young people these days!' I was so embarrassed.", '그런데 처음 갔을 땐 완전히 얕봤어요. 운동화 신고 물 한 병만 챙겼거든요. 정상 근처 마지막 구간은 거의 쇠 난간이 달린 가파른 바위 면이라 내내 숨이 찼어요. 샌들 신은 아저씨가 저를 앞질러 가면서 "요즘 젊은 사람들이란!" 하시는데 정말 창피했어요.'],
      ['Present', "These days, I go about twice a month with proper hiking boots. The trail starts in a quiet valley with a stream, then it gets rockier as you climb. And when you finally reach Baegundae, the highest peak, you can see the whole city spread out below you, with the Han River winding through it.", '요즘은 제대로 된 등산화를 신고 한 달에 두 번쯤 가요. 등산로는 개울이 흐르는 조용한 계곡에서 시작해서 올라갈수록 바위가 많아져요. 그리고 마침내 제일 높은 봉우리인 백운대에 오르면 도시 전체가 발아래 펼쳐지고, 그 사이로 한강이 굽이굽이 흐르는 게 보여요.'],
      ['Conclusion', "The only downside is that it gets really crowded on weekends, so I try to start early. But that view makes every step worth it.", '유일한 단점은 주말에 정말 붐빈다는 거라 일찍 출발하려고 해요. 그래도 그 풍경을 보면 한 걸음 한 걸음이 다 보상받는 느낌이에요.']
    ],
    v: [['on the edge of', '~의 가장자리에'], ['underestimate', '과소평가하다, 얕보다'], ['steep', '가파른'], ['rock face', '바위 면(암벽)'], ['out of breath', '숨이 찬'], ['pass', '앞지르다'], ['proper', '제대로 된'], ['spread out below', '발아래 펼쳐진'], ['wind through', '굽이굽이 흐르다'], ['worth it', '그럴 만한 가치가 있는']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable hiking experience you had. Where did you go, who were you with, and what happened?',
    qk: '기억에 남는 하이킹 경험을 말해주세요. 어디에, 누구와 갔고, 무슨 일이 있었나요?',
    tip: '특별한 경험 유형. 실망(안개) → 반전(10초간 갠 하늘) → 낯선 사람들의 환호(타인의 감정)로 감정 곡선을 그리면 AL 디테일이 돼요.',
    p: [
      ['MP', "It's hard to pick just one, but the most memorable hike I've ever done was climbing Hallasan on Jeju Island with my friend Minji. This was about two years ago, in October.", '하나만 고르긴 어렵지만, 제가 해본 산행 중 가장 기억에 남는 건 친구 민지랑 제주도 한라산에 오른 거예요. 2년 전쯤 10월이었어요.'],
      ['Body', "Hallasan is the highest mountain in South Korea, so we booked a time slot online weeks in advance and started at five in the morning, in total darkness with headlamps. It took us about five hours to get to the top. But when we finally made it, the whole summit was covered in thick fog. We couldn't even see the crater lake, which was the whole reason we came. Minji literally sat down on the ground and said, 'I want my legs back.'", '한라산은 남한에서 제일 높은 산이라서 몇 주 전에 온라인으로 탐방 시간을 예약하고, 새벽 다섯 시에 헤드랜턴을 켜고 깜깜한 데서 출발했어요. 정상까지 다섯 시간쯤 걸렸어요. 그런데 마침내 도착했더니 정상 전체가 짙은 안개로 덮여 있었어요. 그걸 보려고 온 백록담이 아예 안 보였죠. 민지는 그냥 땅바닥에 주저앉아서 "내 다리 돌려줘"라고 했어요.'],
      ['Body', "We waited for about twenty minutes, eating our cold gimbap. And then, out of nowhere, the wind blew the fog away for maybe ten seconds, and there it was, the crater lake, shining below us. Everyone at the top started cheering and clapping like we'd just won a game. Total strangers were high-fiving each other.", '식은 김밥을 먹으면서 20분쯤 기다렸어요. 그러다 갑자기 바람이 안개를 한 10초 정도 걷어냈는데, 거기 백록담이 아래에서 반짝이고 있었어요. 정상에 있던 사람들이 다 경기에서 이긴 것처럼 환호하고 박수를 쳤어요. 생판 모르는 사람들끼리 하이파이브를 했다니까요.'],
      ['Conclusion', "We were sore for days after that, but those ten seconds were totally worth it. It's still the first thing Minji brings up whenever we talk about trips.", '그 후 며칠 동안 온몸이 쑤셨지만 그 10초는 그럴 만한 가치가 있었어요. 지금도 여행 얘기만 나오면 민지가 제일 먼저 꺼내는 이야기예요.']
    ],
    v: [['book a time slot', '시간대를 예약하다'], ['in advance', '미리'], ['in total darkness', '칠흑 같은 어둠 속에서'], ['summit', '정상'], ['be covered in', '~로 뒤덮이다'], ['crater lake', '화구호(분화구 호수)'], ['out of nowhere', '난데없이, 갑자기'], ['there it was', '바로 거기 있었다'], ['total strangers', '생판 모르는 사람들'], ['bring up', '(이야기를) 꺼내다']]
  }, {
    t: '루틴', q: 'What do you usually do when you go hiking? Tell me about your routine, from preparing to coming back down.',
    qk: '등산할 때 보통 무엇을 하나요? 준비부터 하산까지 루틴을 말해주세요.',
    tip: '루틴 유형. 전날 준비(날씨·장비·간식) → 산행(쉬는 지점, 정상 인증) → 하산 후(파전·막걸리 뒤풀이). 하산 후 문화가 한국적인 포인트예요.',
    p: [
      ['MP', "I go hiking about twice a month, usually on Bukhansan, and after a few years, I've got a pretty fixed routine.", '한 달에 두 번쯤, 주로 북한산에 가는데, 몇 년 하다 보니 루틴이 꽤 정해졌어요.'],
      ['Body', "The night before, I check the weather and pack my backpack: two bottles of water, a light jacket, a headlamp just in case, and snacks like kimbap, chocolate, and cucumbers. Cucumbers are a Korean hiking classic, because they're full of water. I learned my lesson on my first hike, so now I always wear proper hiking shoes. I leave home around seven to avoid the crowds.", '전날 밤엔 날씨를 확인하고 배낭을 싸요. 물 두 병, 가벼운 재킷, 혹시 모를 헤드랜턴, 그리고 김밥, 초콜릿, 오이 같은 간식이요. 오이는 수분이 많아서 한국 등산의 클래식이에요. 첫 등산 때 교훈을 얻어서 이젠 항상 제대로 된 등산화를 신어요. 사람 많은 걸 피하려고 7시쯤 집을 나서요.'],
      ['Body', "On the trail, I take a short break every hour, drink some water, and eat a snack. When I get to the top, I take the classic photo next to the summit marker and just sit for a while, looking down at Seoul. Coming down is actually harder on my knees, so I take it slow and use hiking poles. And the best part comes after. There are lots of restaurants at the bottom of the mountain, and my friends and I always end with a seafood pancake and makgeolli.", '산길에선 한 시간마다 잠깐 쉬면서 물 마시고 간식을 먹어요. 정상에 도착하면 정상석 옆에서 국룰 사진을 찍고, 서울을 내려다보며 한동안 그냥 앉아 있어요. 내려오는 게 사실 무릎에 더 힘들어서 천천히 스틱을 쓰며 내려와요. 그리고 제일 좋은 건 그다음이에요. 산 아래에 식당이 많은데, 친구들이랑 항상 해물파전에 막걸리로 마무리해요.'],
      ['Conclusion', "Half the time, I think I hike just for that pancake at the end. But I always head home tired, happy, and ready for the week.", '어떨 땐 마지막 그 파전 때문에 등산하는 것 같아요. 그래도 항상 지치지만 행복하게, 한 주를 맞을 준비가 돼서 집에 가요.']
    ],
    v: [['fixed routine', '정해진 루틴'], ['just in case', '혹시 몰라서'], ['learn one\'s lesson', '교훈을 얻다'], ['proper', '제대로 된'], ['trail', '산길, 등산로'], ['take a break', '쉬다'], ['summit marker', '정상석'], ['look down at', '~을 내려다보다'], ['take it slow', '천천히 하다'], ['hiking poles', '등산 스틱']]
  }, {
    t: '비교', q: 'How has hiking in your country changed compared to the past? Who hikes, and how is it different?',
    qk: '당신 나라의 등산은 과거와 비교해 어떻게 변했나요? 누가 등산하고, 어떻게 달라졌나요?',
    tip: '비교 유형. Past(중장년 취미, 원색 등산복, 정상주) → Present(MZ세대 유행, 인증샷, 레깅스·러닝화, 외국인 관광객) → 의견.',
    p: [
      ['MP', "Hiking in Korea used to be my parents' generation's hobby, but now it's surprisingly trendy among young people.", '한국에서 등산은 예전엔 부모님 세대의 취미였는데, 지금은 놀랍게도 젊은 사람들 사이에서 유행이에요.'],
      ['Past', "When I was growing up, hiking was, for the most part, for middle-aged people. You'd see big groups in matching, super colorful outdoor jackets that cost a fortune. They'd hike in big clubs, play music from little radios, and have drinks at the top. To be honest, when I was in my twenties, I thought hiking was the most boring thing ever.", '제가 자랄 땐 등산은 대체로 중년층 거였어요. 엄청 비싼 원색 아웃도어 재킷을 맞춰 입은 단체를 자주 봤어요. 큰 산악회로 다니면서 작은 라디오로 음악 틀고 정상에서 한잔했어요. 솔직히 20대 때는 등산이 세상에서 제일 지루한 거라고 생각했어요.'],
      ['Present', "Then, a few years ago, everything changed. Young people started hiking in leggings and running shoes, and posting summit photos became a big thing on Instagram. Now there are hiking crews for people in their twenties and thirties, and even hiking cafés at the bottom of popular trails. Foreign tourists come too. On Bukhansan, I've met hikers from the US and France who said Seoul is the only big city where you can take the subway to a mountain.", '그러다 몇 년 전에 모든 게 바뀌었어요. 젊은 사람들이 레깅스에 러닝화를 신고 등산을 시작했고, 정상 인증샷을 인스타그램에 올리는 게 크게 유행했어요. 지금은 2030 등산 크루도 있고, 인기 등산로 입구엔 등산 카페까지 있어요. 외국인 관광객도 와요. 북한산에서 미국이랑 프랑스에서 온 등산객을 만났는데, 서울은 지하철 타고 산에 갈 수 있는 유일한 대도시라고 하더라고요.'],
      ['Conclusion', "I think it's a great change. My parents still wear their bright red jackets, though, and they think my outfit isn't serious enough.", '좋은 변화라고 생각해요. 그런데 부모님은 여전히 새빨간 재킷을 입으시고, 제 옷차림이 너무 가볍다고 생각하세요.']
    ],
    v: [['generation', '세대'], ['middle-aged', '중년의'], ['matching', '맞춰 입은'], ['cost a fortune', '엄청 비싸다'], ['the most boring thing ever', '세상에서 제일 지루한 것'], ['leggings', '레깅스'], ['trendy', '유행하는'], ['crew', '크루, 모임'], ['take the subway to', '지하철을 타고 ~에 가다'], ['outfit', '옷차림']]
  }, {
    t: '과거경험', q: 'Tell me about the most recent hike you went on. Where did you go, who did you go with, and what happened?',
    qk: '가장 최근에 간 등산에 대해 말해주세요. 어디에 누구와 갔고, 무슨 일이 있었나요?',
    tip: '최근 경험 유형. 배경(아차산, 아들들 첫 등산) → 과정(작은아들의 불평, 간식으로 협상) → 클라이맥스(정상에서 한강과 우리 아파트 찾기) → 결론. 북한산(묘사), 한라산(경험)과 장소가 겹치지 않아요.',
    p: [
      ['MP', "My most recent hike was two weeks ago, on Achasan, a small mountain near my neighborhood. It was special because it was my sons' first real hike.", '가장 최근 등산은 2주 전 우리 동네 근처의 작은 산인 아차산이었어요. 아들들의 첫 진짜 등산이라 특별했어요.'],
      ['Body', "I picked Achasan because it's only about an hour to the top, and the trail is easy. Still, my younger son started complaining about ten minutes in. His legs hurt, he was thirsty, and he wanted to go home. So I started negotiating. Every time we reached a bench, he got one piece of chocolate. It worked like magic.", '정상까지 한 시간 정도밖에 안 걸리고 길도 쉬워서 아차산을 골랐어요. 그런데도 작은아들은 10분쯤 지나자 불평을 시작했어요. 다리 아프다, 목마르다, 집에 가고 싶다고요. 그래서 협상을 시작했죠. 벤치에 도착할 때마다 초콜릿을 하나씩 주기로요. 마법처럼 통했어요.'],
      ['Body', "When we got to the top, the boys forgot all about being tired. You can see the whole Han River from up there, and they spent twenty minutes trying to find our apartment. My older son finally spotted it and shouted so loudly that everyone around us laughed. We sat on a rock and ate kimbap that my wife had packed.", '정상에 도착하니 아이들은 피곤한 걸 까맣게 잊었어요. 거기서는 한강이 다 보이는데, 아이들은 우리 아파트를 찾느라 20분을 보냈어요. 큰아들이 드디어 찾아내서 어찌나 크게 소리를 질렀는지 주변 사람들이 다 웃었어요. 바위에 앉아 아내가 싸준 김밥을 먹었어요.'],
      ['Conclusion', "On the way down, my younger son asked when we could go again. That was the best thing I could've heard. I'm hoping that someday they'll be the ones dragging me up Bukhansan.", '내려오는 길에 작은아들이 언제 또 올 수 있냐고 물었어요. 그보다 더 좋은 말은 없었을 거예요. 언젠가는 아이들이 저를 북한산으로 끌고 올라가 주길 바라요.']
    ],
    v: [['trail', '등산로'], ['still', '그런데도, 그래도'], ['complain', '불평하다'], ['negotiate', '협상하다'], ['work like magic', '마법처럼 통하다'], ['forget all about', '~을 까맣게 잊다'], ['from up there', '저 위에서'], ['spot', '발견하다, 찾아내다'], ['on the way down', '내려오는 길에'], ['drag', '끌고 가다']]
  }]
},
{
  id: 'camp', group: '서베이', icon: '🏕️', title: '캠핑',
  desc: '서베이: 여가 활동 – 캠핑하기. 캠핑 루틴(준비·활동)과 캠핑 문화의 변화가 자주 나와요. 캠핑 계획이 무산된 경험은 롤플레이 13번 답변과 공유 가능.',
  items: [{
    t: '루틴', q: 'What do you usually do when you go camping? Tell me about everything you do, from preparing to coming back.',
    qk: '캠핑 가면 보통 무엇을 하나요? 준비부터 돌아올 때까지 하는 일을 모두 말해주세요.',
    tip: '루틴은 시간 순서(전날 → 도착 → 저녁 → 다음 날)로. 텐트 치다 친구와 투닥거리는 장면이 대조와 생동감을 줘요.',
    p: [
      ['MP', "I usually go car camping with two college friends, about once a month from spring to fall. We have a pretty set routine by now.", '저는 대학 친구 둘이랑 봄부터 가을까지 한 달에 한 번쯤 오토캠핑을 가요. 이제는 꽤 정해진 루틴이 있어요.'],
      ['Body', "The night before, we split up the shopping. One person gets the meat, one gets drinks and snacks, and I'm in charge of the gear, since most of it is mine. We leave early in the morning to beat the traffic and usually get to the campsite around noon.", '전날 밤엔 장보기를 나눠서 해요. 한 명은 고기, 한 명은 음료랑 간식을 사고, 장비는 거의 제 거라서 제가 담당해요. 차 막히는 걸 피하려고 아침 일찍 출발해서 보통 정오쯤 캠핑장에 도착해요.'],
      ['Body', "Then comes the hardest part: setting up the tent. We argue about it every single time, without fail. One friend never reads the instructions and just starts sticking poles everywhere. But once it's up, we fire up the grill and have pork belly and ramen. After dinner, we sit around the campfire and just stare at the flames for hours. In Korea we call it 'fire-zoning out.' No phones, just talking.", '그다음이 제일 힘든 부분인 텐트 치기예요. 매번 어김없이 그걸로 다퉈요. 한 친구는 설명서를 절대 안 읽고 그냥 폴대부터 아무 데나 꽂거든요. 그래도 일단 텐트가 서면 그릴에 불을 붙이고 삼겹살이랑 라면을 먹어요. 저녁 먹고 나서는 모닥불 주위에 앉아서 몇 시간이고 불꽃만 바라봐요. 한국에선 "불멍"이라고 하죠. 휴대폰 없이 그냥 이야기만 해요.'],
      ['Conclusion', "The next morning we have coffee, clean up, and head back before lunch. It's only one night, but it really recharges me for the whole month.", '다음 날 아침엔 커피를 마시고, 정리하고, 점심 전에 돌아와요. 딱 하룻밤이지만 한 달 치 에너지가 충전돼요.']
    ],
    v: [['car camping', '오토캠핑'], ['a set routine', '정해진 루틴'], ['split up', '나누다'], ['be in charge of', '~을 담당하다'], ['beat the traffic', '교통 체증을 피하다'], ['set up a tent', '텐트를 치다'], ['every single time', '매번 빠짐없이'], ['fire up the grill', '그릴에 불을 붙이다'], ['stare at', '~을 빤히 보다'], ['recharge', '재충전하다']]
  }, {
    t: '비교', q: 'How has camping changed in your country over the years? Compare camping in the past with camping today.',
    qk: '당신 나라의 캠핑은 몇 년 사이 어떻게 변했나요? 과거와 지금의 캠핑을 비교해 주세요.',
    tip: '과거(싸고 투박한 대학 MT) vs 현재(글램핑·장비 경쟁). 친구가 장비에 돈을 쏟아붓는 사례(타인)와 내 의견으로 마무리.',
    p: [
      ['MP', "Camping in Korea has changed a lot. It used to be the cheapest way to travel, but now it's become kind of a fancy hobby.", '한국의 캠핑은 많이 변했어요. 예전엔 가장 저렴한 여행 방법이었는데, 지금은 좀 고급 취미가 됐어요.'],
      ['Past', "Back when I was in college, camping meant cheap tents, a portable gas stove, and sleeping on the hard ground. We'd go to a valley for a club trip, cook ramen in a dented pot, and wake up with a sore back. Nobody cared about how it looked. It was just about being together outside.", '제가 대학생일 때 캠핑이라고 하면 싸구려 텐트, 휴대용 가스버너, 딱딱한 땅바닥에서 자는 거였어요. 동아리 MT로 계곡에 가서 찌그러진 냄비에 라면을 끓이고, 허리가 쑤신 채로 일어났죠. 아무도 보기 좋은 건 신경 안 썼어요. 그냥 밖에서 같이 있는 게 전부였어요.'],
      ['Present', "These days, it's a whole different story. There's glamping, where the tent already has a real bed and even a heater. And a lot of people treat camping gear like fashion. My friend spent almost three thousand dollars on a tent, chairs, and lanterns, and he posts photos of his setup on Instagram more than he actually camps. Campsites also get booked up the minute reservations open.", '요즘은 완전히 딴판이에요. 텐트 안에 진짜 침대랑 난방기까지 있는 글램핑이 있죠. 그리고 캠핑 장비를 패션처럼 여기는 사람도 많아요. 제 친구는 텐트, 의자, 랜턴에 300만 원 가까이 썼는데, 실제로 캠핑하는 것보다 자기 세팅 사진을 인스타에 올리는 일이 더 많아요. 캠핑장도 예약이 열리자마자 꽉 차요.'],
      ['Conclusion', "It's definitely more comfortable now, which I like. But sometimes I miss the old days, when camping was more about the people than the gear.", '지금이 확실히 더 편해서 좋긴 해요. 그래도 가끔은 장비보다 사람이 중심이었던 예전 캠핑이 그리워요.']
    ],
    v: [['used to', '예전엔 ~했다'], ['portable', '휴대용의'], ['dented', '찌그러진'], ['sore back', '쑤시는 허리'], ["it's a whole different story", '완전히 딴판이다'], ['glamping', '글램핑'], ['treat A like B', 'A를 B처럼 여기다'], ['setup', '세팅, 장비 배치'], ['get booked up', '예약이 꽉 차다'], ['the minute ~', '~하자마자']]
  }, {
    t: '묘사', q: 'Describe a campsite you like to go to. Where is it, and what does it look like?',
    qk: '좋아하는 캠핑장을 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '묘사 유형. 위치(가평, 서울에서 1시간 반) → 전체 모습(강가, 사이트 구성) → 편의 시설 → 밤 풍경(감정) → 단점(예약 전쟁).',
    p: [
      ['MP', "My favorite campsite is in Gapyeong, by a river about an hour and a half from Seoul. My friends and I have been going there for about three years.", '제일 좋아하는 캠핑장은 서울에서 한 시간 반쯤 걸리는 가평의 강가에 있어요. 친구들이랑 3년째 다니고 있어요.'],
      ['Body', "When you drive in, you go down a narrow dirt road through the trees, and then it suddenly opens up to a wide, flat area right next to the river. There are about thirty sites, each one separated by small trees. Every site has a wooden deck for the tent, a fire pit, and an electric outlet. Our favorite is site number seven, because it's closest to the water and gets shade in the afternoon.", '차로 들어가면 나무 사이 좁은 흙길을 따라 내려가다가, 갑자기 강 바로 옆 넓고 평평한 공간이 펼쳐져요. 사이트가 30개쯤 있는데 작은 나무들로 하나하나 나뉘어 있어요. 사이트마다 텐트 칠 나무 데크, 화로대 자리, 전기 콘센트가 있어요. 우리가 제일 좋아하는 건 7번인데, 물이랑 제일 가깝고 오후에 그늘이 져요.'],
      ['Body', "In the middle of the campsite, there's a building with clean showers, restrooms, and a sink for washing dishes, plus a tiny shop that sells firewood, ice, and instant noodles. At night, it's so quiet that you can only hear the river and other campers chatting softly. When we turn off our lantern, the sky is full of stars, which you never see in Seoul.", '캠핑장 가운데엔 깨끗한 샤워실, 화장실, 설거지 개수대가 있는 건물이 있고, 장작, 얼음, 라면을 파는 작은 매점도 있어요. 밤엔 너무 조용해서 강물 소리랑 다른 캠퍼들이 소곤대는 소리만 들려요. 랜턴을 끄면 하늘에 별이 가득한데, 서울에선 절대 못 보는 거예요.'],
      ['Conclusion', "The only problem is booking. Reservations open on the first of every month, and the good sites are gone in five minutes. But it's totally worth the stress.", '유일한 문제는 예약이에요. 매달 1일에 예약이 열리는데, 좋은 사이트는 5분이면 다 나가요. 그래도 그 스트레스를 감수할 가치가 충분해요.']
    ],
    v: [['campsite', '캠핑장'], ['dirt road', '흙길'], ['open up to', '~로 펼쳐지다'], ['site', '(캠핑장의) 자리'], ['fire pit', '화로대, 모닥불 자리'], ['electric outlet', '전기 콘센트'], ['get shade', '그늘이 지다'], ['firewood', '장작'], ['chat softly', '소곤소곤 이야기하다'], ['worth the stress', '스트레스를 감수할 만한']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable camping trip. What happened, and why do you remember it?',
    qk: '기억에 남는 캠핑 여행에 대해 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: '문제 경험. 장마철 캠핑(배경) → 한밤중 폭우·텐트 침수(위기) → 차 안 대피·라면(전개) → 웃픈 결말과 교훈. 감정 변화(설렘→공포→웃음)를 보여주세요.',
    p: [
      ['MP', "The most memorable camping trip was the night our tent turned into a swimming pool. It was terrible at the time, but now it's our favorite story.", '제일 기억에 남는 캠핑은 텐트가 수영장이 된 밤이에요. 그땐 끔찍했지만 지금은 우리가 제일 좋아하는 이야기예요.'],
      ['Body', "It was early July, right at the start of the rainy season. The forecast said light rain, so my two friends and I thought it would be romantic to listen to the rain in the tent. We set up by the river, grilled some pork belly, and everything was perfect. Little did we know, the river was rising. Around two in the morning, I woke up because my sleeping bag was wet. I turned on my phone light, and there was water flowing right through the middle of the tent.", '7월 초, 딱 장마 시작할 때였어요. 예보는 약한 비라고 해서 친구 둘이랑 텐트에서 빗소리 들으면 낭만적이겠다고 생각했어요. 강가에 텐트를 치고 삼겹살을 구웠는데 모든 게 완벽했어요. 그땐 몰랐죠, 강물이 불어나고 있다는 걸요. 새벽 2시쯤 침낭이 젖어서 깼어요. 폰 불빛을 켜보니 텐트 한가운데로 물이 흐르고 있었어요.'],
      ['Body', "The rain was pouring, and the river was getting louder. We panicked, grabbed our phones and wallets, and ran to the car in our pajamas. We spent the rest of the night squeezed into my friend's tiny car, soaking wet, eating instant noodles we'd cooked on a camping stove in the trunk. Nobody slept, but we kept cracking up.", '비가 쏟아지고 강물 소리가 점점 커졌어요. 우린 패닉 상태로 폰이랑 지갑만 챙겨 잠옷 바람으로 차로 뛰어갔어요. 나머지 밤은 홀딱 젖은 채로 친구의 작은 차에 끼어서, 트렁크에서 캠핑 버너로 끓인 라면을 먹으며 보냈어요. 아무도 못 잤지만 계속 빵빵 터졌어요.'],
      ['Conclusion', "The next morning, the spot where our tent had been was a giant puddle. Now we never camp right next to a river in the rainy season, and we check the forecast like three times a day.", '다음 날 아침, 텐트 있던 자리는 거대한 물웅덩이가 돼 있었어요. 지금은 장마철엔 절대 강 바로 옆에 캠핑하지 않고, 하루에 세 번씩 예보를 확인해요.']
    ],
    v: [['turn into', '~로 변하다'], ['at the time', '그 당시엔'], ['rainy season', '장마철'], ['forecast', '일기예보'], ['set up', '(텐트를) 치다'], ['sleeping bag', '침낭'], ['pour', '(비가) 쏟아지다'], ['squeeze into', '~에 끼어 들어가다'], ['soaking wet', '흠뻑 젖은'], ['puddle', '물웅덩이']]
  }, {
    t: '과거경험', q: 'Tell me about the first time you went camping with your family. What was it like?',
    qk: '가족과 처음 캠핑을 갔을 때에 대해 말해주세요. 어땠나요?',
    tip: '처음 경험 유형. 배경(친구들과 다니던 가평 캠핑장에 가족과 처음) → 아들들의 반응(불멍·첫 불 피우기) → 에피소드(큰아들이 직접 불을 붙임) → 결론. 친구들과의 루틴·경험 답변과 다른 가족 버전이에요.',
    p: [
      ['MP', "I'd been camping with my college friends for years, but the first time I took my whole family was last October, and it felt completely different.", '대학 친구들이랑은 몇 년째 캠핑을 다녔지만, 온 가족을 데리고 처음 간 건 작년 10월이었고, 완전히 다른 느낌이었어요.'],
      ['Body', "We went to the same campsite in Gapyeong that my friends and I always go to, by the river. I was a little nervous, because I wasn't sure if my wife would enjoy sleeping outside. But the weather was perfect, cool and clear, and the trees had just started turning red and yellow.", '친구들이랑 늘 가는 가평 강가 캠핑장으로 갔어요. 아내가 밖에서 자는 걸 좋아할지 몰라서 좀 긴장됐어요. 그런데 날씨가 선선하고 맑아서 딱 좋았고, 나무들도 막 빨갛고 노랗게 물들기 시작하고 있었어요.'],
      ['Body', "The boys' favorite part was the campfire. I showed my older son how to start a fire with small sticks first, and after a few failed tries, he did it all by himself. He was so proud that he wouldn't let anyone else touch it for the rest of the night. We grilled sausages, roasted sweet potatoes in the coals, and just stared at the fire for hours.", '아이들이 제일 좋아한 건 모닥불이었어요. 큰아들한테 작은 나뭇가지부터 써서 불 피우는 법을 보여줬더니, 몇 번 실패한 끝에 혼자서 해냈어요. 너무 뿌듯해서 그날 밤 내내 아무도 불을 못 만지게 했어요. 소시지를 굽고, 숯불에 고구마를 묻어 굽고, 몇 시간이고 그냥 불을 바라봤어요.'],
      ['Conclusion', "Around ten, I looked over, and my wife and both boys were asleep in their camping chairs. Believe it or not, that quiet moment was better than any camping trip I've had with my friends.", '10시쯤 돌아보니 아내랑 두 아들이 캠핑 의자에서 잠들어 있었어요. 믿기 힘드시겠지만, 그 조용한 순간이 친구들과 갔던 어떤 캠핑보다 좋았어요.']
    ],
    v: [['campsite', '캠핑장'], ['nervous', '긴장한, 불안한'], ['turn red', '붉게 물들다'], ['start a fire', '불을 피우다'], ['stick', '나뭇가지'], ['all by oneself', '혼자 힘으로'], ['for the rest of', '~의 나머지 동안'], ['roast', '굽다'], ['coals', '숯불'], ['stare at', '~을 빤히 보다'], ['look over', '건너다보다, 돌아보다']]
  }]
},
{
  id: 'read', group: '서베이', icon: '📖', title: '독서',
  desc: '서베이: 취미 – 독서. 좋아하는 책·작가 묘사와 인상 깊은 책 경험. 종이책 vs 전자책 대조를 넣기 좋아요.',
  items: [{
    t: '묘사', q: 'You indicated that you like reading. What kinds of books do you like to read? Who is your favorite writer, and why?',
    qk: '독서를 좋아한다고 하셨는데, 어떤 종류의 책을 좋아하나요? 좋아하는 작가는 누구고, 왜 좋아하나요?',
    tip: '취향 묘사도 과거(어릴 때 판타지) → 현재(논픽션) 변화로. 종이책과 전자책을 대조하면 비교 콤보 질문에도 그대로 쓸 수 있어요.',
    p: [
      ['MP', "These days, I'm more of a nonfiction person. I especially like books about history and how people think. My favorite writer is Yuval Noah Harari, who wrote Sapiens.", '요즘은 논픽션 쪽이에요. 특히 역사나 사람들의 사고방식에 관한 책을 좋아해요. 제일 좋아하는 작가는 『사피엔스』를 쓴 유발 하라리예요.'],
      ['Past', "But as a kid, I was all about fantasy novels. I read the Harry Potter series so many times that the covers fell off. My mom used to find me reading under the blanket with a flashlight way past my bedtime.", '그런데 어릴 땐 판타지 소설에 푹 빠져 있었어요. 해리 포터 시리즈를 하도 많이 읽어서 표지가 떨어져 나갈 정도였죠. 엄마는 잘 시간이 한참 지났는데 이불 속에서 손전등 켜고 책 읽는 저를 자주 발견하셨어요.'],
      ['Present', "Now I like books that change the way I see the world. What I love about Harari is that he takes huge ideas, like money or religion, and explains them so simply that it all just clicks. I usually read on an e-reader during my commute, because it's light and I can carry hundreds of books. But for books I really love, I still buy the paper version and underline things.", '지금은 세상을 보는 방식을 바꿔주는 책이 좋아요. 하라리의 좋은 점은 돈이나 종교 같은 거대한 개념을 아주 쉽게 설명해서 머릿속에 탁 들어오게 한다는 거예요. 보통은 출퇴근길에 전자책 리더기로 읽어요. 가볍고 수백 권을 들고 다닐 수 있거든요. 그래도 정말 좋아하는 책은 여전히 종이책을 사서 밑줄을 쳐요.'],
      ['Conclusion', "So my taste has changed a lot, but the feeling of getting lost in a book is still the same.", '취향은 많이 바뀌었지만 책에 푹 빠져드는 느낌은 여전히 똑같아요.']
    ],
    v: [['nonfiction', '논픽션, 사실 기반 책'], ['be all about', '~에 푹 빠져 있다'], ['fall off', '떨어져 나가다'], ['way past my bedtime', '잘 시간이 한참 지나서'], ['the way I see the world', '내가 세상을 보는 방식'], ['it all just clicks', '단번에 이해되다'], ['e-reader', '전자책 리더기'], ['commute', '출퇴근(길)'], ['underline', '밑줄 치다'], ['get lost in', '~에 푹 빠지다']]
  }, {
    t: '과거경험', q: 'Tell me about a book that left a strong impression on you. When did you read it, and how did it affect you?',
    qk: '강한 인상을 남긴 책에 대해 말해주세요. 언제 읽었고 어떤 영향을 받았나요?',
    tip: '책 내용 요약보다 "그때 내 상황(번아웃) → 책 → 생긴 변화(조깅 습관)"로 경험 중심. 동료가 책을 안 돌려준 유머로 마무리.',
    p: [
      ['MP', "A book that really changed my life was Atomic Habits by James Clear. I read it about two years ago, when I was going through a rough patch at work.", '제 삶을 정말 바꾼 책은 제임스 클리어의 『아주 작은 습관의 힘』이에요. 2년쯤 전, 회사에서 힘든 시기를 보내고 있을 때 읽었어요.'],
      ['Body', "Back then, I was completely burned out. I worked late every night, ate junk food, and spent my weekends lying on the couch. I kept making big plans, like 'I'll work out every day starting Monday,' and then giving up after two days. I felt like a failure.", '그때 저는 완전히 번아웃 상태였어요. 매일 밤늦게까지 일하고, 정크푸드를 먹고, 주말엔 소파에 누워만 있었죠. "월요일부터 매일 운동할 거야" 같은 거창한 계획을 세웠다가 이틀 만에 포기하길 반복했어요. 제가 실패자처럼 느껴졌어요.'],
      ['Body', "The main idea of the book is that you should make habits so small that you can't fail. So instead of running five kilometers, I just put on my running shoes every evening. That's it. Sounds silly, right? But once I had them on, I usually went out anyway. A few months later, I was jogging three times a week. My coworkers even noticed I looked less tired.", '이 책의 핵심은 실패할 수 없을 만큼 습관을 작게 만들라는 거예요. 그래서 5km 달리기 대신 매일 저녁 운동화만 신었어요. 그게 다예요. 바보 같죠? 그런데 일단 신고 나면 결국 나가게 되더라고요. 몇 달 뒤엔 일주일에 세 번 조깅을 하고 있었어요. 동료들도 제가 덜 피곤해 보인다고 알아챌 정도였어요.'],
      ['Conclusion', "I loved it so much that I lent it to a coworker. That was over a year ago, and I still haven't gotten it back. I guess it's changing his life now.", '너무 좋아서 동료한테 빌려줬어요. 그게 1년도 넘었는데 아직도 못 돌려받았어요. 지금은 그 친구 인생을 바꾸고 있나 봐요.']
    ],
    v: [['go through a rough patch', '힘든 시기를 겪다'], ['burned out', '번아웃된, 완전히 지친'], ['give up', '포기하다'], ['feel like a failure', '실패자처럼 느끼다'], ['the main idea', '핵심 내용'], ["that's it", '그게 다예요'], ['sounds silly, right?', '바보 같죠?'], ['anyway', '어쨌든, 결국'], ['notice', '알아차리다'], ['lend / get it back', '빌려주다 / 돌려받다']]
  }, {
    t: '루틴', q: 'When and where do you usually read? How do you choose the books you read?',
    qk: '보통 언제 어디서 책을 읽나요? 읽을 책은 어떻게 고르나요?',
    tip: '루틴 유형. 시간·장소(지하철 전자책, 자기 전 종이책, 주말 카페) → 책 고르는 방법(서점·추천·도서관) → 습관 팁. 책 고르는 법까지 답해야 질문 전체에 답한 거예요.',
    p: [
      ['MP', "I try to read a little every day, and I've found that the trick is to read in small pockets of time rather than waiting for a free afternoon.", '매일 조금씩 읽으려고 하는데, 한가한 오후를 기다리기보다 짬짬이 읽는 게 요령이더라고요.'],
      ['Body', "On my forty-minute subway ride, I read e-books on my e-reader. It's the easiest way to stop myself from scrolling social media on my phone. At night, I read a paper book in bed for about twenty minutes before I sleep, because looking at a screen keeps me awake. And on Saturday afternoons, I take a book to my favorite café and read for a couple of hours with a coffee.", '40분 지하철 타는 동안엔 전자책 리더기로 책을 읽어요. 폰으로 SNS 스크롤하는 걸 막는 제일 쉬운 방법이에요. 밤엔 자기 전에 침대에서 20분쯤 종이책을 읽어요. 화면을 보면 잠이 안 오거든요. 그리고 토요일 오후엔 좋아하는 카페에 책을 가져가서 커피 마시며 두어 시간 읽어요.'],
      ['Body', "When it comes to choosing books, I have a few ways. I like walking around big bookstores and reading the first few pages of whatever catches my eye. I also follow a couple of book YouTubers, and Minji and I recommend books to each other all the time. I don't buy everything, though. If I'm not sure, I borrow it from the library first, and I only buy the ones I want to read again.", '책 고르는 데는 몇 가지 방법이 있어요. 큰 서점을 돌아다니며 눈에 띄는 책의 앞 몇 쪽을 읽어보는 걸 좋아해요. 책 유튜버 몇 명도 구독하고, 민지랑 늘 서로 책을 추천해요. 그래도 다 사진 않아요. 확신이 없으면 도서관에서 먼저 빌리고, 다시 읽고 싶은 책만 사요.'],
      ['Conclusion', "Thanks to this routine, I read about two books a month, which is way more than I used to. It's become one of the best habits I have.", '이 루틴 덕분에 한 달에 두 권쯤 읽는데, 예전보다 훨씬 많아요. 제가 가진 최고의 습관 중 하나가 됐어요.']
    ],
    v: [['the trick is', '요령은 ~이다'], ['small pockets of time', '자투리 시간'], ['stop oneself from -ing', '~하는 걸 막다'], ['keep someone awake', '잠을 못 자게 하다'], ['when it comes to', '~에 관해서는'], ['catch one\'s eye', '눈길을 끌다'], ['recommend', '추천하다'], ['borrow', '빌리다'], ['way more than', '~보다 훨씬 많이'], ['habit', '습관']]
  }, {
    t: '비교', q: 'How have people\'s reading habits changed compared to the past? Compare reading in the past and today.',
    qk: '사람들의 독서 습관은 과거와 비교해 어떻게 변했나요? 과거와 현재의 독서를 비교해 주세요.',
    tip: '비교 유형. Past(지하철에서 신문·책, 동네 서점·책 대여점) → Present(폰, 전자책·오디오북, 짧은 콘텐츠, 서점은 문화공간) → 의견.',
    p: [
      ['MP', "People still read, but the way they read has changed a lot, and I could be wrong, but I think they read fewer full books than before.", '사람들은 여전히 읽긴 하지만, 읽는 방식이 많이 바뀌었고, 틀릴 수도 있지만 책 한 권을 통째로 읽는 건 예전보다 줄어든 것 같아요.'],
      ['Past', "My dad says that in the nineties, almost everyone on the subway was reading something, a newspaper, a magazine, or a paperback novel. Every neighborhood had a small bookstore and a book rental shop where you could borrow comic books and novels for a few hundred won. I spent half my childhood at one of those rental shops.", '아빠 말로는 90년대엔 지하철에서 거의 모두가 뭔가를 읽고 있었대요. 신문, 잡지, 문고판 소설 같은 거요. 동네마다 작은 서점이랑 몇백 원이면 만화책이랑 소설을 빌릴 수 있는 책 대여점이 있었어요. 저는 어린 시절 절반을 그런 대여점에서 보냈어요.'],
      ['Present', "Now, almost everyone on the subway is looking at their phone. Some are reading e-books or web novels, but most are watching videos. A lot of people get information from short YouTube summaries instead of reading the whole book. The small bookstores and rental shops have mostly disappeared, while big bookstores have turned into cultural spaces with cafés and big reading tables. Audiobooks have also become popular. I listen to them while I jog.", '지금은 지하철에서 거의 모두가 폰을 봐요. 전자책이나 웹소설을 읽는 사람도 있지만 대부분은 영상을 봐요. 책 전체를 읽는 대신 유튜브 요약 영상으로 정보를 얻는 사람도 많아요. 작은 서점과 대여점은 거의 사라졌고, 큰 서점은 카페와 큰 독서 테이블이 있는 문화 공간으로 바뀌었어요. 오디오북도 인기가 많아졌어요. 저는 조깅할 때 들어요.'],
      ['Conclusion', "So reading has become more convenient but also more shallow. I think it's still worth sitting down with a real book every now and then.", '그래서 독서는 더 편리해졌지만 더 얕아지기도 했어요. 그래도 가끔은 진짜 책을 붙잡고 앉아 있을 가치가 있다고 생각해요.']
    ],
    v: [['newspaper', '신문'], ['paperback', '문고판'], ['book rental shop', '책 대여점'], ['comic book', '만화책'], ['web novel', '웹소설'], ['summary', '요약'], ['disappear', '사라지다'], ['turn into', '~로 바뀌다'], ['shallow', '얕은'], ['now and then', '가끔']]
  }, {
    t: '과거경험', q: 'Tell me about the most recent book you read. What was it about, and what did you think of it?',
    qk: '가장 최근에 읽은 책에 대해 말해주세요. 어떤 내용이었고 어떻게 생각했나요?',
    tip: '최근 경험 유형. 계기(큰아들 학교 추천 도서를 같이 읽기로) → 줄거리 요약(얼굴이 다른 소년의 학교생활) → 아들과의 대화 → 느낀 점. 줄거리는 두세 문장으로 짧게, 내 감상과 에피소드에 시간을 써요.',
    p: [
      ['MP', "The most recent book I read was Wonder, a novel for kids, and I read it together with my older son.", '가장 최근에 읽은 책은 아이들을 위한 소설 원더인데, 큰아들이랑 같이 읽었어요.'],
      ['Body', "His teacher recommended it, and I thought it would be a good way to spend time with him, so we made a deal. We'd each read two chapters a night and talk about it before bed. The story is about a boy who was born with a face that looks different from other kids', and it follows his first year at a regular school.", '아들 담임선생님이 추천하셨는데, 아들이랑 시간을 보내기 좋은 방법이겠다 싶어서 약속을 했어요. 매일 밤 각자 두 챕터씩 읽고 자기 전에 얘기하기로요. 다른 아이들과 얼굴이 다르게 태어난 소년이 일반 학교에서 보내는 첫해를 따라가는 이야기예요.'],
      ['Body', "I expected a simple kids' book, but it really got to me. There's a part where his best friend says something cruel behind his back, and my son got really quiet. Then he told me about a boy in his class who eats lunch alone every day. We talked for almost an hour that night, which almost never happens with an eleven-year-old.", '단순한 아이들 책일 줄 알았는데 정말 마음을 울렸어요. 주인공의 가장 친한 친구가 뒤에서 잔인한 말을 하는 부분이 있는데, 아들이 그때 아주 조용해졌어요. 그러더니 자기 반에 매일 혼자 점심을 먹는 아이가 있다고 얘기해줬어요. 그날 밤 거의 한 시간을 얘기했는데, 열한 살짜리랑은 거의 없는 일이에요.'],
      ['Conclusion', "A week later, he told me he'd started sitting with that boy at lunch. That's when I realized the book had done more than any lecture from me could. We're already picking our next one.", '일주일 뒤에 아들이 그 아이랑 같이 점심을 먹기 시작했다고 말해줬어요. 그때 그 책이 제 어떤 잔소리보다 큰일을 해냈다는 걸 깨달았어요. 벌써 다음 책을 고르고 있어요.']
    ],
    v: [['recommend', '추천하다'], ['make a deal', '약속하다, 거래하다'], ['chapter', '(책의) 장'], ['be born with', '~을 가지고 태어나다'], ['follow', '(이야기가) ~을 따라가다'], ['get to', '마음을 울리다, 감동시키다'], ['cruel', '잔인한'], ["behind one's back", '~가 없는 데서, 뒤에서'], ['realize', '깨닫다'], ['lecture', '잔소리, 훈계'], ['pick', '고르다']]
  }]
},
{
  id: 'sns', group: '서베이', icon: '📲', title: 'SNS',
  desc: '서베이: 여가 활동 – SNS에 글 올리기. 쓰는 SNS와 사용 습관, SNS에서 생긴 일. 15번 소셜미디어 이슈 답변과 연결돼요.',
  items: [{
    t: '루틴', q: 'You indicated that you use social media. Which social media do you use, and how do you usually use it?',
    qk: 'SNS를 사용한다고 하셨는데, 어떤 SNS를 쓰고 보통 어떻게 사용하나요?',
    tip: '앱별 용도를 대조(인스타=사생활, 링크드인=업무)하고, 스크린타임을 보고 놀란 순간(감정)으로 루틴 답변에 고급 디테일을 더하세요.',
    p: [
      ['MP', "I use three social media apps, and each one has a totally different purpose: Instagram for my personal life, YouTube for fun, and LinkedIn for work.", '저는 SNS 앱을 세 개 쓰는데 용도가 완전히 달라요. 인스타그램은 사생활용, 유튜브는 재미용, 링크드인은 업무용이에요.'],
      ['Body', "Instagram is the first thing I check in the morning, honestly before I even get out of bed. I don't post that often, maybe once or twice a month, usually photos from trips or a nice meal. But I scroll through my friends' stories every day just to see what they're up to.", '인스타그램은 아침에 제일 먼저 확인해요. 솔직히 침대에서 나오기도 전에요. 글은 자주 안 올리고 한 달에 한두 번, 주로 여행 사진이나 맛있는 음식 사진을 올려요. 그래도 친구들이 뭐 하고 지내는지 보려고 스토리는 매일 넘겨봐요.'],
      ['Body', "On my commute, I watch YouTube Shorts, which is kind of dangerous, because thirty seconds turns into thirty minutes. LinkedIn is different. Since I work in cybersecurity, I share security news and tips there once a week. It's more like building my professional image. Last month, my phone told me my average screen time was over five hours a day. My jaw dropped.", '출퇴근길엔 유튜브 쇼츠를 보는데 좀 위험해요. 30초가 30분이 되거든요. 링크드인은 달라요. 사이버보안 일을 하니까 일주일에 한 번 보안 뉴스랑 팁을 올려요. 직업적인 이미지를 쌓는 느낌이에요. 지난달엔 폰이 제 하루 평균 스크린타임이 다섯 시간이 넘는다고 알려줬는데, 입이 떡 벌어졌어요.'],
      ['Conclusion', "So now I've set a one-hour limit on Shorts. I break it sometimes, but at least I'm trying.", '그래서 지금은 쇼츠에 하루 한 시간 제한을 걸어뒀어요. 가끔 어기지만 적어도 노력은 하고 있어요.']
    ],
    v: [['purpose', '목적, 용도'], ['get out of bed', '침대에서 나오다'], ['scroll through', '쭉 넘겨보다'], ["what they're up to", '그들이 뭐 하고 지내는지'], ['turn into', '~로 바뀌다'], ['security news', '보안 뉴스'], ['professional image', '직업적 이미지'], ['screen time', '화면 사용 시간'], ['my jaw dropped', '입이 떡 벌어졌다'], ['set a limit', '제한을 걸다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had on social media. What happened, and how did you feel?',
    qk: 'SNS에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었고 기분이 어땠나요?',
    tip: '특별한 경험. 보안 담당자인 내 진지한 게시물은 안 뜨는데 강아지 영상이 대박 난 아이러니(대조) + 엄마가 동네 스타가 된 반응(타인의 감정).',
    p: [
      ['MP', "The most memorable thing that happened to me on social media was when a video of my parents' dog, Mungchi, went viral. This was last spring.", 'SNS에서 있었던 가장 기억에 남는 일은 부모님 강아지 뭉치 영상이 대박 난 거예요. 작년 봄이었어요.'],
      ['Body', "I was visiting my parents, and my mom was trying to give Mungchi a bath. Mungchi hates baths, so he lay down flat on the floor and pretended to be dead. Every time my mom picked him up, he went completely limp, like a bag of rice. I was laughing so hard I could barely hold my phone, but I filmed the whole thing and posted it that night.", '부모님 댁에 갔는데 엄마가 뭉치를 목욕시키려던 참이었어요. 뭉치는 목욕을 정말 싫어해서 바닥에 납작 엎드려 죽은 척을 했어요. 엄마가 들어 올릴 때마다 쌀 포대처럼 축 늘어졌죠. 너무 웃겨서 폰을 겨우 들고 있었는데, 전부 찍어서 그날 밤 올렸어요.'],
      ['Body', "The next morning, it had over two hundred thousand views. People from all over the world were commenting, 'Same energy as me on Monday morning.' The funny thing is, I've been posting serious security tips on LinkedIn for years, and none of them have ever gotten even close to that. My boss joked that he should hire Mungchi instead. And my mom became a celebrity at the local park. Strangers kept asking if that was the famous bathtub dog.", '다음 날 아침 조회수가 20만이 넘었어요. 전 세계 사람들이 "월요일 아침의 나랑 똑같은 에너지"라고 댓글을 달았어요. 웃긴 건, 제가 몇 년째 링크드인에 진지한 보안 팁을 올리는데 그 근처에도 간 게시물이 하나도 없다는 거예요. 팀장님은 차라리 뭉치를 채용해야겠다고 농담했어요. 그리고 엄마는 동네 공원의 유명인이 됐어요. 모르는 사람들이 그 유명한 목욕 강아지냐고 계속 물어봤대요.'],
      ['Conclusion', "It was a funny reminder that you can't really plan what goes viral. Sometimes the most real moments are the ones people connect with.", '뭐가 뜰지는 계획할 수 없다는 걸 웃기게 깨달은 일이었어요. 가끔은 가장 꾸밈없는 순간에 사람들이 공감하더라고요.']
    ],
    v: [['go viral', '입소문이 나다, 대박 나다'], ['pretend to be', '~인 척하다'], ['go limp', '축 늘어지다'], ['barely', '겨우, 간신히'], ['film', '촬영하다'], ['views', '조회수'], ['get close to', '~에 가까이 가다'], ['celebrity', '유명인'], ['a reminder that', '~을 깨닫게 해주는 일'], ['connect with', '~에 공감하다']]
  }, {
    t: '묘사', q: 'Describe the social media app you use the most. What does it look like, and what features do you like?',
    qk: '가장 많이 쓰는 SNS 앱을 묘사해 주세요. 어떻게 생겼고 어떤 기능을 좋아하나요?',
    tip: '묘사 유형. 앱의 화면 구성(피드·스토리·릴스·DM) → 좋아하는 기능(친한 친구 스토리) → 싫은 점(광고, 비교 심리). 기존 루틴 답변의 인스타그램과 연결돼요.',
    p: [
      ['MP', "The social media app I use the most is Instagram. I check it more often than my work email, which says a lot.", '제가 제일 많이 쓰는 SNS는 인스타그램이에요. 업무 메일보다 더 자주 확인하는데, 그게 많은 걸 말해주죠.'],
      ['Body', "When you open the app, the stories are at the very top, in little circles with a colorful ring around them. That's what I tap first, to see what my friends did that day. Below that is the main feed, where you scroll through photos and videos from people you follow. At the bottom, there are tabs for searching, short videos called Reels, and your own profile, which is like a photo grid of your life.", '앱을 열면 맨 위에 스토리가 있는데, 알록달록한 테두리가 있는 작은 동그라미로 돼 있어요. 친구들이 그날 뭘 했는지 보려고 제일 먼저 누르는 게 그거예요. 그 아래가 메인 피드인데, 팔로우하는 사람들의 사진과 영상을 스크롤하며 봐요. 맨 아래엔 검색, 릴스라는 짧은 영상, 그리고 내 프로필 탭이 있는데, 프로필은 내 인생의 사진 격자 같아요.'],
      ['Body', "My favorite feature is the 'close friends' list. You can share a story with only a few people, so I post silly, unfiltered stuff there that I'd never show my coworkers. I also use the direct messages a lot. Minji and I send each other funny Reels all day instead of actually talking. What I don't like is that there are way too many ads now, and sometimes seeing everyone's perfect life makes me feel like mine is boring.", '제일 좋아하는 기능은 "친한 친구" 목록이에요. 몇 명에게만 스토리를 공유할 수 있어서, 동료들한텐 절대 안 보여줄 엉뚱하고 꾸밈없는 것들을 거기 올려요. DM도 많이 써요. 민지랑은 실제로 대화하는 대신 하루 종일 웃긴 릴스를 주고받아요. 싫은 건 요즘 광고가 너무 많다는 거고, 가끔 모두의 완벽한 삶을 보면 내 삶이 지루하게 느껴진다는 거예요.'],
      ['Conclusion', "So I have a love-hate relationship with it. But it's still the easiest way to keep up with my friends' lives.", '그래서 애증의 관계예요. 그래도 친구들 근황을 따라가는 가장 쉬운 방법이에요.']
    ],
    v: [['say a lot', '많은 걸 말해주다'], ['at the very top', '맨 위에'], ['tap', '누르다'], ['feed', '피드'], ['scroll through', '스크롤하며 훑어보다'], ['grid', '격자'], ['unfiltered', '꾸밈없는, 필터 없는'], ['direct message', 'DM, 개인 메시지'], ['love-hate relationship', '애증의 관계'], ['keep up with', '~의 소식을 따라가다']]
  }, {
    t: '비교', q: 'How has social media changed compared to when you first started using it?',
    qk: '처음 SNS를 쓰기 시작했을 때와 비교해 SNS는 어떻게 변했나요?',
    tip: '비교 유형. Past(미니홈피·친구끼리 소통·일촌) → Present(알고리즘·인플루언서·짧은 영상·광고) → 의견(친구 SNS가 미디어가 됨).',
    p: [
      ['MP', "When I first started using social media, it was about connecting with friends. Now, it feels more like watching TV made by strangers.", '처음 SNS를 쓰기 시작했을 땐 친구들과 연결되는 게 목적이었어요. 지금은 모르는 사람들이 만든 TV를 보는 느낌이에요.'],
      ['Past', "In college, everyone had a mini homepage on a Korean site called Cyworld. You decorated your little room with digital furniture, picked background music, and wrote diary posts. You could only really see posts from your friends, and the biggest event of the day was checking who visited your page and left a comment in your guestbook.", '대학생 때는 다들 싸이월드라는 한국 사이트에 미니홈피가 있었어요. 디지털 가구로 작은 방을 꾸미고, 배경음악을 고르고, 다이어리 글을 썼어요. 사실상 친구들 글만 볼 수 있었고, 하루의 가장 큰 이벤트는 누가 내 홈피에 와서 방명록에 글을 남겼는지 확인하는 거였어요.'],
      ['Present', "Now, my feed is mostly filled with posts from people I don't even follow. An algorithm decides what I see, based on what I've watched before. Short videos have taken over, and influencers can earn more money than office workers like me. My friends actually post less than before. They share real life in private group chats instead, and use social media just to watch content.", '지금 제 피드는 대부분 팔로우하지도 않은 사람들의 게시물로 채워져 있어요. 제가 전에 본 것을 바탕으로 알고리즘이 뭘 볼지 정해요. 짧은 영상이 대세가 됐고, 인플루언서들은 저 같은 회사원보다 돈을 더 벌기도 해요. 친구들은 오히려 예전보다 덜 올려요. 진짜 일상은 비공개 단톡방에서 나누고, SNS는 그냥 콘텐츠 보는 데 써요.'],
      ['Conclusion', "So social media has become more entertaining but less personal. Sometimes I miss those clumsy diary posts on my mini homepage.", '그래서 SNS는 더 재밌어졌지만 덜 개인적이 됐어요. 가끔 미니홈피에 쓰던 어설픈 다이어리 글이 그리워요.']
    ],
    v: [['connect with', '~와 연결되다'], ['stranger', '모르는 사람'], ['decorate', '꾸미다'], ['background music', '배경음악'], ['guestbook', '방명록'], ['be filled with', '~로 채워지다'], ['algorithm', '알고리즘'], ['take over', '대세가 되다, 장악하다'], ['earn money', '돈을 벌다'], ['clumsy', '어설픈']]
  }, {
    t: '과거경험', q: 'Tell me about the first time you used social media. What was it, and what do you remember about it?',
    qk: '처음 SNS를 썼을 때에 대해 말해주세요. 무엇이었고, 무엇이 기억나나요?',
    tip: '처음 경험 유형. 배경(2000년대 초 대학 시절 싸이월드) → 특징(미니홈피·도토리·배경음악·일촌) → 에피소드(다이어리 감성 글) → 지금과 비교. 한국적인 디테일이라 채점자에게 신선해요.',
    p: [
      ['MP', "The first social media I ever used was a Korean site called Cyworld, back in the early 2000s, when I was in college. Almost everyone my age remembers it.", '제가 처음 쓴 SNS는 2000년대 초 대학 시절의 싸이월드라는 한국 사이트였어요. 제 또래라면 거의 다 기억해요.'],
      ['Body', "Everyone had a mini homepage, which was like a tiny virtual room. You could decorate your room with furniture and choose background music, but you had to pay for everything with a digital currency called acorns. I spent way too much of my part-time job money on acorns just to buy songs for my page.", '다들 미니홈피라는 걸 갖고 있었는데, 작은 가상의 방 같은 거였어요. 방을 가구로 꾸미고 배경음악도 고를 수 있었는데, 전부 도토리라는 사이버 머니로 사야 했어요. 저는 제 페이지에 노래를 깔려고 아르바이트비를 도토리에 너무 많이 썼어요.'],
      ['Body', "There was also a diary section, and I used to write really dramatic posts late at night, especially after a breakup. Things like, Some people are like the wind. Everyone did it back then. A few years ago, my old Cyworld photos were restored, and my wife found those posts. She read them out loud at dinner, and I wanted to disappear.", '다이어리 메뉴도 있었는데, 저는 밤늦게 특히 이별 후에 엄청 감성적인 글을 쓰곤 했어요. 어떤 사람은 바람 같다, 이런 거요. 그땐 다들 그랬어요. 몇 년 전에 예전 싸이월드 사진이 복구됐는데, 아내가 그 글들을 찾아냈어요. 저녁 먹다가 소리 내서 읽는데, 정말 사라지고 싶었어요.'],
      ['Conclusion', "Compared to today's apps, it was slow and simple. But it felt more personal, because you only connected with people you actually knew. I kind of miss that.", '요즘 앱에 비하면 느리고 단순했어요. 그래도 실제로 아는 사람들하고만 연결돼서 더 개인적인 느낌이었어요. 그게 좀 그리워요.']
    ],
    v: [['virtual', '가상의'], ['decorate', '꾸미다'], ['background music', '배경음악'], ['digital currency', '사이버 머니, 디지털 화폐'], ['spend A on B', 'A를 B에 쓰다'], ['dramatic', '감성 과잉의, 극적인'], ['breakup', '이별'], ['restore', '복구하다'], ['read ~ out loud', '~을 소리 내어 읽다'], ['want to disappear', '사라지고 싶다'], ['personal', '개인적인']]
  }]
},
{
  id: 'sportswatch', group: '서베이', icon: '⚾', title: '스포츠 관람',
  desc: '서베이: 여가 활동 – 스포츠 관람. 좋아하는 스포츠·팀과 경기장 묘사, 기억에 남는 경기. 한국 야구의 응원 문화가 좋은 소재예요.',
  items: [{
    t: '묘사', q: 'You indicated that you like watching sports. What sport do you like to watch, and what team do you support? Describe the stadium.',
    qk: '스포츠 관람을 좋아한다고 하셨는데, 어떤 스포츠를 보고 어떤 팀을 응원하나요? 경기장을 묘사해 주세요.',
    tip: '팀 + 경기장 이름으로 구체적 MP. 경기 자체보다 "응원 문화"를 묘사하면 외국인 채점자에게 새롭고 어휘도 풍부해져요.',
    p: [
      ['MP', "I'm a huge baseball fan, and I've supported the LG Twins since I was a kid. Their home stadium is Jamsil Baseball Stadium in Seoul.", '저는 야구광이고 어릴 때부터 LG 트윈스를 응원했어요. 홈구장은 서울에 있는 잠실야구장이에요.'],
      ['Past', "To be honest, being an LG fan used to be pretty painful. For most of my life, they didn't win a single championship. My friends always teased me, asking why I kept supporting a team that let me down every year. But then, in 2023, they finally won the Korean Series for the first time in twenty-nine years. I actually teared up.", '솔직히 LG 팬으로 사는 건 꽤 고통스러웠어요. 제 인생 대부분 동안 우승을 한 번도 못 했거든요. 친구들은 매년 실망만 시키는 팀을 왜 계속 응원하냐고 늘 놀렸어요. 그런데 2023년에 드디어 29년 만에 한국시리즈 우승을 했어요. 저 진짜 눈물 났어요.'],
      ['Present', "The stadium itself is huge. It holds over twenty thousand people, and the field looks so green under the lights at night. But what makes it special is the atmosphere. Every player has his own cheering song, and the whole crowd sings along with cheerleaders dancing on a stage. And of course, everyone eats fried chicken and drinks beer. We call it 'chimaek.'", '경기장 자체도 엄청 커요. 2만 명 넘게 들어가고, 밤에 조명을 받은 그라운드가 정말 초록빛이에요. 그런데 특별한 건 분위기예요. 선수마다 응원가가 있고, 무대에서 치어리더들이 춤추는 동안 관중 전체가 따라 불러요. 그리고 당연히 다들 치킨에 맥주를 먹죠. "치맥"이라고 해요.'],
      ['Conclusion', "Even when we lose, I come out of the stadium with no voice and a big smile. It's the best stress relief I know.", '져도 목이 다 쉰 채로 활짝 웃으며 경기장을 나와요. 제가 아는 최고의 스트레스 해소법이에요.']
    ],
    v: [['support a team', '팀을 응원하다'], ['home stadium', '홈구장'], ['tease', '놀리다'], ['let ~ down', '~를 실망시키다'], ['for the first time in ~ years', '~년 만에 처음으로'], ['tear up', '눈물이 핑 돌다'], ['hold', '(인원을) 수용하다'], ['atmosphere', '분위기'], ['sing along', '따라 부르다'], ['stress relief', '스트레스 해소']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable game you watched. When was it, who were you with, and what happened?',
    qk: '기억에 남는 경기 관람 경험을 말해주세요. 언제, 누구와 봤고, 무슨 일이 있었나요?',
    tip: '경기 결과가 아니라 "관중석에서 생긴 일(키스캠)"이 포인트. 당황 → 웃음 → 회사에서의 후폭풍까지 타인의 반응을 연결하세요.',
    p: [
      ['MP', "The most memorable game I've been to wasn't memorable because of the baseball. It was because I ended up on the kiss cam with my male coworker. This was two summers ago.", '제가 가본 경기 중 가장 기억에 남는 건 야구 때문이 아니었어요. 남자 동료랑 키스캠에 잡혔기 때문이에요. 재작년 여름이었어요.'],
      ['Body', "A few teams from my company went to a game together as a company event. Between innings, the stadium plays this kiss cam thing, where the camera finds a couple and shows them on the big screen, and everyone expects them to kiss. The next thing I knew, there we were on the screen, me and Hyunwoo from the design team, holding our beers. Twenty thousand people started screaming and laughing.", '회사 행사로 여러 팀이 다 같이 경기를 보러 갔어요. 이닝 사이에 경기장에서 키스캠이라는 걸 하는데, 카메라가 커플을 찾아서 전광판에 띄우면 다들 키스하길 기대하는 거예요. 그런데 정신 차려 보니 맥주를 든 저랑 디자인팀 현우 씨가 화면에 딱 나온 거예요. 2만 명이 소리 지르고 웃기 시작했어요.'],
      ['Body', "I panicked for a second, but then Hyunwoo calmly took off his cap and bowed to the crowd like a gentleman, so I did the same. The whole stadium cheered louder than they did for the home run that night. Of course, someone at our company recorded it, and by Monday morning, it was all over our company messenger.", '잠깐 당황했는데, 현우 씨가 침착하게 모자를 벗고 신사처럼 관중에게 인사를 하길래 저도 따라 했어요. 그날 홈런 때보다 경기장 전체가 더 크게 환호했어요. 당연히 회사 누군가가 그걸 찍었고, 월요일 아침엔 사내 메신저에 쫙 퍼져 있었어요.'],
      ['Conclusion', "I was mortified at first, but after that, we really hit it off. Now we go to games together all the time, but we always sit far away from the camera.", '처음엔 너무 창피했는데, 그 뒤로 오히려 죽이 척척 맞게 됐어요. 지금은 늘 같이 야구 보러 가는데, 항상 카메라에서 멀리 앉아요.']
    ],
    v: [['end up', '결국 ~하게 되다'], ['company event', '회사 행사'], ['between innings', '이닝 사이에'], ['big screen', '전광판'], ['there we were', '어느새 우리가 거기 있었다'], ['panic', '당황하다'], ['bow', '인사하다, 고개 숙이다'], ['be all over', '~에 쫙 퍼지다'], ['mortified', '몹시 창피한'], ['hit it off', '처음부터 죽이 맞다']]
  }, {
    t: '루틴', q: 'What do you usually do when you go to watch a game at the stadium? Tell me about your routine.',
    qk: '경기장에 경기를 보러 가면 보통 무엇을 하나요? 루틴을 말해주세요.',
    tip: '루틴 유형. 경기 전(예매·치킨 사기·유니폼) → 경기 중(응원가·응원 도구) → 경기 후(지하철·결과에 따른 기분). 한국 야구장 응원 문화가 좋은 소재예요.',
    p: [
      ['MP', "Going to a baseball game in Korea is less about watching the game and more about the whole experience, and I have a routine I never skip.", '한국에서 야구장 가는 건 경기를 보는 것보다 전체 경험이 더 중요한데, 저는 절대 빼먹지 않는 루틴이 있어요.'],
      ['Body', "I book tickets on the app a week before, always in the cheering section on the first-base side, where LG fans sit. On game day, I put on my LG jersey, and on the way to Jamsil Stadium, I pick up fried chicken and beer. In Korea, you can bring your own food into the stadium, so chicken and beer, or chimaek, is basically the official stadium meal.", '일주일 전에 앱으로 표를 예매하는데, 항상 LG 팬들이 앉는 1루 쪽 응원석이에요. 경기 날엔 LG 유니폼을 입고, 잠실야구장 가는 길에 치킨이랑 맥주를 사요. 한국은 경기장에 음식을 갖고 들어갈 수 있어서, 치킨이랑 맥주, 즉 치맥이 거의 공식 야구장 식사예요.'],
      ['Body', "During the game, I barely sit down. Every player has his own cheering song, and the whole section sings together, led by cheerleaders on a stage. We wave inflatable sticks and scream every time our team gets a hit. By the seventh inning, I've usually lost my voice. After the game, the subway station is a mess, so I usually wait about twenty minutes at a pub nearby before heading home.", '경기 중엔 거의 안 앉아요. 선수마다 응원가가 있어서, 무대 위 치어리더를 따라 응원석 전체가 같이 불러요. 막대풍선을 흔들고 우리 팀이 안타 칠 때마다 소리를 질러요. 7회쯤 되면 보통 목이 쉬어요. 경기 끝나면 지하철역이 난리라서, 보통 근처 술집에서 20분쯤 기다렸다가 집에 가요.'],
      ['Conclusion', "If we win, I'm in a great mood all week. If we lose, I complain to my dad on the phone. Either way, I'm buying tickets again the next week.", '이기면 일주일 내내 기분이 좋아요. 지면 아빠한테 전화해서 불평해요. 어느 쪽이든 다음 주에 또 표를 사요.']
    ],
    v: [['skip', '빼먹다'], ['cheering section', '응원석'], ['jersey', '유니폼'], ['pick up', '사 가다, 챙기다'], ['bring your own food', '음식을 갖고 들어가다'], ['cheering song', '응원가'], ['inflatable stick', '막대풍선'], ['get a hit', '안타를 치다'], ['lose one\'s voice', '목이 쉬다'], ['either way', '어느 쪽이든']]
  }, {
    t: '비교', q: 'How has the way people watch sports changed compared to the past?',
    qk: '사람들이 스포츠를 보는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(TV 중계, 아저씨들 위주, 라디오) → Present(폰 중계·하이라이트, 2030 여성 팬, 굿즈·SNS) → 의견.',
    p: [
      ['MP', "Watching sports in Korea used to be something mostly middle-aged men did, but now it's one of the trendiest things young people do.", '한국에서 스포츠 관람은 예전엔 주로 중년 남성들이 하던 거였는데, 지금은 젊은 사람들이 하는 가장 트렌디한 일 중 하나예요.'],
      ['Past', "When I was a kid, the only way to watch baseball was on TV, and my dad controlled the remote. If he was driving, he listened to the game on the radio. At the stadium, most fans were older men, and, to put it mildly, it wasn't a very comfortable place. The seats were hard plastic, the food was bad, and people sometimes got into fights.", '어렸을 땐 야구를 보는 방법은 TV뿐이었고, 리모컨은 아빠 거였어요. 운전 중이면 라디오로 경기를 들으셨어요. 경기장엔 대부분 나이 든 남자 팬들이었고, 좋게 말해도 그렇게 편한 곳은 아니었어요. 좌석은 딱딱한 플라스틱이었고, 음식은 별로였고, 가끔 사람들이 싸우기도 했어요.'],
      ['Present', "Now, I can watch every game live on my phone, and if I'm busy, I just watch a five-minute highlight video later. The stadiums have been renovated, with comfortable seats and food courts with famous restaurants. And the biggest change is the fans. Young people, especially women in their twenties, have become a huge part of the crowd. They buy team merchandise, take photos with players, and share everything on social media.", '지금은 모든 경기를 폰으로 생중계로 볼 수 있고, 바쁘면 나중에 5분짜리 하이라이트 영상만 봐요. 경기장은 리모델링돼서 좌석도 편하고 유명 맛집이 들어온 푸드코트도 있어요. 그리고 가장 큰 변화는 팬층이에요. 젊은 사람들, 특히 20대 여성이 관중의 큰 부분이 됐어요. 구단 굿즈를 사고, 선수들과 사진을 찍고, 전부 SNS에 공유해요.'],
      ['Conclusion', "So watching sports has become more convenient and more fun for everyone. The only problem is that it's now really hard to get tickets for big games.", '그래서 스포츠 관람은 모두에게 더 편하고 재밌어졌어요. 유일한 문제는 이제 큰 경기 표 구하기가 정말 어렵다는 거예요.']
    ],
    v: [['trendy', '유행하는'], ['control the remote', '리모컨을 쥐다'], ['get into a fight', '싸움이 붙다'], ['live', '생중계로'], ['highlight video', '하이라이트 영상'], ['renovate', '리모델링하다'], ['food court', '푸드코트'], ['crowd', '관중'], ['merchandise', '굿즈, 상품'], ['get tickets', '표를 구하다']]
  }, {
    t: '과거경험', q: 'Tell me about the first time you went to a stadium to watch a game. When was it, who did you go with, and what happened?',
    qk: '처음 경기장에 가서 경기를 본 때에 대해 말해주세요. 언제, 누구와 갔고 무슨 일이 있었나요?',
    tip: '처음 경험 유형. 배경(1994년 열 살, 아빠와 잠실) → 감각 묘사(초록 잔디·조명·응원) → 결과(그해 LG 우승) → 지금(아들들과 대물림). LG 팬이 된 계기 답변이 돼요.',
    p: [
      ['MP', "The first time I went to a stadium was in 1994, when I was ten. My dad took me to Jamsil to watch the LG Twins, and that's the day I became a fan for life.", '처음 경기장에 간 건 1994년, 열 살 때였어요. 아빠가 LG 트윈스 경기를 보러 잠실에 데려가 주셨는데, 그날 평생 팬이 됐어요.'],
      ['Body', "I'd only ever watched baseball on our small TV, so when I walked out of the tunnel and saw the field, I just froze. The grass was so green, and the lights were so bright. Thousands of people were singing and banging plastic bats together. My dad bought me a hot dog and a team cap that was way too big for me.", '그때까진 우리 집 작은 TV로만 야구를 봤으니까, 통로를 빠져나와 경기장을 본 순간 그냥 얼어붙었어요. 잔디는 너무 초록색이고 조명은 너무 밝았어요. 수천 명이 노래를 부르면서 응원 방망이를 두드리고 있었어요. 아빠가 핫도그랑 저한테 너무 큰 팀 모자를 사주셨어요.'],
      ['Body', "I don't remember the score, but I remember the ninth inning. LG hit a home run to take the lead, and the whole stadium exploded. My dad lifted me onto his shoulders, and strangers were hugging each other. That year, LG actually won the championship, so I thought every season would be like that. I was very wrong.", '점수는 기억 안 나는데 9회는 기억나요. LG가 역전 홈런을 쳤는데 경기장 전체가 폭발하는 것 같았어요. 아빠가 저를 목말 태워주셨고, 모르는 사람들끼리 껴안았어요. 그해에 LG가 진짜 우승을 해서, 저는 매 시즌이 그럴 줄 알았어요. 완전히 착각이었죠.'],
      ['Conclusion', "I still have that cap. Now I take my own sons to Jamsil, and when I saw their faces the first time they walked out of the tunnel, I knew exactly how they felt.", '그 모자는 아직 갖고 있어요. 이제는 제가 아들들을 잠실에 데려가는데, 아이들이 처음 통로를 빠져나올 때 표정을 보니 그 기분을 정확히 알겠더라고요.']
    ],
    v: [['a fan for life', '평생 팬'], ['tunnel', '(경기장) 통로'], ['freeze', '얼어붙다'], ['bang', '두드리다'], ['way too', '너무, 지나치게'], ['inning', '(야구) 회'], ['take the lead', '리드를 잡다, 앞서다'], ['explode', '폭발하다, 열광하다'], ['lift A onto B', 'A를 B 위로 들어 올리다'], ['win the championship', '우승하다'], ['exactly', '정확히']]
  }]
},
{
  id: 'yoga', group: '서베이', icon: '🧘', title: '요가',
  desc: '서베이: 운동 – 요가. 요가 루틴과 처음 해본 경험. 헬스·조깅과 묶어 "운동 루틴" 전반에 재활용할 수 있어요.',
  items: [{
    t: '루틴', q: 'You indicated that you do yoga. When and where do you usually do yoga? Tell me about your routine.',
    qk: '요가를 한다고 하셨는데, 보통 언제 어디서 요가를 하나요? 루틴을 말해주세요.',
    tip: '시작한 계기(허리 통증) → 스튜디오 vs 집 대조 → 수업 순서. 남자 혼자라 어색했던 감정을 한 줄 넣으면 디테일이 살아요.',
    p: [
      ['MP', "I do yoga three times a week: twice at a studio near my office and once at home on Sunday mornings.", '저는 일주일에 세 번 요가를 해요. 두 번은 회사 근처 스튜디오에서, 한 번은 일요일 아침에 집에서요.'],
      ['Body', "I started about a year ago because of my back. I'd hurt it at the gym, sitting at a desk all day made it worse, and my physical therapist said I needed to stretch more. At first, I felt kind of awkward, because I was the only guy in the class. But nobody cared, and now two of my male coworkers have joined too.", '1년쯤 전에 허리 때문에 시작했어요. 헬스장에서 허리를 다쳤는데 하루 종일 책상에 앉아 있으니 더 나빠져서, 물리치료사가 스트레칭을 더 해야 한다고 했거든요. 처음엔 수업에 남자가 저 혼자라 좀 어색했어요. 그런데 아무도 신경 안 썼고, 지금은 남자 동료 두 명도 같이 다녀요.'],
      ['Body', "The studio class is on Tuesday and Thursday at seven in the evening. It starts with breathing exercises, then we move on to stronger poses that really make you sweat, and it ends with ten minutes of lying still in the dark. That last part is my favorite. On Sundays, I roll out my mat in the living room and follow a twenty-minute video on YouTube. It's much more relaxed, but I tend to get distracted by my phone.", '스튜디오 수업은 화요일과 목요일 저녁 7시예요. 호흡 운동으로 시작해서 땀이 쫙 나는 강한 동작으로 넘어가고, 어둠 속에서 10분간 가만히 누워 있는 걸로 끝나요. 그 마지막 부분이 제일 좋아요. 일요일엔 거실에 매트를 펴고 유튜브 20분짜리 영상을 따라 해요. 훨씬 느긋하지만 폰 때문에 자꾸 딴짓을 하게 돼요.'],
      ['Conclusion', "My back pain is almost gone now, and I sleep a lot better. It's become the part of my week I look forward to the most.", '이제 허리 통증은 거의 사라졌고 잠도 훨씬 잘 자요. 일주일 중에 제일 기다려지는 시간이 됐어요.']
    ],
    v: [['back pain', '허리 통증'], ['stretch', '스트레칭하다'], ['awkward', '어색한'], ['join', '함께하다, 가입하다'], ['breathing exercises', '호흡 운동'], ['move on to', '~로 넘어가다'], ['make you sweat', '땀나게 하다'], ['lie still', '가만히 누워 있다'], ['roll out a mat', '매트를 펴다'], ['get distracted', '딴짓하다, 주의가 흐트러지다']]
  }, {
    t: '과거경험', q: 'Tell me about the first time you did yoga. What was it like, and how did you feel?',
    qk: '처음 요가를 했을 때 이야기해 주세요. 어땠고, 기분이 어땠나요?',
    tip: '첫 경험 유형. 몸이 안 따라준 장면(발끝도 안 닿음) → 나무 자세에서 넘어짐 → 마지막에 코 골며 잠듦. 강사의 반응으로 웃음 포인트를.',
    p: [
      ['MP', "My first yoga class was about a year ago, and honestly, it was one of the most embarrassing hours of my life.", '제 첫 요가 수업은 1년쯤 전이었는데, 솔직히 인생에서 가장 창피한 한 시간 중 하나였어요.'],
      ['Body', "I thought yoga would be easy, just some gentle stretching. I was so wrong. In the very first pose, the instructor told us to bend forward and touch our toes. Everyone around me folded in half like paper, and I could barely reach my knees. Then came the tree pose, where you stand on one leg. I wobbled for about three seconds and fell right onto the lady next to me. I apologized like ten times.", '요가는 그냥 부드러운 스트레칭 정도라 쉬울 줄 알았어요. 완전 착각이었죠. 첫 동작부터 강사님이 앞으로 숙여 발끝을 잡으라고 했어요. 주변 사람들은 다 종이처럼 반으로 접히는데 저는 무릎에 손이 겨우 닿았어요. 그다음엔 한 발로 서는 나무 자세였는데, 3초쯤 휘청거리다가 옆에 계신 분 쪽으로 그대로 넘어졌어요. 열 번은 사과했을 거예요.'],
      ['Body', "But the worst part was at the end. We lay down in the dark to relax, and I was so exhausted that I fell asleep and started snoring. Loudly. The instructor gently tapped my shoulder and whispered, 'Class is over.' Everyone was already rolling up their mats and trying not to laugh.", '그런데 최악은 마지막이었어요. 어둠 속에 누워 이완하는 시간이었는데, 너무 지쳐서 잠이 들어 코를 골았어요. 그것도 크게요. 강사님이 어깨를 살짝 두드리며 "수업 끝났어요" 하고 속삭이셨어요. 다들 이미 매트를 말면서 웃음을 참고 있었죠.'],
      ['Conclusion', "I almost quit after that, but the instructor said snoring meant I'd relaxed properly. So I went back, and now I can actually touch my toes.", '그 후로 그만둘 뻔했는데, 강사님이 코를 곤 건 제대로 이완했다는 뜻이라고 해주셨어요. 그래서 다시 갔고, 지금은 진짜로 발끝에 손이 닿아요.']
    ],
    v: [['embarrassing', '창피한'], ['I was so wrong', '완전히 착각이었다'], ['bend forward', '앞으로 숙이다'], ['fold in half', '반으로 접히다'], ['barely reach', '겨우 닿다'], ['wobble', '휘청거리다'], ['fall asleep', '잠들다'], ['snore', '코를 골다'], ['try not to laugh', '웃음을 참다'], ['quit', '그만두다']]
  }, {
    t: '묘사', q: 'Describe the place where you do yoga. Where is it, and what does it look like?',
    qk: '요가하는 장소를 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '묘사 유형. 위치(회사 근처 건물 5층) → 들어갈 때 느낌(향·조명) → 수업 공간(매트·거울·창) → 사람들·선생님 → 감정. 오감을 쓰면 묘사가 생생해요.',
    p: [
      ['MP', "I do yoga at a small studio about five minutes from my office. It's on the fifth floor of an ordinary building, but once you step inside, it feels like a different world.", '회사에서 5분 거리 작은 요가원에서 요가를 해요. 평범한 건물 5층에 있는데, 안에 들어서면 다른 세상 같아요.'],
      ['Body', "When you open the door, the first thing you notice is the smell, a mix of wood and lavender. You take off your shoes at the entrance and put your bag in a little locker. The lighting is soft and warm, and there's always quiet, calming music playing, like rain sounds or soft piano. It's the complete opposite of my noisy office.", '문을 열면 제일 먼저 느껴지는 게 나무랑 라벤더가 섞인 냄새예요. 입구에서 신발을 벗고 작은 사물함에 가방을 넣어요. 조명은 부드럽고 따뜻하고, 빗소리나 잔잔한 피아노 같은 차분한 음악이 항상 흘러요. 시끄러운 우리 사무실과는 정반대예요.'],
      ['Body', "The main room is long and simple, with wooden floors and a big window along one wall that looks out over the city. There's a mirror on the opposite wall, which I avoid looking at when I'm wobbling in a pose. About fifteen mats are lined up in rows, and the instructor sits on a small platform at the front. She's in her forties, super calm, and she always remembers that I have a bad back.", '메인 공간은 길고 단순한데, 나무 바닥에 한쪽 벽을 따라 도시가 내려다보이는 큰 창이 있어요. 반대쪽 벽엔 거울이 있는데, 자세가 흔들릴 땐 안 보려고 해요. 매트 15개쯤이 줄 맞춰 깔려 있고, 선생님은 앞쪽 작은 단상에 앉아요. 40대이신데 엄청 차분하시고, 제 허리가 안 좋다는 걸 항상 기억하세요.'],
      ['Conclusion', "Just walking into that room makes my shoulders relax. It's my little escape in the middle of the city.", '그 방에 들어가기만 해도 어깨가 풀려요. 도시 한가운데 있는 저만의 작은 탈출구예요.']
    ],
    v: [['studio', '요가원, 스튜디오'], ['step inside', '안으로 들어서다'], ['ordinary', '평범한'], ['entrance', '입구'], ['calming', '차분하게 하는'], ['look out over', '~이 내려다보이다'], ['wobble', '흔들거리다'], ['be lined up in rows', '줄지어 놓여 있다'], ['bad back', '안 좋은 허리'], ['escape', '탈출구']]
  }, {
    t: '비교', q: 'How is yoga different from other kinds of exercise you do? Compare yoga with another exercise.',
    qk: '요가는 당신이 하는 다른 운동과 어떻게 다른가요? 요가와 다른 운동을 비교해 주세요.',
    tip: '두 대상 비교. 헬스(근력·성취감·기록) vs 요가(유연성·호흡·마음) → 각각의 장단점 → 결론(둘이 서로 보완). 공통점 한 줄도 넣으면 좋아요.',
    p: [
      ['MP', "I do both yoga and weight training, and they're so different that they feel like opposite sides of the same coin.", '저는 요가와 웨이트 트레이닝을 둘 다 하는데, 너무 달라서 동전의 양면처럼 느껴져요.'],
      ['Body', "Weight training at the gym is all about strength and numbers. I track how much I lift, and when I add another five kilograms to the bar, I feel a real sense of achievement. It's intense, it's loud, and I leave feeling pumped up. But it's also hard on my body. If I push too hard, my back starts to hurt, and I sometimes forget to stretch.", '헬스장 웨이트는 근력과 숫자가 전부예요. 얼마나 드는지 기록하고, 바에 5kg을 더 얹으면 진짜 성취감이 있어요. 강도도 세고 시끄럽고, 끝나면 에너지가 넘쳐요. 하지만 몸에 무리도 가요. 너무 밀어붙이면 허리가 아프기 시작하고, 가끔 스트레칭을 잊어버려요.'],
      ['Body', "Yoga, on the other hand, is slow and quiet. It's about flexibility, balance, and breathing. There are no numbers to beat, and no one's competing. At first, I thought it was too easy to count as exercise, but holding a pose for a minute is harder than it looks. The biggest difference is how my mind feels afterward. After the gym, I'm energized, but after yoga, I'm calm, like someone pressed a reset button.", '반면에 요가는 느리고 조용해요. 유연성, 균형, 호흡이 중심이에요. 깨야 할 기록도 없고 아무도 경쟁하지 않아요. 처음엔 운동이라기엔 너무 쉽다고 생각했는데, 한 자세로 1분 버티는 게 보기보다 힘들어요. 가장 큰 차이는 끝나고 나서의 마음 상태예요. 헬스 후엔 에너지가 넘치고, 요가 후엔 누가 리셋 버튼을 누른 것처럼 차분해져요.'],
      ['Conclusion', "So I think they work best together. The gym makes me stronger, and yoga keeps me from getting hurt. My back has never been better.", '그래서 둘이 함께할 때 가장 좋은 것 같아요. 헬스는 저를 강하게 만들고, 요가는 다치지 않게 해줘요. 제 허리가 이렇게 좋았던 적이 없어요.']
    ],
    v: [['opposite sides of the same coin', '동전의 양면'], ['track', '기록하다'], ['sense of achievement', '성취감'], ['intense', '강도 높은'], ['pumped up', '에너지가 넘치는, 신난'], ['push too hard', '너무 무리하다'], ['flexibility', '유연성'], ['count as', '~로 치다'], ['harder than it looks', '보기보다 어려운'], ['work best together', '함께할 때 가장 좋다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while doing yoga. What happened?',
    qk: '요가를 하다가 있었던 기억에 남는 경험에 대해 말해주세요. 무슨 일이 있었나요?',
    tip: '경험 유형. 배경(일요일 아침 홈 요가에 작은아들 합류) → 에피소드(동물 자세를 따라 하며 웃음) → 반전(마지막 휴식 자세에서 아들이 잠듦) → 결론. 첫 요가 수업 답변과 겹치지 않아요.',
    p: [
      ['MP', "My most memorable yoga session happened at home a few months ago, when my younger son decided to join me.", '가장 기억에 남는 요가는 몇 달 전 집에서였는데, 작은아들이 같이 하겠다고 한 날이었어요.'],
      ['Body', "I usually do yoga alone on Sunday mornings while everyone else is still asleep. But that day, my nine-year-old came out of his room, rolled out his blanket next to my mat, and said, Teach me. So I picked a kids' yoga video on YouTube, the kind where every pose is named after an animal.", '저는 보통 일요일 아침에 다들 자는 동안 혼자 요가를 해요. 그런데 그날은 아홉 살 아들이 방에서 나오더니 제 매트 옆에 이불을 깔고 가르쳐 줘라고 했어요. 그래서 유튜브에서 아이들 요가 영상을 골랐는데, 자세마다 동물 이름이 붙어 있는 거였어요.'],
      ['Body', "It was a lot harder than I expected, mostly because I couldn't stop laughing. He roared like a lion, hissed like a snake, and when we did the frog pose, he hopped all over the living room. Then, at the end, the video told us to lie down and breathe slowly. A minute later, I heard snoring. He'd fallen asleep right there on the floor.", '생각보다 훨씬 어려웠는데, 주로 웃음을 참을 수가 없어서였어요. 아들은 사자처럼 으르렁대고 뱀처럼 쉭쉭거리더니, 개구리 자세를 할 땐 거실을 온통 폴짝폴짝 뛰어다녔어요. 그러다 마지막에 영상에서 누워서 천천히 숨 쉬라고 했어요. 1분 뒤에 코 고는 소리가 들렸어요. 바닥에서 그대로 잠들어 버린 거예요.'],
      ['Conclusion', "I put a blanket over him and finished my session alone, smiling the whole time. It wasn't a great workout, but it's the most relaxed I've ever felt after yoga. Now Sunday yoga is our thing.", '이불을 덮어주고 혼자 남은 요가를 마쳤는데, 내내 웃음이 났어요. 운동은 제대로 안 됐지만 요가 후에 그렇게 편안했던 적은 없었어요. 이제 일요일 요가는 우리 둘만의 일이 됐어요.']
    ],
    v: [['session', '(활동) 시간, 한 차례'], ['join', '함께하다'], ['roll out', '펼치다, 깔다'], ['be named after', '~의 이름을 따서 짓다'], ["can't stop -ing", '~하는 걸 멈출 수 없다'], ['hiss', '쉭쉭거리다'], ['hop', '깡충 뛰다'], ['snore', '코를 골다'], ['fall asleep', '잠들다'], ['workout', '운동'], ["one's thing", '~가 즐겨 하는 일']]
  }]
},
{
  id: 'swim', group: '서베이', icon: '🏊', title: '수영',
  desc: '서베이: 운동 – 수영. 수영 루틴(구민체육센터·수강 신청)과 수영을 배운 경험. 해변 답변과 연결하기 좋아요.',
  items: [{
    t: '루틴', q: 'You indicated that you go swimming. When and where do you usually swim? Tell me about your routine.',
    qk: '수영을 한다고 하셨는데, 보통 언제 어디서 수영하나요? 루틴을 말해주세요.',
    tip: '장소(구민체육센터) + 시간(새벽반)으로 구체적 MP. 수강 신청 전쟁 같은 한국적 디테일이 외국인 채점자에게 신선해요.',
    p: [
      ['MP', "I swim at a public sports center near my apartment, in the 6:30 a.m. class, twice a week, on Tuesday and Thursday mornings.", '저는 집 근처 구민체육센터에서 아침 6시 반 반으로 일주일에 두 번, 화요일과 목요일 아침에 수영해요.'],
      ['Body', "Getting into the class is actually the hardest part. Public pools are really cheap, so the classes fill up within minutes on registration day. On the first of every month, I sit in front of my laptop at exactly 9 a.m. and click as fast as I can. It feels like buying concert tickets.", '사실 수업에 들어가는 게 제일 어려워요. 공공 수영장은 정말 저렴해서 등록일에 몇 분 만에 마감되거든요. 매달 1일 아침 9시 정각에 노트북 앞에 앉아 최대한 빨리 클릭해요. 콘서트 티켓팅하는 기분이에요.'],
      ['Body', "On swimming days, my alarm goes off at 5:50. I grab my bag, which I pack the night before, and walk five minutes to the pool. The class starts with a warm-up of a few easy laps, then the coach makes us practice one stroke, like freestyle or backstroke, and we finish with a set of fast laps. I'm in the intermediate lane, and there's a sixty-year-old lady in front of me who is way faster than I am.", '수영하는 날엔 5시 50분에 알람이 울려요. 전날 밤 싸둔 가방을 들고 5분 걸어서 수영장에 가요. 수업은 쉬운 몇 바퀴로 몸을 풀고 시작해서, 코치님이 자유형이나 배영 같은 영법 하나를 연습시키고, 빠른 바퀴 몇 세트로 끝나요. 저는 중급 레인인데, 제 앞에 저보다 훨씬 빠른 60대 아주머니가 계세요.'],
      ['Conclusion', "Waking up that early is tough, especially in winter. But after swimming, I feel like a new person, and I'm the most energetic person in the office.", '그렇게 일찍 일어나는 게 특히 겨울엔 힘들어요. 그래도 수영하고 나면 새사람이 된 것 같아서 사무실에서 제일 활기찬 사람이 돼요.']
    ],
    v: [['public sports center', '공공(구민) 체육센터'], ['fill up', '(자리가) 차다'], ['registration day', '등록일'], ['go off', '(알람이) 울리다'], ['pack', '(가방을) 싸다'], ['warm-up', '준비 운동'], ['lap', '(수영장) 한 바퀴'], ['stroke', '영법'], ['intermediate', '중급의'], ['way faster', '훨씬 빠른']]
  }, {
    t: '과거경험', q: 'How did you learn to swim? Tell me about a memorable experience you had while learning to swim.',
    qk: '수영은 어떻게 배웠나요? 수영을 배우면서 기억에 남는 경험을 말해주세요.',
    tip: '어른이 돼서 배운 계기(해변 트라우마) → 깊은 레인 공포(감정) → 극복. 할머니 수강생의 격려(타인)가 따뜻한 마무리를 만들어요.',
    p: [
      ['MP', "I actually didn't learn to swim until I was twenty-eight, which is pretty late. I signed up after an embarrassing day at the beach.", '사실 저는 스물여덟 살이 돼서야 수영을 배웠어요. 꽤 늦었죠. 해변에서 창피한 일을 겪고 등록했어요.'],
      ['Body', "My friends and I went to Haeundae, and they all swam out to a buoy while I stayed in water up to my waist, pretending I just wanted to relax. They figured it out pretty quickly, and they teased me the whole trip. So when I got back to Seoul, I signed up for a beginner class the very next week.", '친구들이랑 해운대에 갔는데, 다들 부표까지 헤엄쳐 갈 때 저는 그냥 쉬고 싶은 척하면서 허리 깊이 물에 서 있었어요. 친구들은 금방 눈치챘고 여행 내내 놀렸죠. 그래서 서울에 돌아오자마자 바로 다음 주에 초급반에 등록했어요.'],
      ['Body', "The first month was all kicking while holding the edge of the pool. But I'll never forget the day the coach moved us to the deep lane. I couldn't touch the bottom, and I completely panicked and grabbed the lane rope. Then an elderly lady in my class, who must have been in her seventies, swam next to me and said, 'Just breathe out slowly. The water will hold you.' I tried it, and it worked. I floated.", '첫 달은 내내 수영장 가장자리를 잡고 발차기만 했어요. 그런데 코치님이 우리를 깊은 레인으로 옮긴 날은 절대 못 잊어요. 바닥에 발이 안 닿으니까 완전히 패닉이 와서 레인 줄을 붙잡았어요. 그때 70대쯤 되어 보이는 같은 반 할머니가 옆으로 헤엄쳐 오셔서 "숨을 천천히 내쉬어요. 물이 받쳐줄 거예요" 하셨어요. 해봤더니 정말 몸이 떴어요.'],
      ['Conclusion', "A year later, I went back to Haeundae and swam out to that buoy. My friends were speechless. I lost touch with that lady when I changed pools, but I still hear her voice every time I'm in deep water.", '1년 뒤 해운대에 다시 가서 그 부표까지 헤엄쳐 갔어요. 친구들은 할 말을 잃었죠. 수영장을 옮기면서 그 할머니와는 연락이 끊겼지만, 깊은 물에 들어갈 때마다 아직도 그 목소리가 들려요.']
    ],
    v: [["didn't ~ until", '~가 되어서야 ~했다'], ['sign up for', '~에 등록하다'], ['buoy', '부표'], ['up to my waist', '허리까지'], ['figure it out', '알아채다'], ['the very next week', '바로 다음 주에'], ["I'll never forget the day", '그날을 절대 못 잊는다'], ['panic', '공황 상태가 되다'], ['float', '(물에) 뜨다'], ['speechless', '말문이 막힌']]
  }, {
    t: '묘사', q: 'Describe the swimming pool you go to. Where is it, and what does it look like?',
    qk: '다니는 수영장을 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '묘사 유형. 위치(집 근처 구민 체육센터) → 들어가는 동선(탈의실·샤워·수모) → 수영장 모습(레인 구성) → 분위기(새벽반 사람들) → 감정.',
    p: [
      ['MP', "The pool I go to is in a public sports center, just a stone's throw from my apartment. It's not fancy at all, but it's cheap, clean, and full of character.", '제가 다니는 수영장은 집에서 엎어지면 코 닿을 데 있는 구민 체육센터에 있어요. 전혀 화려하지 않지만 싸고 깨끗하고 개성이 넘쳐요.'],
      ['Body', "The building is a big gray block with a gym, a basketball court, and the pool in the basement. To get to the pool, you go through the locker room, take a shower, which is required, and put on your swim cap. Then you walk through a door, and suddenly there's that strong chlorine smell and the echo of splashing and whistles.", '건물은 큰 회색 덩어리 같은데, 헬스장, 농구장, 그리고 지하에 수영장이 있어요. 수영장에 가려면 탈의실을 지나 샤워를 하고(필수예요), 수모를 써요. 그다음 문을 지나면 갑자기 진한 소독약 냄새와 물 튀기는 소리, 호루라기 소리가 울려요.'],
      ['Body', "The pool itself is twenty-five meters long with six lanes. Each lane is for a different level, from beginners on the left to the advanced swimmers on the right, who look like Olympic athletes. There's a big clock on the wall, and the ceiling has windows, so by the end of the early class, you can see the sky getting brighter. In the 6:30 class, there are a lot of older people who have been coming for years, and they cheer for the beginners.", '수영장은 길이 25m에 레인이 6개예요. 레인마다 수준이 달라서, 왼쪽은 초급, 오른쪽은 올림픽 선수 같은 상급반이에요. 벽에 큰 시계가 있고 천장에 창이 있어서, 새벽반이 끝날 즈음엔 하늘이 밝아지는 게 보여요. 6시 반 반엔 몇 년째 다니는 어르신들이 많은데, 초보들을 응원해 주세요.'],
      ['Conclusion', "It's not a fancy hotel pool, but there's something special about starting the day there. I always leave feeling awake and proud of myself.", '고급 호텔 수영장은 아니지만, 거기서 하루를 시작하는 데엔 특별한 뭔가가 있어요. 항상 정신이 번쩍 들고 뿌듯한 기분으로 나와요.']
    ],
    v: [['public sports center', '구민 체육센터'], ['full of character', '개성 넘치는'], ['locker room', '탈의실'], ['required', '필수의'], ['swim cap', '수모'], ['chlorine', '(수영장) 소독약, 염소'], ['echo', '울림, 메아리'], ['lane', '레인'], ['advanced', '상급의'], ['cheer for', '~을 응원하다']]
  }, {
    t: '비교', q: 'How is swimming different from other kinds of exercise? What are the advantages and disadvantages of swimming?',
    qk: '수영은 다른 운동과 어떻게 다른가요? 수영의 장단점은 무엇인가요?',
    tip: '비교 + 장단점 유형. 조깅과 비교(관절 부담, 전신 운동) → 장점 → 단점(등록 전쟁, 머리 말리기, 소독약) → 결론. 장단점 질문엔 균형이 중요해요.',
    p: [
      ['MP', "Compared to the other exercises I've tried, like jogging and going to the gym, swimming is the hardest to get into, but the easiest on my body.", '조깅이나 헬스 같은 다른 운동과 비교하면 수영은 시작하기 제일 어렵지만 몸엔 제일 편한 운동이에요.'],
      ['Body', "The biggest advantage is that it's a full-body workout that doesn't hurt your joints. When I jog, my knees sometimes ache the next day, but in the water, I don't feel any impact at all. You use your arms, legs, and core at the same time, so after forty minutes, I'm completely exhausted, in a good way. It's also great for breathing. My lungs feel much stronger now than when I started.", '가장 큰 장점은 관절에 무리가 안 가는 전신 운동이라는 거예요. 조깅하면 다음 날 무릎이 가끔 쑤시는데, 물속에선 충격이 전혀 안 느껴져요. 팔, 다리, 코어를 동시에 써서 40분 하고 나면 좋은 의미로 완전히 녹초가 돼요. 호흡에도 좋아요. 처음 시작했을 때보다 폐가 훨씬 튼튼해진 느낌이에요.'],
      ['Body', "But it has some clear disadvantages, too. Unlike jogging, you can't just go whenever you want. You need a pool, and getting into a class is a battle. It also takes a lot of time. Between changing, showering, and drying my hair, a forty-minute swim easily becomes an hour and a half. And the chlorine dries out my skin and hair, so I'm always putting on lotion.", '하지만 분명한 단점도 있어요. 조깅과 달리 아무 때나 갈 수가 없어요. 수영장이 있어야 하고, 수업 등록은 전쟁이에요. 시간도 많이 들어요. 갈아입고, 샤워하고, 머리 말리다 보면 40분 수영이 금방 한 시간 반이 돼요. 그리고 소독약 때문에 피부랑 머리가 건조해져서 항상 로션을 발라요.'],
      ['Conclusion', "Even so, if I could only keep one exercise for the rest of my life, it would be swimming, because I could do it until I'm eighty, like the grandpas in my class.", '그래도 평생 운동 하나만 할 수 있다면 수영을 고를 거예요. 우리 반 할아버지들처럼 여든까지 할 수 있으니까요.']
    ],
    v: [['get into', '~을 시작하다, ~에 들어가다'], ['full-body workout', '전신 운동'], ['joint', '관절'], ['ache', '쑤시다, 아프다'], ['impact', '충격'], ['in a good way', '좋은 의미로'], ['disadvantage', '단점'], ['unlike', '~와 달리'], ['dry out', '건조하게 하다'], ['for the rest of my life', '평생']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while swimming. What happened, and why do you remember it?',
    qk: '수영하다가 있었던 기억에 남는 경험에 대해 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: '경험 유형. 배경(늦게 배운 수영, 작은아들은 물을 무서워함) → 과정(호텔 수영장, 뜨기 연습) → 클라이맥스(혼자 떴다!) → 결론(늦게 배운 보람). 스물여덟에 배운 계기 답변과 이어져요.',
    p: [
      ['MP', "My most memorable swimming moment wasn't about my own swimming. It was the day I taught my younger son to float, on a family trip two summers ago.", '가장 기억에 남는 수영의 순간은 제 수영이 아니었어요. 재작년 여름 가족 여행에서 작은아들한테 물에 뜨는 법을 가르쳐 준 날이었어요.'],
      ['Body', "My younger son used to be scared of water. He wouldn't even put his face in the bath. I understood, because I didn't learn to swim until I was twenty-eight. So when we stayed at a hotel with a pool in Gyeongju, I promised him we'd go slowly and that I wouldn't let go.", '작은아들은 물을 무서워했어요. 목욕할 때도 얼굴을 물에 안 담갔어요. 저도 스물여덟이 돼서야 수영을 배웠으니 그 마음을 알았죠. 그래서 경주에 수영장이 있는 호텔에 묵었을 때, 천천히 하고 절대 손 안 놓겠다고 약속했어요.'],
      ['Body', "For the first hour, he just held onto my neck like a koala. Then we practiced lying back while I held his back. Little by little, I used fewer fingers. On the second day, I slowly took my hand away without telling him, and he just stayed there, floating on his own and looking at the sky. When he realized it, he shouted, Dad, I'm doing it! Half the pool turned around.", '처음 한 시간은 코알라처럼 제 목에 매달려만 있었어요. 그러다 제가 등을 받쳐주고 뒤로 눕는 연습을 했어요. 조금씩 받치는 손가락 수를 줄였어요. 둘째 날, 말없이 손을 슬쩍 뗐는데 아들이 하늘을 보면서 혼자 그대로 떠 있었어요. 그걸 알아차리더니 아빠, 나 된다! 하고 소리쳤어요. 수영장 사람 절반이 돌아봤어요.'],
      ['Conclusion', "Now he's taking swimming lessons and wants to race me. Learning to swim so late was embarrassing back then, but that day made it totally worth it.", '이제 아들은 수영 강습을 받으면서 저랑 시합하고 싶어 해요. 늦게 수영을 배운 게 그땐 창피했지만, 그날 덕분에 완전히 보람이 있었어요.']
    ],
    v: [['float', '(물에) 뜨다'], ['be scared of', '~을 무서워하다'], ['didn\'t ~ until', '~가 되어서야 ~했다'], ['let go', '(손을) 놓다'], ['hold onto', '~을 꼭 붙잡다'], ['lie back', '뒤로 눕다'], ['little by little', '조금씩'], ['take ~ away', '~을 떼다, 치우다'], ["on one's own", '혼자서'], ['turn around', '돌아보다'], ['worth it', '그럴 만한 가치가 있는']]
  }]
},
{
  id: 'game', group: '서베이', icon: '🎮', title: '게임하기',
  desc: '서베이: 여가 활동 – 게임하기(비디오/컴퓨터/모바일). 즐기는 게임 묘사와 게임 문화의 변화(PC방 → 모바일·e스포츠).',
  items: [{
    t: '묘사', q: 'You indicated that you play games. What kinds of games do you play? When and with whom do you usually play?',
    qk: '게임을 한다고 하셨는데, 어떤 게임을 하나요? 보통 언제, 누구와 하나요?',
    tip: '"게임 = 친구들과의 연결 수단"이라는 관점이 핵심. 과거 PC방 vs 지금 각자 집에서 접속하는 대조로 묘사를 비교로 확장하세요.',
    p: [
      ['MP', "I mostly play League of Legends, an online team game, and I play it with my college friends every Friday night.", '저는 주로 온라인 팀 게임인 리그 오브 레전드를 하고, 매주 금요일 밤에 대학 친구들이랑 해요.'],
      ['Past', "Back in college, we used to go to a PC bang, which is a Korean internet café, almost every day after class. It was loud and smoky, and we'd stay there until two in the morning eating cup noodles. My mom used to say I lived there more than at home.", '대학 때는 수업 끝나고 거의 매일 한국식 인터넷 카페인 PC방에 갔어요. 시끄럽고 담배 연기도 자욱했는데, 컵라면 먹으면서 새벽 두 시까지 있곤 했어요. 엄마는 제가 집보다 거기서 더 산다고 하셨죠.'],
      ['Present', "Now we all live in different neighborhoods, and we're all married with kids. So the game has become our way of hanging out. At ten o'clock every Friday, after the kids are asleep, we log in from home, put on headsets, and play three or four rounds. Truth be told, we spend more time chatting about our lives than actually playing well. We lose a lot.", '지금은 다들 사는 동네도 다르고, 다들 결혼해서 애도 있어요. 그래서 게임이 우리가 어울리는 방법이 됐어요. 매주 금요일 밤 10시, 애들이 잠들고 나면 각자 집에서 접속해서 헤드셋을 끼고 서너 판 해요. 사실 게임을 잘하는 것보다 사는 얘기를 하는 시간이 더 많아요. 많이 져요.'],
      ['Conclusion', "So for me, gaming isn't really about winning. It's the one night a week I get to hang out with my oldest friends.", '그래서 저한테 게임은 이기는 게 중요한 게 아니에요. 가장 오래된 친구들과 어울릴 수 있는 일주일에 한 번 있는 밤이에요.']
    ],
    v: [['online team game', '온라인 팀 게임'], ['used to', '~하곤 했다'], ['smoky', '연기가 자욱한'], ['married with kids', '결혼해서 아이가 있는'], ['hang out', '어울려 놀다'], ['log in', '접속하다'], ['put on headsets', '헤드셋을 쓰다'], ['round', '(게임) 판'], ['chat about', '~에 대해 수다 떨다'], ['get to', '~할 기회가 있다']]
  }, {
    t: '비교', q: 'How have games changed compared to when you were young? What are the biggest differences?',
    qk: '어릴 때와 비교해 게임은 어떻게 변했나요? 가장 큰 차이점은 무엇인가요?',
    tip: '과거(오락실·한 번 사면 끝) vs 현재(모바일·무료+결제·e스포츠). 큰아들이 몰래 결제한 사례(타인)로 우려까지 덧붙이면 14번 답변으로도 활용 가능.',
    p: [
      ['MP', "Games have changed a lot. When I was young, you had to go somewhere to play, but now games are everywhere, right in your pocket.", '게임은 많이 변했어요. 제가 어릴 땐 어딘가에 가야 게임을 할 수 있었는데, 지금은 게임이 어디에나, 바로 주머니 속에 있죠.'],
      ['Past', "As a kid, I used to go to the arcade near my school with a handful of coins. Each game cost a hundred won, so I had to be really careful not to die too fast. Later, when I got a console, you paid for a game once, and that was it. You owned it forever.", '어릴 땐 동전 한 움큼을 들고 학교 앞 오락실에 가곤 했어요. 한 판에 100원이라 너무 빨리 죽지 않게 정말 조심해야 했죠. 나중에 게임기가 생겼을 땐 게임을 한 번 사면 그걸로 끝이었어요. 영원히 내 거였죠.'],
      ['Present', "These days, most games are on smartphones, and a lot of them are free to download. But they make money through in-app purchases, like special characters or items. That can get out of hand. Last year, my older son, who was ten at the time, spent almost three hundred dollars on a mobile game using my wife's phone. She found out when she checked her credit card bill, and she was furious. Also, games have become a spectator sport. People watch esports tournaments in huge stadiums, just like soccer.", '요즘은 게임 대부분이 스마트폰에 있고, 무료로 받을 수 있는 게 많아요. 대신 특별한 캐릭터나 아이템 같은 인앱 결제로 돈을 벌죠. 그게 걷잡을 수 없어질 때가 있어요. 작년에 당시 열 살이던 큰아들이 아내 폰으로 모바일 게임에 30만 원 가까이 썼어요. 아내가 카드 명세서를 보고 알게 됐는데 엄청 화가 났죠. 그리고 게임은 보는 스포츠가 됐어요. 사람들이 축구처럼 거대한 경기장에서 e스포츠 대회를 봐요.'],
      ['Conclusion', "So games are much more convenient and social now, but I think they're also designed to make you spend more, which worries me a little.", '그래서 게임은 지금 훨씬 편리하고 사회적이지만, 돈을 더 쓰게 만들도록 설계돼 있어서 조금 걱정돼요.']
    ],
    v: [['arcade', '오락실'], ['a handful of', '한 움큼의, 몇 개의'], ['console', '게임기'], ['free to download', '무료로 받을 수 있는'], ['in-app purchases', '인앱 결제'], ['get out of hand', '걷잡을 수 없게 되다'], ['credit card bill', '카드 명세서'], ['furious', '몹시 화난'], ['spectator sport', '관람 스포츠'], ['be designed to', '~하도록 설계되다']]
  }, {
    t: '루틴', q: 'When and how often do you play games? Tell me about your gaming routine.',
    qk: '언제 얼마나 자주 게임을 하나요? 게임 루틴을 말해주세요.',
    tip: '루틴 유형. 평일(출퇴근 모바일 게임, 짧게) → 금요일 밤(대학 친구들과 온라인, 기존 설정) → 규칙(시간 제한). 스스로 정한 규칙을 말하면 성숙한 인상을 줘요.',
    p: [
      ['MP', "I play games almost every day, but I've learned to keep it under control. My routine is pretty simple: short games on weekdays and one big night on Fridays.", '거의 매일 게임을 하지만 조절하는 법을 배웠어요. 제 루틴은 평일엔 짧게, 금요일엔 크게 한 번이에요.'],
      ['Body', "On weekdays, I only play mobile games on the subway, usually simple puzzle games that take a few minutes per round. It's a nice way to switch my brain off after work. I have a rule that I don't play after eleven, because if I start a game in bed, I end up playing until two and regretting it the next morning.", '평일엔 지하철에서 모바일 게임만 하는데, 보통 한 판에 몇 분 걸리는 간단한 퍼즐 게임이에요. 퇴근 후 머리를 끄기 좋은 방법이에요. 11시 이후엔 안 한다는 규칙이 있어요. 침대에서 게임을 시작하면 결국 2시까지 하고 다음 날 아침에 후회하거든요.'],
      ['Body', "Friday night is the main event. Around ten, after we all put our kids to bed, the four of us log on to League of Legends and talk on a voice chat. We usually play three or four games, but to be fair, the game is mostly an excuse to catch up on each other's lives. When we lose, we blame each other, and when we win, we act like we're pros.", '금요일 밤이 메인 이벤트예요. 10시쯤 다들 아이들을 재우고 나면 넷이서 리그 오브 레전드에 접속해서 음성 채팅으로 이야기해요. 보통 서너 판 하는데, 사실 게임은 서로 밀린 사는 얘기를 나누려는 핑계에 가까워요. 지면 서로 탓하고, 이기면 프로게이머인 척해요.'],
      ['Conclusion', "So for me, gaming isn't really about the games anymore. It's my way of relaxing during the week and staying close to my old friends.", '그래서 저한테 게임은 이제 게임 자체보다는, 주중엔 쉬는 방법이고 오랜 친구들과 가깝게 지내는 방법이에요.']
    ],
    v: [['keep ~ under control', '~을 조절하다'], ['round', '판, 라운드'], ['switch one\'s brain off', '머리를 끄다'], ['end up -ing', '결국 ~하게 되다'], ['regret', '후회하다'], ['put ~ to bed', '~을 재우다'], ['log on to', '~에 접속하다'], ['voice chat', '음성 채팅'], ['blame', '탓하다'], ['stay close to', '~와 가깝게 지내다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while playing a game. What happened?',
    qk: '게임하다가 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 친구 결혼 전날 밤 게임(배경) → 신랑이 잠듦·늦잠 위기(사건) → 해결 과정(긴장) → 웃픈 결말. 게임 용어는 최소화하고 사람 이야기에 집중하세요.',
    p: [
      ['MP', "My most memorable gaming experience wasn't about winning. It was the night my friend almost missed his own wedding because of a game.", '제일 기억에 남는 게임 경험은 이긴 이야기가 아니에요. 친구가 게임 때문에 자기 결혼식에 늦을 뻔한 밤이에요.'],
      ['Body', "About four years ago, the night before my friend Junseok's wedding, our group decided to play 'one last game' together, like old times in the PC bang. Of course, one game became five. We kept saying, 'Okay, really the last one,' and suddenly it was four in the morning. His wedding was at noon, and he still had to get his hair and makeup done at nine.", '4년쯤 전, 친구 준석이 결혼식 전날 밤에 우리끼리 예전 PC방 시절처럼 "마지막 한 판"을 하기로 했어요. 당연히 한 판이 다섯 판이 됐어요. "진짜 이번이 마지막"이라고 계속 말하다 보니 어느새 새벽 4시였어요. 결혼식은 정오였고, 걔는 9시에 머리랑 메이크업을 받아야 했어요.'],
      ['Body', "At eight forty-five, his mom called me, panicking, because he wasn't answering his phone. He'd slept through five alarms. I live closest to him, so I jumped in a taxi, ran up to his apartment, and banged on the door until he woke up. Then we took the same taxi to the salon, and he ate a convenience store sandwich in the passenger seat.", '8시 45분에 걔 어머니가 아들이 전화를 안 받는다고 패닉 상태로 저한테 전화하셨어요. 알람 다섯 개를 다 못 듣고 잔 거예요. 제가 제일 가까이 살아서 택시를 잡아타고 걔네 집까지 뛰어 올라가 일어날 때까지 문을 두드렸어요. 그리고 그 택시를 같이 타고 미용실로 갔는데, 걔는 조수석에서 편의점 샌드위치를 먹었어요.'],
      ['Conclusion', "He made it in the nick of time, and the wedding was beautiful. But his wife still hasn't forgiven us, and now our group has a rule: no games the night before anything important.", '아슬아슬하게 도착했고 결혼식은 아름다웠어요. 그런데 걔 아내는 아직도 우리를 용서하지 않았고, 이제 우리 모임엔 규칙이 생겼어요. 중요한 일 전날 밤엔 게임 금지.']
    ],
    v: [['like old times', '옛날처럼'], ['one last game', '마지막 한 판'], ['get one\'s hair and makeup done', '머리와 메이크업을 받다'], ['panic', '당황하다'], ['sleep through', '~을 못 듣고 자다'], ['jump in a taxi', '택시를 잡아타다'], ['bang on the door', '문을 쾅쾅 두드리다'], ['passenger seat', '조수석'], ['in the nick of time', '아슬아슬하게 제때'], ['forgive', '용서하다']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you played games with your family. What did you play, and what happened?',
    qk: '가족과 게임을 했던 때에 대해 말해주세요. 무엇을 했고 무슨 일이 있었나요?',
    tip: '경험 유형. 배경(어린이날 선물로 게임기) → 대결(레이싱 게임, 아빠의 자신감) → 반전(아홉 살에게 연패, 아내까지 참전) → 결론(가족 게임의 밤). 친구들과의 롤 답변과 대비되는 가족 버전이에요.',
    p: [
      ['MP', "The most fun I've had with games recently was with my own family, and it was also the most humiliating.", '최근에 게임으로 가장 재밌었던 건 우리 가족이랑 한 거였는데, 가장 굴욕적이기도 했어요.'],
      ['Body', "For Children's Day this year, we got the boys a game console, and the first game we bought was a racing game. I've been playing games for thirty years, so I was pretty confident. I told the boys, Okay, let me show you how it's done.", '올해 어린이날에 아이들한테 게임기를 사줬는데, 처음 산 게임이 레이싱 게임이었어요. 저는 30년 동안 게임을 해왔으니까 꽤 자신 있었어요. 애들한테 자, 아빠가 어떻게 하는지 보여줄게라고 했죠.'],
      ['Body', "Big mistake. My nine-year-old beat me in the first race, then the second, then the third. He knew every shortcut, and I kept driving off the track. My older son was laughing so hard that he fell off the sofa. Then my wife, who never plays games, picked up a controller just to try, and she beat me too. I lost seven races in a row.", '큰 실수였어요. 아홉 살짜리가 첫 판에서 저를 이기고, 두 번째, 세 번째 판도 이겼어요. 아들은 지름길을 다 알았고 저는 계속 트랙 밖으로 떨어졌어요. 큰아들은 너무 웃다가 소파에서 굴러떨어졌어요. 그러더니 게임이라곤 안 하는 아내가 한번 해보겠다며 컨트롤러를 잡았는데, 아내한테도 졌어요. 일곱 판 연속으로 졌어요.'],
      ['Conclusion', "Since then, Sunday night is family game night at our house. I still haven't won a single race, but at the end of the day, hearing all four of us screaming and laughing together is better than any win.", '그 뒤로 일요일 밤은 우리 집 가족 게임의 밤이에요. 아직 한 판도 못 이겼지만, 결국엔 넷이서 같이 소리 지르고 웃는 걸 듣는 게 어떤 승리보다 좋아요.']
    ],
    v: [['humiliating', '굴욕적인'], ['game console', '게임기'], ['confident', '자신 있는'], ["show A how it's done", 'A에게 시범을 보여주다'], ['beat', '이기다'], ['shortcut', '지름길'], ['fall off', '~에서 떨어지다'], ['pick up', '집어 들다'], ['in a row', '연속으로'], ['game night', '게임의 밤'], ['a single', '(부정문) 단 하나의 ~도']]
  }]
},
{
  id: 'roleplay', group: '롤플레이', icon: '🎫', title: '콘서트 예매 세트',
  desc: '11번 질문하기 → 12번 문제 해결(대안 제시) → 13번 관련 경험. 실제 통화처럼 상대 반응을 상상하며 "연기"하는 게 핵심.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to go to a concert with a friend. Call the ticket office and ask three or four questions about the concert.",
    qk: '상황극을 해주세요. 친구와 콘서트에 가려고 합니다. 매표소에 전화해서 콘서트에 대해 3~4가지 질문하세요.',
    tip: '구조: Opening → Q1 → Q2 → Q3 → 마무리. 질문만 나열하지 말고 상대 대답에 반응(Oh, you do? Perfect.)하면 진짜 대화처럼 들려요.',
    p: [
      ['Opening', "Hi there. This is the Olympic Hall ticket office, right? Great. I have a few questions about the concert this Saturday, if you don't mind.", '안녕하세요. 올림픽홀 매표소 맞죠? 좋아요. 괜찮으시다면 이번 토요일 콘서트에 대해 몇 가지 여쭤볼게요.'],
      ['Q1', "First, I'm wondering if there are still any tickets left for the Saturday night show. I'm looking for two seats next to each other. Oh, you have some on the second floor? Hmm, anything closer to the stage? Oh, two left in section A. Perfect, I'll take those.", '먼저 토요일 저녁 공연 표가 아직 남아 있는지 궁금해요. 나란히 앉을 두 자리를 찾고 있어요. 아, 2층에 있다고요? 음, 무대랑 더 가까운 곳은요? 아, A구역에 두 자리 남았다고요. 완벽해요, 그걸로 할게요.'],
      ['Q2', "Next, could you tell me how much they are? Are there any discounts, like for early booking? Oh, ten percent off if I pay today? That's great.", '다음으로 가격이 얼마인지 알려주실 수 있나요? 조기 예매 같은 할인이 있나요? 아, 오늘 결제하면 10% 할인이요? 좋네요.'],
      ['Q3', "Last question. How long does the concert last? I'm asking because I need to catch the last subway home. Around two and a half hours? Okay, that should work.", '마지막 질문이에요. 콘서트가 얼마나 하나요? 막차를 타야 해서 여쭤봐요. 두 시간 반 정도요? 네, 그럼 괜찮겠네요.'],
      ['Wrap-up', "Alright, thank you so much for your help. I'll go ahead and pay for both tickets right now. Have a good one!", '네, 도와주셔서 정말 감사해요. 지금 바로 두 장 결제할게요. 좋은 하루 보내세요!']
    ],
    v: [["if you don't mind", '괜찮으시다면'], ["I'm wondering if", '~인지 궁금하다'], ['tickets left', '남은 표'], ['next to each other', '나란히'], ["I'll take those", '그걸로 할게요'], ['early booking', '조기 예매'], ['How long does ~ last?', '~은 얼마나 걸려요?'], ['catch the last subway', '막차를 타다'], ['go ahead and', '(망설임 없이) ~하다'], ['Have a good one', '좋은 하루 보내세요']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. On the day of the concert, you suddenly got sick and can't go. Call your friend, explain the situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 콘서트 당일 갑자기 아파서 갈 수 없게 되었습니다. 친구에게 전화해 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '구조: 상황 설명 → 대안1 (상대가 거절 NO) → 대안2 (수락 YES) → 마무리. 거절당하는 장면을 넣으면 자연스러운 상호작용이 보여요.',
    p: [
      ['Opening', "Hey, Minji, it's me. I'm so sorry to call you last minute, but I've got some bad news. I woke up with a terrible fever, and the doctor said it's the flu. He told me to stay in bed for a couple of days, so I don't think I can make it to the concert tonight. I feel awful, because I know how much you were looking forward to it.", '민지야, 나야. 갑자기 연락해서 정말 미안한데 안 좋은 소식이 있어. 아침에 일어났더니 열이 엄청 나서 병원 갔더니 독감이래. 며칠 누워 있으라고 해서 오늘 콘서트 못 갈 것 같아. 네가 얼마나 기대했는지 알아서 너무 미안해.'],
      ['Suggestion 1', "So here's an idea. What if you go with someone else, like your sister? I can send you my ticket on the app right now. Oh, she's busy tonight? Hmm, that's not what I wanted to hear.", '그래서 생각해봤는데, 다른 사람이랑 가는 건 어때? 너희 언니라든지. 지금 바로 앱으로 내 표 보내줄게. 아, 언니 오늘 바쁘대? 음, 아쉽다.'],
      ['Suggestion 2', "Okay, then how about this? I'll sell both tickets online. It's sold out, so someone will grab them in no time. Then we can get tickets for their next show together, and I'll pay for yours. Really? You're okay with that? Great.", '그럼 이건 어때? 내가 표 두 장 다 온라인으로 팔게. 매진된 공연이라 금방 팔릴 거야. 그리고 다음 공연 표를 같이 사자, 네 표는 내가 살게. 진짜? 괜찮아? 다행이다.'],
      ['Wrap-up', "Thanks for understanding. I promise I'll make it up to you. I'll text you once I sell them. Talk to you soon!", '이해해줘서 고마워. 꼭 보상할게. 팔리면 문자할게. 또 연락하자!']
    ],
    v: [['last minute', '막판에, 촉박하게'], ['make it to', '~에 가다(참석하다)'], ['I feel awful', '너무 미안하다/속상하다'], ['look forward to', '~을 기대하다'], ['What if ~?', '~하면 어때?'], ["that's not what I wanted to hear", '듣고 싶던 말은 아니네(아쉽다)'], ['how about this?', '이건 어때?'], ['in no time', '금방'], ['make it up to you', '(잘못을) 만회하다, 보상하다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a situation where your plans were canceled or changed unexpectedly? Tell me what happened and how you handled it.',
    qk: '상황극이 끝났습니다. 계획이 예상치 못하게 취소되거나 바뀐 적이 있나요? 무슨 일이 있었고 어떻게 대처했는지 말해주세요.',
    tip: 'RP13 = Problem 과거경험. MP → Body → Conclusion. "실망 → 전화위복" 감정 대조가 포인트. 해외여행 문제 경험 답변을 돌려쓸 수도 있어요.',
    p: [
      ['MP', "Yes, actually. Two summers ago, a typhoon completely ruined a camping trip my friends and I had planned for months.", '네, 사실 있어요. 재작년 여름, 친구들이랑 몇 달 동안 계획한 캠핑을 태풍이 완전히 망쳐버렸어요.'],
      ['Body', "We'd booked a campsite in Gapyeong, bought new gear, and even made a detailed meal plan. But two days before the trip, the forecast said a huge typhoon was heading our way. At first, we were in denial and kept hoping it would change direction. It didn't.", '가평에 캠핑장을 예약하고, 새 장비도 사고, 식단까지 세세하게 짰어요. 그런데 출발 이틀 전에 큰 태풍이 오고 있다는 예보가 나왔어요. 처음엔 현실을 부정하면서 진로가 바뀌길 계속 바랐어요. 안 바뀌더라고요.'],
      ['Body', "So we had to cancel, and on top of that, we only got half our money back. My friend who'd organized everything was so upset that he didn't talk in the group chat for a whole day. But then someone suggested we spend the night at a jjimjilbang, a Korean spa, instead. So we sat around in matching spa outfits, ate boiled eggs and sweet rice drinks, and talked until three in the morning. It was actually a blast.", '그래서 취소해야 했고, 게다가 돈도 절반밖에 못 돌려받았어요. 모든 걸 준비한 친구는 너무 속상해서 하루 종일 단톡방에서 말이 없었어요. 그런데 누군가 대신 찜질방에서 하룻밤 보내자고 했어요. 그래서 똑같은 찜질방 옷을 입고 둘러앉아 맥반석 달걀이랑 식혜를 먹으면서 새벽 3시까지 수다를 떨었어요. 진짜 재밌었어요.'],
      ['Conclusion', "Looking back, it taught me that even when plans fall through, you can still make the best of it.", '돌이켜보면 계획이 틀어져도 최선을 다해 즐길 수 있다는 걸 배웠어요.']
    ],
    v: [['ruin', '망치다'], ['gear', '장비'], ['head our way', '우리 쪽으로 오다'], ['be in denial', '현실을 부정하다'], ['on top of that', '게다가'], ['get half one\'s money back', '돈을 절반만 돌려받다'], ['group chat', '단톡방'], ['a blast', '아주 신나는 일'], ['fall through', '(계획이) 무산되다'], ['make the best of it', '최대한 잘 활용하다']]
  }]
},
{
  id: 'rp-shop', group: '롤플레이', icon: '💻', title: '쇼핑·환불 세트',
  desc: '물건 사기 전 질문(11) → 산 물건에 문제(12: 교환·환불·업그레이드 제안) → 비슷한 경험(13). 가장 자주 나오는 롤플레이 패턴이에요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to buy a new laptop. Go to an electronics store and ask the salesperson three or four questions about the laptop you want.",
    qk: '상황극을 해주세요. 새 노트북을 사려고 합니다. 전자제품 매장에 가서 점원에게 원하는 노트북에 대해 3~4가지 질문하세요.',
    tip: '대면 상황이라 "Excuse me"로 시작. 질문 → 점원 대답 되받기(Up to fifteen hours? Wow) → 내 반응 순서를 반복하세요.',
    p: [
      ['Opening', "Hi there. Excuse me, do you have a minute? I'm looking for a new laptop, and I have a few questions, if you don't mind.", '안녕하세요. 실례지만 잠깐 시간 괜찮으세요? 새 노트북을 찾고 있는데, 괜찮으시면 몇 가지 여쭤볼게요.'],
      ['Q1', "First, I'm wondering which model you'd recommend for someone like me. I mostly use it for work, like documents and video calls, but I also edit photos sometimes. Oh, this one? Wow, it's really light. I like that.", '먼저 저 같은 사람한테 어떤 모델을 추천하시는지 궁금해요. 주로 문서 작업이나 화상회의 같은 업무용으로 쓰는데, 가끔 사진 편집도 해요. 아, 이거요? 와, 정말 가볍네요. 마음에 들어요.'],
      ['Q2', "Next, how long does the battery last? I'm on the go a lot, so that's really important to me. Up to fifteen hours? Wow, that's perfect.", '다음으로 배터리는 얼마나 가나요? 이동이 많아서 저한텐 정말 중요하거든요. 최대 15시간이요? 와, 완벽하네요.'],
      ['Q3', "And how much is it? Are there any promotions going on right now? Oh, you'll throw in a free mouse and a laptop bag if I buy today? That's a pretty good deal.", '그리고 가격은 얼마예요? 지금 진행 중인 프로모션이 있나요? 아, 오늘 사면 마우스랑 노트북 가방을 덤으로 주신다고요? 꽤 괜찮은 조건이네요.'],
      ['Wrap-up', "Last question. What's the warranty like? Two years, including accidental damage? Great. Okay, I think I'll go ahead and take it. Can I pay by card? Thanks so much for your help.", '마지막 질문이요. 보증은 어떻게 되나요? 파손 포함 2년이요? 좋네요. 네, 그럼 이걸로 살게요. 카드 되죠? 도와주셔서 정말 감사해요.']
    ],
    v: [['do you have a minute?', '잠깐 시간 괜찮으세요?'], ["I'm looking for", '~을 찾고 있어요'], ['video call', '화상 통화(회의)'], ['on the go', '이동이 많은, 바쁘게 돌아다니는'], ['up to', '최대 ~까지'], ['promotion', '판촉 행사'], ['throw in', '덤으로 주다'], ['a good deal', '좋은 조건, 싸게 사는 것'], ['warranty', '품질 보증'], ['accidental damage', '(실수로 인한) 파손']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. When you got home and opened the laptop, you found that the screen was cracked. Call the store, explain the situation, and offer two or three alternatives to solve the problem.",
    qk: '해결해야 할 문제가 있습니다. 집에 와서 노트북을 열어보니 화면이 깨져 있었습니다. 매장에 전화해 상황을 설명하고 문제 해결을 위한 2~3가지 대안을 제시하세요.',
    tip: '상황 설명은 "언제 샀고, 무엇이, 어떻게" 구체적으로. 대안 1(교환) 거절 → 대안 2(환불 또는 차액 내고 상위 모델) 수락. "내 잘못 아님"을 분명히.',
    p: [
      ['Opening', "Hi, this is Hwanjun. I bought a laptop at your store about two hours ago. I think the salesperson's name was Minho. The thing is, when I got home and opened the box, I noticed the screen was cracked in the corner. I didn't drop it or anything. It was like that right out of the box.", '안녕하세요, 환준이라고 하는데요. 두 시간 전쯤 그 매장에서 노트북을 샀어요. 점원분 이름이 민호 씨였던 것 같아요. 그런데 문제는, 집에 와서 상자를 열어보니 화면 모서리가 깨져 있더라고요. 떨어뜨리거나 한 거 절대 없어요. 상자에서 꺼낼 때부터 그랬어요.'],
      ['Suggestion 1', "So I was wondering if I could just come back today and exchange it for a new one. Oh, that model is sold out? Seriously? Hmm, that's not what I wanted to hear. I really need it for work this week.", '그래서 오늘 다시 가서 새 제품으로 교환할 수 있을까 해서요. 아, 그 모델이 품절이라고요? 정말요? 음, 듣고 싶던 얘기는 아니네요. 이번 주에 업무용으로 꼭 필요하거든요.'],
      ['Suggestion 2', "Okay, then how about this? Could you give me a refund so I can order the same model online? Or if you have a slightly better model in stock, I'd be willing to pay the difference. Oh, you'll upgrade me to the next model for free since it was your mistake? Wow, that's really generous.", '그럼 이건 어때요? 환불해 주시면 같은 모델을 온라인으로 주문할게요. 아니면 재고 있는 조금 더 좋은 모델이 있으면 차액을 낼 의향도 있어요. 아, 매장 실수니까 상위 모델로 무료 업그레이드해 주신다고요? 와, 정말 너그러우시네요.'],
      ['Wrap-up', "Great. I'll drop by this evening around seven with the receipt and the box. Should I ask for Minho? Okay, perfect. Thank you so much for sorting this out so quickly.", '좋아요. 오늘 저녁 7시쯤 영수증이랑 상자 들고 들를게요. 민호 씨 찾으면 될까요? 네, 완벽해요. 이렇게 빨리 해결해 주셔서 정말 감사해요.']
    ],
    v: [['the thing is', '문제는, 실은'], ['cracked', '금이 간, 깨진'], ['right out of the box', '상자에서 꺼냈을 때부터'], ['exchange A for B', 'A를 B로 교환하다'], ["that's not what I wanted to hear", '듣고 싶던 말은 아니네요'], ['in stock', '재고가 있는'], ['be willing to', '기꺼이 ~하다'], ['pay the difference', '차액을 내다'], ['generous', '너그러운, 후한'], ['drop by', '들르다'], ['receipt', '영수증'], ['sort out', '해결하다']]
  }, {
    t: 'RP13 경험', q: "That's the end of the situation. Have you ever bought something that turned out to be broken or didn't work properly? Tell me what happened and how you dealt with it.",
    qk: '상황극이 끝났습니다. 산 물건이 고장 났거나 제대로 작동하지 않았던 적이 있나요? 무슨 일이 있었고 어떻게 대처했는지 말해주세요.',
    tip: 'MP-Body-Conclusion. 판매자를 의심(감정) → 의외의 사과(반전, 타인의 감정)라는 대조가 스토리를 살려요. 중고거래는 한국 특유 소재라 디테일이 쉬워요.',
    p: [
      ['MP', "Yes, about a year ago, I bought a used coffee machine on a secondhand app, and it turned out to be completely broken. I was so mad at first.", '네, 1년 전쯤 중고거래 앱에서 중고 커피 머신을 샀는데, 알고 보니 완전히 고장 나 있었어요. 처음엔 정말 화났어요.'],
      ['Body', "It looked almost brand-new in the photos, and the price was really low, so I jumped at it. I met the seller at a subway station, and she seemed really nice. She said she'd only used it a couple of times. But when I got home and plugged it in, it made this loud noise and then just died. No coffee, nothing.", '사진으로는 거의 새것 같았고 가격도 정말 싸서 바로 잡았어요. 지하철역에서 판매자를 만났는데 정말 친절해 보였어요. 두어 번밖에 안 썼다고 했어요. 그런데 집에 와서 전원을 꽂으니 큰 소리가 나더니 그냥 죽어버렸어요. 커피고 뭐고 아무것도 안 나왔어요.'],
      ['Body', "I messaged her right away, and honestly, I expected her to block me. But surprisingly, she apologized. She said her husband must have broken it without telling her. She felt so bad that she refunded the full amount and even told me to keep the machine for parts.", '바로 메시지를 보냈는데, 솔직히 차단당할 줄 알았어요. 그런데 놀랍게도 사과하더라고요. 남편이 말도 없이 고장 낸 것 같다고요. 너무 미안해하면서 전액 환불해 주고, 머신은 부품용으로 가지라고까지 했어요.'],
      ['Conclusion', "So it ended well, but I learned my lesson. Now, whenever I buy something used, I always ask the seller to show me it works before I pay.", '결국 잘 끝났지만 교훈을 얻었어요. 이제 중고로 뭘 살 땐 돈 내기 전에 작동하는 걸 꼭 보여달라고 해요.']
    ],
    v: [['secondhand', '중고의'], ['turn out to be', '알고 보니 ~이다'], ['brand-new', '새것인'], ['jump at it', '(기회를) 덥석 잡다'], ['plug in', '전원을 꽂다'], ['block', '차단하다'], ['must have p.p.', '~했음이 틀림없다'], ['feel bad', '미안해하다'], ['refund the full amount', '전액 환불하다'], ['for parts', '부품용으로'], ['learn my lesson', '교훈을 얻다']]
  }]
},
{
  id: 'rp-travel', group: '롤플레이', icon: '🧳', title: '여행 예약 세트',
  desc: '여행사·호텔에 문의(11) → 항공편 취소 등 여행 문제(12) → 여행 계획이 틀어진 경험(13). 여행 서베이를 고르면 특히 자주 나와요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You are planning a trip and want to book a package tour. Call a travel agency and ask three or four questions about the tour.",
    qk: '상황극을 해주세요. 여행을 계획 중이고 패키지 투어를 예약하려 합니다. 여행사에 전화해 투어에 대해 3~4가지 질문하세요.',
    tip: '부모님 여행이라는 "이유"를 붙이면 질문이 자연스러워져요(일정 강도, 취소 규정). 대답을 받을 때마다 "Good to know" 같은 반응 넣기.',
    p: [
      ['Opening', "Hello, is this Happy Travel? Hi, I saw your ad for the five-day Vietnam package, and I'm thinking of booking it for my parents' anniversary. I just have a few questions.", '여보세요, 해피여행사죠? 안녕하세요, 5일짜리 베트남 패키지 광고를 봤는데, 부모님 결혼기념일 선물로 예약할까 해서요. 몇 가지만 여쭤볼게요.'],
      ['Q1', "First, what exactly is included in the price? Does it cover flights, hotels, and meals? Oh, everything except two dinners? Okay, that's good to know.", '먼저 가격에 정확히 뭐가 포함돼 있나요? 항공, 호텔, 식사까지 다 포함인가요? 아, 저녁 두 번 빼고 다요? 네, 알아두면 좋겠네요.'],
      ['Q2', "Second, my parents are in their sixties, so I'm a little worried about the schedule. Is there a lot of walking or are there early mornings? Mostly bus tours and free time in the afternoons? Perfect, that sounds manageable for them.", '두 번째로, 부모님이 60대셔서 일정이 좀 걱정돼요. 많이 걷거나 아침 일찍 일어나야 하나요? 주로 버스 투어고 오후엔 자유 시간이요? 완벽해요, 부모님이 충분히 하실 만하겠네요.'],
      ['Q3', "And what's your cancellation policy? My dad's health can be a little unpredictable. A full refund up to two weeks before departure? Great, that gives me some peace of mind.", '그리고 취소 규정은 어떻게 되나요? 아버지 건강이 좀 예측이 안 돼서요. 출발 2주 전까지 전액 환불이요? 좋네요, 마음이 좀 놓여요.'],
      ['Wrap-up', "Alright, that answers everything. Could you email me the full itinerary? I'll talk it over with my parents and get back to you tomorrow to book. Thanks a lot!", '네, 궁금한 건 다 해결됐어요. 전체 일정표를 이메일로 보내주시겠어요? 부모님이랑 상의해 보고 내일 다시 연락드려서 예약할게요. 정말 감사해요!']
    ],
    v: [['package (tour)', '패키지 여행'], ["I'm thinking of ~ing", '~할까 생각 중이다'], ['what exactly is included', '정확히 무엇이 포함되나요'], ['cover', '(비용을) 포함하다'], ["that's good to know", '알아두면 좋겠네요'], ['manageable', '감당할 만한'], ['cancellation policy', '취소 규정'], ['unpredictable', '예측할 수 없는'], ['departure', '출발'], ['peace of mind', '마음의 평화, 안심'], ['talk it over', '상의하다'], ['get back to you', '다시 연락드리다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. The day before your trip, you find out that your flight has been canceled. Call the travel agency, explain the situation, and suggest two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 여행 전날 항공편이 취소된 것을 알게 됐습니다. 여행사에 전화해 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '대안 1(다른 항공편) → 불가 → 대안 2(일정 연기) 수락. 불가 이유를 듣고 "That\'s out of everyone\'s hands"처럼 이해하는 반응이 성숙해 보여요.',
    p: [
      ['Opening', "Hi, this is Hwanjun again. I booked the Vietnam package for my parents, leaving tomorrow morning. But I just got a text from the airline saying our flight's been canceled because of a typhoon. My parents have already packed, and they're really disappointed, so I need to figure something out fast.", '안녕하세요, 환준입니다. 부모님 베트남 패키지 예약했던 사람인데, 내일 아침 출발이에요. 그런데 방금 항공사에서 태풍 때문에 비행기가 취소됐다는 문자를 받았어요. 부모님은 벌써 짐을 다 싸셨고 정말 실망하셔서, 빨리 방법을 찾아야 해요.'],
      ['Suggestion 1', "Is there any chance you could put us on another flight tomorrow, maybe with a different airline? Oh, all flights to Da Nang are canceled because of the storm? Hmm, I see. That's out of everyone's hands, I guess.", '혹시 내일 다른 항공사 비행기라도 태워주실 수 있을까요? 아, 태풍 때문에 다낭행은 전부 결항이라고요? 음, 알겠어요. 그건 누구도 어쩔 수 없는 거네요.'],
      ['Suggestion 2', "Then how about pushing the whole trip back a few days? If we could leave this Saturday instead, that would still work for my parents. Oh, you can move everything to Saturday with no extra charge? That would be amazing.", '그럼 여행 전체를 며칠 미루는 건 어떨까요? 대신 이번 토요일에 출발할 수 있으면 부모님도 괜찮으실 거예요. 아, 추가 요금 없이 전부 토요일로 옮겨주실 수 있다고요? 그럼 정말 좋죠.'],
      ['Wrap-up', "Okay, let's do that. Could you email me the new flight times and the hotel confirmation? I'll let my parents know right away. Thank you so much. You really saved the day.", '네, 그렇게 해주세요. 새 비행 시간이랑 호텔 확정 내역을 이메일로 보내주시겠어요? 바로 부모님께 알려드릴게요. 정말 감사해요. 덕분에 살았어요.']
    ],
    v: [['leave', '출발하다'], ['figure something out', '방법을 찾다'], ['is there any chance', '혹시 ~할 수 있을까요'], ['put us on', '(항공편에) 태워주다'], ["out of everyone's hands", '누구도 어쩔 수 없는'], ['push back', '미루다'], ['extra charge', '추가 요금'], ['confirmation', '예약 확인(서)'], ['let ~ know', '~에게 알리다'], ['save the day', '위기를 해결하다, 살려주다']]
  }, {
    t: 'RP13 경험', q: "That's the end of the situation. Have you ever had a problem with your travel plans, like a canceled flight or a missed train? Tell me what happened and how you handled it.",
    qk: '상황극이 끝났습니다. 항공편 취소나 기차를 놓치는 등 여행 계획에 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 대처했는지 말해주세요.',
    tip: '"완전히 내 잘못"이라고 솔직하게 시작하면 MP가 강해져요. 평소 느긋한 친구가 더 당황한 모습(타인)과 나의 침착함의 대조가 포인트.',
    p: [
      ['MP', "Yes, two years ago, I missed my flight home from Bangkok, and it was completely my fault.", '네, 2년 전에 방콕에서 귀국 비행기를 놓쳤는데, 완전히 제 잘못이었어요.'],
      ['Body', "It was the last day of my trip, and my flight was at 11 p.m. I thought I had tons of time, so I went for one last massage and dinner with my friend. But we totally underestimated the traffic. Bangkok traffic is insane in the evening. We were stuck in a taxi for almost two hours, and by the time we got to the airport, the check-in counter had closed. I just stood there staring at the screen, in total shock.", '여행 마지막 날이었고 비행기는 밤 11시였어요. 시간이 엄청 많은 줄 알고 친구랑 마지막으로 마사지 받고 저녁을 먹었어요. 그런데 교통 체증을 완전히 얕봤어요. 방콕 저녁 교통은 정말 미쳤거든요. 택시에 거의 두 시간 갇혀 있었고, 공항에 도착했을 땐 체크인 카운터가 닫혀 있었어요. 완전 충격받아서 화면만 멍하니 보고 서 있었어요.'],
      ['Body', "My friend, who's usually super laid-back, actually started panicking more than me, which weirdly made me calm down. I went to the airline counter, and luckily, they put me on the next morning's flight for a fee of about a hundred dollars. We spent the night at a cheap hotel near the airport.", '평소 엄청 느긋한 친구가 오히려 저보다 더 당황하기 시작했는데, 이상하게 그게 저를 진정시켰어요. 항공사 카운터에 갔더니 다행히 수수료 10만 원 정도에 다음 날 아침 비행기로 바꿔줬어요. 그날 밤은 공항 근처 싼 호텔에서 묵었어요.'],
      ['Conclusion', "I had to call my boss and tell him I'd be a day late, which was super embarrassing. Since then, I always leave for the airport at least four hours early. My friends make fun of me, but better safe than sorry.", '팀장님께 전화해서 하루 늦는다고 말해야 했는데, 정말 창피했어요. 그 후로는 항상 최소 네 시간 일찍 공항으로 출발해요. 친구들이 놀리지만, 조심해서 나쁠 건 없죠.']
    ],
    v: [['my fault', '내 잘못'], ['underestimate', '과소평가하다, 얕보다'], ['insane', '말도 안 되는, 미친'], ['stuck in', '~에 갇힌'], ['by the time', '~할 무렵에는'], ['in total shock', '완전 충격받은'], ['laid-back', '느긋한'], ['weirdly', '이상하게도'], ['for a fee', '수수료를 내고'], ['make fun of', '놀리다']]
  }]
},
{
  id: 'rp-friend', group: '롤플레이', icon: '📷', title: '친구 부탁 세트',
  desc: '친구에게 물건 빌리기(11) → 빌린 물건을 망가뜨림(12: 사과 + 수리/새 제품 제안) → 빌린 물건 관련 경험(13). 사과 표현이 핵심.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. Your friend just bought a new camera, and you want to borrow it for your trip. Call your friend and ask three or four questions about the camera.",
    qk: '상황극을 해주세요. 친구가 새 카메라를 샀고, 당신은 여행 때 빌리고 싶습니다. 친구에게 전화해 카메라에 대해 3~4가지 질문하세요.',
    tip: '친구와의 통화는 캐주얼한 말투(Hey, Do you have a sec?)로 톤을 바꿔야 자연스러워요. 부탁 → 고마움 → 질문 → 보답 약속 순서.',
    p: [
      ['Opening', "Hey, Sujin! It's me. Do you have a sec? So, I heard you got a new camera. I'm going to Jeju next weekend, and I was wondering if I could borrow it. I'll be super careful, I promise.", '수진아! 나야. 잠깐 시간 돼? 너 새 카메라 샀다며. 나 다음 주말에 제주도 가는데, 혹시 빌릴 수 있을까 해서. 진짜 조심해서 쓸게, 약속해.'],
      ['Q1', "Really? You're okay with that? Thank you so much! So first, is it hard to use? I've never used a professional camera before. Oh, it has an auto mode? Okay, good. That makes it easier.", '정말? 괜찮아? 진짜 고마워! 그럼 먼저, 쓰기 어려워? 나 전문가용 카메라는 한 번도 안 써봤거든. 아, 자동 모드가 있어? 오케이, 다행이다. 그럼 쉽겠네.'],
      ['Q2', "And what about the battery? How many pictures can I take on one charge? About five hundred? Okay, then I'll bring the charger just in case.", '그리고 배터리는? 한 번 충전하면 몇 장 찍을 수 있어? 500장 정도? 오케이, 그럼 혹시 모르니 충전기도 챙길게.'],
      ['Q3', "Oh, and is there anything I should be careful about? Like, is it waterproof? Not at all? Okay, then I'll definitely keep it away from the beach.", '아, 그리고 조심해야 할 거 있어? 예를 들어 방수 돼? 전혀 안 된다고? 알았어, 그럼 바닷가 근처엔 절대 안 가져갈게.'],
      ['Wrap-up', "Thanks again, you're the best. Can I swing by and pick it up Thursday after work? Great. I'll buy you dinner when I get back, and I'll show you all the pictures!", '다시 한번 고마워, 역시 너밖에 없다. 목요일 퇴근길에 잠깐 들러서 가져가도 돼? 좋아. 돌아와서 저녁 살게, 사진도 다 보여줄게!']
    ],
    v: [['Do you have a sec?', '잠깐 시간 돼?'], ['I was wondering if I could', '혹시 ~해도 될까 해서'], ['borrow', '빌리다'], ["you're okay with that?", '괜찮아?'], ['on one charge', '한 번 충전으로'], ['just in case', '혹시 모르니까'], ['waterproof', '방수의'], ['keep ~ away from', '~을 ...에서 멀리하다'], ['pick up', '가지러 가다'], ["you're the best", '역시 최고야']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. While you were on your trip, you dropped your friend's camera and broke it. Call your friend, explain what happened, and offer two or three solutions.",
    qk: '해결해야 할 문제가 있습니다. 여행 중 친구의 카메라를 떨어뜨려 망가뜨렸습니다. 친구에게 전화해 무슨 일이 있었는지 설명하고 2~3가지 해결책을 제시하세요.',
    tip: '진심 어린 사과 + 구체적 경위 + 책임지는 태도. 대안 1(수리)이 친구 사정(동생 결혼식) 때문에 안 되는 흐름이 자연스러운 상호작용을 보여줘요.',
    p: [
      ['Opening', "Hey, Sujin, it's me. Um, I have some really bad news, and I feel terrible about it. Yesterday, I was taking pictures on a rocky beach, and I slipped. The camera fell out of my hands and hit a rock. Now the lens won't open, and the screen is cracked. I'm so, so sorry.", '수진아, 나야. 음, 정말 안 좋은 소식이 있는데, 너무 미안해. 어제 바위 많은 해변에서 사진 찍다가 미끄러졌어. 카메라가 손에서 떨어져서 바위에 부딪혔어. 지금 렌즈가 안 열리고 화면도 깨졌어. 진짜, 진짜 미안해.'],
      ['Suggestion 1', "So I was thinking I could take it to the official service center and pay for the repair. Oh, you already called them, and they said parts for this model take two months? Oh no. And you need it for your sister's wedding next month. That's not going to work, then.", '그래서 공식 서비스센터에 맡기고 수리비는 내가 낼까 생각했어. 아, 벌써 전화해 봤는데 이 모델 부품이 두 달 걸린대? 이런. 다음 달 동생 결혼식 때 필요하잖아. 그럼 그건 안 되겠다.'],
      ['Suggestion 2', "Okay, then let me just buy you a brand-new one, the exact same model. I'll order it today so you'll have it before the wedding. No, no, I insist. It's totally my fault. Really? You'll let me? Thank you for understanding.", '그럼 그냥 내가 똑같은 모델로 새 걸 사줄게. 오늘 주문하면 결혼식 전에 받을 수 있을 거야. 아니야, 아니야, 꼭 그렇게 할게. 완전히 내 잘못이잖아. 정말? 그렇게 해도 돼? 이해해 줘서 고마워.'],
      ['Wrap-up', "I'll send you the order confirmation tonight. And I'm still buying you that dinner, okay? Again, I'm really sorry. I'll be way more careful next time, if there is a next time!", '오늘 밤에 주문 내역 보내줄게. 그리고 저녁은 그래도 살 거야, 알았지? 다시 한번 정말 미안해. 다음엔 훨씬 조심할게, 다음 기회가 있다면 말이야!']
    ],
    v: [['I feel terrible', '너무 미안하다(마음이 안 좋다)'], ['rocky', '바위가 많은'], ['slip', '미끄러지다'], ["won't open", '(아무리 해도) 안 열린다'], ['pay for the repair', '수리비를 내다'], ['parts', '부품'], ["that's not going to work", '그건 안 되겠다'], ['the exact same model', '똑같은 모델'], ['I insist', '꼭 그렇게 할게요'], ['order confirmation', '주문 확인 내역']]
  }, {
    t: 'RP13 경험', q: "That's the end of the situation. Have you ever damaged or lost something you borrowed from someone? Tell me what happened and how you handled it.",
    qk: '상황극이 끝났습니다. 누군가에게 빌린 물건을 망가뜨리거나 잃어버린 적이 있나요? 무슨 일이 있었고 어떻게 대처했는지 말해주세요.',
    tip: '몰래 고치려다(내적 갈등) → 들킴 → 아빠의 의외의 반응(타인의 감정). 자동차 서베이 과거경험과 같은 이야기라 하나만 외우면 돼요. "would have p.p." 가정법이 고급 문법 포인트.',
    p: [
      ['MP', "Yes. Last spring, I borrowed my dad's car for a camping trip and scratched it. And honestly, the way I handled it was even worse than the scratch.", '네. 지난봄에 캠핑 가려고 아빠 차를 빌렸다가 긁었어요. 솔직히 긁은 것보다 그다음에 제가 한 행동이 더 문제였어요.'],
      ['Body', "My dad loves that car. He washes it every Sunday, and he only agreed to lend it to me because I begged him. On the way home, I was backing into a spot in a really narrow underground parking lot, and I scraped the back bumper against a pillar. When I got out and saw the long white scratch, my stomach just dropped.", '아빠는 그 차를 정말 아끼세요. 매주 일요일 세차하시고, 제가 사정사정해서 겨우 빌려주신 거였어요. 돌아오는 길에 정말 좁은 지하주차장에서 후진 주차를 하다가 뒤 범퍼를 기둥에 긁었어요. 내려서 길게 난 하얀 스크래치를 봤을 때 심장이 쿵 내려앉았어요.'],
      ['Body', "Instead of telling him, I tried to get it fixed secretly. I found a repair shop that could do it overnight and told my dad I needed the car for one more day. I paid almost three hundred dollars out of my savings, and it looked perfect. But my dad walked around the car once, touched the bumper, and said, 'This paint is newer than the rest.' I had to confess everything. He sighed, then laughed, and said that if I'd told him right away, he would have helped me pay for it.", '아빠한테 말하는 대신 몰래 고치려고 했어요. 하룻밤 만에 고쳐 주는 정비소를 찾고, 아빠한테는 차가 하루 더 필요하다고 했죠. 모아둔 돈에서 40만 원 가까이 냈고, 감쪽같아 보였어요. 그런데 아빠가 차를 한 바퀴 돌더니 범퍼를 만져 보고 "여기 페인트가 다른 데보다 새거네" 하셨어요. 전부 털어놓을 수밖에 없었죠. 아빠는 한숨을 쉬시더니 웃으면서, 바로 말했으면 수리비를 같이 내 줬을 거라고 하셨어요.'],
      ['Conclusion', "Looking back, the lying cost me more than the scratch. My dad still lends me his car, but now he always reminds me, 'Watch out for pillars, and just tell me.'", '돌이켜보면 긁은 것보다 거짓말이 더 비쌌어요. 아빠는 아직도 차를 빌려주시지만, 이제 항상 "기둥 조심하고, 무슨 일 있으면 그냥 말해라"라고 하세요.'],
    ],
    v: [['lend', '빌려주다'], ['beg', '애원하다, 사정하다'], ['narrow', '좁은'], ['scrape A against B', 'A를 B에 긁다'], ['pillar', '기둥'], ['my stomach dropped', '심장이 쿵 내려앉았다'], ['get it fixed', '수리를 맡기다'], ['would have p.p.', '~했을 것이다'], ['sigh', '한숨 쉬다'], ['savings', '저축한 돈'], ['watch out for', '~을 조심하다']]
  }]
},
{
  id: 'rp-home', group: '롤플레이', icon: '🏠', title: '이사·집 구하기 세트',
  desc: '부동산에 집 문의(11) → 이사 날 문제(12: 일정·보관·비용 대안) → 이사하며 겪은 경험(13). 거주지 서베이를 고르면 자주 나와요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You are looking for a new place to live. Call a real estate agent and ask three or four questions about an apartment you are interested in.",
    qk: '상황극을 해주세요. 새로 살 집을 찾고 있습니다. 부동산에 전화해서 관심 있는 아파트에 대해 3~4가지 질문하세요.',
    tip: '이사 이유(아이들이 커서 더 넓은 집)를 Opening에 넣으면 질문마다 근거가 생겨요. 크기·방 → 학교 거리 → 소음·주차 → 입주 날짜 순.',
    p: [
      ['Opening', "Hi, is this Hanbit Real Estate? I saw your listing online for a four-bedroom apartment near Gangdong Station. My boys are getting bigger, and we need more space, so I have a few questions.", '안녕하세요, 한빛부동산이죠? 강동역 근처 방 네 개짜리 아파트 매물을 온라인에서 봤어요. 아이들이 커서 더 넓은 집이 필요해서 몇 가지 여쭤볼게요.'],
      ['Q1', "First, how big is it exactly, and how old is the building? Oh, it was built ten years ago? That's not bad. Has the kitchen been remodeled?", '먼저 정확히 몇 평이고 건물은 얼마나 됐나요? 10년 됐어요? 나쁘지 않네요. 주방은 리모델링이 됐나요?'],
      ['Q2', "Next, how far is it from the elementary school and the middle school? My older son starts middle school in two years, so I don't want him crossing any big roads. Both are within a ten-minute walk? Perfect.", '다음으로 초등학교랑 중학교까지 얼마나 걸리나요? 큰아이가 2년 뒤에 중학교에 가서, 큰길을 건너지 않았으면 해요. 둘 다 걸어서 10분 안이요? 완벽하네요.'],
      ['Q3', "And this is important to us. Which floor is it on, and do you know anything about noise from upstairs? Also, is there a parking space for each unit? We might finally buy a car.", '그리고 이게 저희한테 중요한데요. 몇 층이고, 윗집 소음에 대해 아시는 게 있나요? 그리고 세대당 주차 공간이 있나요? 드디어 차를 살 수도 있어서요.'],
      ['Wrap-up', "One last thing. When is the earliest we could move in? Our lease ends at the end of March. Great. Could I come and see it this Saturday morning with my wife? Thank you!", '마지막으로, 가장 빨리 입주할 수 있는 게 언제예요? 저희 계약이 3월 말에 끝나거든요. 좋아요. 이번 토요일 오전에 아내랑 보러 가도 될까요? 감사합니다!']
    ],
    v: [['real estate', '부동산 (중개소)'], ['listing', '매물 (목록)'], ['remodel', '리모델링하다'], ['within a ten-minute walk', '걸어서 10분 이내'], ['upstairs', '위층(의)'], ['parking space', '주차 공간'], ['unit', '(아파트) 세대'], ['move in', '입주하다'], ['lease', '임대 계약'], ['come and see', '보러 오다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. On the day before you move, the real estate agent calls and says the current tenants cannot move out for three more days. Call the agent back, explain your situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 이사 전날, 부동산에서 지금 세입자가 사흘 더 나갈 수 없다고 연락했습니다. 다시 전화해서 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '내 사정(이삿짐 트럭·기존 집 계약 종료)을 먼저 설명 → 대안1(일부만 먼저 들이기 → NO) → 대안2(이삿짐 보관 + 비용 부담 요청 → YES) → 부모님 댁 신세로 마무리.',
    p: [
      ['Opening', "Hi, it's Hwanjun Kim again. I'm afraid three days is a really big problem for us. The moving truck is coming tomorrow at eight, and the new tenants move into our old place in the afternoon. So we literally have nowhere to go.", '안녕하세요, 김환준입니다. 죄송하지만 사흘은 저희한테 정말 큰 문제예요. 내일 8시에 이삿짐 트럭이 오고, 오후엔 새 세입자가 저희 예전 집에 들어와요. 그러니까 말 그대로 갈 곳이 없어요.'],
      ['Suggestion 1', "Could the current tenants at least let us move some boxes into one empty room tomorrow? Oh, they don't want strangers' things in the house? I understand, but that's really not ideal.", '지금 세입자분들이 내일 적어도 빈방 하나에 상자 몇 개라도 넣게 해주실 수 있을까요? 아, 집에 남의 짐이 있는 걸 원치 않으신다고요? 이해는 하지만 정말 곤란하네요.'],
      ['Suggestion 2', "Then how about this? The moving company has a storage service. They can keep our things in their warehouse for three days and bring them over on Saturday. But since this delay isn't our fault, could the tenants or the landlord cover the storage fee? About three hundred thousand won? Okay, the landlord agreed? Thank you.", '그럼 이건 어떨까요? 이삿짐센터에 보관 서비스가 있어요. 사흘 동안 창고에 짐을 맡겼다가 토요일에 옮겨줄 수 있대요. 그런데 이 지연은 저희 잘못이 아니니까, 세입자분이나 집주인분이 보관료를 내주실 수 있을까요? 30만 원쯤이요. 집주인분이 동의하셨어요? 감사합니다.'],
      ['Wrap-up', "Great. My family can stay at my parents' place until then. Could you send me a text confirming the new date, just so we're all on the same page? Thanks for sorting this out.", '좋아요. 그때까지 가족은 부모님 댁에 있으면 돼요. 혹시 모르니 바뀐 날짜를 확인하는 문자를 보내주시겠어요? 해결해 주셔서 감사합니다.']
    ],
    v: [['tenant', '세입자'], ['nowhere to go', '갈 곳이 없는'], ['literally', '말 그대로'], ['at least', '적어도'], ['not ideal', '곤란한, 이상적이지 않은'], ['storage', '보관'], ['warehouse', '창고'], ['fault', '잘못, 책임'], ['landlord', '집주인'], ['cover', '(비용을) 부담하다'], ['be on the same page', '같은 내용을 알고 있다'], ['sort ~ out', '~을 해결하다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem when you moved? Tell me what happened and how you dealt with it.',
    qk: '상황극이 끝났습니다. 이사할 때 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 대처했나요?',
    tip: '배경(3년 전 지금 집으로 이사, 장마철) → 문제(비에 매트리스가 젖음) → 대처(이웃 할머니의 선풍기, 거실에서 다 같이 잠) → 의외의 좋은 결과. 이웃 돌발 답변의 옆집 할머니와 이어져요.',
    p: [
      ['MP', "Yes. When we moved into our current apartment three years ago, it rained so hard on moving day that our mattresses got soaked.", '네. 3년 전에 지금 아파트로 이사할 때, 이사 날 비가 너무 많이 와서 매트리스가 흠뻑 젖었어요.'],
      ['Body', "We'd booked the movers two months in advance, and of course it turned out to be the first day of the rainy season. The movers covered everything in plastic, but the elevator was being used by another family, so our mattresses had to wait outside for almost an hour. By the time they came up, they were heavy with water.", '이삿짐센터를 두 달 전에 예약했는데, 하필 그날이 장마 첫날이었어요. 기사님들이 전부 비닐로 싸주셨지만, 엘리베이터를 다른 집이 쓰고 있어서 매트리스가 거의 한 시간 동안 밖에서 기다려야 했어요. 올라왔을 땐 물을 먹어서 묵직했어요.'],
      ['Body', "There was no way we could sleep on them that night. Then the elderly lady next door saw us and brought over two electric fans. So we pointed the fans at the mattresses, laid out blankets on the living room floor, and all four of us slept there like we were camping. The boys thought it was the best night ever.", '그날 밤 그 위에서 잘 방법이 없었어요. 그런데 옆집 할머니가 저희를 보시고 선풍기 두 대를 가져다주셨어요. 그래서 매트리스에 선풍기를 틀어 놓고, 거실 바닥에 이불을 깔고 넷이서 캠핑하듯 잤어요. 아이들은 최고의 밤이라고 생각했어요.'],
      ['Conclusion', "The mattresses dried in three days, but the best part was meeting our neighbor that way. Since then, she's been like a grandmother to the boys. Now I always check the weather before booking movers, though.", '매트리스는 사흘 만에 말랐지만, 제일 좋았던 건 그렇게 이웃을 알게 된 거예요. 그 뒤로 할머니는 아이들한테 친할머니 같은 분이 됐어요. 그래도 이제는 이삿짐센터 예약 전에 꼭 날씨를 확인해요.']
    ],
    v: [['moving day', '이사 날'], ['soaked', '흠뻑 젖은'], ['movers', '이삿짐센터 직원들'], ['in advance', '미리'], ['turn out to be', '알고 보니 ~이다'], ['rainy season', '장마'], ['there was no way', '~할 방법이 없었다'], ['bring over', '가져다주다'], ['point A at B', 'A를 B 쪽으로 향하게 하다'], ['lay out', '펼치다, 깔다'], ['dry', '마르다']]
  }]
},
{
  id: 'rp-restaurant', group: '롤플레이', icon: '🍽️', title: '레스토랑 예약 세트',
  desc: '식당에 예약 문의(11) → 음식에 문제(12: 알레르기 재료, 정중한 항의와 대안) → 식당·배달 음식 관련 경험(13). 외식 돌발과 표현을 함께 써요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to have a special dinner at a restaurant. Call the restaurant and ask three or four questions to make a reservation.",
    qk: '상황극을 해주세요. 식당에서 특별한 저녁을 먹으려고 합니다. 식당에 전화해서 예약을 위해 3~4가지 질문하세요.',
    tip: '목적(아내 생일 서프라이즈)을 먼저 말해요. 룸·자리 → 아이 메뉴·알레르기 → 케이크·주차. 알레르기 질문이 12번 문제의 복선이 돼요.',
    p: [
      ['Opening', "Hi, is this Trattoria Olive? I'd like to make a reservation for this Friday at seven, for two adults and two kids. It's my wife's birthday, and I want to surprise her, so I have a few questions.", '안녕하세요, 트라토리아 올리브죠? 이번 금요일 7시에 어른 둘, 아이 둘로 예약하고 싶어요. 아내 생일이라 깜짝 파티를 하고 싶어서 몇 가지 여쭤볼게요.'],
      ['Q1', "First, do you have a private room or a quiet table by the window? My boys can get a little loud, so a private room would be better for everyone. You have one small room left? Great, I'll take it.", '먼저 룸이나 창가 쪽 조용한 자리가 있나요? 아이들이 좀 시끄러울 수 있어서 룸이 모두에게 나을 것 같아요. 작은 룸이 하나 남았어요? 좋아요, 그걸로 할게요.'],
      ['Q2', "Next, do you have a kids' menu? And this is important. My younger son is allergic to nuts. Can the kitchen make sure there are no nuts in his food? Okay, I'll remind the server too.", '다음으로 어린이 메뉴가 있나요? 그리고 이게 중요한데요. 작은아들이 견과류 알레르기가 있어요. 주방에서 아이 음식에 견과류가 안 들어가게 확실히 해주실 수 있을까요? 네, 서버분께도 다시 말씀드릴게요.'],
      ['Q3', "Also, would you mind if I brought my own birthday cake, or is there a fee for that? Oh, you can prepare one with a candle for free? That's so nice. And is there parking nearby?", '그리고 생일 케이크를 가져가도 괜찮을까요, 아니면 비용이 있나요? 아, 초 꽂은 케이크를 무료로 준비해 주신다고요? 정말 친절하시네요. 근처에 주차할 곳도 있나요?'],
      ['Wrap-up', "Perfect. Please put it under Hwanjun Kim. And if my wife calls for any reason, please don't mention the cake! Thank you so much.", '완벽해요. 김환준 이름으로 해주세요. 그리고 혹시 아내가 전화하더라도 케이크 얘기는 절대 하지 말아 주세요! 정말 감사합니다.']
    ],
    v: [['make a reservation', '예약하다'], ['private room', '룸, 별실'], ['by the window', '창가에'], ["kids' menu", '어린이 메뉴'], ['be allergic to', '~에 알레르기가 있다'], ['remind', '다시 알려주다, 상기시키다'], ['fee', '요금'], ['for free', '무료로'], ['nearby', '근처에'], ['mention', '언급하다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. At the restaurant, you notice that your son's pasta has nuts in it, even though you told them about his allergy. Explain the problem to the staff and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 식당에서 알레르기가 있다고 말했는데도 아들의 파스타에 견과류가 들어 있는 걸 발견했습니다. 직원에게 문제를 설명하고 2~3가지 대안을 제시하세요.',
    tip: '대면 + 안전 문제라 단호하지만 정중하게. 사실(예약 때 말함) → 대안1(새로 조리 → 시간 걸림, 아이가 배고픔) → 대안2(견과류 없는 다른 메뉴 바로 + 그릇·도구 따로) → 생일 분위기 지키며 마무리.',
    p: [
      ['Opening', "Excuse me, I'm sorry to bother you, but there's a serious problem. I told you about my son's nut allergy when I booked, and I reminded the server too. But there are pine nuts in his pasta. Luckily, I noticed before he took a bite.", '실례합니다, 번거롭게 해서 죄송한데 심각한 문제가 있어요. 예약할 때 아들 견과류 알레르기를 말씀드렸고 서버분께도 다시 말했어요. 그런데 아이 파스타에 잣이 들어 있어요. 다행히 먹기 전에 발견했어요.'],
      ['Suggestion 1', "Could the kitchen make a new one, completely from scratch, with a clean pan? Oh, it'll take about twenty minutes? Hmm, he's already starving, and everyone else is eating. That's a bit too long.", '주방에서 깨끗한 팬으로 처음부터 완전히 새로 만들어 주실 수 있을까요? 아, 20분쯤 걸린다고요? 음, 아이가 이미 배가 너무 고프고 다른 사람들은 다 먹고 있어서요. 좀 너무 길어요.'],
      ['Suggestion 2', "Then how about this? Is there anything that's ready quickly and definitely nut-free? The margherita pizza? Great. Could the chef double-check every ingredient and use a separate cutting board? That would make me feel a lot better.", '그럼 이건 어떨까요? 빨리 나오고 확실히 견과류가 없는 메뉴가 있을까요? 마르게리타 피자요? 좋아요. 셰프님이 재료를 하나하나 다시 확인하고 도마도 따로 써주실 수 있을까요? 그러면 훨씬 안심이 될 것 같아요.'],
      ['Wrap-up', "Thank you for apologizing and taking it seriously. I totally understand. Mistakes happen. Let's just keep the birthday mood going. We're still having that cake, right?", '사과해 주시고 진지하게 받아들여 주셔서 감사해요. 충분히 이해해요. 실수는 생길 수 있죠. 생일 분위기는 계속 이어가요. 케이크는 그대로 나오는 거죠?']
    ],
    v: [['bother', '귀찮게 하다'], ['pine nut', '잣'], ['take a bite', '한 입 먹다'], ['from scratch', '처음부터'], ['starving', '몹시 배고픈'], ['nut-free', '견과류가 없는'], ['double-check', '다시 확인하다'], ['ingredient', '재료'], ['separate', '별도의'], ['cutting board', '도마'], ['take ~ seriously', '~을 진지하게 여기다'], ['mistakes happen', '실수는 생기기 마련이다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem with food you ordered, at a restaurant or through delivery? Tell me what happened and how you handled it.',
    qk: '상황극이 끝났습니다. 식당이나 배달로 주문한 음식에 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 대처했나요?',
    tip: '배경(월드컵 경기 날 치킨 배달) → 문제(다른 집 주문, 떡볶이 10인분) → 대처(가게에 전화, 진짜 주인 찾아주기) → 훈훈한 결말. 실수한 사람을 탓하지 않는 태도가 좋아요.',
    p: [
      ['MP', "Yes. Last year, during a big soccer match, the delivery we got wasn't ours at all. It was enough food for a whole team.", '네. 작년에 큰 축구 경기가 있던 날, 받은 배달 음식이 전혀 우리 게 아니었어요. 한 팀이 먹을 만큼의 양이었어요.'],
      ['Body', "We'd ordered one fried chicken for the four of us to eat during the game. But when I opened the door, the delivery guy handed me three huge bags: two chickens, ten servings of tteokbokki, and a lot of soda. Before I could say anything, he ran to the elevator. It was a big game night, so he was clearly in a hurry.", '경기 보면서 넷이 먹으려고 치킨 한 마리를 시켰어요. 그런데 문을 열었더니 배달 기사님이 커다란 봉지 세 개를 건네줬어요. 치킨 두 마리, 떡볶이 10인분, 탄산음료가 잔뜩이었어요. 제가 말하기도 전에 엘리베이터로 뛰어가셨어요. 큰 경기 날이라 확실히 바쁘셨던 거죠.'],
      ['Body', "I checked the receipt, and it was for unit 1102, the floor below us, with the same last number. So I called the restaurant and explained. While they sent our chicken, my sons and I carried the bags downstairs. The family there had a bunch of friends over, and they were wondering where their food was.", '영수증을 보니 우리 바로 아래층, 끝 번호가 같은 1102호 주문이었어요. 그래서 가게에 전화해서 설명했어요. 가게가 우리 치킨을 보내는 동안 아들들이랑 봉지를 들고 아래층에 내려갔어요. 그 집엔 친구들이 잔뜩 와 있었는데, 음식이 어디 갔나 궁금해하고 있었어요.'],
      ['Conclusion', "They were so thankful that they gave the boys a whole box of tteokbokki. Our chicken came twenty minutes late, but nobody minded. Sometimes a mistake turns out better than the original plan.", '그분들이 너무 고마워하면서 아이들한테 떡볶이를 한 통 통째로 줬어요. 우리 치킨은 20분 늦게 왔지만 아무도 신경 안 썼어요. 가끔은 실수가 원래 계획보다 나은 결과가 되기도 해요.']
    ],
    v: [['soccer match', '축구 경기'], ['hand', '건네주다'], ['serving', '1인분'], ['before I could', '내가 ~하기도 전에'], ['clearly', '분명히'], ['in a hurry', '서두르는'], ['receipt', '영수증'], ['have ~ over', '~을 집에 초대하다'], ['thankful', '고마워하는'], ['mind', '신경 쓰다, 꺼리다'], ['turn out better', '더 좋게 되다']]
  }]
},
{
  id: 'rp-phone', group: '롤플레이', icon: '📱', title: '휴대폰 개통 세트',
  desc: '대리점에서 휴대폰·요금제 문의(11) → 요금이 잘못 청구됨(12: 환불·요금제 변경 대안) → 요금·청구 문제 경험(13). 기술·휴대폰 돌발과 연결돼요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to buy a new phone. Go to a phone store and ask the salesperson three or four questions about the phone and the plans.",
    qk: '상황극을 해주세요. 새 휴대폰을 사려고 합니다. 휴대폰 매장에 가서 직원에게 휴대폰과 요금제에 대해 3~4가지 질문하세요.',
    tip: '누구를 위한 폰인지(큰아들의 첫 폰)를 밝히면 질문이 자연스러워요. 내구성·케이스 → 자녀 보호 기능 → 요금제·데이터 제한 → 위치 공유. 보안 담당 아빠다운 질문이 개성이에요.',
    p: [
      ['Opening', "Hi there. I'm looking for a phone for my son. He's eleven, and it's going to be his first phone, so he's very excited, and I'm a little nervous. Can I ask you a few questions?", '안녕하세요. 아들 휴대폰을 보러 왔어요. 열한 살인데 첫 휴대폰이라 아이는 엄청 신났고 저는 좀 긴장돼요. 몇 가지 여쭤봐도 될까요?'],
      ['Q1', "First, which model is the most durable? To be honest, he drops everything. Does this one come with a case and a screen protector? It does? Great, that's a must.", '먼저 어떤 모델이 제일 튼튼한가요? 솔직히 아이가 뭐든 떨어뜨려요. 이건 케이스랑 보호 필름이 같이 오나요? 같이 온다고요? 좋아요, 그건 필수거든요.'],
      ['Q2', "Next, what kind of parental controls does it have? I'd like to limit his screen time and block certain apps. Can I manage all of that from my own phone? Okay, that's exactly what I need.", '다음으로 자녀 보호 기능은 어떤 게 있나요? 사용 시간을 제한하고 특정 앱을 막고 싶어요. 그걸 전부 제 휴대폰으로 관리할 수 있나요? 네, 딱 제가 원하던 거예요.'],
      ['Q3', "And what plans do you have for kids? I want a cheap one with a data limit, so he can't watch videos all day. Fifteen thousand won a month? That sounds reasonable. Does it include location sharing?", '그리고 아이들용 요금제는 뭐가 있나요? 하루 종일 영상을 못 보게 데이터 제한이 있는 싼 요금제를 원해요. 한 달에 만 오천 원이요? 적당하네요. 위치 공유도 포함되나요?'],
      ['Wrap-up', "Perfect. One last thing. Please don't add any extra services I didn't ask for. Just the basic plan. Okay, let's go with that one. He's going to be thrilled.", '완벽해요. 마지막으로, 제가 요청하지 않은 부가서비스는 넣지 말아 주세요. 기본 요금제만요. 좋아요, 그걸로 할게요. 아이가 엄청 좋아하겠네요.']
    ],
    v: [['durable', '튼튼한, 내구성 있는'], ['come with', '~이 딸려 오다'], ['screen protector', '화면 보호 필름'], ['a must', '필수'], ['parental controls', '자녀 보호 기능'], ['limit', '제한하다'], ['screen time', '화면 사용 시간'], ['data limit', '데이터 제한'], ['reasonable', '적당한, 합리적인'], ['location sharing', '위치 공유'], ['go with', '~으로 정하다'], ['thrilled', '매우 기쁜']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. When you get the first bill, you see that you were charged for extra services that you did not sign up for. Call the store, explain the situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 첫 청구서를 받았는데 가입하지 않은 부가서비스 요금이 청구됐습니다. 매장에 전화해서 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '전화 상황. 근거(매장에서 부가서비스 넣지 말라고 분명히 말함) → 대안1(즉시 해지 + 전액 환불 → 이번 달은 어렵다) → 대안2(다음 달 요금에서 차감 + 서면 확인 → YES).',
    p: [
      ['Opening', "Hi, this is Hwanjun Kim. I bought a phone for my son at your store last month, and I just got the first bill. There are two extra services on it, a video streaming service and phone insurance, and we never signed up for either of them. In fact, I specifically asked for no extra services.", '안녕하세요, 김환준입니다. 지난달 매장에서 아들 휴대폰을 샀는데 방금 첫 청구서를 받았어요. 영상 스트리밍 서비스랑 휴대폰 보험, 부가서비스가 두 개 들어 있는데 저희는 둘 다 가입한 적이 없어요. 오히려 부가서비스는 넣지 말아 달라고 분명히 말씀드렸고요.'],
      ['Suggestion 1', "So first, could you cancel both services right away and refund the full amount? It's about twelve thousand won. Oh, you can cancel them, but this month's bill has already been processed? Hmm, I see.", '그래서 우선 두 서비스를 바로 해지하고 전액 환불해 주실 수 있을까요? 만 이천 원 정도예요. 아, 해지는 되는데 이번 달 청구는 이미 처리됐다고요? 음, 알겠습니다.'],
      ['Suggestion 2', "Then how about taking the amount off next month's bill instead? That works for me, as long as it actually happens. Could you also send me a text confirming that both services are canceled and that the credit will be applied?", '그럼 대신 다음 달 요금에서 그 금액을 빼주시는 건 어때요? 실제로 처리만 된다면 저는 괜찮아요. 두 서비스가 해지됐고 금액이 차감될 거라는 확인 문자도 보내주실 수 있을까요?'],
      ['Wrap-up', "Thank you for fixing it so quickly. I'll check next month's bill, just to be sure. And maybe remind your staff about it, because I'm guessing I'm not the only one.", '빨리 처리해 주셔서 감사해요. 확실히 하려고 다음 달 청구서를 확인해 볼게요. 그리고 아마 저만 그런 게 아닐 것 같으니 직원분들께도 한번 말씀해 주세요.']
    ],
    v: [['bill', '청구서'], ['extra service', '부가서비스'], ['sign up for', '~에 가입하다'], ['specifically', '분명히, 특별히'], ['cancel', '해지하다, 취소하다'], ['refund', '환불하다'], ['the full amount', '전액'], ['process', '처리하다'], ['take A off B', 'B에서 A를 빼다'], ['as long as', '~하기만 하면'], ['credit', '차감액, 크레디트'], ['apply', '적용하다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem with a bill or been charged more than you expected? Tell me what happened and how you handled it.',
    qk: '상황극이 끝났습니다. 청구서 문제가 있었거나 예상보다 많은 요금이 나온 적이 있나요? 무슨 일이 있었고 어떻게 대처했나요?',
    tip: '배경(신입 시절 첫 해외 출장) → 문제(데이터 로밍 요금 폭탄, 100만 원) → 대처(통신사에 사정 설명, 회사 규정 확인) → 교훈(지금은 출장 루틴의 첫 단계). 출장 서베이와 이어져요.',
    p: [
      ['MP', "Yes. On my very first business trip, about fifteen years ago, I came home to a phone bill of almost one million won.", '네. 15년 전쯤 첫 해외 출장에서 돌아왔더니 휴대폰 요금이 거의 100만 원 나와 있었어요.'],
      ['Body', "I was a junior employee, and I went to the big medical trade fair in Düsseldorf with my team. I didn't know anything about roaming. I used my phone just like I did in Korea. I checked maps, watched videos at the hotel, and sent photos to my family every day. Nobody had told me that data abroad cost an arm and a leg back then.", '신입 때 팀이랑 뒤셀도르프 의료기기 박람회에 갔어요. 로밍에 대해 아무것도 몰랐어요. 한국에서처럼 휴대폰을 썼죠. 지도 보고, 호텔에서 영상 보고, 매일 가족한테 사진을 보냈어요. 그땐 해외 데이터가 엄청 비싸다는 걸 아무도 말해주지 않았어요.'],
      ['Body', "When the bill came, I seriously thought it was a mistake. My heart dropped when I realized it wasn't. So I called the phone company and explained that I was a first-time traveler and hadn't been warned. The agent was kind. She applied a daily roaming cap after the fact and reduced the bill to about two hundred thousand won.", '청구서가 왔을 때 진짜 잘못 나온 줄 알았어요. 아니라는 걸 깨닫고 심장이 쿵 내려앉았죠. 그래서 통신사에 전화해서 처음 해외에 나간 거고 아무 안내도 못 받았다고 설명했어요. 상담원분이 친절하셨어요. 나중에라도 일일 로밍 요금 상한을 적용해서 20만 원 정도로 줄여주셨어요.'],
      ['Conclusion', "It was still painful for a new employee, but I learned my lesson. Now, setting up roaming is the very first step of my business trip routine, and I explain it to every new person on my team.", '신입한텐 그래도 아픈 돈이었지만 교훈을 얻었어요. 지금은 로밍 설정이 제 출장 루틴의 첫 단계고, 팀에 새로 온 사람마다 꼭 설명해 줘요.']
    ],
    v: [['phone bill', '휴대폰 요금 청구서'], ['junior employee', '신입·하급 직원'], ['trade fair', '박람회, 전시회'], ['roaming', '로밍'], ['abroad', '해외에서'], ['my heart dropped', '심장이 쿵 내려앉았다'], ['warn', '경고하다, 미리 알리다'], ['cap', '상한'], ['after the fact', '사후에, 일이 끝난 뒤에'], ['reduce', '줄이다'], ["learn one's lesson", '교훈을 얻다']]
  }]
},
{
  id: 'rp-bank', group: '롤플레이', icon: '🏦', title: '은행·환전 세트',
  desc: '은행에 환전·여행 카드 문의(11) → 여행 중 카드 분실(12: 정지·재발급·송금 대안) → 물건을 잃어버린 경험(13). 은행 돌발, 해외여행 서베이와 연결돼요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You are going on a trip abroad and need to exchange money. Go to a bank and ask three or four questions about exchanging money and using your card overseas.",
    qk: '상황극을 해주세요. 해외여행을 가서 환전이 필요합니다. 은행에 가서 환전과 해외 카드 사용에 대해 3~4가지 질문하세요.',
    tip: '여행 정보(다음 달 가족 일본 여행)부터. 환율·수수료 → 현금은 얼마나 → 해외 결제 카드 → 분실 시 대처. 마지막 질문이 12번 문제의 복선이에요.',
    p: [
      ['Opening', "Hello. My family is going to Osaka next month for five days, and I'd like to exchange some money. I also have a few questions about using my card in Japan.", '안녕하세요. 다음 달에 가족이 5일 동안 오사카에 가는데 환전을 좀 하고 싶어요. 일본에서 카드 쓰는 것도 몇 가지 여쭤볼게요.'],
      ['Q1', "First, what's today's exchange rate for yen, and is there a fee? Oh, I can get a discount on the fee if I exchange through your app first and pick it up here? That's good to know.", '먼저 오늘 엔화 환율이 얼마고 수수료가 있나요? 아, 앱으로 먼저 환전 신청하고 여기서 찾으면 수수료 할인이 된다고요? 좋은 정보네요.'],
      ['Q2', "Next, how much cash do people usually take to Japan these days? I've heard a lot of small shops still only take cash. About fifty thousand yen for a family of four? Okay, that sounds about right.", '다음으로 요즘 일본엔 현금을 보통 얼마나 가져가나요? 작은 가게들은 아직 현금만 받는 데가 많다고 들었어요. 4인 가족이면 5만 엔 정도요? 네, 그 정도면 적당하겠네요.'],
      ['Q3', "And what about cards? Do you have a travel card with no foreign transaction fees? And if I lose my card while I'm there, what should I do? Is there a 24-hour number I can call?", '그리고 카드는요? 해외 결제 수수료가 없는 여행 카드가 있나요? 그리고 거기서 카드를 잃어버리면 어떻게 해야 하나요? 24시간 전화할 수 있는 번호가 있나요?'],
      ['Wrap-up', "Great. Then I'll sign up for the travel card today and exchange fifty thousand yen through the app. Could you write the emergency number on this card for me? Thank you so much.", '좋아요. 그럼 오늘 여행 카드를 신청하고 앱으로 5만 엔을 환전할게요. 긴급 번호를 이 카드에 좀 적어주시겠어요? 정말 감사합니다.']
    ],
    v: [['exchange money', '환전하다'], ['exchange rate', '환율'], ['fee', '수수료'], ['pick ~ up', '~을 찾아가다'], ['good to know', '알아두면 좋은'], ['take cash', '현금을 받다'], ['about right', '대략 맞는, 적당한'], ['foreign transaction fee', '해외 결제 수수료'], ['24-hour', '24시간 운영하는'], ['sign up for', '~을 신청하다'], ['emergency number', '긴급 연락처']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. While you are on your trip, you realize that your wallet with your bank card is missing. Call the bank, explain the situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 여행 중에 은행 카드가 든 지갑이 없어진 걸 알았습니다. 은행에 전화해서 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '긴급 전화. 상황(어제 저녁 이후 지갑 없음) → 즉시 정지 요청 → 대안1(현지로 새 카드 배송 → 일주일 걸림 NO) → 대안2(아내 카드 한도 상향 + 내 계좌에서 이체 → YES). 침착한 톤이 점수를 올려요.',
    p: [
      ['Opening', "Hello, I'm calling from Osaka. I think my wallet was stolen, or maybe I lost it on the subway. My bank card was in it, so first, could you block the card right away? My name is Hwanjun Kim. Okay, it's blocked? Thank you. Has anyone used it since yesterday evening? No? What a relief.", '여보세요, 오사카에서 전화드려요. 지갑을 도둑맞았거나 지하철에서 잃어버린 것 같아요. 은행 카드가 그 안에 있어서, 먼저 카드를 바로 정지해 주시겠어요? 김환준입니다. 정지됐어요? 감사합니다. 어제 저녁 이후로 누가 쓴 내역이 있나요? 없어요? 정말 다행이네요.'],
      ['Suggestion 1', "Now, we still have three days left here, and most of our cash was in that wallet. Could you send a new card to my hotel in Japan? Oh, it would take about a week? That's no good. We'll be back home by then.", '이제 여기서 사흘이 더 남았는데 현금 대부분이 그 지갑에 있었어요. 일본에 있는 호텔로 새 카드를 보내주실 수 있나요? 아, 일주일 정도 걸린다고요? 그건 안 되겠네요. 그때면 이미 집에 와 있을 거예요.'],
      ['Suggestion 2', "Then how about this? My wife has a card from your bank too, and it's with her. Could you raise her card's overseas spending limit for this week? And could I transfer money from my account to hers through the app, even though my card is blocked? I can? Perfect, that solves everything.", '그럼 이건 어떨까요? 아내도 이 은행 카드가 있고 지금 아내가 갖고 있어요. 이번 주만 아내 카드의 해외 사용 한도를 올려주실 수 있을까요? 그리고 제 카드는 정지됐지만 앱으로 제 계좌에서 아내 계좌로 이체할 수 있나요? 된다고요? 완벽해요, 다 해결됐네요.'],
      ['Wrap-up', "Thank you for being so calm and helpful. Please send the new card to my home address in Seoul. I'll pick it up when we're back. And I'll file a police report here, just in case.", '침착하게 도와주셔서 감사해요. 새 카드는 서울 집 주소로 보내주세요. 돌아가서 받을게요. 그리고 혹시 모르니 여기서 경찰에 분실 신고도 할게요.']
    ],
    v: [['block', '정지하다, 막다'], ['what a relief', '정말 다행이다'], ['have ~ left', '~이 남아 있다'], ["that's no good", '그건 안 되겠다'], ['by then', '그때쯤이면'], ['raise', '올리다'], ['spending limit', '사용 한도'], ['transfer', '이체하다'], ['account', '계좌'], ['solve', '해결하다'], ['file a police report', '경찰에 신고하다'], ['just in case', '혹시 모르니까']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever lost something important? Tell me what happened and how you got it back, or what you did.',
    qk: '상황극이 끝났습니다. 중요한 물건을 잃어버린 적이 있나요? 무슨 일이 있었고, 어떻게 되찾았는지 또는 어떻게 했는지 말해주세요.',
    tip: '배경(회식 후 택시) → 문제(지갑 분실, 신분증·카드·아들 사진) → 대처(카드 정지, 영수증의 택시 번호) → 반전(기사님이 집 앞까지). 아들들 사진이라는 감정 포인트를 넣어요.',
    p: [
      ['MP', "Yes. About two years ago, I left my wallet in a taxi after a late company dinner, and I got it back in a way I never expected.", '네. 2년 전쯤 늦은 회식 후에 택시에 지갑을 두고 내렸는데, 전혀 예상 못 한 방식으로 되찾았어요.'],
      ['Body', "I was tired and paid with my phone, so I didn't notice anything until the next morning. My ID, all my cards, and a small photo of my boys when they were babies were in it. The cards I could replace, but that photo was the only copy I had in my wallet, and it really upset me.", '피곤해서 휴대폰으로 결제했기 때문에 다음 날 아침까지 아무것도 몰랐어요. 신분증, 카드 전부, 그리고 아들들 아기 때 작은 사진이 들어 있었어요. 카드는 재발급하면 되지만, 그 사진은 지갑에 넣어 다니던 유일한 거라 정말 속상했어요.'],
      ['Body', "First, I blocked all my cards through the apps. Then I checked my payment history and found the taxi company's number on the digital receipt. I called them, and an hour later, the driver called me back. He'd found the wallet under the seat. He said he lived near my neighborhood and offered to drop it off after his shift.", '먼저 앱으로 카드를 다 정지했어요. 그다음 결제 내역을 확인해서 전자 영수증에서 택시 회사 번호를 찾았어요. 전화했더니 한 시간 뒤에 기사님이 다시 전화를 주셨어요. 좌석 밑에서 지갑을 찾으셨대요. 저희 동네 근처에 사신다며 근무 끝나고 가져다주겠다고 하셨어요.'],
      ['Conclusion', "That evening, he brought it right to my door, with everything still in it. I tried to give him money, but he refused, so my sons gave him a thank-you card they drew. I still think about that driver whenever I take a taxi.", '그날 저녁 기사님이 모든 게 그대로 든 지갑을 집 앞까지 가져다주셨어요. 사례하려 했지만 거절하셔서 아들들이 직접 그린 감사 카드를 드렸어요. 지금도 택시를 탈 때마다 그 기사님 생각이 나요.']
    ],
    v: [['company dinner', '회식'], ['get ~ back', '~을 되찾다'], ['notice', '알아차리다'], ['ID', '신분증'], ['replace', '재발급하다, 교체하다'], ['upset', '속상하게 하다'], ['payment history', '결제 내역'], ['call ~ back', '~에게 다시 전화하다'], ['drop ~ off', '~을 갖다 주다'], ['shift', '근무 시간'], ['refuse', '거절하다']]
  }]
},
{
  id: 'rp-delivery', group: '롤플레이', icon: '📦', title: '택배 보내기 세트',
  desc: '우체국에 해외 택배 문의(11) → 받은 사람이 파손됐다고 연락(12: 보상·재발송 대안) → 배송 관련 경험(13). 택배·우체국 돌발과 소재를 공유해요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to send a package to someone in another country. Call the post office and ask three or four questions about sending it.",
    qk: '상황극을 해주세요. 다른 나라에 있는 사람에게 소포를 보내려고 합니다. 우체국에 전화해서 발송에 대해 3~4가지 질문하세요.',
    tip: '누구에게 무엇을(캐나다 처이모께 명절 선물) 먼저. 음식 발송 가능 여부 → 배송 기간·요금 → 추적·보험. 보험 질문이 12번 파손 문제의 복선이에요.',
    p: [
      ['Opening', "Hello, I'd like to send a package to Canada. My wife's aunt lives in Toronto, and we want to send her a Chuseok gift. Could I ask a few questions first?", '안녕하세요, 캐나다로 소포를 보내려고 해요. 아내 이모님이 토론토에 사시는데 추석 선물을 보내드리려고요. 먼저 몇 가지 여쭤봐도 될까요?'],
      ['Q1', "First, can I send Korean food? It's some dried seaweed, a jar of homemade red pepper paste, and some ginseng tea. Oh, the paste needs to be sealed and in its original container? Okay, I'll make sure it is.", '먼저 한국 음식을 보낼 수 있나요? 김이랑 집에서 담근 고추장 한 병, 인삼차예요. 아, 고추장은 밀봉해서 원래 용기에 담아야 한다고요? 네, 꼭 그렇게 할게요.'],
      ['Q2', "Next, how long does it take, and how much does it cost? It's about five kilograms. Express mail takes about a week and costs around a hundred thousand won? That's a bit pricey, but it's worth it to get there before the holiday.", '다음으로 얼마나 걸리고 얼마인가요? 5kg 정도예요. EMS로 일주일쯤 걸리고 10만 원 정도라고요? 좀 비싸지만 명절 전에 도착하려면 그만한 가치가 있죠.'],
      ['Q3', "And can I track the package online? Also, since there's a glass jar inside, do you offer insurance in case something breaks? It's only a few thousand won extra? Then I'll definitely add it.", '그리고 온라인으로 배송 조회가 되나요? 또 안에 유리병이 있어서 그런데, 뭔가 깨질 경우를 위한 보험이 있나요? 몇천 원만 더 내면 된다고요? 그럼 꼭 추가할게요.'],
      ['Wrap-up', "Great, thank you. I'll bring it in tomorrow morning. Do you have boxes there, or should I bring my own? You sell them there? Perfect. See you tomorrow.", '좋아요, 감사합니다. 내일 아침에 가져갈게요. 거기 상자가 있나요, 아니면 제가 가져가야 하나요? 우체국에서 판다고요? 완벽해요. 내일 뵐게요.']
    ],
    v: [['package', '소포, 택배'], ['dried seaweed', '김'], ['jar', '병, 단지'], ['homemade', '집에서 만든'], ['sealed', '밀봉된'], ['container', '용기'], ['express mail', '특급 우편, EMS'], ['pricey', '비싼'], ['worth it', '그만한 가치가 있는'], ['track', '추적하다, 조회하다'], ['insurance', '보험']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. A week later, the person who received your package calls and says that the box was damaged and something inside was broken. Call the post office, explain the problem, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 일주일 뒤, 소포를 받은 분이 상자가 찌그러지고 안에 든 게 깨졌다고 연락했습니다. 우체국에 전화해서 문제를 설명하고 2~3가지 대안을 제시하세요.',
    tip: '증거(이모님이 보낸 사진, 보험 가입 영수증) → 대안1(같은 물건 재발송 무료 → 규정상 불가) → 대안2(보험 보상 청구 + 절차 안내 → YES). 이미 보험을 든 게 협상 카드예요.',
    p: [
      ['Opening', "Hello, I sent a package to Toronto last week, and the receiver just called me. The box arrived crushed on one side, and the jar of red pepper paste inside was broken. It got all over the other gifts too. She sent me photos, so I can show you.", '안녕하세요, 지난주에 토론토로 소포를 보냈는데 받는 분이 방금 전화하셨어요. 상자 한쪽이 찌그러진 채로 도착했고 안에 든 고추장 병이 깨졌대요. 다른 선물에도 다 묻었고요. 사진을 보내주셔서 보여드릴 수 있어요.'],
      ['Suggestion 1', "I packed it really carefully with bubble wrap, and your staff checked it. So could you resend the same items for free? Oh, you can't resend items that we bought ourselves? Hmm, I see.", '뽁뽁이로 정말 꼼꼼하게 포장했고 직원분도 확인하셨어요. 그러니 같은 물건을 무료로 다시 보내주실 수 있을까요? 아, 저희가 직접 산 물건은 재발송이 안 된다고요? 음, 알겠습니다.'],
      ['Suggestion 2', "Then what about the insurance? I paid for it when I sent the package. I have the receipt right here. Could I file a claim for the broken items and the shipping cost? You'll need the photos and the receipt? No problem. I'll email them today.", '그럼 보험은요? 소포 보낼 때 보험료를 냈어요. 영수증이 여기 있어요. 깨진 물건이랑 배송비에 대해 보상 청구를 할 수 있을까요? 사진이랑 영수증이 필요하다고요? 문제없어요. 오늘 이메일로 보낼게요.'],
      ['Wrap-up', "Thank you. How long does the claim usually take? About two weeks? That's fine. In the meantime, I'll send her a new jar, and this time I'm wrapping it like a bomb.", '감사합니다. 보상 처리는 보통 얼마나 걸리나요? 2주 정도요? 괜찮아요. 그동안 새 고추장을 다시 보내드릴 건데, 이번엔 폭탄 싸듯이 포장할 거예요.']
    ],
    v: [['receiver', '받는 사람'], ['crushed', '찌그러진'], ['get all over', '~에 온통 묻다'], ['pack', '포장하다'], ['bubble wrap', '뽁뽁이, 에어캡'], ['resend', '다시 보내다'], ['file a claim', '보상을 청구하다'], ['shipping cost', '배송비'], ['in the meantime', '그동안'], ['wrap', '싸다, 포장하다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem with something you sent or received? Tell me what happened and how it was resolved.',
    qk: '상황극이 끝났습니다. 보내거나 받은 물건에 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 해결됐나요?',
    tip: '배경(큰아들 생일 선물 레고) → 문제(태풍으로 배송 지연, 생일날 빈손) → 대처(직접 그린 쿠폰으로 임시 선물) → 결말(이틀 뒤 도착, 쿠폰이 더 인기). 아빠다운 재치가 포인트예요.',
    p: [
      ['MP', "Yes. Last year, my older son's birthday present got stuck because of a typhoon, and I had to come up with a plan B the night before his birthday.", '네. 작년에 큰아들 생일 선물이 태풍 때문에 묶여서, 생일 전날 밤에 플랜 B를 짜야 했어요.'],
      ['Body', "He'd been asking for a big Lego space station for months, so I ordered it online ten days early, to be safe. But a typhoon hit the south coast, and the delivery center was closed for days. The tracking page just said, Delayed, for a week. The night before his birthday, I realized it wasn't going to make it.", '아이가 몇 달 동안 큰 레고 우주정거장을 사달라고 해서, 안전하게 열흘 일찍 온라인으로 주문했어요. 그런데 남해안에 태풍이 와서 물류센터가 며칠 동안 문을 닫았어요. 배송 조회 페이지엔 일주일 내내 지연이라고만 떠 있었어요. 생일 전날 밤에 못 오겠구나 깨달았죠.'],
      ['Body', "So I took a piece of paper and made a coupon. I drew a rocket on it and wrote, This coupon can be exchanged for one space station, coming soon. I also added, Bonus: Dad builds it with you. In the morning, I gave it to him with a cake and explained what happened.", '그래서 종이를 한 장 꺼내 쿠폰을 만들었어요. 로켓을 그리고 이 쿠폰은 우주정거장 하나와 교환할 수 있음, 곧 도착이라고 썼어요. 보너스: 아빠가 같이 조립해 줌도 덧붙였고요. 아침에 케이크랑 같이 주면서 어떻게 된 건지 설명했어요.'],
      ['Conclusion', "The Lego arrived two days later, and we built it together all weekend. Funny thing is, he kept the coupon. It's still pinned on the wall above his desk.", '레고는 이틀 뒤에 왔고, 주말 내내 같이 조립했어요. 웃긴 건 아이가 그 쿠폰을 버리지 않았다는 거예요. 아직도 책상 위 벽에 꽂혀 있어요.']
    ],
    v: [['get stuck', '묶이다, 꼼짝 못 하다'], ['typhoon', '태풍'], ['come up with', '생각해 내다'], ['plan B', '대안, 차선책'], ['to be safe', '안전하게, 만약을 위해'], ['delivery center', '물류센터'], ['delayed', '지연된'], ['make it', '제시간에 도착하다'], ['be exchanged for', '~와 교환되다'], ['coming soon', '곧 도착'], ['pin', '(핀으로) 꽂다']]
  }]
},
{
  id: 'rp-movie', group: '롤플레이', icon: '🎬', title: '영화 예매 세트',
  desc: '극장에 표 문의(11) → 날짜를 잘못 예매(12: 교환·다른 상영관·환불 대안) → 예약 실수 경험(13). 영화 서베이를 골랐다면 꼭 준비하세요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to see a movie with your family this weekend. Call the movie theater and ask three or four questions about the movie and tickets.",
    qk: '상황극을 해주세요. 이번 주말에 가족과 영화를 보려고 합니다. 극장에 전화해서 영화와 표에 대해 3~4가지 질문하세요.',
    tip: '누구와 무엇을(가족, 애니메이션 신작) 먼저. 상영 시간 → 연석 → 어린이 요금·할인 → 특별관(4DX)과 간식. 아이 나이(9살)를 넣으면 관람 등급 질문이 자연스러워요.',
    p: [
      ['Opening', "Hi, I'd like to ask about the new animated movie, the one about the dragon. I'm planning to take my wife and my two boys this Saturday, and I have a few questions.", '안녕하세요, 용이 나오는 새 애니메이션에 대해 여쭤보려고요. 이번 토요일에 아내랑 두 아들을 데려가려고 하는데 몇 가지 궁금한 게 있어요.'],
      ['Q1', "First, what times is it showing on Saturday afternoon? Two fifteen and four forty? Two fifteen would be perfect, because my younger son gets sleepy later in the day.", '먼저 토요일 오후엔 몇 시에 상영하나요? 2시 15분이랑 4시 40분이요? 2시 15분이 딱 좋겠네요. 작은아이가 늦은 오후엔 졸려 하거든요.'],
      ['Q2', "Are there still four seats together, somewhere in the middle? My boys always fight if they can't sit next to each other. Row G? Great. And do you have a discount for kids? Both of them are under thirteen.", '중간쯤에 네 자리 붙어 있는 게 아직 있나요? 아이들은 나란히 못 앉으면 꼭 싸워요. G열이요? 좋아요. 그리고 어린이 할인이 있나요? 둘 다 열세 살 미만이에요.'],
      ['Q3', "One more thing. Is it also showing in 4DX, with the moving seats? My older son would love that. But is it too intense for a nine-year-old? Okay, I'll check the age rating. And is there a family combo with popcorn and drinks?", '하나 더요. 의자가 움직이는 4DX로도 상영하나요? 큰아이가 정말 좋아할 거예요. 그런데 아홉 살한테 너무 자극적이진 않을까요? 네, 관람 등급을 확인해 볼게요. 그리고 팝콘이랑 음료가 있는 가족 세트가 있나요?'],
      ['Wrap-up', "Perfect, thank you. I'll book the two fifteen show in the regular theater online now, with the family combo. See you on Saturday!", '완벽해요, 감사합니다. 지금 온라인으로 일반관 2시 15분 상영에 가족 세트까지 예매할게요. 토요일에 봬요!']
    ],
    v: [['animated movie', '애니메이션 영화'], ['show', '상영하다; 상영'], ['get sleepy', '졸리다'], ['seats together', '붙어 있는 좌석'], ['next to each other', '나란히'], ['row', '(좌석의) 열'], ['discount', '할인'], ['under thirteen', '열세 살 미만'], ['intense', '강렬한, 자극적인'], ['age rating', '관람 등급'], ['combo', '세트 메뉴']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. When you arrive at the theater with your family, you find out that you booked the tickets for the wrong day, and the show is sold out. Explain the situation to the staff and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 가족과 극장에 도착했는데 표를 다른 날짜로 잘못 예매했고 상영은 매진입니다. 직원에게 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '내 실수라 인정하고 부탁하는 톤. 상황(일요일로 잘못 예매) → 대안1(오늘 같은 회차 → 매진) → 대안2(4시 40분 4DX로 교환 + 차액 지불 → YES) → 대안3(안 되면 내일 표 유지). 아이들 실망이라는 감정 근거를 넣어요.',
    p: [
      ['Opening', "Hi, excuse me. I'm a little embarrassed, but I think I made a mistake. I booked four tickets for the two fifteen show, but I just noticed that they're for tomorrow, Sunday, not today. My boys have been excited about this movie all week.", '저, 실례합니다. 좀 창피한데 제가 실수한 것 같아요. 2시 15분 상영으로 네 장을 예매했는데, 지금 보니 오늘이 아니라 내일 일요일 표네요. 아이들이 일주일 내내 이 영화만 기다렸거든요.'],
      ['Suggestion 1', "Is there any way you could switch them to today's two fifteen show? Even if the seats aren't together? Oh, it's completely sold out? No seats at all? Okay, I understand.", '혹시 오늘 2시 15분 상영으로 바꿔주실 방법이 있을까요? 자리가 떨어져 있어도 괜찮아요. 아, 완전히 매진이라고요? 한 자리도 없어요? 네, 알겠습니다.'],
      ['Suggestion 2', "Then what about the four forty show in 4DX? Are there four seats left? There are, but in the second row? That's fine. Could you exchange my tickets for those? I'm happy to pay the difference. My older son actually wanted 4DX anyway.", '그럼 4시 40분 4DX는요? 네 자리 남았나요? 있는데 두 번째 줄이라고요? 괜찮아요. 제 표를 그걸로 교환해 주실 수 있을까요? 차액은 기꺼이 낼게요. 사실 큰아이는 어차피 4DX를 보고 싶어 했어요.'],
      ['Wrap-up', "Thank you so much. You just saved our Saturday. We'll go get some lunch and come back at four thirty. Boys, good news!", '정말 감사합니다. 덕분에 토요일을 살렸어요. 점심 먹고 4시 반에 다시 올게요. 얘들아, 좋은 소식이야!']
    ],
    v: [['embarrassed', '창피한'], ['make a mistake', '실수하다'], ['is there any way', '혹시 ~할 방법이 있을까요'], ['switch A to B', 'A를 B로 바꾸다'], ['sold out', '매진된'], ['seats left', '남은 좌석'], ['exchange A for B', 'A를 B로 교환하다'], ['pay the difference', '차액을 내다'], ['anyway', '어차피'], ['save', '살리다, 구하다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever made a mistake when booking or reserving something? Tell me what happened and how you dealt with it.',
    qk: '상황극이 끝났습니다. 무언가를 예약하다가 실수한 적이 있나요? 무슨 일이 있었고 어떻게 대처했나요?',
    tip: '배경(캠핑장 예약) → 실수(다음 달 같은 주말로 예약) → 위기(도착하니 다른 팀 텐트) → 해결(관리인 할아버지의 빈 자리, 개울가) → 교훈(예약 확인 두 번). 캠핑 서베이와 이어져요.',
    p: [
      ['MP', "Yes. Last summer, I booked a campsite for the wrong month, and I only found out when we got there and another group was already in our spot.", '네. 작년 여름에 캠핑장을 엉뚱한 달로 예약했는데, 도착해서 다른 팀이 이미 우리 자리에 있는 걸 보고서야 알았어요.'],
      ['Body', "It was our usual campsite in Gapyeong, where bookings open a month ahead, on the first of every month at ten a.m. I was so focused on clicking fast that I picked the right weekend, but in the wrong month. Two hours of driving later, my friends and I pulled in, and there was a huge tent on site number seven, our favorite spot.", '늘 가는 가평 캠핑장이었는데, 예약이 한 달 앞서 매달 1일 오전 10시에 열려요. 빨리 누르는 데만 집중하다가 주말은 맞게 골랐는데 달을 잘못 골랐어요. 두 시간을 운전해서 친구들이랑 도착했더니, 우리가 제일 좋아하는 7번 자리에 커다란 텐트가 쳐져 있었어요.'],
      ['Body', "I checked my phone, and my heart dropped. I walked to the office, ready to apologize and drive home. But the owner, an old man, just laughed and said this happens every summer. He said there was one small site by the stream that he didn't usually rent out, because it had no electricity. We took it right away.", '휴대폰을 확인하고 심장이 쿵 내려앉았어요. 사과하고 그냥 집에 갈 생각으로 관리실에 갔어요. 그런데 주인 할아버지가 웃으시면서 여름마다 이런 일이 있다고 하셨어요. 전기가 안 들어와서 평소엔 안 빌려주는 개울가 작은 자리가 하나 있다고 하셨죠. 바로 그 자리로 했어요.'],
      ['Conclusion', "It turned out to be the best spot there. We spent the whole afternoon with our feet in the stream. Now I check every booking twice, but in a way, that mistake gave us one of our best camping trips.", '알고 보니 거기서 제일 좋은 자리였어요. 오후 내내 개울에 발을 담그고 있었어요. 이제는 예약을 두 번씩 확인하지만, 어떤 면에서는 그 실수 덕분에 최고의 캠핑 중 하나를 했어요.'],
    ],
    v: [['campsite', '캠핑장'], ['find out', '알게 되다'], ['spot', '자리'], ['ahead', '미리, 앞서'], ['be focused on', '~에 집중하다'], ['site', '(캠핑장) 사이트, 자리'], ['my heart dropped', '심장이 쿵 내려앉았다'], ['rent out', '빌려주다, 임대하다'], ['stream', '개울'], ['right away', '바로'], ['turn out to be', '알고 보니 ~이다']]
  }]
},
{
  id: 'food', group: '돌발', icon: '🍲', title: '음식·한국 음식',
  desc: '돌발: 한국 음식 소개, 즐겨 먹는 음식, 식문화 변화, 기억에 남는 음식. 외식·요리와 소재를 함께 써요.',
  items: [{
    t: '묘사', q: 'Tell me about a traditional food from your country. What is it, and how is it made or eaten?',
    qk: '당신 나라의 전통 음식에 대해 말해주세요. 무엇이고, 어떻게 만들거나 먹나요?',
    tip: '묘사 유형. 음식 선택(김치) → 생김새·맛 → 만드는 과정(김장: 배추 절이기 → 양념 → 버무리기) → 먹는 방식(모든 식사, 볶음밥·찌개). 낯선 단어는 한 줄 설명을 붙여요.',
    p: [
      ['MP', "If I had to pick one food that represents Korea, it would definitely be kimchi. We eat it at almost every meal, and every family's kimchi tastes a little different.", '한국을 대표하는 음식 하나를 고르라면 단연 김치예요. 거의 매 끼니 먹고, 집집마다 김치 맛이 조금씩 달라요.'],
      ['Body', "Kimchi is basically fermented vegetables, usually napa cabbage, mixed with red pepper powder, garlic, ginger, and fish sauce. When it's fresh, it's crunchy and a little sweet. As it ages, it gets sour and stronger, and honestly, I like it best when it's really sour.", '김치는 기본적으로 발효시킨 채소인데, 보통 배추에 고춧가루, 마늘, 생강, 젓갈을 버무려요. 갓 담그면 아삭하고 살짝 달아요. 익을수록 시고 맛이 진해지는데, 솔직히 저는 푹 신 게 제일 좋아요.'],
      ['Body', "Every November, my family gets together at my parents' house for gimjang, which is when you make enough kimchi for the whole winter. First, we soak about forty heads of cabbage in salt water overnight. The next day, everyone sits around big plastic sheets and rubs the red paste into every leaf. My boys wear plastic gloves and mostly eat raw oysters, but they help a little.", '매년 11월이면 우리 가족은 부모님 댁에 모여 김장을 해요. 겨울 내내 먹을 김치를 담그는 거예요. 먼저 배추 마흔 포기쯤을 밤새 소금물에 절여요. 다음 날 다들 큰 비닐 주위에 둘러앉아서 잎 하나하나에 빨간 양념을 발라요. 아들들은 비닐장갑을 끼고 주로 생굴만 먹지만 조금씩 도와요.'],
      ['Conclusion', "We eat kimchi as a side dish, but also in kimchi stew and kimchi fried rice, which is my specialty. Whenever I travel abroad for more than a few days, it's the first thing I miss.", '김치는 반찬으로도 먹지만 김치찌개나 제 특기인 김치볶음밥으로도 먹어요. 며칠 넘게 해외에 나가면 제일 먼저 그리워지는 게 김치예요.']
    ],
    v: [['represent', '대표하다'], ['fermented', '발효된'], ['napa cabbage', '배추'], ['crunchy', '아삭한'], ['sour', '신'], ['get together', '모이다'], ['soak', '(물에) 담그다, 절이다'], ['overnight', '밤새'], ['rub A into B', 'A를 B에 문질러 바르다'], ['raw oyster', '생굴'], ['side dish', '반찬']]
  }, {
    t: '루틴', q: 'What do you usually eat in a day? Tell me about your typical meals from breakfast to dinner.',
    qk: '하루에 보통 무엇을 먹나요? 아침부터 저녁까지 평소 식사에 대해 말해주세요.',
    tip: '루틴 유형. 아침(아이들 챙기며 간단히) → 점심(회사 동료들과 한식) → 간식(커피) → 저녁(가족 저녁, 요일별). 시간 순서대로 말하면 구조가 저절로 잡혀요.',
    p: [
      ['MP', "On weekdays, my meals are pretty predictable. Breakfast is quick, lunch is social, and dinner is all about my family.", '평일엔 식사가 꽤 정해져 있어요. 아침은 빠르게, 점심은 사람들과, 저녁은 오롯이 가족과요.'],
      ['Body', "In the morning, I'm busy getting the boys ready for school, so I usually just grab a piece of toast and a boiled egg, and a coffee, of course. At work, lunch is the highlight. My team goes out together at twelve, usually for Korean food like kimchi stew or bibimbap. Korean lunches always come with rice, soup, and a few side dishes, so it's a pretty balanced meal.", '아침엔 아이들 학교 보낼 준비로 바빠서 보통 토스트 한 조각이랑 삶은 달걀, 그리고 당연히 커피를 마셔요. 회사에선 점심이 하이라이트예요. 팀이 12시에 같이 나가서 보통 김치찌개나 비빔밥 같은 한식을 먹어요. 한국 점심은 늘 밥, 국, 반찬 몇 가지가 같이 나와서 꽤 균형 잡힌 식사예요.'],
      ['Body', "Around four, I get a little hungry, so I have a snack, usually some nuts or a banana. I try to avoid the cookies in the office kitchen, but I don't always win. Dinner is around seven thirty with my family. My wife and I take turns cooking, and on Fridays we eat out.", '4시쯤 되면 출출해서 간식을 먹는데, 보통 견과류나 바나나예요. 사무실 탕비실 과자는 피하려고 하는데 늘 이기진 못해요. 저녁은 7시 반쯤 가족과 먹어요. 아내와 제가 번갈아 요리하고, 금요일엔 외식해요.'],
      ['Conclusion', "Ever since a bad health checkup a couple of years ago, I've been trying to eat less late at night. It's easier said than done, especially when my boys order chicken during a soccer game.", '2년쯤 전 건강검진 결과가 안 좋게 나온 뒤로 밤늦게 덜 먹으려고 노력 중이에요. 말이 쉽죠. 특히 아들들이 축구 경기 보면서 치킨을 시킬 때는요.']
    ],
    v: [['predictable', '예측 가능한, 늘 같은'], ['get A ready for', 'A를 ~할 준비를 시키다'], ['grab', '간단히 먹다, 집다'], ['boiled egg', '삶은 달걀'], ['highlight', '하이라이트'], ['come with', '~이 딸려 나오다'], ['balanced', '균형 잡힌'], ['snack', '간식'], ['avoid', '피하다'], ['take turns', '번갈아 하다'], ['health checkup', '건강검진']]
  }, {
    t: '비교', q: 'How has food culture in your country changed compared to the past? What foods are popular now that were not popular before?',
    qk: '당신 나라의 음식 문화는 과거와 비교해 어떻게 변했나요? 예전엔 인기 없다가 지금 인기 있는 음식은 무엇인가요?',
    tip: '비교 유형. Past(집밥, 특별한 날 짜장면, 외국 음식은 드묾) → Present(세계 음식, 브런치, 마라탕·탕후루 유행, SNS용 음식) → 변하지 않은 것(결국 김치찌개). 아이들 유행 음식 예시가 생생해요.',
    p: [
      ['MP', "Food culture in Korea has become much more global, and trends change so fast now that it's hard to keep up.", '한국의 음식 문화는 훨씬 국제적으로 변했고, 요즘은 유행이 너무 빨리 바뀌어서 따라가기 힘들 정도예요.'],
      ['Past', "When I was a kid, almost every meal was Korean home cooking. Foreign food meant a burger on a special day or pizza for a birthday party. Eating out usually meant jajangmyeon, black bean noodles, at a Chinese restaurant. My parents had never even tried Thai or Mexican food until I was in college.", '어릴 땐 거의 모든 끼니가 한국식 집밥이었어요. 외국 음식이라고 하면 특별한 날 먹는 햄버거나 생일 파티 피자 정도였어요. 외식은 보통 중국집 짜장면이었고요. 부모님은 제가 대학에 갈 때까지 태국 음식이나 멕시코 음식은 먹어본 적도 없으셨어요.'],
      ['Present', "Now you can find food from almost any country in Seoul. People go out for brunch, Vietnamese pho, or Indian curry without thinking twice. Trends also come and go every few months. My boys went crazy for spicy malatang last year and candied fruit on a stick the year before. And a lot of food is made to look good on Instagram first and taste good second.", '지금은 서울에서 거의 모든 나라 음식을 찾을 수 있어요. 사람들은 브런치, 베트남 쌀국수, 인도 커리를 별생각 없이 먹으러 가요. 유행도 몇 달마다 왔다 갔다 해요. 우리 아들들은 작년엔 매운 마라탕에, 그 전해엔 탕후루에 푹 빠졌어요. 그리고 많은 음식이 맛보다 먼저 인스타그램에서 예뻐 보이게 만들어져요.'],
      ['Conclusion', "But some things never change. After a week of trendy food, what everyone in my family really wants on Sunday night is a simple bowl of kimchi stew.", '그래도 변하지 않는 것도 있어요. 일주일 내내 유행 음식을 먹고 나면, 일요일 밤에 우리 가족 모두가 진짜 원하는 건 소박한 김치찌개 한 그릇이에요.']
    ],
    v: [['global', '국제적인, 세계적인'], ['keep up', '따라가다'], ['home cooking', '집밥'], ['black bean noodles', '짜장면'], ['without thinking twice', '별생각 없이, 망설임 없이'], ['come and go', '왔다 갔다 하다'], ['go crazy for', '~에 열광하다'], ['candied fruit', '탕후루, 설탕 입힌 과일'], ['trendy', '유행하는'], ['some things never change', '변하지 않는 것도 있다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable food experience. Maybe you tried a new food for the first time. What happened?',
    qk: '음식과 관련된 기억에 남는 경험에 대해 말해주세요. 처음 먹어본 음식일 수도 있어요. 무슨 일이 있었나요?',
    tip: '처음 경험 유형. 배경(일본 출장, 거래처와의 저녁) → 문제(낫토·생선 눈알 같은 낯선 음식, 거절하기 어려움) → 대처(웃으며 도전) → 결과(관계가 가까워짐). 문화 차이 에피소드는 채점자에게 신선해요.',
    p: [
      ['MP', "The most memorable food experience I've had was a business dinner in Osaka, where I had to eat raw horse meat in front of an important customer.", '가장 기억에 남는 음식 경험은 오사카 출장 저녁 자리였는데, 중요한 고객 앞에서 말고기 육회를 먹어야 했어요.'],
      ['Body', "It was a few years ago, and we were visiting a hospital group that was thinking about buying our ultrasound machines. After the meeting, their director took us to a small, very traditional restaurant. Halfway through dinner, the chef brought out a plate of thin red slices and the director said proudly, This is basashi, raw horse meat. It's a local specialty.", '몇 년 전이었는데, 저희 초음파 기기 구매를 검토하던 병원 그룹을 방문했어요. 회의가 끝나고 그쪽 원장님이 작고 아주 전통적인 식당에 데려가셨어요. 식사 중간에 셰프가 얇고 빨간 고기 한 접시를 내왔고, 원장님이 자랑스럽게 이건 바사시, 말고기 육회예요. 이 지역 특산이에요라고 하셨어요.'],
      ['Body', "I'm not a picky eater, but I'd never even thought about eating horse. Everyone was watching me. So I smiled, dipped a piece in soy sauce with garlic, and ate it. To my surprise, it was actually really good, soft and a little sweet, kind of like Korean beef tartare. I even asked for a second piece.", '저는 편식하는 편은 아니지만 말고기를 먹는다는 건 생각조차 해본 적이 없었어요. 다들 저를 보고 있었어요. 그래서 웃으면서 마늘 넣은 간장에 한 점 찍어 먹었어요. 놀랍게도 정말 맛있었어요. 부드럽고 살짝 달아서 한국 육회 같았어요. 한 점 더 달라고까지 했어요.'],
      ['Conclusion', "The director laughed and poured me a drink, and after that, the whole mood changed. We signed the deal a month later. My team still jokes that I closed that deal with a piece of horse meat.", '원장님이 웃으면서 술을 따라주셨고, 그 뒤로 분위기가 완전히 바뀌었어요. 한 달 뒤에 계약을 맺었어요. 팀원들은 아직도 제가 말고기 한 점으로 그 계약을 따냈다고 농담해요.']
    ],
    v: [['in front of', '~의 앞에서'], ['customer', '고객'], ['director', '원장, 책임자'], ['halfway through', '~의 중간쯤에'], ['bring out', '내오다'], ['local specialty', '지역 특산물'], ['picky eater', '편식하는 사람'], ['dip A in B', 'A를 B에 찍다'], ['to my surprise', '놀랍게도'], ['pour', '(술을) 따르다'], ['close a deal', '계약을 성사시키다']]
  }]
},
{
  id: 'festival', group: '돌발', icon: '🏮', title: '지역 축제·행사',
  desc: '돌발: 지역 축제 소개, 축제에서 하는 일, 축제의 변화, 기억에 남는 축제. 명절·여행 답변과 소재를 공유해요.',
  items: [{
    t: '묘사', q: 'Tell me about a festival or event in your country. What is it, and what do people do there?',
    qk: '당신 나라의 축제나 행사에 대해 말해주세요. 무엇이고, 사람들은 거기서 무엇을 하나요?',
    tip: '묘사 유형. 축제 선택(진주 남강 유등축제 또는 보령 머드축제 → 가족 경험이 있는 등불축제) → 장소·시기 → 볼거리(강 위 수천 개 등) → 분위기·하는 일. 감각 묘사(불빛·냄새·소리)를 넣어요.',
    p: [
      ['MP', "One of my favorite festivals in Korea is the Jinju Namgang Lantern Festival. It's held every October in Jinju, a city in the south, along the Namgang River.", '제가 좋아하는 한국 축제 중 하나는 진주 남강 유등축제예요. 매년 10월 남쪽 도시 진주의 남강 일대에서 열려요.'],
      ['Body', "The highlight is the river itself. Thousands of lanterns float on the water, and they're shaped like everything you can imagine: dragons, tigers, traditional houses, even famous cartoon characters. At night, when they're all lit up, the whole river glows red, gold, and blue. There's also a long floating bridge you can walk across, so you feel like you're walking through the lights.", '하이라이트는 강 그 자체예요. 수천 개의 등이 물 위에 떠 있는데, 용, 호랑이, 한옥, 유명 만화 캐릭터까지 상상할 수 있는 온갖 모양이에요. 밤에 불이 다 켜지면 강 전체가 빨강, 금색, 파랑으로 빛나요. 걸어서 건널 수 있는 긴 부교도 있어서 불빛 사이를 걷는 기분이에요.'],
      ['Body', "People walk along the riverside eating street food, like grilled squid and hotteok, sweet pancakes. Kids can make their own small lantern and write a wish on it. There are also performances on a stage near the fortress, with traditional drums and fireworks on the weekend.", '사람들은 구운 오징어나 달콤한 호떡 같은 길거리 음식을 먹으며 강변을 걸어요. 아이들은 작은 등을 직접 만들고 소원을 적을 수 있어요. 성 근처 무대에선 전통 북 공연도 있고, 주말엔 불꽃놀이도 해요.'],
      ['Conclusion', "It's crowded, and the traffic is terrible, but it's easily one of the most beautiful things I've seen in Korea. If you ever visit in October, it's worth the trip.", '붐비고 교통도 최악이지만, 단연 한국에서 본 가장 아름다운 풍경 중 하나예요. 10월에 오시면 가볼 만한 가치가 있어요.']
    ],
    v: [['lantern', '등, 랜턴'], ['be held', '열리다'], ['float', '(물에) 뜨다'], ['be shaped like', '~ 모양이다'], ['lit up', '불이 켜진'], ['glow', '빛나다'], ['floating bridge', '부교'], ['riverside', '강변'], ['write a wish', '소원을 적다'], ['fireworks', '불꽃놀이'], ['worth the trip', '가볼 만한 가치가 있는']]
  }, {
    t: '루틴', q: 'What do you usually do when you go to a festival? Tell me about everything you do, from preparing to coming home.',
    qk: '축제에 가면 보통 무엇을 하나요? 준비부터 집에 돌아올 때까지 하는 일을 모두 말해주세요.',
    tip: '루틴 유형. 준비(일정·주차 정보, 대중교통, 간식·보조배터리) → 현장(입구 지도 사진, 아이들과 만날 장소 정하기, 먹거리 → 체험 → 공연) → 귀가(사람 몰리기 전 출발). 아빠다운 안전 디테일이 포인트예요.',
    p: [
      ['MP', "With two young kids, going to a festival takes some planning, so I've developed a pretty set routine.", '어린아이가 둘이라 축제에 가려면 계획이 좀 필요해서, 꽤 정해진 루틴이 생겼어요.'],
      ['Body', "A few days before, I check the festival website for the schedule, especially the times for performances and fireworks. Parking is always a nightmare at festivals, so we take public transportation whenever we can. I also pack a bag with snacks, water, wet wipes, and a portable charger, because my phone dies fast when I'm taking a hundred photos.", '며칠 전에 축제 웹사이트에서 일정, 특히 공연과 불꽃놀이 시간을 확인해요. 축제 주차는 늘 악몽이라 가능하면 대중교통을 타요. 간식, 물, 물티슈, 보조배터리도 가방에 챙겨요. 사진을 백 장씩 찍다 보면 휴대폰이 금방 꺼지거든요.'],
      ['Body', "When we arrive, the first thing I do is take a picture of the festival map at the entrance. Then I tell the boys our meeting spot in case anyone gets lost, usually a big sign or a food truck. After that, we eat first, because hungry kids are grumpy kids. Then we do the hands-on activities and try to find a good spot for the main performance.", '도착하면 제일 먼저 입구에 있는 축제 지도를 사진 찍어요. 그리고 누가 길을 잃을 경우를 대비해서 아이들에게 만날 장소를 정해줘요. 보통 큰 간판이나 푸드트럭이요. 그다음엔 먹는 것부터 해요. 배고픈 아이는 짜증 내는 아이거든요. 그러고 나서 체험 활동을 하고 메인 공연을 볼 좋은 자리를 찾아요.'],
      ['Conclusion', "And we always leave about ten minutes before the end. If you wait until everyone leaves, you'll spend an hour stuck in the crowd. The boys complain, but they're usually asleep before we get home.", '그리고 항상 끝나기 10분쯤 전에 나와요. 다들 나갈 때까지 기다리면 한 시간은 인파에 갇혀 있게 되거든요. 아이들은 투덜대지만 보통 집에 도착하기도 전에 잠들어요.']
    ],
    v: [['take some planning', '계획이 좀 필요하다'], ['a set routine', '정해진 루틴'], ['schedule', '일정'], ['a nightmare', '악몽'], ['public transportation', '대중교통'], ['wet wipes', '물티슈'], ['portable charger', '보조배터리'], ['meeting spot', '만날 장소'], ['in case', '~할 경우를 대비해'], ['grumpy', '짜증 내는'], ['hands-on activity', '체험 활동'], ['stuck in the crowd', '인파에 갇힌']]
  }, {
    t: '비교', q: 'How have festivals in your country changed compared to the past? What are the differences?',
    qk: '당신 나라의 축제는 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. Past(동네 장터 같은 소박한 축제, 어르신 위주, 노래자랑) → Present(지역마다 수백 개, SNS 포토존, 드론쇼, 체험 위주) → 문제(비싼 먹거리·바가지, 비슷비슷함) → 의견.',
    p: [
      ['MP', "Festivals in Korea have changed from small local events into big attractions that cities compete over.", '한국의 축제는 작은 동네 행사에서 도시들이 경쟁하는 큰 관광 상품으로 바뀌었어요.'],
      ['Past', "When I was a kid, a festival was basically a big outdoor market in my grandparents' town. There were food stalls, games for kids, and a singing contest where old men sang trot songs on a small stage. It was simple and a little messy, and most of the people there were locals.", '어릴 때 축제라고 하면 기본적으로 조부모님 동네의 큰 야외 장터였어요. 먹거리 노점, 아이들 놀이, 그리고 작은 무대에서 할아버지들이 트로트를 부르는 노래자랑이 있었어요. 소박하고 좀 어수선했고, 온 사람 대부분이 동네 주민이었어요.'],
      ['Present', "Now there are hundreds of festivals every year, and almost every city has its own, from cherry blossoms to mud to ice fishing. They're much bigger and more organized. There are photo zones made for social media, drone light shows instead of just fireworks, and lots of hands-on programs for kids. People travel hours just to go to one.", '지금은 매년 수백 개의 축제가 열리고, 벚꽃부터 머드, 얼음낚시까지 거의 모든 도시에 자기만의 축제가 있어요. 훨씬 크고 체계적이에요. SNS용 포토존이 있고, 불꽃놀이 대신 드론 라이트쇼를 하고, 아이들 체험 프로그램도 많아요. 사람들은 축제 하나 보러 몇 시간씩 이동해요.'],
      ['Conclusion', "The downside is that many festivals now feel the same, and the food can be a total rip-off. Last year, I paid twenty thousand won for a small plate of pork skewers. But for families like mine, today's festivals are still a great day out.", '단점은 많은 축제가 이제 다 비슷하게 느껴지고 먹거리가 완전 바가지일 때가 있다는 거예요. 작년엔 꼬치 한 접시에 2만 원을 냈어요. 그래도 우리 같은 가족에겐 요즘 축제가 여전히 멋진 나들이예요.']
    ],
    v: [['local', '지역의, 동네의'], ['attraction', '관광 명소, 볼거리'], ['compete over', '~을 두고 경쟁하다'], ['food stall', '먹거리 노점'], ['singing contest', '노래자랑'], ['messy', '어수선한'], ['organized', '체계적인'], ['photo zone', '포토존'], ['drone light show', '드론 라이트쇼'], ['rip-off', '바가지'], ['skewer', '꼬치'], ['a day out', '나들이']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable festival you went to. When was it, who did you go with, and what happened?',
    qk: '기억에 남는 축제에 대해 말해주세요. 언제, 누구와 갔고, 무슨 일이 있었나요?',
    tip: 'Problem 유형. 배경(작년 보령 머드축제, 가족) → 신남(머드 슬라이드) → 문제(작은아들 휴대폰을 진흙탕에 빠뜨림 → 아니 내 휴대폰) → 해결(방수 덕분에 살아남음) → 결론. 축제 루틴 답변의 준비성과 대비돼서 웃겨요.',
    p: [
      ['MP', "The most memorable festival I've been to was the Boryeong Mud Festival last summer, mostly because my phone almost disappeared into the mud.", '가장 기억에 남는 축제는 작년 여름 보령 머드축제예요. 주로 제 휴대폰이 진흙 속으로 사라질 뻔했기 때문이에요.'],
      ['Body', "Boryeong is a beach town on the west coast, and the festival is basically a giant mud playground. There are mud slides, mud pools, and mud wrestling. My boys had been looking forward to it for weeks. Within ten minutes of arriving, all four of us were covered in gray mud from head to toe, and we couldn't stop laughing.", '보령은 서해안의 해변 도시인데, 축제는 거의 거대한 진흙 놀이터예요. 진흙 미끄럼틀, 진흙 수영장, 진흙 씨름까지 있어요. 아들들은 몇 주 동안 그날만 기다렸어요. 도착한 지 10분 만에 넷 다 머리부터 발끝까지 회색 진흙을 뒤집어썼고, 웃음이 멈추지 않았어요.'],
      ['Body', "Then my younger son asked to take a picture of me on the mud slide. I handed him my phone, and on my way down, I heard him scream. He'd slipped and dropped it into the deepest mud pool. I jumped in and searched with my hands for about five minutes, while a crowd of strangers cheered me on. Finally, I pulled it out, completely brown.", '그러다 작은아들이 미끄럼틀 타는 제 사진을 찍어주겠다고 했어요. 휴대폰을 건넸는데, 내려가는 길에 아들 비명이 들렸어요. 미끄러지면서 제일 깊은 진흙탕에 휴대폰을 빠뜨린 거예요. 제가 뛰어들어 5분쯤 손으로 더듬었고, 모르는 사람들이 응원을 해줬어요. 결국 완전히 갈색이 된 휴대폰을 건져냈어요.'],
      ['Conclusion', "Luckily, it was waterproof. After a long shower, it worked perfectly. And the photo my son took right before he slipped is now my favorite picture of the whole summer.", '다행히 방수 폰이었어요. 한참 씻어냈더니 완벽하게 작동했어요. 그리고 아들이 미끄러지기 직전에 찍은 사진은 이제 그해 여름 제일 좋아하는 사진이에요.']
    ],
    v: [['disappear', '사라지다'], ['playground', '놀이터'], ['mud slide', '진흙 미끄럼틀'], ['look forward to', '~을 고대하다'], ['be covered in', '~을 뒤집어쓰다'], ['from head to toe', '머리부터 발끝까지'], ['hand', '건네주다'], ['slip', '미끄러지다'], ['cheer A on', 'A를 응원하다'], ['pull ~ out', '~을 끄집어내다'], ['waterproof', '방수의']]
  }]
},
{
  id: 'energy', group: '돌발', icon: '💡', title: '에너지 절약·환경',
  desc: '돌발: 에너지 절약 방법, 집에서 하는 습관, 에너지 사용의 변화, 관련 경험. 재활용·날씨 돌발, 15번 환경 이슈와 소재를 공유해요.',
  items: [{
    t: '묘사', q: 'What do people in your country do to save energy? Tell me about the ways people try to save energy.',
    qk: '당신 나라 사람들은 에너지를 아끼기 위해 무엇을 하나요? 사람들이 에너지를 절약하는 방법을 말해주세요.',
    tip: '묘사 유형. 왜 중요한지(에너지 대부분 수입, 여름·겨울 전기요금) → 가정(에어컨 26도, 대기전력 차단, LED) → 공공(지하철, 건물 실내 온도 제한) → 정부 제도(에너지 효율 등급). 숫자를 넣으면 구체적이에요.',
    p: [
      ['MP', "Korea imports almost all of its energy, so saving energy is something people take pretty seriously, especially in summer and winter.", '한국은 에너지 거의 전부를 수입해서, 특히 여름과 겨울엔 사람들이 에너지 절약을 꽤 진지하게 여겨요.'],
      ['Body', "At home, the most common thing is being careful with the air conditioner and heating. A lot of people keep the AC at around twenty-six degrees in summer and use a fan along with it. People also unplug things or use power strips with switches to cut standby power, and most homes have switched to LED lights.", '집에선 에어컨과 난방을 조심해서 쓰는 게 가장 흔해요. 많은 사람이 여름엔 에어컨을 26도 정도로 두고 선풍기를 같이 틀어요. 플러그를 뽑거나 스위치 달린 멀티탭으로 대기전력을 끊기도 하고, 대부분 집이 LED 조명으로 바꿨어요.'],
      ['Body', "Public places have rules too. Government buildings aren't allowed to set the AC below a certain temperature, and many stores now have to keep their doors closed when the AC is on. When you buy appliances, they come with an energy efficiency label from one to five, and people really check it, because electricity bills go up a lot if you use more.", '공공장소에도 규칙이 있어요. 관공서는 에어컨을 일정 온도 아래로 설정할 수 없고, 많은 가게가 이제 에어컨을 켤 땐 문을 닫아둬야 해요. 가전제품을 사면 1등급부터 5등급까지 에너지 효율 등급이 붙어 있는데, 많이 쓸수록 전기요금이 크게 올라서 사람들이 정말 확인해요.'],
      ['Conclusion', "So for most people, saving energy is about both the environment and their wallet. But at the end of the day, for me, the wallet usually wins the argument.", '그래서 대부분 사람에게 에너지 절약은 환경과 지갑 둘 다의 문제예요. 하지만 결국 저한테는 보통 지갑이 이겨요.']
    ],
    v: [['import', '수입하다'], ['take ~ seriously', '~을 진지하게 여기다'], ['air conditioner', '에어컨'], ['unplug', '플러그를 뽑다'], ['power strip', '멀티탭'], ['standby power', '대기전력'], ['switch to', '~로 바꾸다'], ['appliance', '가전제품'], ['energy efficiency', '에너지 효율'], ['electricity bill', '전기요금'], ['win the argument', '논쟁에서 이기다']]
  }, {
    t: '루틴', q: 'What do you do at home to save energy? Tell me about your daily habits.',
    qk: '집에서 에너지를 아끼기 위해 무엇을 하나요? 일상 습관을 말해주세요.',
    tip: '루틴 유형. 아침(나가기 전 멀티탭 끄기) → 낮(로봇청소기·세탁기 예약을 심야로) → 저녁(아들들 방 불 끄기 순찰, 게임기 대기전력) → 계절(겨울 내복·온수매트). 아들들과의 에피소드로 생동감을.',
    p: [
      ['MP', "I wouldn't call myself an environmentalist, but I do have a few energy-saving habits, and I've made them family rules.", '스스로 환경운동가라고 하진 않겠지만, 에너지 절약 습관이 몇 가지 있고 그걸 가족 규칙으로 만들었어요.'],
      ['Body', "In the morning, before we leave, I do a quick round. I switch off the power strips for the TV and the game console, because they use power even when they're off. During the day, the house is empty, so the heating or AC is set to go on only thirty minutes before we get home. I control it with an app, which, as a tech person, I love.", '아침에 나가기 전에 집을 한 바퀴 돌아요. TV랑 게임기 멀티탭을 끄는데, 꺼져 있어도 전기를 쓰거든요. 낮엔 집이 비어 있어서 난방이나 에어컨이 우리가 도착하기 30분 전에만 켜지게 해둬요. 앱으로 조절하는데, 기술 쪽 사람으로서 정말 좋아해요.'],
      ['Body', "In the evening, my biggest job is being the light police. My boys leave lights on everywhere, so every night I walk around turning them off. We made a deal: whoever leaves a light on the most in a week has to take out the recycling. My younger son has lost three weeks in a row.", '저녁엔 제 가장 큰 일이 불 끄는 경찰 노릇이에요. 아이들이 여기저기 불을 켜놓고 다녀서 매일 밤 돌아다니며 꺼요. 그래서 약속을 했어요. 일주일에 불을 제일 많이 켜둔 사람이 분리수거를 하기로요. 작은아들이 3주 연속으로 졌어요.'],
      ['Conclusion', "In winter, instead of turning the heating way up, we wear thick socks and use electric blankets. Our bill dropped about fifteen percent last winter, and the boys learned something, so I'd call it a win.", '겨울엔 난방을 확 올리는 대신 두꺼운 양말을 신고 전기요를 써요. 작년 겨울 요금이 15%쯤 줄었고 아이들도 뭔가 배웠으니, 성공이라고 할 만하죠.']
    ],
    v: [['environmentalist', '환경운동가'], ['energy-saving', '에너지 절약의'], ['do a round', '한 바퀴 돌며 점검하다'], ['switch off', '끄다'], ['be set to', '~하도록 설정되다'], ['leave ~ on', '~을 켜두다'], ['make a deal', '약속하다'], ['take out the recycling', '분리수거를 내다'], ['in a row', '연속으로'], ['turn ~ up', '(온도를) 올리다'], ['electric blanket', '전기요']]
  }, {
    t: '비교', q: 'How has the way people use energy at home changed compared to the past?',
    qk: '집에서 에너지를 쓰는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(연탄·석유난로, 선풍기 한 대, 가전 몇 개) → Present(에어컨·건조기·식기세척기, 전기차 충전, 태양광·스마트 계량기) → 결론(편해졌지만 더 많이 씀 → 그래서 효율이 중요). 할머니 집 연탄과 대비.',
    p: [
      ['MP', "Homes today use much more energy than in the past, but they also use it much more efficiently.", '요즘 집은 예전보다 에너지를 훨씬 많이 쓰지만, 훨씬 효율적으로 쓰기도 해요.'],
      ['Past', "At my grandparents' house, heating meant coal briquettes, and in my parents' first apartment, there was a kerosene heater in the living room that made the whole place smell. In summer, we had one electric fan for the whole family, and we fought over who got to sit in front of it. There were only a few appliances, like a TV, a fridge, and a rice cooker.", '조부모님 댁에선 난방이 연탄이었고, 부모님 첫 아파트엔 거실에 석유난로가 있어서 온 집에 냄새가 뱄어요. 여름엔 온 가족이 선풍기 한 대를 썼고, 누가 그 앞에 앉을지로 싸웠어요. 가전제품도 TV, 냉장고, 밥솥 정도로 몇 개 없었어요.'],
      ['Present', "Now my apartment has air conditioners in every room, a dryer, a dishwasher, a robot vacuum, and about fifteen devices charging at any time. Some of my neighbors even charge electric cars in the parking garage. On the other hand, appliances are far more efficient, and new apartments have solar panels on the roof and smart meters, so you can see exactly how much power you're using on your phone.", '지금 우리 집은 방마다 에어컨이 있고, 건조기, 식기세척기, 로봇청소기에, 항상 충전 중인 기기가 열다섯 개쯤 돼요. 이웃 중엔 주차장에서 전기차를 충전하는 사람도 있어요. 반면에 가전은 훨씬 효율적이고, 새 아파트엔 옥상 태양광 패널과 스마트 계량기가 있어서 전기를 얼마나 쓰는지 휴대폰으로 정확히 볼 수 있어요.'],
      ['Conclusion', "So life is way more comfortable, but we depend on electricity for everything. That's why I think efficiency matters more than ever. My kids can't even imagine a summer with just one fan.", '그래서 생활은 훨씬 편해졌지만 모든 걸 전기에 의존해요. 그래서 효율이 그 어느 때보다 중요하다고 생각해요. 우리 아이들은 선풍기 한 대로 버티는 여름을 상상도 못 해요.']
    ],
    v: [['efficiently', '효율적으로'], ['coal briquette', '연탄'], ['kerosene heater', '석유난로'], ['electric fan', '선풍기'], ['rice cooker', '밥솥'], ['device', '기기'], ['parking garage', '주차장'], ['solar panel', '태양광 패널'], ['smart meter', '스마트 계량기'], ['depend on', '~에 의존하다'], ['matter', '중요하다']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you experienced a power outage or an energy-related problem. What happened, and how did you deal with it?',
    qk: '정전이나 에너지 관련 문제를 겪었던 때에 대해 말해주세요. 무슨 일이 있었고 어떻게 대처했나요?',
    tip: 'Problem 유형. 배경(작년 8월 폭염, 아파트 전체 정전) → 문제(에어컨·엘리베이터·냉장고 멈춤, 12층 계단) → 대처(아이스박스, 손전등, 할머니 챙기기) → 결과(촛불 아래 보드게임, 이웃과 친해짐). 이웃 할머니 설정과 연결돼요.',
    p: [
      ['MP', "Last August, during a heat wave, our whole apartment building lost power for almost six hours, and it was one of the longest nights of the summer.", '작년 8월 폭염 때 우리 아파트 전체가 거의 여섯 시간 동안 정전됐는데, 그해 여름 가장 긴 밤 중 하나였어요.'],
      ['Body', "It was around eight p.m., and it was still over thirty degrees outside. Everyone in the area had their AC on full blast, and a transformer near our complex just gave up. Suddenly, everything went dark and silent. No AC, no elevator, and no internet. And we live on the twelfth floor.", '저녁 8시쯤이었는데 밖은 여전히 30도가 넘었어요. 동네 사람들이 다 에어컨을 최대로 틀어놓으니, 단지 근처 변압기가 그냥 나가버렸어요. 갑자기 모든 게 깜깜하고 조용해졌어요. 에어컨도, 엘리베이터도, 인터넷도 없었어요. 그리고 저희는 12층에 살아요.'],
      ['Body', "First, I found our camping lantern and flashlights. Then I moved the most important food from the fridge into our camping cooler with ice packs. After that, I went next door to check on the elderly lady who lives alone. She was fine, so I brought her some cold water and a battery-powered fan from our camping gear.", '먼저 캠핑 랜턴이랑 손전등을 찾았어요. 그다음 냉장고에서 제일 중요한 음식을 아이스팩 넣은 캠핑 쿨러로 옮겼어요. 그 뒤엔 혼자 사시는 옆집 할머니가 괜찮으신지 보러 갔어요. 괜찮으셔서 시원한 물이랑 캠핑 장비 중 건전지 선풍기를 갖다 드렸어요.'],
      ['Conclusion', "Back home, with no screens, we played board games by lantern light, sweating and laughing. When the power finally came back at two a.m., the boys actually groaned. I guess all that camping gear wasn't a waste of money after all.", '집에 돌아와선 화면 없이 랜턴 불빛 아래에서 땀 흘리고 웃으며 보드게임을 했어요. 새벽 2시에 드디어 전기가 들어오자 아이들이 오히려 아쉬워했어요. 그 많은 캠핑 장비가 결국 돈 낭비는 아니었나 봐요.']
    ],
    v: [['heat wave', '폭염'], ['lose power', '정전되다'], ['on full blast', '최대로'], ['transformer', '변압기'], ['give up', '멈추다, 포기하다'], ['flashlight', '손전등'], ['cooler', '아이스박스, 쿨러'], ['check on', '~가 괜찮은지 살피다'], ['camping gear', '캠핑 장비'], ['groan', '끙 하며 아쉬워하다'], ['after all', '결국']]
  }]
},
{
  id: 'rp-eva', group: '롤플레이', icon: '🙋', title: 'Eva에게 질문하기',
  desc: '"저도 ~해요. 저에게 질문해 보세요" 유형. 11번 또는 콤보 중간에 나와요. 질문 사이사이 내 의견을 한 줄씩 넣으면 일방적인 나열이 되지 않아요.',
  items: [{
    t: 'RP11 질문', q: 'I also enjoy watching movies. Ask me three or four questions about the movies I like.',
    qk: '저도 영화 보는 걸 좋아해요. 제가 좋아하는 영화에 대해 3~4가지 질문해 보세요.',
    tip: 'Eva에게 질문하기 유형(주로 11번 또는 7·10번). 질문 사이에 내 의견을 한 줄씩 끼우면 일방적인 질문 나열이 아니게 돼요.',
    p: [
      ['Opening', "Oh, really? You like movies too? That's awesome. I'd love to know more about your taste in movies.", '아, 정말요? 영화 좋아하세요? 반갑네요. 어떤 영화 취향인지 더 알고 싶어요.'],
      ['Q1', "First of all, what kind of movies are you into? Are you more of an action person, or do you prefer something like romantic comedies? I'm a thriller guy myself.", '먼저 어떤 영화를 좋아하세요? 액션파인가요, 아니면 로맨틱 코미디 같은 걸 더 좋아하세요? 저는 스릴러파예요.'],
      ['Q2', "And who's your favorite actor or actress? Is there anyone whose movies you watch no matter what?", '그리고 좋아하는 배우는 누구예요? 무조건 챙겨 보는 배우가 있나요?'],
      ['Q3', "I'm also curious about how you usually watch movies. Do you go to the theater, or do you prefer streaming at home? Lately, I've been watching more at home myself.", '평소에 영화를 어떻게 보시는지도 궁금해요. 극장에 가세요, 아니면 집에서 스트리밍하는 걸 선호하세요? 저는 요즘 집에서 더 많이 봐요.'],
      ['Wrap-up', "Oh, and one more thing. What's the best movie you've seen recently? I'm always looking for recommendations. Maybe we have similar taste!", '아, 하나 더요. 최근에 본 최고의 영화는 뭐예요? 늘 추천을 찾고 있거든요. 우리 취향이 비슷할지도 몰라요!']
    ],
    v: [['taste in movies', '영화 취향'], ['be into', '~을 좋아하다'], ['more of a ~ person', '~쪽에 더 가까운 사람'], ['no matter what', '무조건'], ["I'm curious about", '~이 궁금하다'], ['lately', '최근에'], ['recommendations', '추천'], ['similar taste', '비슷한 취향']]
  }, {
    t: 'RP11 질문', q: 'I live in a house in the suburbs. Ask me three or four questions about my house.',
    qk: '저는 교외의 주택에 살아요. 제 집에 대해 3~4가지 질문해 보세요.',
    tip: '"나는 도시 아파트에 살아서 궁금하다"처럼 질문하는 이유를 붙이면 대조가 생겨요. 장점과 불편한 점을 함께 묻는 질문이 고급스러워요.',
    p: [
      ['Opening', "Oh, you live in a house in the suburbs? That sounds really nice. Since I live in an apartment in the city, I'm really curious about it.", '아, 교외 주택에 사세요? 정말 좋겠네요. 저는 도시 아파트에 살아서 정말 궁금해요.'],
      ['Q1', "First of all, what does your house look like? Is it a big two-story house, or something cozier? And do you have a backyard? I've always dreamed of having a backyard.", '먼저 집이 어떻게 생겼어요? 큰 2층 집인가요, 아니면 좀 더 아담한 집인가요? 그리고 뒷마당이 있어요? 저는 늘 뒷마당 있는 집을 꿈꿨거든요.'],
      ['Q2', "And how long have you lived there? Did you grow up in that house, or did you move there recently?", '그리고 거기서 얼마나 사셨어요? 그 집에서 자라셨어요, 아니면 최근에 이사하셨어요?'],
      ['Q3', "I'm also wondering what you like most about living in the suburbs. Is it the peace and quiet? And on the other hand, is there anything inconvenient, like the commute into the city?", '교외에 사는 것의 가장 좋은 점이 뭔지도 궁금해요. 평화롭고 조용한 거요? 반대로 도시로 출퇴근하는 것처럼 불편한 점은 없나요?'],
      ['Wrap-up', "Oh, and one last thing. What's your favorite room in your house, and why? I'd love to hear all about it. Maybe someday I'll move to the suburbs too!", '아, 마지막으로 하나만요. 집에서 제일 좋아하는 방은 어디고, 왜 좋아하세요? 다 듣고 싶어요. 언젠가 저도 교외로 이사 갈지도 모르잖아요!']
    ],
    v: [['suburbs', '교외'], ["I'm really curious about", '~이 정말 궁금하다'], ['two-story', '2층짜리의'], ['backyard', '뒷마당'], ["I've always dreamed of", '늘 ~을 꿈꿔왔다'], ['grow up', '자라다'], ['peace and quiet', '평화와 고요'], ['inconvenient', '불편한'], ["I'd love to hear all about it", '다 듣고 싶어요']]
  }, {
    t: 'RP11 질문', q: 'I like to travel too. Ask me three or four questions about my trips.',
    qk: '저도 여행을 좋아해요. 제 여행에 대해 3~4가지 질문해 보세요.',
    tip: '선택형 질문(the food, the people, or the scenery?)을 섞으면 질문이 구체적이고 길어져요. 마무리는 추천 요청으로 대화를 이어가는 느낌을.',
    p: [
      ['Opening', "Oh, you like traveling too? That's great. Traveling is one of my favorite things, so I'd love to ask you a few questions.", '아, 여행 좋아하세요? 좋네요. 여행은 제가 제일 좋아하는 것 중 하나라서 몇 가지 여쭤보고 싶어요.'],
      ['Q1', "First, where's the best place you've ever been? And what made it so special? Was it the food, the people, or the scenery?", '먼저 지금까지 가본 곳 중 최고는 어디예요? 그리고 뭐가 그렇게 특별했어요? 음식, 사람, 아니면 풍경이요?'],
      ['Q2', "Second, who do you usually travel with? Do you go with family or friends, or do you prefer traveling solo? Personally, I usually travel with my family, but once in a while, I like to go alone.", '두 번째로, 보통 누구랑 여행 가세요? 가족이나 친구랑 가세요, 아니면 혼자 여행하는 걸 좋아하세요? 저는 보통 가족이랑 다니는데, 가끔은 혼자 가는 것도 좋아해요.'],
      ['Q3', "And how do you usually plan your trips? Are you the type who plans every detail, or do you just go with the flow? I'm a huge planner myself, so I'm curious.", '그리고 여행 계획은 보통 어떻게 세우세요? 하나하나 다 계획하는 타입이에요, 아니면 그냥 흘러가는 대로 하세요? 저는 엄청난 계획형이라 궁금해요.'],
      ['Wrap-up', "Lastly, what would you recommend for my next trip? I'm thinking somewhere in Europe, but I'm open to anything. Thanks so much!", '마지막으로 제 다음 여행지로 추천해 주실 곳 있어요? 유럽 쪽을 생각 중인데, 어디든 열려 있어요. 정말 감사해요!']
    ],
    v: [["the best place you've ever been", '가본 곳 중 최고의 장소'], ['scenery', '풍경'], ['travel solo', '혼자 여행하다'], ['once in a while', '가끔'], ['plan every detail', '하나하나 다 계획하다'], ['go with the flow', '흘러가는 대로 하다'], ['a huge planner', '엄청난 계획형'], ["I'm open to anything", '뭐든 열려 있어요']]
  }, {
    t: 'RP11 질문', q: 'I have a pet dog at home. Ask me three or four questions about my dog.',
    qk: '저는 집에서 강아지를 키워요. 제 강아지에 대해 3~4가지 질문해 보세요.',
    tip: '내 경험(부모님 댁 뭉치)을 한 줄 섞으면 공감형 질문이 돼요. 생김새·나이 → 성격·버릇 → 산책·돌봄 루틴 → 사진 요청으로 마무리.',
    p: [
      ['Opening', "Oh, you have a dog? I love dogs! My parents have a little Pomeranian named Mungchi, so I'm really curious about yours.", '아, 강아지 키우세요? 저 강아지 정말 좋아해요! 부모님 댁에 뭉치라는 작은 포메라니안이 있어서 당신 강아지가 정말 궁금해요.'],
      ['Q1', "First of all, what kind of dog is it, and how old is it? Is it a big dog or a small one? And what's its name? I always like hearing the story behind a pet's name.", '우선 어떤 종이고 몇 살이에요? 큰 개예요, 작은 개예요? 이름은 뭐예요? 반려동물 이름에 얽힌 이야기를 듣는 걸 좋아하거든요.'],
      ['Q2', "What's its personality like? Is it calm, or full of energy? Mungchi used to bark at every delivery person, so I'm wondering if your dog has any funny habits too.", '성격은 어때요? 차분한 편이에요, 에너지가 넘쳐요? 뭉치는 예전에 택배 기사님만 보면 짖었어서, 당신 강아지도 웃긴 버릇이 있는지 궁금해요.'],
      ['Q3', "And who takes care of it day to day? How often do you walk it, and where do you usually go? Do you have a favorite park nearby?", '그리고 평소에 누가 돌봐요? 산책은 얼마나 자주, 보통 어디로 가요? 근처에 좋아하는 공원이 있어요?'],
      ['Wrap-up', "Last question. Do you have a picture of your dog? I'd love to see it. And next time, I'll show you a picture of Mungchi too.", '마지막 질문이요. 강아지 사진 있어요? 꼭 보고 싶어요. 다음엔 저도 뭉치 사진 보여드릴게요.']
    ],
    v: [['curious about', '~이 궁금한'], ['first of all', '우선'], ['the story behind', '~에 얽힌 이야기'], ['personality', '성격'], ['full of energy', '에너지가 넘치는'], ['bark at', '~을 보고 짖다'], ['habit', '버릇, 습관'], ['day to day', '평소에, 매일매일'], ["I'd love to", '꼭 ~하고 싶다']]
  }, {
    t: 'RP11 질문', q: 'I enjoy cooking at home. Ask me three or four questions about my cooking.',
    qk: '저는 집에서 요리하는 걸 즐겨요. 제 요리에 대해 3~4가지 질문해 보세요.',
    tip: '나도 요리한다(김치볶음밥)는 공통점으로 시작. 잘하는 요리 → 배운 계기 → 요리 루틴(장보기·누구와) → 실패담 요청. 실패담을 묻는 질문이 대화를 재밌게 만들어요.',
    p: [
      ['Opening', "Oh, you like cooking too? That's great. I cook for my family a few times a week, but I only have a few dishes I'm really good at, so I'd love to hear about yours.", '아, 당신도 요리 좋아하세요? 좋네요. 저도 일주일에 몇 번 가족을 위해 요리하는데, 정말 잘하는 요리는 몇 개 안 돼서 당신 요리 얘기가 듣고 싶어요.'],
      ['Q1', "First, what's your specialty? What's the one dish your friends or family always ask you to make? Mine is kimchi fried rice, which is pretty basic, so I'm curious what yours is.", '먼저 특기 요리가 뭐예요? 친구나 가족이 늘 만들어 달라고 하는 요리가 있어요? 제 건 김치볶음밥인데 꽤 기본적인 거라 당신 건 뭔지 궁금해요.'],
      ['Q2', "How did you learn to cook? Did someone teach you, like your mom, or did you learn from videos and cookbooks?", '요리는 어떻게 배웠어요? 엄마 같은 누군가가 가르쳐 줬어요, 아니면 영상이나 요리책으로 배웠어요?'],
      ['Q3', "And how often do you cook? Do you plan your meals for the week and go grocery shopping, or do you just make something with whatever's in the fridge?", '그리고 얼마나 자주 요리해요? 일주일 식단을 짜서 장을 보는 편이에요, 아니면 냉장고에 있는 걸로 그냥 만드는 편이에요?'],
      ['Wrap-up', "Okay, last one, and this is my favorite question. What's the biggest cooking disaster you've ever had? I once set off the smoke alarm making galbi for my parents, so I promise I won't laugh.", '좋아요, 마지막이자 제가 제일 좋아하는 질문이에요. 지금까지 가장 크게 망한 요리는 뭐예요? 저는 부모님께 갈비 해드리다가 화재 경보기를 울린 적이 있어서, 절대 안 웃겠다고 약속할게요.']
    ],
    v: [['specialty', '특기 요리'], ['basic', '기본적인'], ['cookbook', '요리책'], ["plan one's meals", '식단을 짜다'], ['go grocery shopping', '장 보러 가다'], ['whatever', '~하는 무엇이든'], ['disaster', '재앙, 대실패'], ['set off', '(경보를) 울리게 하다'], ['smoke alarm', '화재 경보기'], ['I promise', '약속해요']]
  }]
},
{
  id: 'rp-clinic', group: '롤플레이', icon: '🏥', title: '병원 예약 세트',
  desc: '병원에 전화해 진료 문의(11) → 예약일에 일이 생겨 일정 변경(12) → 약속·예약을 바꿔야 했던 경험(13). 미용실·치과 예약으로도 그대로 응용돼요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You have had a toothache for a few days. Call a dental clinic and ask three or four questions to make an appointment.",
    qk: '상황극을 해주세요. 며칠째 이가 아픕니다. 치과에 전화해서 예약을 위해 3~4가지 질문하세요.',
    tip: '증상을 먼저 짧게 설명하고 질문 시작. 진료 시간 → 대기 → 비용·보험 순으로, 대답에 "Oh, great" 같은 반응을 꼭 끼우세요.',
    p: [
      ['Opening', "Hi, is this Smile Dental Clinic? Hi. I've had a pretty bad toothache for the past three days, so I'd like to come in and get it checked. I just have a few questions first.", '안녕하세요, 스마일 치과죠? 네. 제가 사흘째 이가 꽤 아파서 진료를 받으러 가고 싶은데요. 먼저 몇 가지만 여쭤볼게요.'],
      ['Q1', "First, are you open on weekends? I work in an office on weekdays, so it's hard for me to get away. Oh, you're open Saturday mornings until one? Perfect.", '먼저 주말에도 진료하시나요? 평일엔 회사에 있어서 빠져나가기가 어렵거든요. 아, 토요일은 오후 1시까지요? 딱 좋네요.'],
      ['Q2', "Next, do I need an appointment, or can I just walk in? I'm asking because I really don't want to wait for hours with this pain. Oh, appointments are recommended? Then could you put me down for this Saturday at ten?", '다음으로, 예약이 필요한가요, 아니면 그냥 가도 되나요? 이렇게 아픈데 몇 시간씩 기다리고 싶진 않아서요. 아, 예약하는 게 좋다고요? 그럼 이번 토요일 10시로 잡아주시겠어요?'],
      ['Q3', "And roughly how much does a check-up cost, including an X-ray? Is it covered by national health insurance? Mostly covered? Oh, that's a relief.", '그리고 엑스레이 포함해서 검진 비용이 대략 얼마인가요? 국민건강보험이 적용되나요? 대부분 적용된다고요? 아, 다행이네요.'],
      ['Wrap-up', "Okay, so Saturday at ten. Should I bring anything, like my ID card? Got it. Thank you so much. See you on Saturday!", '네, 그럼 토요일 10시요. 신분증 같은 거 챙겨 가야 하나요? 알겠습니다. 정말 감사해요. 토요일에 뵐게요!']
    ],
    v: [['toothache', '치통'], ['get it checked', '진찰받다'], ['get away', '(일에서) 빠져나오다'], ['walk in', '예약 없이 가다'], ['put me down for', '~로 (예약) 잡아주다'], ['roughly', '대략'], ['check-up', '검진'], ['be covered by (health) insurance', '(건강)보험이 적용되다'], ["that's a relief", '다행이다'], ['got it', '알겠습니다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. On the morning of your appointment, an urgent meeting came up at work. Call the clinic, explain the situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 예약 당일 아침, 회사에 급한 회의가 잡혔습니다. 병원에 전화해 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '사과 + 이유를 먼저. 대안1(오늘 오후 → 꽉 참 NO) → 대안2(다음 주 평일 저녁 → YES). 취소 수수료가 있는지 묻는 디테일도 좋아요.',
    p: [
      ['Opening', "Hi, this is Hwanjun Kim. I have an appointment at ten this morning. I'm really sorry to call so last minute, but something came up at work. My boss just called an urgent meeting about a security issue, and I have to be there. I don't think I can make it at ten.", '안녕하세요, 김환준인데요. 오늘 오전 10시에 예약이 돼 있어요. 너무 급하게 연락드려서 정말 죄송한데, 회사에 일이 생겼어요. 팀장님이 방금 보안 문제로 급한 회의를 잡아서 꼭 가야 해요. 10시에는 못 갈 것 같아요.'],
      ['Suggestion 1', "Is there any chance I could come in later today instead, maybe around three or four? The meeting should be over by then. Oh, you close at one on Saturdays. Right, I forgot. Hmm, that's a shame.", '혹시 대신 오늘 오후, 3시나 4시쯤 갈 수 있을까요? 그때쯤이면 회의가 끝날 것 같아서요. 아, 토요일은 1시에 닫으시죠. 맞다, 깜빡했네요. 음, 아쉽네요.'],
      ['Suggestion 2', "Then how about a weekday evening next week? I could leave work a bit early on Tuesday or Wednesday. Do you have anything after six? Tuesday at six thirty? That works for me. And is there a cancellation fee for today? No? Oh, thank you so much.", '그럼 다음 주 평일 저녁은 어떨까요? 화요일이나 수요일엔 조금 일찍 퇴근할 수 있어요. 6시 이후에 자리가 있나요? 화요일 6시 반이요? 좋아요. 그리고 오늘 취소 수수료가 있나요? 없다고요? 아, 정말 감사합니다.'],
      ['Wrap-up', "I really appreciate your understanding. I'll take some painkillers until then. See you on Tuesday!", '이해해 주셔서 정말 감사해요. 그때까지 진통제 먹고 버틸게요. 화요일에 뵐게요!']
    ],
    v: [['last minute', '촉박하게'], ['call a meeting', '회의를 소집하다'], ['make it', '(시간에) 가다'], ['is there any chance ~?', '혹시 ~할 수 있을까요?'], ['be over', '끝나다'], ["that's a shame", '아쉽네요'], ['That works for me.', '저는 괜찮아요(좋아요).'], ['cancellation fee', '취소 수수료'], ['appreciate your understanding', '이해해 주셔서 감사하다'], ['painkiller', '진통제']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had to change or cancel an appointment at the last minute? Tell me what happened and how you dealt with it.',
    qk: '상황극이 끝났습니다. 약속이나 예약을 막판에 바꾸거나 취소해야 했던 적이 있나요? 무슨 일이 있었고 어떻게 대처했나요?',
    tip: 'Problem 과거경험. 상대가 기분 상한 장면(타인의 감정) → 내가 만회한 방법 → 교훈. 약속 돌발 답변과 소재를 바꿔 쓰면 외울 게 줄어요.',
    p: [
      ['MP', "Yes. About a year ago, I had to cancel a birthday dinner with my mom at the very last minute, and I still feel bad about it.", '네. 1년쯤 전에 엄마 생신 저녁 약속을 정말 막판에 취소해야 했는데, 아직도 마음에 걸려요.'],
      ['Body', "I'd booked a nice Italian restaurant weeks in advance, because my mom had always wanted to try it. But that afternoon, we had a security incident at work, and my whole team had to stay late to deal with it. I called my mom around five. She said, 'It's okay, work comes first,' but I could tell from her voice that she was really disappointed.", '엄마가 늘 가보고 싶어 하셨던 이탈리안 식당을 몇 주 전에 예약해 뒀어요. 그런데 그날 오후 회사에 보안 사고가 터져서 팀 전체가 대응하느라 야근을 해야 했어요. 다섯 시쯤 엄마한테 전화했더니 "괜찮아, 일이 먼저지"라고 하셨지만, 목소리만 들어도 정말 실망하신 게 느껴졌어요.'],
      ['Body', "So I called the restaurant, and luckily they let me move the reservation to the next Saturday. Then, to make up for it, I secretly invited my aunt and my cousins too. When my mom walked in and saw everyone, she was so surprised that she covered her mouth with both hands.", '그래서 식당에 전화했더니 다행히 다음 주 토요일로 예약을 옮겨줬어요. 그리고 만회하려고 이모랑 사촌들까지 몰래 초대했어요. 엄마가 들어와서 다들 있는 걸 보고는 너무 놀라서 두 손으로 입을 막으셨어요.'],
      ['Conclusion', "Long story short, it turned into a better birthday than the original plan. But I learned that when you have to cancel, the most important thing is to make it up to people quickly.", '결론만 말하면, 원래 계획보다 더 좋은 생일이 됐어요. 그래도 취소해야 할 땐 빨리 만회하는 게 제일 중요하다는 걸 배웠어요.']
    ],
    v: [['feel bad about', '~이 마음에 걸리다'], ['in advance', '미리'], ['security incident', '보안 사고'], ['stay late', '야근하다'], ['come first', '우선이다'], ['I could tell', '~임을 알 수 있었다'], ['move a reservation', '예약을 옮기다'], ['make up for', '~을 만회하다'], ["cover one's mouth", '입을 가리다'], ['turn into', '~이 되다']]
  }]
},
{
  id: 'rp-repair', group: '롤플레이', icon: '🔧', title: '가전 고장·수리 세트',
  desc: '새 가전에 대해 문의(11) → 산 물건이 고장(12: 수리·교환 요청) → 물건이 고장 났던 경험(13). 쇼핑·환불 세트와 같은 흐름이라 표현을 섞어 쓸 수 있어요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to buy a new washing machine. Call the store and ask three or four questions about the washing machine.",
    qk: '상황극을 해주세요. 새 세탁기를 사려고 합니다. 매장에 전화해서 세탁기에 대해 3~4가지 질문하세요.',
    tip: '내 상황(4인 가족, 좁은 세탁 공간)을 질문에 녹이면 질문이 자연스러워져요. 크기 → 소음 → 설치·배송 순서.',
    p: [
      ['Opening', "Hi, I'm calling about washing machines. I saw your ad online, and I'm thinking about getting a new one. Do you have a few minutes to answer some questions?", '안녕하세요, 세탁기 때문에 전화드렸어요. 온라인 광고를 보고 새로 하나 살까 생각 중이에요. 몇 가지 질문에 답해주실 시간 괜찮으세요?'],
      ['Q1', "First, there are four of us, including two boys who come home covered in dirt every day, but our laundry space is really narrow. Do you have any compact models that can still handle a lot of laundry? Oh, there's a slim one that's only fifty centimeters wide but holds twelve kilos? That sounds perfect.", '먼저 저희가 네 식구고 매일 흙투성이로 오는 아들이 둘인데, 세탁 공간이 정말 좁아요. 빨래를 많이 돌릴 수 있는 소형 모델이 있나요? 아, 폭은 50cm밖에 안 되는데 12kg까지 되는 슬림형이 있다고요? 딱이네요.'],
      ['Q2', "Next, how loud is it? I usually do laundry at night after work, and I don't want to bother my neighbors. Oh, it has a quiet mode for nighttime? Great, that's a big plus.", '다음으로 소음은 어느 정도인가요? 보통 퇴근 후 밤에 빨래를 해서 이웃에게 피해를 주고 싶지 않거든요. 아, 야간용 저소음 모드가 있다고요? 좋네요, 큰 장점이에요.'],
      ['Q3', "And do you deliver and install it? Can you also take away my old machine? Free installation, and ten dollars to take the old one? That's reasonable.", '그리고 배송이랑 설치도 해주시나요? 기존 세탁기도 수거해 가실 수 있나요? 설치는 무료고, 기존 제품 수거는 만 원이요? 합리적이네요.'],
      ['Wrap-up', "Alright, I think I'll order it today. Would it be possible to get it delivered by this weekend? Saturday afternoon? Perfect. Thanks a lot for your help!", '좋아요, 오늘 주문할게요. 이번 주말까지 배송받는 게 가능할까요? 토요일 오후요? 완벽해요. 도와주셔서 감사합니다!']
    ],
    v: [["I'm calling about", '~ 때문에 전화드렸어요'], ['compact', '소형의'], ['narrow', '좁은'], ['do laundry', '빨래하다'], ['bother', '방해하다, 피해를 주다'], ['a big plus', '큰 장점'], ['install', '설치하다'], ['take away', '수거해 가다'], ['reasonable', '합리적인'], ['get it delivered', '배송받다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. The washing machine was delivered, but it makes a loud banging noise and leaks water. Call the store, explain the problem, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 세탁기가 배송됐는데 쾅쾅 큰 소리가 나고 물이 샙니다. 매장에 전화해 문제를 설명하고 2~3가지 대안을 제시하세요.',
    tip: '문제는 구체적으로(언제, 어떤 소리, 물이 어디로). 대안1(새 제품 교환 → 재고 없음 NO) → 대안2(기사 방문 수리 + 보상 → YES).',
    p: [
      ['Opening', "Hi, I bought a slim washing machine from you last week, and it was delivered on Saturday. But I'm afraid there's a problem. Every time it starts spinning, it makes this really loud banging noise, like someone's hitting it with a hammer. And this morning, I found water all over the floor. My downstairs neighbor even came up to check if everything was okay.", '안녕하세요, 지난주에 슬림 세탁기를 샀고 토요일에 배송받았는데요. 죄송하지만 문제가 있어요. 탈수만 시작하면 누가 망치로 치는 것처럼 쾅쾅 큰 소리가 나요. 그리고 오늘 아침엔 바닥에 물이 흥건했어요. 아랫집 분이 괜찮냐고 올라와 보셨을 정도예요.'],
      ['Suggestion 1', "Since it's brand new, I'd like to exchange it for a new one. Could you send a replacement this week? Oh, that model is out of stock for a month? Hmm, that's a problem. I can't go a month without doing laundry.", '새 제품이니까 새것으로 교환하고 싶어요. 이번 주에 교환 제품을 보내주실 수 있나요? 아, 그 모델이 한 달간 품절이라고요? 음, 곤란하네요. 한 달 동안 빨래를 못 할 순 없어요.'],
      ['Suggestion 2', "Then could you send a technician to fix it as soon as possible? Maybe it just wasn't installed properly. And since this has been a lot of trouble, would you be able to give me a discount or a gift card? Tomorrow evening, and a fifty-dollar gift card? Okay, that sounds fair.", '그럼 최대한 빨리 기사님을 보내서 고쳐주실 수 있나요? 설치가 제대로 안 된 것일 수도 있으니까요. 그리고 꽤 번거로웠으니 할인이나 상품권을 주실 수 있을까요? 내일 저녁에, 5만 원 상품권이요? 네, 그 정도면 괜찮네요.'],
      ['Wrap-up', "Thanks for sorting this out so quickly. If it still doesn't work after the repair, though, I'd like a full refund. I'll see the technician tomorrow.", '빨리 처리해 주셔서 감사해요. 그래도 수리 후에도 안 되면 전액 환불받고 싶어요. 내일 기사님 뵐게요.']
    ],
    v: [["I'm afraid", '유감스럽게도'], ['spin', '(세탁기가) 탈수하다, 돌다'], ['banging noise', '쾅쾅 소리'], ['water all over the floor', '바닥에 온통 물'], ['exchange A for B', 'A를 B로 교환하다'], ['replacement', '교환품, 대체품'], ['out of stock', '품절된'], ['technician', '수리 기사'], ['sound fair', '공정해 보이다'], ['sort out', '해결하다'], ['full refund', '전액 환불']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem with something you bought? Tell me what happened and how you solved it.',
    qk: '상황극이 끝났습니다. 산 물건에 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 해결했는지 말해주세요.',
    tip: '물건 + 시점 MP → 문제 발생 → 해결 과정(답답함 → 의외의 친절) → 교훈. 상담원의 반응이 타인의 감정 디테일이 돼요.',
    p: [
      ['MP', "Yes. Last winter, the noise-canceling headphones I'd bought just two months before suddenly stopped working on the left side.", '네. 지난겨울에 산 지 두 달밖에 안 된 노이즈캔슬링 헤드폰이 갑자기 왼쪽이 안 들렸어요.'],
      ['Body', "They weren't cheap, and I used them every day on the subway, so I was really annoyed. I tried everything: resetting them, updating the app, even watching YouTube repair videos. Nothing worked. Then I found out the receipt was nowhere to be found, because I'd thrown away the box.", '싸지도 않았고 지하철에서 매일 쓰던 거라 정말 짜증이 났어요. 초기화, 앱 업데이트, 유튜브 수리 영상까지 다 해봤는데 아무것도 안 됐어요. 그런데 상자를 버리는 바람에 영수증도 어디에도 없더라고요.'],
      ['Body', "I went to the service center anyway, expecting a long argument. But the staff member just checked the serial number and said it was still under warranty. She even felt bad that I'd wasted a whole weekend trying to fix it myself. They gave me a brand-new pair on the spot.", '그래도 길게 실랑이할 각오를 하고 서비스센터에 갔어요. 그런데 직원분이 시리얼 번호만 확인하더니 아직 보증 기간이라고 하셨어요. 제가 혼자 고치려고 주말을 통째로 날렸다니까 안타까워하시기까지 했어요. 그 자리에서 새 제품으로 바꿔주셨어요.'],
      ['Conclusion', "Lesson learned: don't waste time trying to fix things yourself, and always register your products online.", '교훈은 이거예요. 혼자 고치느라 시간 낭비하지 말고, 제품은 꼭 온라인으로 등록해 둘 것.']
    ],
    v: [['noise-canceling', '소음 차단의'], ['stop working', '작동을 멈추다'], ['annoyed', '짜증 난'], ['reset', '초기화하다'], ['nowhere to be found', '어디에도 없는'], ['throw away', '버리다'], ['serial number', '일련번호'], ['under warranty', '보증 기간 중인'], ['on the spot', '그 자리에서'], ['lesson learned', '교훈을 얻었다']]
  }]
},
{
  id: 'rp-hotel', group: '롤플레이', icon: '🛎️', title: '호텔 예약 세트',
  desc: '호텔에 객실·시설 문의(11) → 도착했더니 예약이 잘못됨(12) → 여행 중 숙소 문제 경험(13). 여행 예약 세트와 함께 준비하세요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You are planning a trip and want to stay at a hotel. Call the hotel and ask three or four questions about the rooms and facilities.",
    qk: '상황극을 해주세요. 여행을 계획 중이고 호텔에 묵으려 합니다. 호텔에 전화해서 객실과 시설에 대해 3~4가지 질문하세요.',
    tip: '여행 목적(부모님 결혼기념일)과 인원(여섯 명)을 Opening에 넣으면 질문마다 이유가 생겨요. 객실 → 조식 → 주차·셔틀 순.',
    p: [
      ['Opening', "Hello, is this the Ocean View Hotel in Gangneung? Hi. I'm planning a family trip there next month for my parents' anniversary. It'll be six of us: my parents, my wife, our two boys, and me. So I have a few questions about your rooms.", '안녕하세요, 강릉 오션뷰 호텔인가요? 네. 다음 달에 부모님 결혼기념일 기념으로 가족 여행을 계획 중이에요. 부모님, 아내, 두 아들, 저까지 여섯 명이에요. 그래서 객실에 대해 몇 가지 여쭤볼게요.'],
      ['Q1', "First, do you have any rooms with an ocean view for the second weekend of next month? We need two rooms: a regular room for my parents and a family room for the four of us. Oh, you have them next to each other on the tenth floor? Wonderful.", '먼저 다음 달 둘째 주 주말에 바다 전망 객실이 있나요? 부모님이 쓰실 일반 객실 하나랑 우리 넷이 쓸 패밀리룸 하나, 이렇게 두 개가 필요해요. 아, 10층에 나란히 있다고요? 좋네요.'],
      ['Q2', "Next, is breakfast included? My dad is really picky about breakfast, so I want to make sure. A buffet with Korean and Western food? He'll love that, and so will my boys. Are kids under twelve free?", '다음으로 조식 포함인가요? 아빠가 아침밥에 엄청 까다로우셔서 확실히 하고 싶어요. 한식이랑 양식 뷔페요? 아빠도 아이들도 좋아하겠네요. 12세 미만 아이들은 무료인가요?'],
      ['Q3', "And we're taking the KTX, so is there a shuttle bus from Gangneung Station? Every thirty minutes? Perfect. Oh, one more thing. Is there anything special you can do for an anniversary, like a cake? A small cake and a bottle of wine for free? Wow, that's so thoughtful.", '그리고 KTX를 타고 가는데 강릉역에서 셔틀버스가 있나요? 30분마다요? 완벽해요. 아, 하나 더요. 케이크 같은 기념일 이벤트도 해주시나요? 작은 케이크랑 와인 한 병을 무료로요? 와, 정말 세심하시네요.'],
      ['Wrap-up', "Great. Please book both rooms under the name Hwanjun Kim, and could you keep the cake a secret? Thank you so much!", '좋아요. 두 방 모두 김환준 이름으로 예약해 주시고, 케이크는 비밀로 해주시겠어요? 정말 감사해요!']
    ],
    v: [['anniversary', '기념일'], ['ocean view', '바다 전망'], ['be included', '포함되다'], ['picky about', '~에 까다로운'], ['make sure', '확실히 하다'], ['shuttle bus', '셔틀버스'], ['every thirty minutes', '30분마다'], ['thoughtful', '세심한, 사려 깊은'], ['book ~ under the name', '~ 이름으로 예약하다'], ['keep ~ a secret', '~을 비밀로 하다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. When you arrive at the hotel, the front desk says they have only one room under your name, not two. Explain the situation and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 호텔에 도착하니 프런트에서 예약이 두 개가 아니라 한 개만 되어 있다고 합니다. 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '대면 상황 + 화가 나도 정중하게. 증거(확인 메일) 제시 → 대안1(같은 층 방 → 만실 NO) → 대안2(업그레이드/근처 호텔 + 비용 부담 → YES).',
    p: [
      ['Opening', "Excuse me, I think there's been a mistake. I definitely booked two ocean-view rooms, not one. Here's the confirmation email on my phone. See? Two rooms, under Hwanjun Kim. My parents have been traveling all day, and my boys are getting cranky, so I need to sort this out quickly.", '실례지만 착오가 있는 것 같아요. 분명히 바다 전망 방을 하나가 아니라 두 개 예약했어요. 여기 휴대폰에 확인 메일 있어요. 보이시죠? 김환준 이름으로 방 두 개요. 부모님은 하루 종일 이동하셔서 피곤하시고 아이들은 슬슬 짜증을 내서 빨리 해결해야 해요.'],
      ['Suggestion 1', "Could you just give us another ocean-view room on the same floor? Oh, you're fully booked this weekend? Even a city-view room? Nothing at all? Hmm, that's really not ideal.", '그냥 같은 층에 바다 전망 방 하나 더 주실 수 있나요? 아, 이번 주말 만실이라고요? 시티뷰 방도요? 하나도 없다고요? 음, 정말 곤란하네요.'],
      ['Suggestion 2', "Then how about this? Could you upgrade the room we have to a family suite with two bedrooms, big enough for all six of us, at no extra charge, since this was your mistake? You have one suite left? Great. And my parents' anniversary cake is still on, right? Okay, perfect.", '그럼 이건 어떨까요? 호텔 측 실수니까 지금 방을 우리 여섯이 다 묵을 수 있는 침실 두 개짜리 패밀리 스위트로 추가 비용 없이 업그레이드해 주실 수 있나요? 스위트룸이 하나 남았다고요? 좋아요. 그리고 부모님 기념일 케이크는 그대로 준비되는 거죠? 네, 완벽해요.'],
      ['Wrap-up', "Thank you for handling this so quickly. My parents are going to be thrilled when they see the suite, and the boys are going to fight over the best bed. Could we get the keys now?", '빨리 처리해 주셔서 감사해요. 부모님이 스위트룸 보시면 엄청 좋아하실 거고, 아이들은 제일 좋은 침대를 두고 싸우겠네요. 지금 키 받을 수 있을까요?']
    ],
    v: [["there's been a mistake", '착오가 있었다'], ['confirmation email', '예약 확인 메일'], ['sort this out', '이 문제를 해결하다'], ['fully booked', '만실인, 예약이 꽉 찬'], ['not ideal', '곤란한, 이상적이지 않은'], ['upgrade A to B', 'A를 B로 업그레이드하다'], ['at no extra charge', '추가 요금 없이'], ['be still on', '여전히 유효하다'], ['handle', '처리하다'], ['thrilled', '매우 기쁜']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem with accommodations while traveling? Tell me what happened and how you handled it.',
    qk: '상황극이 끝났습니다. 여행 중 숙소에 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 대처했나요?',
    tip: '사진과 다른 숙소(사실) → 실망 → 친구들의 반응(타인) → 의외의 해결. "사진이 전부가 아니다"라는 교훈으로 깔끔하게.',
    p: [
      ['MP', "Yes. A few years ago, I booked a guesthouse in Busan for a trip with my friends, and it looked nothing like the pictures.", '네. 몇 년 전에 친구들이랑 부산 여행을 가려고 게스트하우스를 예약했는데, 사진이랑 완전 딴판이었어요.'],
      ['Body', "Online, it had a big sunny room with a sea view. But when we got there, the room was tiny, it smelled like cigarettes, and the 'sea view' was a small window where you could see a slice of the ocean between two buildings if you leaned out. One of my friends took a photo of it and said, 'Found the ocean!' We laughed, but honestly, we were pretty upset, because I'd been the one who booked it.", '온라인에서는 바다가 보이는 크고 밝은 방이었어요. 그런데 도착해 보니 방은 코딱지만 하고 담배 냄새가 났고, "오션뷰"는 몸을 내밀어야 건물 두 개 사이로 바다가 손톱만큼 보이는 작은 창문이었어요. 친구 하나가 그걸 사진 찍으면서 "바다 찾았다!" 했죠. 웃긴 했는데 솔직히 꽤 속상했어요. 제가 예약한 거였거든요.'],
      ['Body', "So I went down and politely showed the owner the photos from the website. She was embarrassed and admitted the pictures were of a different room that was being repaired. She gave us a partial refund and recommended a seafood restaurant run by her cousin, where we got free fried shrimp.", '그래서 내려가서 사장님께 웹사이트 사진을 정중하게 보여드렸어요. 사장님은 민망해하시면서 사진은 수리 중인 다른 방이라고 인정하셨어요. 일부 환불해 주시고, 사촌분이 하는 횟집을 추천해 주셨는데 거기서 새우튀김을 서비스로 받았어요.'],
      ['Conclusion', "Since then, I always read reviews with photos taken by real guests. Pictures from the owner don't tell the whole story.", '그 후로는 항상 실제 투숙객이 찍은 사진 리뷰를 읽어요. 주인이 올린 사진이 전부를 말해주진 않거든요.']
    ],
    v: [['look nothing like', '~와 전혀 다르다'], ['tiny', '아주 작은'], ['a slice of', '~의 한 조각'], ['lean out', '몸을 내밀다'], ['upset', '속상한'], ['politely', '정중하게'], ['admit', '인정하다'], ['partial refund', '부분 환불'], ['run by', '~가 운영하는'], ["don't tell the whole story", '전부를 말해주지 않는다']]
  }]
},
{
  id: 'rp-car', group: '롤플레이', icon: '🚗', title: '렌터카 세트',
  desc: '렌터카 업체에 문의(11) → 차를 빌렸는데 고장·사고(12) → 차나 교통수단 관련 문제 경험(13). 교통 돌발과 소재를 공유해요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to rent a car for a trip. Call the car rental company and ask three or four questions about renting a car.",
    qk: '상황극을 해주세요. 여행을 위해 차를 빌리려고 합니다. 렌터카 회사에 전화해서 3~4가지 질문하세요.',
    tip: '차종 → 보험 → 반납 조건(연료·시간) 순서가 자연스러워요. 각 질문 앞에 이유(가족 4명, 초행길)를 붙이세요.',
    p: [
      ['Opening', "Hi, I'm calling to ask about renting a car on Jeju Island. I'm going there with my wife, my two boys, and my parents next month, and I've never rented a car before, so I have a few questions.", '안녕하세요, 제주도 렌터카 문의 때문에 전화드렸어요. 다음 달에 아내, 두 아들, 부모님이랑 같이 가는데 차를 빌려본 적이 없어서 몇 가지 여쭤볼게요.'],
      ['Q1', "First, what kind of cars do you have for six people with luggage? It's four adults and two kids, with three big suitcases. A seven-seat SUV? That sounds good. Is it an electric car or a gas car? Electric? Oh, are there enough charging stations on the island? Everywhere? Okay, great.", '먼저 여섯 명이 짐까지 실을 수 있는 차로는 어떤 게 있나요? 어른 넷에 아이 둘이고, 큰 캐리어가 세 개예요. 7인승 SUV요? 좋네요. 전기차인가요, 휘발유차인가요? 전기차요? 아, 섬에 충전소가 충분한가요? 어디에나 있다고요? 네, 좋아요.'],
      ['Q2', "Next, what kind of insurance do you offer? Since I'll be driving on roads I don't know, I'd like full coverage. Full coverage is an extra twenty dollars a day? That's fine. Better safe than sorry.", '다음으로 보험은 어떤 게 있나요? 모르는 길을 운전할 거라 완전 자차 보험을 들고 싶어요. 하루에 2만 원 추가라고요? 괜찮아요. 돌다리도 두들겨 보고 건너야죠.'],
      ['Q3', "And what are the rules for returning the car? Do I need to charge it back to full? Eighty percent is fine? Got it. And if our flight is delayed, can I return it a bit late? Up to an hour is okay? Perfect.", '그리고 반납 규정은 어떻게 되나요? 완충해서 돌려드려야 하나요? 80%면 된다고요? 알겠어요. 그리고 비행기가 지연되면 조금 늦게 반납해도 되나요? 한 시간까지는 괜찮다고요? 완벽해요.'],
      ['Wrap-up', "Okay, I'd like to book the SUV for three days, from the fifteenth. Should I pick it up at the airport? Thank you, you've been really helpful!", '네, 15일부터 3일간 SUV로 예약할게요. 공항에서 픽업하면 되나요? 감사합니다, 정말 도움이 많이 됐어요!']
    ],
    v: [['rent a car', '차를 빌리다'], ['luggage', '짐'], ['electric car', '전기차'], ['charging station', '충전소'], ['full coverage', '완전 보장 보험'], ['better safe than sorry', '조심해서 나쁠 것 없다'], ['return', '반납하다'], ['be delayed', '지연되다'], ['pick up', '(차를) 인수하다'], ["you've been really helpful", '큰 도움이 됐어요']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. While driving the rental car, a warning light came on and the car stopped working. Call the rental company, explain the situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 렌터카를 운전하던 중 경고등이 켜지고 차가 멈췄습니다. 렌터카 회사에 전화해 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '위치·상황·안전 여부를 먼저. 대안1(그 자리에서 수리 → 2시간 대기 NO) → 대안2(대체 차량 배달 + 택시비 → YES). 가족 걱정(감정)을 섞으세요.',
    p: [
      ['Opening', "Hi, I rented an SUV from you yesterday, and we've got a problem. We were driving along the coastal road near Hyeopjae Beach, and suddenly a red warning light came on and the car just died. We pulled over safely, but it won't start again. My parents are with me, and it's getting really hot in here.", '안녕하세요, 어제 SUV를 빌렸는데 문제가 생겼어요. 협재해수욕장 근처 해안도로를 달리던 중에 갑자기 빨간 경고등이 켜지더니 차가 그냥 멈췄어요. 안전하게 갓길에 세웠는데 시동이 다시 안 걸려요. 부모님이랑 같이 있는데 차 안이 너무 더워지고 있어요.'],
      ['Suggestion 1', "Could you send a mechanic to fix it here? Oh, it would take about two hours for someone to get here? Hmm, that's too long. My parents can't wait in this heat for two hours.", '정비 기사님을 보내서 여기서 고쳐주실 수 있나요? 아, 오는 데 두 시간쯤 걸린다고요? 음, 너무 길어요. 부모님이 이 더위에 두 시간을 기다리실 순 없어요.'],
      ['Suggestion 2', "Then how about this? We'll take a taxi to the café right next to the beach and wait there. Could you bring a replacement car to that café, and cover our taxi fare? Within an hour, and you'll refund the taxi? That works. Thank you.", '그럼 이렇게 하면 어떨까요? 저희는 택시 타고 해변 바로 옆 카페로 가서 기다릴게요. 대체 차량을 그 카페로 가져다주시고 택시비를 부담해 주시겠어요? 한 시간 안에, 택시비도 환불해 주신다고요? 좋아요. 감사합니다.'],
      ['Wrap-up', "I'll text you the name of the café. And just to make sure, we won't be charged for the lost time, right? Okay, great. See you soon.", '카페 이름은 문자로 보내드릴게요. 그리고 확실히 하려고 여쭤보는데, 손해 본 시간에 대해서는 요금이 안 나가는 거죠? 네, 좋아요. 이따 뵐게요.']
    ],
    v: [['coastal road', '해안도로'], ['warning light', '경고등'], ['come on', '(불이) 켜지다'], ['die', '(차가) 멈추다, 꺼지다'], ['pull over', '차를 길가에 세우다'], ["won't start", '시동이 안 걸리다'], ['mechanic', '정비사'], ['replacement car', '대체 차량'], ['cover the fare', '요금을 부담하다'], ['be charged for', '~에 대해 요금이 청구되다']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever had a problem while driving or using transportation? Tell me what happened in detail.',
    qk: '상황극이 끝났습니다. 운전하거나 교통수단을 이용하다 문제가 생긴 적이 있나요? 무슨 일이 있었는지 자세히 말해주세요.',
    tip: '초보 운전 시절 첫 경험 + 문제 경험의 결합. 당황(감정) → 낯선 사람의 도움(타인) → 지금의 습관(교훈)으로 정리.',
    p: [
      ['MP', "Yes. Right after I got my driver's license, I got a flat tire on the highway in the middle of the night. It was one of the scariest moments of my life.", '네. 운전면허를 따자마자 한밤중에 고속도로에서 타이어가 펑크 났어요. 인생에서 가장 무서웠던 순간 중 하나였어요.'],
      ['Body', "I was driving my dad's car back to Seoul from my cousin's wedding. Suddenly, I heard a loud pop, and the car started shaking. I managed to pull over onto the shoulder, but trucks were flying past me, and the whole car shook every time. I had no idea how to change a tire, and to make matters worse, my phone was at five percent.", '사촌 결혼식에 갔다가 아빠 차를 몰고 서울로 돌아오던 길이었어요. 갑자기 펑 하는 소리가 나더니 차가 흔들리기 시작했어요. 간신히 갓길에 세웠는데 트럭들이 쌩쌩 지나갈 때마다 차 전체가 흔들렸어요. 타이어 가는 법도 몰랐는데, 설상가상으로 휴대폰 배터리는 5%였어요.'],
      ['Body', "I called my insurance company with shaking hands, and they said a tow truck would come in forty minutes. While I was waiting, a highway patrol car stopped behind me and turned on its lights to keep me safe. The officer said, 'First time? Don't worry, it happens to everyone.' That really calmed me down.", '떨리는 손으로 보험사에 전화했더니 견인차가 40분 뒤에 온다고 했어요. 기다리는 동안 고속도로 순찰차가 제 뒤에 서서 안전하게 경광등을 켜줬어요. 경찰관이 "처음이에요? 걱정 마요, 누구나 겪어요"라고 했는데 그게 정말 마음을 진정시켜 줬어요.'],
      ['Conclusion', "Since then, I always check my tires before a long drive, and I keep a power bank in the car. My dad still teases me about calling him crying that night.", '그 후로는 장거리 운전 전에 항상 타이어를 확인하고, 차에 보조배터리를 둬요. 아빠는 아직도 그날 밤 제가 울면서 전화했다고 놀리세요.']
    ],
    v: [["get a driver's license", '운전면허를 따다'], ['flat tire', '펑크 난 타이어'], ['pop', '펑 하는 소리'], ['shoulder', '갓길'], ['fly past', '쌩 지나가다'], ['change a tire', '타이어를 갈다'], ['tow truck', '견인차'], ['highway patrol', '고속도로 순찰대'], ['calm ~ down', '~를 진정시키다'], ['power bank', '보조배터리']]
  }]
},
{
  id: 'rp-gym', group: '롤플레이', icon: '🏋️‍♀️', title: '헬스장 등록 세트',
  desc: '헬스장·운동 시설 등록 문의(11) → 다쳐서 운동을 못 하게 됨(12: 일시정지·양도·환불) → 운동하다 다친 경험(13). 헬스·요가 서베이와 연결돼요.',
  items: [{
    t: 'RP11 질문', q: "I'd like to give you a situation and ask you to act it out. You want to join a new gym. Call the gym and ask three or four questions to get the information you need.",
    qk: '상황극을 해주세요. 새 헬스장에 등록하려고 합니다. 헬스장에 전화해서 필요한 정보를 얻기 위해 3~4가지 질문하세요.',
    tip: '운영 시간 → 요금·프로모션 → PT·샤워 시설. "Is there a trial?" 같은 질문으로 신중한 소비자 캐릭터를 보여주세요.',
    p: [
      ['Opening', "Hi, I just moved to this neighborhood, and I'm looking for a gym near my place. I'd like to ask a few things about your membership.", '안녕하세요, 이 동네로 막 이사 왔는데 집 근처 헬스장을 찾고 있어요. 회원권에 대해 몇 가지 여쭤보고 싶어요.'],
      ['Q1', "First, what are your hours? I usually work out early in the morning before work, like six. Oh, you open at five thirty? Wow, that's early. Good.", '먼저 운영 시간이 어떻게 되나요? 저는 보통 출근 전 아침 6시쯤 운동하거든요. 아, 5시 반에 여신다고요? 와, 이르네요. 좋아요.'],
      ['Q2', "Next, how much is a membership? Is it cheaper if I sign up for a longer period? Six months is thirty percent cheaper than monthly? Hmm, tempting. But is there a free trial so I can check out the place first? A one-day pass? Great, I'll try that first.", '다음으로 회원권은 얼마예요? 길게 등록하면 더 저렴한가요? 6개월이 월 단위보다 30% 싸다고요? 음, 끌리네요. 그런데 먼저 둘러볼 수 있게 무료 체험이 있나요? 1일 이용권이요? 좋아요, 그거 먼저 해볼게요.'],
      ['Q3', "Last question. Are towels and workout clothes included, and do you have showers? I'm going straight to work after, so that's really important. All included? Perfect.", '마지막 질문이요. 수건이랑 운동복도 포함되고 샤워 시설도 있나요? 운동하고 바로 출근할 거라 정말 중요하거든요. 다 포함이라고요? 완벽해요.'],
      ['Wrap-up', "Okay, I'll stop by tomorrow morning for the one-day pass. Thanks for all the information!", '네, 내일 아침에 1일 이용권으로 들를게요. 알려주셔서 감사해요!']
    ],
    v: [['membership', '회원권'], ['work out', '운동하다'], ['sign up for', '~에 등록하다'], ['tempting', '끌리는, 솔깃한'], ['free trial', '무료 체험'], ['check out', '둘러보다, 확인하다'], ['one-day pass', '1일 이용권'], ['workout clothes', '운동복'], ['go straight to', '~로 바로 가다'], ['stop by', '들르다']]
  }, {
    t: 'RP12 해결', q: "I'm sorry, but there is a problem you need to resolve. You signed up for a six-month membership, but you hurt your knee and can't work out for two months. Call the gym, explain the situation, and offer two or three alternatives.",
    qk: '해결해야 할 문제가 있습니다. 6개월 회원권을 등록했는데 무릎을 다쳐 두 달간 운동을 못 하게 됐습니다. 헬스장에 전화해 상황을 설명하고 2~3가지 대안을 제시하세요.',
    tip: '증빙(진단서) 언급으로 신뢰감. 대안1(환불 → 규정상 불가 NO) → 대안2(일시정지 + 양도 가능 여부 → YES).',
    p: [
      ['Opening', "Hi, this is Hwanjun Kim. I signed up for a six-month membership about a month ago. Unfortunately, I hurt my knee playing soccer last weekend, and my doctor says I can't work out for at least two months. I have a doctor's note if you need it.", '안녕하세요, 김환준입니다. 한 달쯤 전에 6개월 회원권을 등록했는데요. 안타깝게도 지난 주말에 축구하다 무릎을 다쳐서, 의사가 최소 두 달은 운동하면 안 된대요. 필요하시면 진단서도 있어요.'],
      ['Suggestion 1', "So I was wondering if I could get a refund for the remaining months. Oh, long-term memberships aren't refundable? Hmm, I see. That's a bit disappointing.", '그래서 남은 기간을 환불받을 수 있을까 해서요. 아, 장기 회원권은 환불이 안 된다고요? 음, 그렇군요. 좀 아쉽네요.'],
      ['Suggestion 2', "Then could you pause my membership for two months and start it again when I'm better? With a doctor's note, you can pause it for up to three months? That's great. And if my knee takes longer to heal, could I transfer the rest to my friend? For a small fee? Okay, that sounds fair.", '그럼 두 달간 회원권을 일시정지하고 나으면 다시 시작할 수 있을까요? 진단서가 있으면 최대 3개월까지 정지가 된다고요? 좋네요. 그리고 무릎이 더 오래 걸리면 남은 기간을 친구한테 양도할 수 있나요? 약간의 수수료로요? 네, 합리적이네요.'],
      ['Wrap-up', "Thank you so much. I'll email you the doctor's note today. Hopefully I'll see you in two months!", '정말 감사해요. 오늘 진단서 이메일로 보낼게요. 두 달 뒤에 뵐 수 있으면 좋겠네요!']
    ],
    v: [['unfortunately', '안타깝게도'], ['hurt my knee', '무릎을 다치다'], ["doctor's note", '진단서, 소견서'], ['I was wondering if', '~할 수 있을까 해서요'], ['remaining', '남은'], ['refundable', '환불 가능한'], ['pause', '일시정지하다'], ['heal', '낫다'], ['transfer', '양도하다'], ['for a small fee', '약간의 수수료로']]
  }, {
    t: 'RP13 경험', q: 'That is the end of the situation. Have you ever gotten hurt while exercising or doing an activity? Tell me what happened.',
    qk: '상황극이 끝났습니다. 운동하거나 활동하다가 다친 적이 있나요? 무슨 일이 있었는지 말해주세요.',
    tip: '욕심(무리한 중량) → 부상(사실) → 트레이너·엄마의 반응(타인) → 교훈. 헬스 서베이 과거경험으로도 그대로 쓸 수 있어요.',
    p: [
      ['MP', "Yes. About a year ago, I hurt my back at the gym because I was trying to show off.", '네. 1년쯤 전에 헬스장에서 허세 부리다가 허리를 다쳤어요.'],
      ['Body', "I was doing deadlifts, and a guy next to me was lifting a lot more than I was. I got competitive, so I added way more weight than usual, without warming up properly. On the second rep, I felt something snap in my lower back. I couldn't even stand up straight. A trainer working nearby rushed over and helped me lie down, and he looked really worried.", '데드리프트를 하고 있었는데, 옆 사람이 저보다 훨씬 무겁게 들고 있었어요. 경쟁심이 생겨서 제대로 몸도 안 풀고 평소보다 훨씬 무거운 무게를 끼웠어요. 두 번째 반복에서 허리 아래쪽에서 뭔가 뚝 하는 느낌이 났어요. 똑바로 설 수도 없었죠. 근처에 있던 트레이너가 달려와서 눕는 걸 도와줬는데 정말 걱정스러운 얼굴이었어요.'],
      ['Body', "I had to take three days off work and walk like an old man for two weeks. The worst part was my mom. She came over with herbal medicine and lectured me the whole time, saying, 'Who were you trying to impress?' I had nothing to say.", '회사를 사흘 쉬어야 했고 2주 동안 노인처럼 걸어 다녔어요. 최악은 엄마였어요. 한약을 들고 오셔서 내내 "누구한테 잘 보이려고 그랬니?" 하고 잔소리하셨어요. 할 말이 없었죠.'],
      ['Conclusion', "Lesson learned. Now I always warm up for ten minutes, and I never compare myself to the guy next to me.", '교훈을 얻었죠. 이제는 항상 10분씩 몸을 풀고, 절대 옆 사람과 비교하지 않아요.']
    ],
    v: [['show off', '과시하다, 허세 부리다'], ['get competitive', '경쟁심이 생기다'], ['warm up', '몸을 풀다'], ['rep', '(운동) 반복 횟수'], ['snap', '뚝 하고 끊어지다(소리)'], ['stand up straight', '똑바로 서다'], ['rush over', '급히 달려오다'], ['take ~ days off', '~일 쉬다'], ['herbal medicine', '한약'], ['impress', '좋은 인상을 주다']]
  }]
},
{
  id: 'recycle', group: '돌발', icon: '♻️', title: '재활용',
  desc: '돌발 단골. 재활용 방식 묘사 → 재활용하다 겪은 문제(과거경험)로 자주 콤보 출제. RP13으로도 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about recycling in your country. What kinds of things do people recycle, and how do they do it?',
    qk: '당신 나라의 재활용에 대해 말해주세요. 사람들은 무엇을 어떻게 재활용하나요?',
    tip: '규칙 설명(사실) + 번거로움(감정) + 이웃 할머니(타인)로 3단 구성. "the more ~, the more ~" 같은 비교급 구문이 고급 문법 포인트.',
    p: [
      ['MP', "Recycling is a really big deal in Korea. Believe me, we're super strict about it compared to a lot of other countries.", '한국에서 재활용은 정말 중요한 일이에요. 정말이지 다른 많은 나라에 비해 굉장히 엄격해요.'],
      ['Body', "Basically, people have to sort their trash into categories like paper, plastic, glass, cans, and vinyl. Food waste goes into special bins. And for regular trash, you have to buy official garbage bags. The more trash you throw away, the more you pay, so people try to recycle as much as they can.", '기본적으로 종이, 플라스틱, 유리, 캔, 비닐 같은 종류별로 쓰레기를 분류해야 해요. 음식물 쓰레기는 전용 통에 버려요. 그리고 일반 쓰레기는 공식 종량제 봉투를 사야 해요. 많이 버릴수록 돈을 더 내니까 최대한 재활용하려고 해요.'],
      ['Body', "In my apartment complex, we can only take out recyclables on Thursday nights. To be honest, it can be a hassle, especially washing out food containers. But there's this elderly lady in my building who checks everyone's bags, and trust me, you don't want to get caught by her.", '저희 아파트 단지에선 목요일 밤에만 재활용품을 내놓을 수 있어요. 솔직히 번거로울 때도 있어요, 특히 음식 용기 씻는 거요. 그런데 저희 동에 모든 사람의 봉투를 확인하시는 할머니가 계신데, 진짜 그분한테 걸리면 안 돼요.'],
      ['Conclusion', "So yeah, it takes some effort, but I think it's worth it for the environment.", '네, 노력이 좀 들지만 환경을 위해선 그럴 가치가 있다고 생각해요.']
    ],
    v: [['a big deal', '중요한 일'], ['strict', '엄격한'], ['sort ~ into', '~을 …로 분류하다'], ['food waste', '음식물 쓰레기'], ['the more ~, the more ~', '~할수록 더 ~하다'], ['take out', '(쓰레기를) 내놓다'], ['recyclables', '재활용품'], ['a hassle', '번거로운 일'], ['get caught', '걸리다'], ['worth it', '그럴 가치가 있는']]
  }, {
    t: '과거경험', q: "Describe a specific time when you had trouble with recycling. Maybe you moved to a new place and didn't know the rules, or put things in the wrong bins. Tell me what happened from beginning to end.",
    qk: '재활용 때문에 곤란했던 때를 구체적으로 말해주세요. 이사 가서 규칙을 몰랐거나 잘못된 통에 넣었을 수도 있어요. 처음부터 끝까지 말해주세요.',
    tip: 'Problem 유형. MP에 "언제 + 무슨 일 + 감정(창피)"을 한 번에. 경비원·이웃의 반응(타인)으로 장면을 생생하게.',
    p: [
      ['MP', "When I first moved into my current apartment about three years ago, I got a warning from the management office for messing up the recycling. I wanted to crawl into a hole.", '3년 전쯤 지금 아파트에 처음 이사 왔을 때, 재활용을 엉망으로 해서 관리사무소에서 경고를 받았어요. 쥐구멍에라도 숨고 싶었어요.'],
      ['Body', "At our old apartment, the rules were really loose. Everything went into a few big bags, and nobody ever checked. So on our first weekend here, I did it the old way and threw everything into one big bag: plastic bottles with the labels still on, greasy pizza boxes, even styrofoam with food stuck to it. I thought, well, it's all recyclable, right?", '예전 아파트는 규칙이 정말 느슨했어요. 큰 봉투 몇 개에 다 넣으면 됐고, 아무도 확인을 안 했어요. 그래서 이사 온 첫 주말에 예전 방식대로 전부 큰 봉투 하나에 넣었어요. 라벨 붙은 페트병, 기름 묻은 피자 상자, 음식 붙은 스티로폼까지요. 다 재활용되는 거 아닌가 했죠.'],
      ['Body', "A couple of days later, there was a note taped to my door, with a photo of my bag! The security guard had tracked it down through a delivery label I forgot to remove. My neighbor across the hall saw the note and gave me this look, like, 'Oh, so you're the one.' I wanted to disappear.", '며칠 뒤 제 문에 쪽지가 붙어 있었는데, 제 봉투 사진까지 있었어요! 경비 아저씨가 제가 깜빡하고 안 뗀 택배 송장으로 찾아내신 거예요. 앞집 이웃이 그 쪽지를 보더니 "아, 당신이었군요" 하는 눈빛으로 쳐다봤어요. 사라지고 싶었어요.'],
      ['Conclusion', "So I apologized to the guard, and he actually walked me through the rules step by step. Now I'm kind of a recycling expert. I even peel the labels off every bottle.", '그래서 경비 아저씨께 사과했는데, 오히려 규칙을 하나하나 설명해 주셨어요. 이제 저는 거의 재활용 전문가예요. 페트병 라벨도 하나하나 다 떼요.']
    ],
    v: [['get a warning', '경고를 받다'], ['management office', '관리사무소'], ['mess up', '엉망으로 만들다'], ['loose', '느슨한'], ['greasy', '기름 묻은'], ['stuck to', '~에 들러붙은'], ['track down', '추적해서 찾아내다'], ['give me a look', '(의미심장하게) 쳐다보다'], ['walk me through', '차근차근 설명해 주다'], ['peel off', '벗겨내다']]
  }, {
    t: '비교', q: 'How has recycling in your country changed compared to the past? What are the biggest differences?',
    qk: '당신 나라의 재활용은 과거와 비교해 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: '비교 유형. Past(엄마 말 인용, 타인) → Present(투명 페트병·텀블러 등 구체 사례) → 내 생각. "When I was little ~ / Now ~" 대비를 분명히.',
    p: [
      ['MP', "Recycling in Korea has gone from 'nice to do' to 'you'd better do it right.' It's way stricter now than when I was a kid.", '한국의 재활용은 "하면 좋은 것"에서 "제대로 안 하면 큰일 나는 것"으로 바뀌었어요. 제가 어렸을 때보다 훨씬 엄격해요.'],
      ['Past', "When I was little, my mom says people just threw almost everything into one bag. There were a few boxes for paper and bottles, but nobody really checked. Plastic bags were free at every store, and when you ordered takeout, everything came in disposable containers that went straight into the trash.", '엄마 말로는 제가 어렸을 땐 사람들이 거의 모든 걸 한 봉투에 버렸대요. 종이랑 병 넣는 상자가 몇 개 있긴 했지만 아무도 제대로 확인 안 했대요. 비닐봉지는 어느 가게에서나 공짜였고, 포장 음식을 시키면 전부 일회용 용기에 담겨 와서 바로 쓰레기통으로 갔죠.'],
      ['Present', "Now it's a whole different story. You have to rinse your containers, peel the labels off clear plastic bottles, and put them in a separate bin. Stores charge for plastic bags, so I always carry an eco bag in my backpack. Lots of cafés also give you a discount if you bring your own tumbler. Even my dad, who used to be the laziest recycler in our family, now lectures me about crushing my cans.", '지금은 완전히 달라요. 용기는 헹궈야 하고, 투명 페트병은 라벨을 떼서 따로 버려야 해요. 가게에서 비닐봉지값을 받아서 저는 항상 백팩에 에코백을 넣고 다녀요. 텀블러를 가져가면 할인해 주는 카페도 많아요. 우리 집에서 분리수거를 제일 대충 하던 아빠도 이제는 캔을 찌그러뜨리라고 저한테 잔소리하세요.'],
      ['Conclusion', "It's definitely more work than before, but I think it's a good change. I just wish companies used less packaging in the first place.", '확실히 예전보다 일이 많아졌지만 좋은 변화라고 생각해요. 다만 기업들이 애초에 포장을 덜 했으면 좋겠어요.']
    ],
    v: [['go from A to B', 'A에서 B로 바뀌다'], ["you'd better", '~하는 게 좋을 거다(경고)'], ['disposable container', '일회용 용기'], ["a whole different story", '완전히 다른 이야기'], ['rinse', '헹구다'], ['peel off', '떼어내다'], ['charge for', '~에 돈을 받다'], ['bring your own', '개인 ~을 가져오다'], ['lecture A about B', 'A에게 B로 잔소리하다'], ['in the first place', '애초에']]
  }, {
    t: '루틴', q: 'How do you usually recycle at home? Tell me about the steps you take, from sorting to taking things out.',
    qk: '집에서 보통 어떻게 분리수거를 하나요? 분류부터 내다 버리기까지의 과정을 말해주세요.',
    tip: '루틴 유형. 집 안(베란다 분리함, 아들들 역할) → 수거일(목요일 밤 아파트 수거장) → 까다로운 것(라벨 떼기, 음식물 카드). 경고받았던 과거경험 답변과 이어져요.',
    p: [
      ['MP', "In my apartment, recycling is basically a family project, and Thursday night is recycling night.", '우리 집에서 분리수거는 거의 가족 프로젝트고, 목요일 밤이 분리수거하는 날이에요.'],
      ['Body', "On our balcony, we have four bins for paper, plastic, cans and glass, and vinyl. During the week, the boys have jobs. My older son flattens all the boxes, and my younger son rinses the plastic containers and peels off the labels. He complains every time, but he's actually really good at it.", '베란다에 종이, 플라스틱, 캔과 유리, 비닐용 통이 네 개 있어요. 평일엔 아이들한테 할 일이 있어요. 큰아들은 상자를 전부 납작하게 펴고, 작은아들은 플라스틱 용기를 헹구고 라벨을 떼요. 매번 투덜대지만 사실 정말 잘해요.'],
      ['Body', "Then on Thursday after dinner, the boys and I carry everything down to the recycling area behind our building. There's a security guard there who checks that everything is sorted correctly. Food waste is separate. We take it out every other day and drop it into a special bin that opens with a card and weighs it, so you pay for how much you throw away.", '그리고 목요일 저녁을 먹고 나면 아이들이랑 전부 들고 동 뒤에 있는 분리수거장으로 내려가요. 경비 아저씨가 제대로 분류됐는지 확인하세요. 음식물 쓰레기는 따로예요. 이틀에 한 번 내다 버리는데, 카드로 열리는 전용 수거함에 넣으면 무게를 재서 버린 만큼 돈을 내요.'],
      ['Conclusion', "It takes some effort, but the boys have learned a lot from it. Now my younger son lectures me if I forget to remove a label.", '손이 좀 가지만 아이들이 많이 배웠어요. 이제 제가 라벨 떼는 걸 깜빡하면 작은아들이 잔소리를 해요.']
    ],
    v: [['bin', '수거통, 쓰레기통'], ['flatten', '납작하게 하다'], ['rinse', '헹구다'], ['peel off', '떼어 내다, 벗기다'], ['sort', '분류하다'], ['food waste', '음식물 쓰레기'], ['every other day', '이틀에 한 번'], ['weigh', '무게를 재다'], ['throw away', '버리다'], ['take some effort', '노력이 좀 들다'], ['lecture', '잔소리하다, 훈계하다']]
  }]
},
{
  id: 'weather', group: '돌발', icon: '🌦️', title: '날씨·계절',
  desc: '계절 묘사, 기후 변화(비교), 기억에 남는 날씨 경험이 콤보로 자주 나와요.',
  items: [{
    t: '비교', q: 'Describe the weather in your country. What are the seasons like? How has the weather changed recently?',
    qk: '당신 나라의 날씨를 묘사해 주세요. 계절은 어떤가요? 최근 날씨는 어떻게 변했나요?',
    tip: '사계절 묘사는 짧게, 변화(기후 변화)에 비중을 두세요. 부모님 세대의 말(타인)을 인용하면 Past 근거가 생겨요.',
    p: [
      ['MP', "Korea has four distinct seasons, but honestly, it feels like we only have two these days: summer and winter.", '한국은 사계절이 뚜렷하지만, 솔직히 요즘은 여름과 겨울 두 계절만 있는 것 같아요.'],
      ['Past', "Traditionally, spring is mild and full of cherry blossoms, summer is hot and humid with a rainy season, fall is cool and clear with beautiful leaves, and winter is freezing cold. My parents always say that when they were young, spring and fall each lasted almost three months.", '전통적으로 봄은 따뜻하고 벚꽃이 가득하고, 여름은 덥고 습하며 장마가 있고, 가을은 선선하고 맑으며 단풍이 아름답고, 겨울은 몹시 추워요. 부모님은 어렸을 때 봄과 가을이 각각 거의 석 달씩 갔다고 늘 말씀하세요.'],
      ['Present', "But these days, probably because of climate change, summers are getting longer and hotter. We've had record-breaking heat waves almost every year. Spring and fall go by in a blink, and on top of that, spring is often ruined by fine dust.", '하지만 요즘은 아마 기후 변화 때문에 여름이 점점 길고 더워지고 있어요. 거의 매년 기록적인 폭염이 있었어요. 봄과 가을은 눈 깜짝할 새 지나가고, 게다가 봄은 미세먼지 때문에 망치는 경우가 많아요.'],
      ['Conclusion', "It's a little worrying, to be honest. Fall is my favorite season, so I really miss the days when it lasted longer.", '솔직히 좀 걱정돼요. 가을이 제일 좋아하는 계절이라 가을이 길었던 시절이 정말 그리워요.']
    ],
    v: [['distinct', '뚜렷한'], ['hot and humid', '덥고 습한'], ['freezing cold', '몹시 추운'], ['last', '지속되다'], ['climate change', '기후 변화'], ['record-breaking', '기록적인'], ['heat wave', '폭염'], ['in a blink', '눈 깜짝할 새'], ['fine dust', '미세먼지']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience related to the weather. Maybe there was a heavy snowstorm or a typhoon. What happened?',
    qk: '날씨와 관련된 기억에 남는 경험을 말해주세요. 폭설이나 태풍이 있었을 수도 있어요. 무슨 일이 있었나요?',
    tip: 'Memorable 유형. 고생(사실) → 허무함(반전) → 낭만(감정)으로 감정의 대조를 보여주세요. 깐깐한 팀장님의 의외의 반응이 포인트.',
    p: [
      ['MP', "Off the top of my head, it'd have to be a heavy snowstorm in Seoul about two winters ago. It snowed so much that my usual forty-minute commute took three hours.", '딱 떠오르는 건 2년 전 겨울 서울에 내린 폭설이에요. 눈이 너무 많이 와서 평소 40분 걸리던 출근길이 세 시간 걸렸어요.'],
      ['Body', "That morning, I looked out the window, and everything was white. It was beautiful, but I had an important meeting, so I couldn't work from home. The buses were barely moving, and the subway was so packed that I had to let four trains pass before I could squeeze in.", '그날 아침 창밖을 보니 온통 하얬어요. 예뻤지만 중요한 회의가 있어서 재택근무를 할 수 없었어요. 버스는 거의 움직이지 않았고, 지하철은 너무 꽉 차서 네 대를 보내고 나서야 겨우 비집고 탔어요.'],
      ['Body', "When I finally made it to the office, almost half my team was missing. My manager, who's usually super strict about being on time, just laughed and said, 'Congratulations, you survived.' And then we ended up canceling the meeting anyway, because the people from the hospital couldn't make it.", '마침내 회사에 도착하니 팀원 절반 가까이가 없었어요. 평소 시간 엄수에 엄청 깐깐한 팀장님이 그냥 웃으면서 "축하해요, 살아남았네요"라고 하셨어요. 그리고 결국 병원 쪽 사람들이 못 와서 회의는 취소됐어요.'],
      ['Conclusion', "So all that struggle was for nothing! But walking home that evening through the quiet, snowy streets was actually kind of magical. It's a day I'll never forget.", '그러니까 그 고생이 다 헛수고였던 거예요! 그래도 그날 저녁 조용한 눈길을 걸어서 집에 가는 건 정말 낭만적이었어요. 절대 못 잊을 하루예요.']
    ],
    v: [['snowstorm', '폭설, 눈보라'], ['commute', '통근'], ['barely moving', '거의 움직이지 않는'], ['let ~ pass', '~을 보내다(먼저 가게 하다)'], ['squeeze in', '비집고 들어가다'], ['make it to', '~에 도착하다'], ['strict about', '~에 깐깐한'], ["couldn't make it", '올 수 없었다'], ['for nothing', '헛되이'], ['magical', '마법 같은, 낭만적인']]
  }, {
    t: '루틴', q: 'What do you usually do to deal with the hot summer weather? Tell me about your typical routine during the summer.',
    qk: '더운 여름 날씨를 견디려고 보통 무엇을 하나요? 여름철 일상을 말해주세요.',
    tip: '루틴 유형. 아침(출근) → 낮(사무실) → 밤(한강·열대야) 시간 순서로. 장마철 제습기 같은 한국적 디테일을 넣으면 생생해져요.',
    p: [
      ['MP', "Korean summers are brutally hot and humid, so from July to August, my whole routine is basically about surviving the heat.", '한국 여름은 지독하게 덥고 습해서, 7월부터 8월까지는 제 일상 전체가 더위에서 살아남는 거예요.'],
      ['Body', "In the morning, I check the weather app before anything else. If there's a heat wave warning, I wear the thinnest shirt I own and carry a little handheld fan. The walk to the subway station is only ten minutes, but I'm usually sweating by the time I get there. Once I'm on the train, the air conditioning feels like heaven.", '아침에는 무엇보다 먼저 날씨 앱을 확인해요. 폭염 경보가 있으면 제일 얇은 셔츠를 입고 작은 손선풍기를 챙겨요. 지하철역까지 10분밖에 안 걸리는데 도착할 때쯤엔 보통 땀이 나요. 일단 열차에 타면 에어컨이 천국 같아요.'],
      ['Body', "At work, the problem is the opposite. The office is so cold that I keep a cardigan on my chair. For lunch, my coworkers and I go for naengmyeon, cold buckwheat noodles, almost every other day. And during the rainy season, I run a dehumidifier at home all day, or my laundry never dries and the whole apartment smells weird.", '회사에선 문제가 정반대예요. 사무실이 너무 추워서 의자에 카디건을 걸어둬요. 점심엔 동료들이랑 거의 이틀에 한 번은 냉면을 먹으러 가요. 그리고 장마철엔 집에서 제습기를 하루 종일 틀어요. 안 그러면 빨래가 안 마르고 집 전체에서 이상한 냄새가 나요.'],
      ['Conclusion', "On tropical nights, when it's too hot to sleep, I go to the Han River park and sit by the water with a cold drink, which really hits the spot. That's my favorite part of summer, by far.", '너무 더워서 잠이 안 오는 열대야에는 한강공원에 가서 시원한 음료를 들고 물가에 앉아 있는데, 그게 정말 딱이에요. 그게 여름에서 단연 제일 좋아하는 부분이에요.']
    ],
    v: [['brutally hot', '지독하게 더운'], ['humid', '습한'], ['survive the heat', '더위를 견디다'], ['heat wave warning', '폭염 경보'], ['handheld fan', '손선풍기'], ['by the time ~', '~할 때쯤엔'], ['the opposite', '정반대'], ['every other day', '이틀에 한 번'], ['rainy season', '장마철'], ['dehumidifier', '제습기'], ['tropical night', '열대야']]
  }, {
    t: '묘사', q: 'What is your favorite season? Describe what the weather is like during that season and why you like it.',
    qk: '가장 좋아하는 계절은 무엇인가요? 그 계절의 날씨가 어떤지, 왜 좋아하는지 말해주세요.',
    tip: '묘사 유형. 계절 선택(가을) → 날씨·풍경 묘사(맑은 하늘, 단풍, 선선함) → 그 계절에 하는 일(캠핑, 야구 가을야구) → 아쉬움(점점 짧아짐). 감각 묘사를 많이 넣어요.',
    p: [
      ['MP', "It's hard to pick just one, but my favorite season has to be fall. If I could live in one season all year, it would be October in Seoul.", '하나만 고르긴 어렵지만, 제일 좋아하는 계절은 가을이에요. 1년 내내 한 계절에서 살 수 있다면 서울의 10월을 고를 거예요.'],
      ['Body', "After a long, sticky summer, the air suddenly turns cool and dry. The sky gets incredibly high and blue, without a single cloud. Then the leaves start changing color. The ginkgo trees along the streets turn bright yellow, and the mountains around Seoul become red and orange. Even my boring walk to the subway station feels like a walk through a painting.", '길고 끈적한 여름이 지나면 공기가 갑자기 선선하고 건조해져요. 하늘은 구름 한 점 없이 엄청 높고 파래져요. 그러다 나뭇잎 색이 바뀌기 시작해요. 길가 은행나무는 샛노래지고, 서울을 둘러싼 산들은 빨갛고 주황빛으로 물들어요. 지하철역까지 가는 지루한 길도 그림 속을 걷는 것 같아요.'],
      ['Body', "It's also the best season for everything I like. It's perfect for camping with the boys, because it's cool enough for a campfire but not freezing. And if my baseball team is good that year, October is when the playoffs happen.", '제가 좋아하는 모든 걸 하기에도 최고의 계절이에요. 모닥불을 피울 만큼 선선하지만 얼어붙을 정도는 아니라서 아이들이랑 캠핑 가기 딱 좋아요. 그리고 응원하는 야구팀이 그해 잘하면 10월에 가을야구가 열려요.'],
      ['Conclusion', "The only problem is that fall keeps getting shorter. It feels like it lasts about three weeks now, so I try to enjoy every single day of it.", '유일한 문제는 가을이 점점 짧아진다는 거예요. 이제는 3주 정도밖에 안 가는 것 같아서 하루하루를 즐기려고 해요.']
    ],
    v: [['hard to pick just one', '하나만 고르기 어려운'], ['sticky', '끈적한'], ['turn cool', '선선해지다'], ['change color', '색이 변하다'], ['ginkgo tree', '은행나무'], ['freezing', '꽁꽁 얼 듯이 추운'], ['playoffs', '포스트시즌, 가을야구'], ['keep getting shorter', '점점 짧아지다'], ['last', '지속되다'], ['every single day', '하루하루, 매일']]
  }]
},
{
  id: 'tech', group: '돌발', icon: '📱', title: '기술·휴대폰',
  desc: '휴대폰에서 좋아하는 기능(묘사) → 기억나는 통화 → 사용 중 문제(과거경험) 콤보가 대표적이에요.',
  items: [{
    t: '묘사', q: 'What do you like most about your phone? Maybe you like the camera or certain apps. Tell me which features you like and why.',
    qk: '휴대폰에서 가장 마음에 드는 점은 무엇인가요? 카메라나 앱일 수도 있어요. 어떤 기능을 왜 좋아하는지 말해주세요.',
    tip: 'MP를 "폰이 좋다"(포괄적)가 아니라 "카메라"(구체적)로. 장점만 말하지 말고 "폰 자체는 별로"라는 대조를 꼭 넣으세요.',
    p: [
      ['MP', "What I like most about my phone is the camera. Believe it or not, it's way better than the camera my dad spent a fortune on ten years ago.", '제 폰에서 제일 좋은 건 카메라예요. 믿기 힘드시겠지만, 10년 전에 아빠가 거금을 들여 산 카메라보다 훨씬 좋아요.'],
      ['Body', "It takes really sharp photos even at night, and the zoom is incredible. Last month at a concert, I was sitting in the back row, but I could still get clear shots of the singer's face. My friend next to me kept asking me to send her my pictures, because hers were all blurry.", '밤에도 사진이 정말 선명하게 나오고, 줌이 대단해요. 지난달 콘서트에서 맨 뒷줄에 앉았는데도 가수 얼굴을 선명하게 찍을 수 있었어요. 옆에 있던 친구는 자기 사진이 다 흐릿하다고 계속 제 사진 보내달라고 했어요.'],
      ['Body', "To be honest, though, the phone itself isn't that great. It's pretty heavy, it gets hot when I play games, and the battery barely lasts a day. I always have to carry a portable charger, which is kind of annoying.", '그런데 솔직히 폰 자체는 그렇게 좋진 않아요. 꽤 무겁고, 게임하면 뜨거워지고, 배터리는 하루도 겨우 가요. 항상 보조배터리를 들고 다녀야 해서 좀 귀찮아요.'],
      ['Conclusion', "So overall, it's not a perfect phone, but because of the camera, I don't think I'll switch anytime soon.", '그래서 전체적으로 완벽한 폰은 아니지만, 카메라 때문에 당분간 바꿀 생각은 없어요.']
    ],
    v: [['spend a fortune on', '~에 거금을 쓰다'], ['sharp', '선명한'], ['back row', '맨 뒷줄'], ['get a shot', '사진을 찍다'], ['blurry', '흐릿한'], ['the phone itself', '폰 자체'], ['barely lasts a day', '하루도 겨우 가다'], ['portable charger', '보조배터리'], ['switch', '바꾸다'], ['anytime soon', '당분간']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you had trouble using your phone. What was the problem, and how did you deal with it?',
    qk: '휴대폰을 사용하다가 문제가 생겼던 때에 대해 말해주세요. 무엇이 문제였고 어떻게 대처했나요?',
    tip: '기술/휴대폰 돌발의 Problem 유형. 사실 + 감정 + 타인의 감정(아들이 미안해함) 3종 세트를 모두 넣은 예시예요.',
    p: [
      ['MP', "About a year ago, my phone stopped turning on out of the blue, and it happened right before an important meeting.", '1년 전쯤 휴대폰이 난데없이 안 켜졌는데, 하필 중요한 회의 직전이었어요.'],
      ['Body', "The night before, my older son had borrowed it to play a game, and he accidentally knocked it into his cup of water. He didn't tell me because he thought it would be fine. The next morning, the screen was completely black. I was so annoyed, because all my presentation notes and my bank app were on it.", '전날 밤에 큰아들이 게임하려고 빌려 갔는데 실수로 물컵에 빠뜨렸어요. 괜찮을 줄 알고 말을 안 했대요. 다음 날 아침 화면이 완전히 까맸어요. 발표 자료랑 은행 앱이 다 거기 있어서 정말 짜증 났어요.'],
      ['Body', "Luckily, I had backed up my notes to the cloud, so I borrowed a coworker's laptop and got through the meeting. Right after, I took the phone to a service center. The repair guy said the motherboard was fried and that it would cost almost as much as a new phone.", '다행히 자료는 클라우드에 백업해 둬서 동료 노트북을 빌려 회의를 넘겼어요. 끝나자마자 서비스센터에 가져갔어요. 수리 기사님이 메인보드가 나갔다며 새 폰 가격만큼 든다고 했어요.'],
      ['Conclusion', "So I ended up buying a new one. My son felt so bad that he bought me a phone case with his allowance. Now I back up everything, and he's banned from my phone.", '결국 새로 샀어요. 아들이 너무 미안해서 용돈으로 폰 케이스를 사줬어요. 이제 저는 모든 걸 백업하고, 아들은 제 폰 출입 금지예요.']
    ],
    v: [['stop turning on', '안 켜지다'], ['accidentally', '실수로'], ['knock ~ into', '~을 쳐서 ...에 빠뜨리다'], ['annoyed', '짜증 난'], ['back up', '백업하다'], ['get through', '(힘든 일을) 넘기다'], ['fried', '(전자기기가) 타버린, 망가진'], ['feel bad', '미안해하다'], ['be banned from', '~이 금지되다']]
  }, {
    t: '비교', q: 'How have phones changed since you got your first one? Compare your first phone with the phone you use now.',
    qk: '처음 휴대폰을 가진 이후로 휴대폰은 어떻게 변했나요? 첫 휴대폰과 지금 쓰는 휴대폰을 비교해 주세요.',
    tip: '비교 유형. 첫 폰의 구체 디테일(폴더폰, 문자 개수 제한) → 지금(모든 게 폰 하나로) → 단점(중독)까지 말하면 의견이 살아나요.',
    p: [
      ['MP', "My first phone and the phone I have now are so different that it's hard to believe they're the same kind of device.", '제 첫 휴대폰이랑 지금 폰은 너무 달라서 같은 종류의 기계라는 게 믿기 힘들 정도예요.'],
      ['Past', "I got my first phone in middle school. It was a silver flip phone, and I was so proud of it. All it could do was make calls, send texts, and take really blurry photos. My plan only gave me a limited number of texts a month, so my friends and I squeezed as much as we could into each message. When I went over the limit, my mom took my phone away for a week.", '중학교 때 첫 휴대폰을 받았어요. 은색 폴더폰이었는데 엄청 자랑스러웠죠. 할 수 있는 건 전화, 문자, 아주 흐릿한 사진 찍기가 전부였어요. 요금제가 한 달에 보낼 수 있는 문자 수가 정해져 있어서, 친구들이랑 메시지 하나에 최대한 많이 꾹꾹 눌러 담았어요. 한도를 넘기면 엄마가 일주일 동안 폰을 압수하셨어요.'],
      ['Present', "Now my phone is basically my wallet, my office, and my TV. I pay for everything with it, check work messages, watch dramas on the subway, and even unlock my apartment door. The camera is better than the digital camera my dad used to be so proud of. On the other hand, I'm way too attached to it. My screen time report says I use it over five hours a day, which is kind of scary.", '지금은 폰이 거의 제 지갑이자 사무실이자 TV예요. 결제도 전부 폰으로 하고, 업무 메시지 확인하고, 지하철에서 드라마 보고, 심지어 집 현관문도 폰으로 열어요. 카메라는 아빠가 그렇게 자랑하던 디지털카메라보다 좋아요. 반면에 폰에 너무 매여 있어요. 스크린 타임 보고서를 보면 하루에 5시간 넘게 쓰는데, 좀 무서워요.'],
      ['Conclusion', "So phones have made life way more convenient, but sometimes I miss that simple flip phone that I could just close and forget about.", '그래서 폰 덕분에 삶이 훨씬 편해졌지만, 가끔은 딱 닫고 잊어버릴 수 있던 그 단순한 폴더폰이 그리워요.']
    ],
    v: [['device', '기기'], ['flip phone', '폴더폰'], ['blurry', '흐릿한'], ['squeeze A into B', 'A를 B에 꾹꾹 담다'], ['go over the limit', '한도를 넘다'], ['take ~ away', '~을 빼앗다'], ['unlock', '잠금을 풀다'], ['be attached to', '~에 집착하다, 매여 있다'], ['screen time', '화면 사용 시간'], ['forget about', '~을 잊다']]
  }, {
    t: '루틴', q: 'How do you usually use your phone during the day? Tell me about your phone habits from morning to night.',
    qk: '하루 동안 휴대폰을 보통 어떻게 쓰나요? 아침부터 밤까지 휴대폰 습관을 말해주세요.',
    tip: '루틴 유형. 아침(알람·뉴스·보안 알림) → 낮(업무 메신저, 인증 앱) → 저녁(가족 규칙: 식탁에 휴대폰 금지) → 밤(충전은 거실에서). 보안 담당자와 아빠라는 두 입장이 드러나요.',
    p: [
      ['MP', "Like most people, I use my phone from the moment I wake up, but I've also set some strict rules for myself and my family.", '대부분 사람처럼 저도 눈 뜨는 순간부터 휴대폰을 쓰지만, 저와 가족을 위한 엄격한 규칙도 몇 가지 정해 뒀어요.'],
      ['Body', "My alarm goes off at six thirty, and the first thing I check isn't social media. It's the security alerts from work, to see if anything happened overnight. On the subway, I read the news and listen to podcasts. During the day, my phone is pretty much just a work tool. I use a messenger app with my team and an authentication app to log in to company systems.", '6시 반에 알람이 울리면, 제일 먼저 확인하는 건 SNS가 아니에요. 밤사이 무슨 일이 없었는지 회사 보안 알림을 봐요. 지하철에서는 뉴스를 읽고 팟캐스트를 들어요. 낮에는 휴대폰이 거의 업무 도구예요. 팀이랑 메신저 앱을 쓰고, 회사 시스템에 로그인할 때 인증 앱을 써요.'],
      ['Body', "When I get home, though, the rules start. Nobody is allowed to use a phone at the dinner table, including me. And at nine o'clock, all the phones in our house go into a basket in the living room to charge overnight. The boys hated it at first, but now it's just normal.", '그런데 집에 오면 규칙이 시작돼요. 저를 포함해서 아무도 식탁에서 휴대폰을 쓰면 안 돼요. 그리고 9시가 되면 집안의 모든 휴대폰이 거실 바구니로 들어가서 밤새 충전돼요. 아이들은 처음엔 싫어했지만 이제는 그냥 당연한 일이에요.'],
      ['Conclusion', "I mean, the rule is as much for me as for the kids. I sleep much better without my phone next to my pillow.", '사실 그 규칙은 아이들만큼이나 저를 위한 거예요. 베개 옆에 휴대폰이 없으니 훨씬 잘 자요.']
    ],
    v: [['go off', '(알람이) 울리다'], ['security alert', '보안 알림'], ['overnight', '밤사이에, 밤새'], ['authentication', '인증'], ['log in to', '~에 로그인하다'], ['be allowed to', '~하는 것이 허락되다'], ['including', '~을 포함해서'], ['charge', '충전하다'], ['at first', '처음에는'], ['as much for A as for B', 'B만큼이나 A를 위한']]
  }]
},
{
  id: 'transport', group: '돌발', icon: '🚇', title: '교통',
  desc: '대중교통 묘사, 출퇴근 루틴, 교통수단 이용 중 생긴 일(과거경험)이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about public transportation in your country. What kinds of transportation do people use, and what do you usually take?',
    qk: '당신 나라의 대중교통에 대해 말해주세요. 사람들은 어떤 교통수단을 이용하고, 당신은 주로 무엇을 타나요?',
    tip: '장점 나열 후 "단점은 출퇴근 시간"으로 대조를 꼭 넣으세요. 외국인 친구의 반응(타인)이 설득력을 높여줘요.',
    p: [
      ['MP', "There's no doubt that public transportation in Seoul is one of the things I'm most proud of. It's fast, cheap, and super convenient.", '서울 대중교통이 제가 가장 자랑스러워하는 것 중 하나라는 건 의심할 여지가 없어요. 빠르고, 싸고, 정말 편리해요.'],
      ['Body', "There are buses, taxis, the KTX for long distances, and of course, the subway, which is the most popular. There are over twenty lines, so you can get pretty much anywhere. You use one transportation card for everything, and you get free transfers between buses and the subway. My American friend who visited last year couldn't believe how clean and on time everything was.", '버스, 택시, 장거리용 KTX, 그리고 물론 가장 인기 있는 지하철이 있어요. 노선이 20개가 넘어서 거의 어디든 갈 수 있어요. 교통카드 하나로 다 되고 버스와 지하철 간 무료 환승도 돼요. 작년에 놀러 온 미국인 친구는 모든 게 깨끗하고 정시에 와서 믿기 어려워했어요.'],
      ['Body', "I take the subway to work every day. It takes about forty minutes, and I usually listen to podcasts. The only downside is rush hour. The trains get so packed that you can barely move, and by the time I get to the office, I'm already tired.", '저는 매일 지하철로 출근해요. 40분 정도 걸리고 보통 팟캐스트를 들어요. 유일한 단점은 출퇴근 시간이에요. 열차가 너무 꽉 차서 거의 움직일 수 없고, 회사에 도착할 때쯤이면 이미 지쳐 있어요.'],
      ['Conclusion', "But overall, it's affordable and reliable, so I don't even feel the need to own a car.", '그래도 전체적으로 저렴하고 믿을 만해서 차를 살 필요조차 못 느껴요.']
    ],
    v: [["I'm most proud of", '내가 가장 자랑스러워하는'], ['long distances', '장거리'], ['get pretty much anywhere', '거의 어디든 가다'], ['free transfer', '무료 환승'], ['on time', '정시에'], ['the only downside', '유일한 단점'], ['rush hour', '출퇴근 시간'], ['barely move', '거의 움직이지 못하다'], ['affordable', '저렴한'], ['reliable', '믿을 만한']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while using public transportation. Maybe something unexpected happened. Tell me the whole story.',
    qk: '대중교통을 이용하다 겪은 기억에 남는 경험을 말해주세요. 예상치 못한 일이 있었을 수도 있어요. 전체 이야기를 해주세요.',
    tip: 'Problem + Memorable. "It wasn\'t until ~ that" 같은 강조 구문이 고급 문법 포인트. 걱정 → 안도의 감정 변화로 마무리.',
    p: [
      ['MP', "About a year ago, I left my laptop on the subway, and it turned into one of the most stressful but heartwarming days ever.", '1년 전쯤 지하철에 노트북을 두고 내렸는데, 가장 스트레스 받으면서도 가장 훈훈한 날이 됐어요.'],
      ['Body', "I was wiped out after working late, and I dozed off on the train. When I heard my stop announced, I jumped up and ran out. It wasn't until I got to the office that I realized my laptop bag was still on the shelf above the seat. My heart sank, because all my work files were on it.", '야근 후라 엄청 피곤해서 지하철에서 졸았어요. 제 역 안내 방송을 듣고 벌떡 일어나 뛰어 내렸어요. 회사에 도착해서야 노트북 가방이 좌석 위 선반에 그대로 있다는 걸 깨달았어요. 업무 파일이 전부 거기 있어서 가슴이 철렁했어요.'],
      ['Body', "I called the subway lost-and-found center right away. The woman on the phone was really calm and told me to wait. About an hour later, she called back and said a passenger had turned it in at the last station. When I went to pick it up, the guy at the counter joked, 'This happens like fifty times a day. Don't worry.'", '바로 지하철 유실물센터에 전화했어요. 전화 받은 분이 정말 침착하게 기다려 보라고 했어요. 한 시간쯤 뒤에 다시 전화가 와서 어떤 승객이 종점에서 맡겼다고 했어요. 찾으러 갔더니 창구 직원이 "이런 일 하루에 오십 번은 있어요, 걱정 마세요"라고 농담했어요.'],
      ['Conclusion', "What a relief! In a lot of countries, I'd probably never see it again, so it made me really grateful for how honest people are here.", '정말 다행이었죠! 많은 나라에선 아마 다시는 못 찾았을 텐데, 여기 사람들이 얼마나 정직한지 새삼 감사했어요.']
    ],
    v: [['heartwarming', '훈훈한, 마음 따뜻한'], ['doze off', '깜빡 졸다'], ['jump up', '벌떡 일어나다'], ["it wasn't until ~ that", '~하고 나서야 비로소'], ['my heart sank', '가슴이 철렁했다'], ['lost-and-found', '유실물 보관소'], ['turn in', '(습득물을) 맡기다, 제출하다'], ['pick up', '찾아가다'], ['what a relief', '정말 다행이다'], ['grateful', '감사하는']]
  }, {
    t: '비교', q: 'How has public transportation in your country changed over the years? Compare the past and the present.',
    qk: '당신 나라의 대중교통은 몇 년간 어떻게 변했나요? 과거와 현재를 비교해 주세요.',
    tip: '비교 유형. Past(종이표·현금·도착 시간 모름) → Present(교통카드·환승·실시간 앱) → 남은 문제(출근길 혼잡)로 균형 있게.',
    p: [
      ['MP', "Public transportation in Seoul has gotten so much better that my parents sometimes say it's the thing they're most jealous of about my generation.", '서울의 대중교통은 너무 좋아져서, 부모님이 가끔 우리 세대에서 제일 부러운 게 그거라고 하실 정도예요.'],
      ['Past', "When my parents were young, you had to buy a paper ticket for the subway, and on the bus, you paid with coins or little tokens. There was no way to know when the bus would come, so you just stood at the stop and waited. My dad says he once waited forty minutes in the snow, and then three buses came at the same time.", '부모님이 젊으셨을 땐 지하철은 종이 승차권을 사야 했고, 버스에선 동전이나 작은 토큰으로 냈대요. 버스가 언제 올지 알 방법이 없어서 그냥 정류장에 서서 기다렸대요. 아빠는 눈 오는 날 40분을 기다렸는데 버스 세 대가 한꺼번에 온 적도 있대요.'],
      ['Present', "Now I just tap my phone or a card, and transfers between the bus and subway are free within a certain time. Apps tell me exactly when the next bus is coming, down to the minute, and even how crowded each subway car is. Seoul also has an unlimited monthly pass now, which saves me a lot of money. The only thing that hasn't changed is rush hour. The subway is still packed like sardines every morning.", '지금은 폰이나 카드만 찍으면 되고, 일정 시간 안에 버스랑 지하철 환승이 무료예요. 앱이 다음 버스가 언제 오는지 분 단위까지 알려주고, 지하철 칸마다 얼마나 붐비는지도 알려줘요. 서울엔 이제 한 달 무제한 정기권도 있어서 돈을 많이 아껴요. 안 바뀐 건 출퇴근 시간뿐이에요. 지하철은 여전히 매일 아침 콩나물시루예요.'],
      ['Conclusion', "So overall, it's way more convenient now. If they could just do something about rush hour, it would be perfect.", '그래서 전반적으로 지금이 훨씬 편해요. 출퇴근 시간만 어떻게 해결하면 완벽할 거예요.']
    ],
    v: [['be jealous of', '~을 부러워하다'], ['token', '토큰(승차용 동전)'], ['at the same time', '동시에'], ['tap', '(카드를) 찍다'], ['transfer', '환승'], ['down to the minute', '분 단위까지'], ['crowded', '붐비는'], ['unlimited monthly pass', '무제한 정기권'], ['packed like (a can of) sardines', '콩나물시루처럼 꽉 찬'], ['do something about', '~을 어떻게 해결하다']]
  }, {
    t: '루틴', q: 'How do you usually get to work or school? Describe your daily commute in detail.',
    qk: '보통 어떻게 출근하나요? 매일의 출퇴근 과정을 자세히 말해주세요.',
    tip: '루틴 유형. 출발(7시 반, 걸어서 역까지) → 지하철(환승 한 번, 서서 가는 요령) → 퇴근(가끔 버스로 한강 다리). 노트북을 두고 내린 과거경험 답변과 이어져요.',
    p: [
      ['MP', "I take the subway to work every day, and after a few years, I've turned my commute into a pretty efficient routine.", '매일 지하철로 출근하는데, 몇 년 하다 보니 출퇴근을 꽤 효율적인 루틴으로 만들었어요.'],
      ['Body', "I leave home at seven thirty and walk about ten minutes to the station. I always get on the third car, because that's where the transfer stairs are at the station where I change lines. It saves me about three minutes, which sounds small, but it adds up. The whole trip takes about forty minutes, door to door.", '7시 반에 집을 나서서 역까지 10분쯤 걸어요. 항상 세 번째 칸에 타는데, 갈아타는 역에서 환승 계단이 거기 있거든요. 3분쯤 아끼는데, 별것 아닌 것 같아도 쌓이면 커요. 집에서 회사까지 다 해서 40분쯤 걸려요.'],
      ['Body', "The morning train is always packed, so I usually stand. I keep my bag in front of me and listen to an English podcast to practice my listening. On the way home, if I'm not in a hurry, I sometimes take the bus instead. It's slower, but it crosses a bridge over the Han River, and the view of the city lights at night is really relaxing.", '아침 지하철은 늘 꽉 차서 보통 서서 가요. 가방은 앞으로 메고 영어 듣기 연습 삼아 영어 팟캐스트를 들어요. 퇴근길엔 급하지 않으면 가끔 대신 버스를 타요. 더 느리지만 한강 다리를 건너서, 밤에 보는 도시 불빛이 정말 마음을 편하게 해줘요.'],
      ['Conclusion', "And ever since I left my laptop on the train, I have one more step. Before I get off, I always touch my bag twice, just to make sure.", '그리고 지하철에 노트북을 두고 내린 이후로 단계가 하나 더 생겼어요. 내리기 전에 확인 삼아 항상 가방을 두 번 만져요.']
    ],
    v: [['commute', '통근(하다)'], ['efficient', '효율적인'], ['get on', '(교통수단에) 타다'], ['transfer', '환승'], ['change lines', '노선을 갈아타다'], ['add up', '쌓이다, 누적되다'], ['door to door', '집에서 목적지까지'], ['packed', '꽉 찬'], ['in a hurry', '서두르는'], ['get off', '(교통수단에서) 내리다'], ['make sure', '확인하다, 확실히 하다']]
  }]
},
{
  id: 'bank', group: '돌발', icon: '🏦', title: '은행',
  desc: '은행 묘사(위치·내부·서비스) → 은행 이용 경험 → 은행 이용 방식의 변화(비교) 콤보가 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about banks in your country. What do they look like, and what services do they offer? Where is the bank you usually go to?',
    qk: '당신 나라의 은행에 대해 말해주세요. 어떻게 생겼고 어떤 서비스를 제공하나요? 주로 가는 은행은 어디에 있나요?',
    tip: '"요즘 은행에 거의 안 간다"는 솔직한 MP가 오히려 자연스러워요. 은행 영업시간의 불편함(대조)과 동료들의 불만(타인)을 추가.',
    p: [
      ['MP', "Actually, I almost never go to a bank in person these days, but when I do, I go to a small branch right across from my office.", '사실 요즘은 은행에 직접 가는 일이 거의 없는데, 가게 되면 회사 바로 맞은편 작은 지점에 가요.'],
      ['Body', "Most banks in Korea look pretty similar. When you walk in, there's a ticket machine by the entrance. You take a number and wait on a sofa until it's called. There are several counters for different services, like opening an account, getting a loan, or exchanging currency. And outside, there are ATMs that are open almost 24 hours.", '한국 은행들은 대부분 비슷하게 생겼어요. 들어가면 입구 옆에 번호표 기계가 있어요. 번호표를 뽑고 호출될 때까지 소파에서 기다려요. 계좌 개설, 대출, 환전처럼 업무별로 창구가 여러 개 있어요. 그리고 밖에는 거의 24시간 이용 가능한 ATM이 있어요.'],
      ['Body', "The thing is, banks close at four in the afternoon, which is kind of a pain for office workers like me. My coworkers always complain that they have to sneak out during lunch just to get something done.", '문제는 은행이 오후 4시에 문을 닫는다는 거예요. 저 같은 직장인한텐 좀 골치 아파요. 동료들은 볼일 하나 보려고 점심시간에 몰래 빠져나가야 한다고 늘 불평해요.'],
      ['Conclusion', "That's why I do pretty much everything on my banking app now. I only go to the branch when I absolutely have to, like when I need to sign some documents.", '그래서 이제는 거의 모든 걸 은행 앱으로 해요. 서류에 서명해야 할 때처럼 꼭 필요할 때만 지점에 가요.']
    ],
    v: [['in person', '직접'], ['branch', '지점'], ['across from', '~의 맞은편에'], ['take a number', '번호표를 뽑다'], ['counter', '창구'], ['open an account', '계좌를 개설하다'], ['exchange currency', '환전하다'], ['a pain', '골칫거리, 귀찮은 일'], ['sneak out', '몰래 빠져나가다'], ['absolutely have to', '꼭 해야만 하다']]
  }, {
    t: '비교', q: 'How has banking changed over the years? Compare how people used banks in the past with how they use them now.',
    qk: '은행 이용 방식은 수년간 어떻게 변했나요? 과거와 현재를 비교해 주세요.',
    tip: 'Past(엄마와의 기억) → Present(지문 송금) 대조 + 엄마 친구분 사례로 "변화의 그림자"까지 짚으면 15번 이슈형 답변으로도 확장 가능해요.',
    p: [
      ['MP', "The biggest change is that the bank has basically moved into our phones.", '가장 큰 변화는 은행이 사실상 휴대폰 안으로 들어왔다는 거예요.'],
      ['Past', "When I was a kid, I remember going to the bank with my mom and waiting for almost an hour. She'd fill out paper slips, hand them to the teller, and get her bankbook updated. Even sending money to a relative meant going to the bank in person. She still keeps a pile of old bankbooks in a drawer.", '어릴 때 엄마랑 은행에 가서 거의 한 시간씩 기다렸던 기억이 나요. 엄마가 종이 전표를 작성해서 창구 직원에게 건네고, 통장 정리를 했어요. 친척에게 돈을 보내는 것도 직접 은행에 가야 했어요. 엄마는 아직도 서랍에 옛날 통장을 한 무더기 보관하세요.'],
      ['Present', "Now, I can send money in literally two seconds with my fingerprint. I opened my last savings account on the app without talking to a single person. Because of that, a lot of branches are closing down. The downside is that older people, like my mom's friends, find it really hard to keep up. One of them has to take a bus to a branch much farther away now.", '지금은 지문으로 말 그대로 2초 만에 송금할 수 있어요. 마지막 적금 계좌는 아무와도 말 한마디 안 하고 앱으로 만들었어요. 그 때문에 많은 지점이 문을 닫고 있어요. 단점은 우리 엄마 친구분들 같은 어르신들이 따라가기 정말 힘들어하신다는 거예요. 그중 한 분은 이제 훨씬 먼 지점까지 버스를 타고 가셔야 해요.'],
      ['Conclusion', "So banking has gotten way more convenient for most people, but I think banks should do more to help people who aren't good with technology.", '그래서 대부분의 사람에겐 은행 이용이 훨씬 편리해졌지만, 기술에 익숙하지 않은 분들을 은행이 더 도와야 한다고 생각해요.']
    ],
    v: [['fill out', '(서류를) 작성하다'], ['slip', '전표'], ['teller', '은행 창구 직원'], ['bankbook', '통장'], ['relative', '친척'], ['savings account', '적금(저축) 계좌'], ['close down', '폐점하다'], ['keep up', '따라가다'], ["aren't good with technology", '기술에 익숙하지 않다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at a bank or with banking. What happened?',
    qk: '은행이나 은행 업무와 관련해 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '문제 해결 경험. 엄마의 다급한 전화(사건) → 은행 직원의 기지(타인) → 안도(감정) → 가족 규칙(결말). 보이스피싱은 한국적이라 묘사하기 좋아요.',
    p: [
      ['MP', "The most memorable banking experience I've had wasn't actually mine. It was my mom's, and a bank teller basically saved her savings.", '제일 기억에 남는 은행 경험은 사실 제 게 아니에요. 엄마 일이었는데, 은행 직원이 엄마 저금을 거의 지켜주셨어요.'],
      ['Body', "About two years ago, my mom got a text that looked like it came from me. It said I'd dropped my phone, that I was using a friend's phone, and that I urgently needed money for a repair. My mom panicked, rushed to the bank, and asked to send a pretty large amount to an account she'd never seen before.", '2년쯤 전에 엄마가 저한테서 온 것 같은 문자를 받으셨어요. 제가 폰을 떨어뜨려서 친구 폰을 쓰고 있고, 수리비가 급하게 필요하다는 내용이었어요. 엄마는 당황해서 은행으로 달려가 한 번도 본 적 없는 계좌로 꽤 큰돈을 보내달라고 하셨대요.'],
      ['Body', "But the teller thought something was off. She asked my mom a few questions and then said, 'Could you try calling your son first?' My mom called me, and I was just sitting at my desk at work, totally fine. When she heard my voice, she started crying right there at the counter. It turned out to be a classic phishing scam.", '그런데 직원분이 뭔가 이상하다고 생각했어요. 엄마한테 몇 가지 물어보더니 "아드님한테 먼저 전화해 보시겠어요?"라고 했대요. 엄마가 전화했을 때 저는 회사 책상에 멀쩡히 앉아 있었어요. 제 목소리를 듣자마자 엄마는 창구에서 그대로 울기 시작하셨대요. 알고 보니 전형적인 피싱 사기였어요.'],
      ['Conclusion', "Since then, our family has a secret code word. If anyone asks for money by text, we have to say the code word first. I also brought that teller a box of cookies the next week.", '그 이후로 우리 가족은 비밀 암호가 있어요. 누구든 문자로 돈을 부탁하면 먼저 암호를 말해야 해요. 그리고 그다음 주에 그 직원분께 쿠키 한 상자를 갖다 드렸어요.']
    ],
    v: [['bank teller', '은행 창구 직원'], ['savings', '저금, 예금'], ['urgently', '급하게'], ['panic', '당황하다'], ['rush to', '~로 달려가다'], ['something was off', '뭔가 이상했다'], ['totally fine', '완전히 멀쩡한'], ['counter', '창구'], ['phishing scam', '피싱 사기'], ['code word', '암호']]
  }, {
    t: '루틴', q: 'How do you usually do your banking? Tell me about the banking services you use and how you use them.',
    qk: '보통 은행 업무를 어떻게 보나요? 이용하는 은행 서비스와 이용 방법을 말해주세요.',
    tip: '루틴 유형. 앱으로 하는 일(이체·공과금·적금) → 보안 습관(알림 설정, 공용 와이파이 금지) → 아이들 용돈 계좌. 엄마의 문자 사기 과거경험과 연결돼요.',
    p: [
      ['MP', "I do almost all my banking on my phone, and since I work in security, I'm probably a little more careful about it than most people.", '은행 업무는 거의 다 휴대폰으로 하는데, 보안 일을 하다 보니 아마 남들보다 조금 더 조심하는 편이에요.'],
      ['Body', "On payday, the first thing I do is open the banking app and move money into different accounts: one for bills, one for savings, and one for family trips. Bills like electricity and the apartment maintenance fee are paid automatically. I only go to a branch maybe once a year, for something like a new card.", '월급날 제일 먼저 하는 일은 은행 앱을 열어서 돈을 여러 통장으로 나누는 거예요. 공과금용, 저축용, 가족 여행용으로요. 전기요금이나 아파트 관리비 같은 공과금은 자동이체로 나가요. 지점에는 새 카드 발급 같은 일로 1년에 한 번쯤 가요.'],
      ['Body', "I also have a few security habits. I turn on notifications for every transaction, so I know right away if anything strange happens. I never do banking on public Wi-Fi, and I use a different password for my bank than for anything else. After what happened to my mom, I set up the same notifications on her phone too.", '보안 습관도 몇 가지 있어요. 모든 거래에 알림을 켜둬서 이상한 일이 생기면 바로 알 수 있어요. 공용 와이파이에서는 절대 은행 업무를 안 보고, 은행 비밀번호는 다른 어떤 것과도 다르게 써요. 엄마한테 그 일이 있은 뒤로는 엄마 휴대폰에도 똑같은 알림을 설정해 드렸어요.'],
      ['Conclusion', "Recently, I opened kids' accounts for my two boys. Every Sunday, I send them their allowance, and they check the app to see how much they've saved. It's a good way to teach them about money.", '최근엔 두 아들 이름으로 어린이 통장을 만들었어요. 매주 일요일에 용돈을 보내주면 아이들이 앱으로 얼마나 모았는지 확인해요. 돈에 대해 가르치기 좋은 방법이에요.']
    ],
    v: [['payday', '월급날'], ['account', '계좌, 통장'], ['bill', '청구서, 공과금'], ['savings', '저축(금)'], ['maintenance fee', '관리비'], ['automatically', '자동으로'], ['branch', '지점'], ['notification', '알림'], ['transaction', '거래'], ['right away', '즉시'], ['allowance', '용돈']]
  }]
},
{
  id: 'hotel', group: '돌발', icon: '🏨', title: '호텔',
  desc: '우리나라 호텔 묘사, 호텔에서 하는 일, 기억에 남는 호텔 경험(문제 포함)이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Describe the hotels in your country. What are they like, and where are they usually located?',
    qk: '당신 나라의 호텔을 묘사해 주세요. 어떤 모습이고 주로 어디에 있나요?',
    tip: '등급별(럭셔리 ↔ 비즈니스 ↔ 모텔)로 나누면 대조가 자연스럽게 들어가요. 외국인 친구의 반응(욕조)이 디테일 포인트.',
    p: [
      ['MP', "Hotels in Korea range from super fancy five-star places to cheap little motels, so there's something for every budget.", '한국 호텔은 아주 고급스러운 5성급부터 저렴한 작은 모텔까지 다양해서, 예산에 맞는 곳이 다 있어요.'],
      ['Body', "In big cities like Seoul, luxury hotels are mostly in downtown areas like Gangnam or near City Hall. They have huge lobbies, rooftop pools, and fancy buffets. On the other end, there are business hotels, which are simple and clean and usually close to subway stations. And then there are motels, which are surprisingly nice these days, with big TVs and even massage chairs.", '서울 같은 대도시에선 럭셔리 호텔이 주로 강남이나 시청 근처 같은 도심에 있어요. 거대한 로비, 루프탑 수영장, 고급 뷔페가 있죠. 반대쪽 끝에는 비즈니스 호텔이 있는데, 단순하고 깨끗하고 보통 지하철역 가까이에 있어요. 그리고 모텔이 있는데, 요즘은 큰 TV에 안마의자까지 있어서 의외로 괜찮아요.'],
      ['Body', "One thing foreigners find interesting is that a lot of hotels here don't have bathtubs anymore, just showers. My friend from Canada was really disappointed, because she loves taking baths.", '외국인들이 흥미로워하는 점은 여기 호텔 상당수가 이제 욕조 없이 샤워 부스만 있다는 거예요. 캐나다에서 온 친구는 목욕을 좋아해서 정말 실망했어요.'],
      ['Conclusion', "Also, in tourist spots like Jeju, there are lots of resort-style hotels with ocean views. Personally, I go for business hotels, since I just need a clean place to sleep.", '또 제주 같은 관광지엔 바다 전망의 리조트형 호텔이 많아요. 개인적으로 저는 깨끗하게 잘 곳만 있으면 돼서 비즈니스 호텔을 골라요.']
    ],
    v: [['range from A to B', 'A부터 B까지 다양하다'], ['something for every budget', '예산별로 다 있는'], ['downtown', '도심'], ['on the other end', '반대쪽 끝에는'], ['surprisingly', '의외로'], ['bathtub', '욕조'], ['take a bath', '목욕하다'], ['resort-style', '리조트형의'], ['go for', '~을 고르다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at a hotel. What happened, and why was it so memorable?',
    qk: '호텔에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: '최악(오버부킹) → 최고(무료 업그레이드)로 뒤집히는 대조 스토리. 엄마의 반응(타인의 감정)이 결론을 살려줘요.',
    p: [
      ['MP', "My most memorable hotel experience was in Busan a couple of years ago, when the hotel gave me a free upgrade because they'd messed up my booking.", '가장 기억에 남는 호텔 경험은 2년쯤 전 부산에서였는데, 호텔이 예약을 잘못 처리해서 무료 업그레이드를 해줬어요.'],
      ['Body', "I'd booked a standard room for my mom's birthday trip. But when we checked in, the receptionist said they'd overbooked, and there were no standard rooms left. I was so annoyed, because it was already late and my mom was exhausted. I was ready to argue.", '엄마 생신 여행으로 스탠다드룸을 예약했었어요. 그런데 체크인할 때 직원이 오버부킹이 돼서 스탠다드룸이 하나도 없다고 했어요. 이미 늦었고 엄마는 지쳐 계셔서 정말 짜증 났어요. 따질 준비가 돼 있었죠.'],
      ['Body', "But before I could say anything, the manager came out, apologized, and upgraded us to a suite with an ocean view, for free! When we opened the door, my mom literally gasped. There was a huge balcony facing Haeundae Beach, and she kept taking pictures and sending them to all her friends.", '그런데 제가 뭐라 하기도 전에 매니저가 나와서 사과하더니 바다 전망 스위트룸으로 무료 업그레이드를 해줬어요! 문을 열었을 때 엄마가 말 그대로 숨을 헉 들이쉬셨어요. 해운대가 보이는 큰 발코니가 있었고, 엄마는 계속 사진 찍어서 친구분들께 보내셨어요.'],
      ['Conclusion', "So what started as a terrible night turned into the highlight of the trip. My mom still talks about it, and now she thinks I'm a travel genius.", '그래서 최악으로 시작한 밤이 여행의 하이라이트가 됐어요. 엄마는 아직도 그 얘기를 하시고, 이제 제가 여행 천재인 줄 아세요.']
    ],
    v: [['free upgrade', '무료 업그레이드'], ['mess up', '망치다, 실수하다'], ['booking', '예약'], ['check in', '체크인하다'], ['overbook', '초과 예약을 받다'], ['ready to argue', '따질 준비가 된'], ['gasp', '헉 하고 숨을 들이쉬다'], ['facing', '~을 마주한, ~가 보이는'], ['turn into', '~로 바뀌다'], ['highlight', '가장 좋았던 부분']]
  }, {
    t: '비교', q: 'How have hotels and places to stay changed compared to the past? What are the differences?',
    qk: '호텔이나 숙소는 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. 어린 시절 가족여행 숙소(전화 예약·온돌방) → 지금(앱·리뷰·셀프 체크인·호캉스) → 내 선택. "호캉스"는 "hocance, which means a hotel vacation"처럼 풀어 말하세요.',
    p: [
      ['MP', "The way people choose and use hotels has changed a lot. For my parents, a hotel was just a place to sleep, but now it can be the whole trip.", '사람들이 호텔을 고르고 이용하는 방식이 많이 바뀌었어요. 부모님께 호텔은 그냥 잠자는 곳이었는데, 지금은 호텔이 여행 전체가 될 수도 있어요.'],
      ['Past', "When I was a kid, my family usually stayed at a condo or a small guesthouse on vacation. My dad booked everything by phone, and we had no idea what the room looked like until we got there. Sometimes it was great, and sometimes it smelled like old cigarettes. We all slept on the heated floor in one room, and honestly, I kind of loved that.", '어렸을 때 우리 가족은 휴가 때 보통 콘도나 작은 민박에 묵었어요. 아빠가 전부 전화로 예약했고, 도착하기 전까진 방이 어떻게 생겼는지 전혀 몰랐어요. 좋을 때도 있었고 오래된 담배 냄새가 날 때도 있었어요. 다 같이 한 방 온돌 바닥에서 잤는데, 솔직히 저는 그게 꽤 좋았어요.'],
      ['Present', "Now I book everything on an app. I can compare prices, look at hundreds of photos, and read reviews from real guests. Lots of hotels have self check-in kiosks, so you don't even have to talk to anyone. There's also a trend called 'hocance,' which means a hotel vacation. People book a nice hotel in Seoul just to relax, swim in the pool, and order room service without going anywhere else.", '지금은 전부 앱으로 예약해요. 가격 비교도 하고, 사진을 수백 장 보고, 실제 투숙객 후기도 읽을 수 있어요. 셀프 체크인 키오스크가 있는 호텔도 많아서 아무랑도 말할 필요가 없어요. "호캉스"라는 유행도 있는데, 호텔에서 보내는 휴가라는 뜻이에요. 다른 데 안 가고 그냥 쉬고, 수영장에서 놀고, 룸서비스 시키려고 서울의 좋은 호텔을 예약해요.'],
      ['Conclusion', "Hotels are definitely nicer and easier now. But my favorite travel memories are still from those tiny guesthouses with my family.", '호텔은 확실히 더 좋아지고 편해졌어요. 그래도 제일 좋아하는 여행 추억은 여전히 가족이랑 간 그 작은 민박들이에요.']
    ],
    v: [['a place to sleep', '잠만 자는 곳'], ['guesthouse', '민박, 게스트하우스'], ['book by phone', '전화로 예약하다'], ['have no idea', '전혀 모르다'], ['heated floor', '온돌 바닥'], ['compare prices', '가격을 비교하다'], ['guest', '투숙객'], ['self check-in', '셀프 체크인'], ['condo', '콘도'], ['room service', '룸서비스']]
  }, {
    t: '루틴', q: 'What do you usually do when you stay at a hotel? Tell me about what you do from check-in to check-out.',
    qk: '호텔에 묵을 때 보통 무엇을 하나요? 체크인부터 체크아웃까지 하는 일을 말해주세요.',
    tip: '루틴 유형. 체크인(아이들의 방 탐험, 창밖 구경) → 저녁(수영장, 룸서비스 대신 편의점) → 아침(조식 뷔페가 하이라이트) → 체크아웃(두고 온 물건 확인). 가족 여행 버전이에요.',
    p: [
      ['MP', "When I stay at a hotel with my family, we have a routine that the boys look forward to almost more than the trip itself.", '가족이랑 호텔에 묵을 땐 루틴이 있는데, 아이들은 여행 자체보다 그걸 더 기다리는 것 같아요.'],
      ['Body', "The moment we check in, the boys run into the room and explore everything. They open every drawer, jump on the beds, and fight over who gets the bed by the window. Meanwhile, I check where the emergency exit is. It's a habit from work, I guess. Then, if there's a pool, we go swimming before dinner.", '체크인하자마자 아이들은 방으로 뛰어들어가서 모든 걸 탐험해요. 서랍이란 서랍은 다 열어보고, 침대에서 뛰고, 누가 창가 침대를 차지할지로 싸워요. 그동안 저는 비상구가 어디 있는지 확인해요. 아마 직업병인 것 같아요. 그리고 수영장이 있으면 저녁 먹기 전에 수영하러 가요.'],
      ['Body', "Room service is way too expensive, so at night we usually buy snacks at a convenience store and watch a movie in bed. But the real highlight is the breakfast buffet. My sons treat it like a mission. They eat pancakes, waffles, and about five plates of fruit.", '룸서비스는 너무 비싸서 밤엔 보통 편의점에서 간식을 사 와서 침대에서 영화를 봐요. 그래도 진짜 하이라이트는 조식 뷔페예요. 아들들은 그걸 무슨 임무처럼 대해요. 팬케이크, 와플에 과일을 다섯 접시는 먹어요.'],
      ['Conclusion', "Before check-out, I do one last sweep of the room, checking under the beds and in the drawers. With two kids, something always gets left behind, usually a sock. That's pretty much our hotel routine.", '체크아웃 전엔 침대 밑이랑 서랍까지 마지막으로 방을 싹 훑어요. 아이가 둘이라 꼭 뭔가 두고 나오거든요. 대개 양말 한 짝이요. 저희 호텔 루틴은 대충 그 정도예요.']
    ],
    v: [['look forward to', '~을 고대하다'], ['explore', '탐험하다'], ['drawer', '서랍'], ['meanwhile', '그동안'], ['emergency exit', '비상구'], ['room service', '룸서비스'], ['highlight', '하이라이트'], ['breakfast buffet', '조식 뷔페'], ['treat A like B', 'A를 B처럼 대하다'], ['sweep', '훑어보기, 점검'], ['leave ~ behind', '~을 두고 오다']]
  }]
},
{
  id: 'holiday', group: '돌발', icon: '🎎', title: '명절·휴일',
  desc: '우리나라 명절/휴일 묘사, 명절에 하는 일, 어린 시절 명절 기억(과거경험)이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about the holidays in your country. What are the major holidays, and what do people usually do?',
    qk: '당신 나라의 명절에 대해 말해주세요. 주요 명절은 무엇이고 사람들은 주로 무엇을 하나요?',
    tip: '한국 고유 명칭은 영어 설명을 바로 붙이세요(Lunar New Year, like Thanksgiving). 세뱃돈 받던 나 → 주는 나로 과거/현재 대조.',
    p: [
      ['MP', "The two biggest holidays in Korea are Seollal, which is Lunar New Year, and Chuseok, which is kind of like Thanksgiving.", '한국의 가장 큰 두 명절은 음력 설인 설날과, 추수감사절 비슷한 추석이에요.'],
      ['Body', "During both holidays, people travel to their hometowns to visit family. Since everyone leaves Seoul at the same time, the highways are a nightmare. A drive that normally takes three hours can take eight or nine. Families get together, hold ancestral rites, and eat traditional food. On Seollal, we eat tteokguk, a rice cake soup, and on Chuseok, we make songpyeon.", '두 명절 모두 사람들이 가족을 보러 고향에 가요. 모두가 동시에 서울을 빠져나가니까 고속도로가 악몽이에요. 평소 세 시간 걸리는 길이 여덟아홉 시간 걸리기도 해요. 가족들이 모여서 차례를 지내고 전통 음식을 먹어요. 설날엔 떡국을 먹고, 추석엔 송편을 빚어요.'],
      ['Body', "On Seollal, kids bow deeply to their elders and get money in return. That was my favorite part as a kid. These days, though, it's the opposite. I'm the one handing out money to my boys and my cousins' kids, and my wallet hates it.", '설날엔 아이들이 어른들께 세배를 하고 그 대가로 세뱃돈을 받아요. 어릴 땐 그게 제일 좋았어요. 그런데 요즘은 반대예요. 제가 아들들이랑 사촌들 아이들한테 돈을 나눠주는 입장이라 지갑이 싫어해요.'],
      ['Conclusion', "Also, a lot of young people now just travel abroad during the long holidays instead. But for me, holidays are still mostly about family.", '또 요즘 젊은 사람들은 긴 연휴에 그냥 해외여행을 가기도 해요. 그래도 저한테 명절은 여전히 가족이 중심이에요.']
    ],
    v: [['Lunar New Year', '음력 설'], ['hometown', '고향'], ['a nightmare', '악몽'], ['get together', '모이다'], ['ancestral rites', '차례, 제사'], ['bow', '절하다'], ['elders', '어른들'], ['in return', '그 대가로'], ['hand out', '나눠주다'], ['mostly about', '주로 ~이 중심인']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable holiday from your childhood. What did you do, and who were you with?',
    qk: '어린 시절 기억에 남는 명절에 대해 말해주세요. 무엇을 했고 누구와 함께였나요?',
    tip: 'Childhood 유형. 할머니(걱정) vs 할아버지(웃음)의 상반된 반응 = 타인의 감정 + 대조. 결론은 그리움으로 감정 마무리.',
    p: [
      ['MP', "When I was about ten, I spent Seollal at my grandparents' farm, and that's when I had my first, and last, sledding accident.", '열 살쯤에 조부모님 농장에서 설날을 보냈는데, 그때 처음이자 마지막으로 썰매 사고를 당했어요.'],
      ['Body', "My grandparents lived in a small village in Gangwon-do, so it was freezing cold and covered in snow. After the morning rituals, my cousins and I took a fertilizer bag, since we didn't have a real sled, and slid down the hill behind the house. It was so much fun that we did it like fifty times.", '조부모님은 강원도 작은 시골 마을에 사셔서 몹시 춥고 눈으로 덮여 있었어요. 아침 차례가 끝나고 사촌들이랑 진짜 썰매가 없어서 비료 포대를 들고 집 뒤 언덕을 타고 내려왔어요. 너무 재밌어서 한 오십 번은 탔어요.'],
      ['Body', "But on one run, I went way too fast and crashed right into a pile of firewood. I ended up with a huge bump on my forehead. My grandma totally freaked out, but my grandpa just laughed and said, 'Now you'll never forget this New Year.' He was right.", '그런데 한 번은 너무 빨리 내려가다가 장작더미에 그대로 박았어요. 결국 이마에 큰 혹이 났어요. 할머니는 완전 기겁하셨는데, 할아버지는 그냥 웃으시면서 "이제 이번 설은 절대 못 잊겠구나"라고 하셨어요. 그 말이 맞았어요.'],
      ['Conclusion', "Looking back, it was such a simple, happy time. My grandparents have passed away now, so whenever Seollal comes around, I really miss those days.", '돌이켜보면 정말 소박하고 행복한 시절이었어요. 지금은 조부모님이 돌아가셔서, 설날이 돌아올 때마다 그때가 정말 그리워요.']
    ],
    v: [['sledding', '썰매 타기'], ['village', '마을'], ['freezing cold', '몹시 추운'], ['slide down', '미끄러져 내려가다'], ['crash into', '~에 부딪히다'], ['firewood', '장작'], ['a bump', '혹'], ['freak out', '기겁하다'], ['pass away', '돌아가시다'], ['come around', '(때가) 돌아오다']]
  }, {
    t: '비교', q: 'How have holidays in your country changed compared to the past? How did your family spend holidays before, and how is it different now?',
    qk: '당신 나라의 명절은 과거와 비교해 어떻게 변했나요? 예전엔 가족이 명절을 어떻게 보냈고, 지금은 어떻게 다른가요?',
    tip: '비교 유형. 할머니 댁의 북적이는 명절(Past) → 간소해진 차례·명절 해외여행(Present) → 아쉬움과 장점. 할머니 댁이 강원도라는 기존 설정과 맞췄어요.',
    p: [
      ['MP', "Holidays in Korea used to be huge, crowded family events, but these days they've become smaller and more relaxed, at least in my family.", '한국의 명절은 예전엔 북적이는 큰 가족 행사였는데, 요즘은 적어도 우리 집에선 더 작고 여유로워졌어요.'],
      ['Past', "When I was a kid, more than twenty relatives gathered at my grandparents' house in Gangwon-do. The women spent two whole days cooking, especially frying jeon, which are Korean pancakes. My mom says her back hurt for a week afterward. We held long ancestral rites in the morning, and the kids had to sit still and bow at the right times, which was torture for me.", '제가 어렸을 땐 친척 스무 명 넘게 강원도 할머니 댁에 모였어요. 여자들은 꼬박 이틀 동안 요리를 했는데, 특히 전을 부쳤어요. 엄마는 그 후로 일주일 동안 허리가 아팠대요. 아침엔 긴 차례를 지냈고, 아이들은 가만히 앉아 있다가 정해진 때에 절을 해야 했는데 저한텐 고문이었어요.'],
      ['Present', "Now things are much simpler. After my grandparents passed away, my family started doing a much shorter version of the rites, and we just buy jeon from the market. Lots of people don't do rites at all anymore. Instead, they use the long holiday to travel. Last Chuseok, the airport was more crowded than the highways, because so many people were flying to Japan or Vietnam.", '지금은 훨씬 간단해요. 조부모님이 돌아가신 후로 우리 집은 훨씬 짧게 차례를 지내기 시작했고, 전은 시장에서 그냥 사요. 차례를 아예 안 지내는 사람도 많아요. 대신 긴 연휴를 여행에 써요. 지난 추석엔 일본이나 베트남으로 가는 사람이 너무 많아서 고속도로보다 공항이 더 붐볐어요.'],
      ['Conclusion', "I sometimes miss the noise and all my cousins, but I think the new way is fairer, especially for moms.", '가끔 그 북적임이랑 사촌들이 그립지만, 새로운 방식이 특히 엄마들한테는 더 공평한 것 같아요.']
    ],
    v: [['relaxed', '여유로운'], ['relatives', '친척'], ['gather', '모이다'], ['fry', '부치다, 튀기다'], ['ancestral rites', '차례, 제사'], ['sit still', '가만히 앉아 있다'], ['torture', '고문'], ['pass away', '돌아가시다'], ['long holiday', '긴 연휴'], ['fair', '공평한']]
  }, {
    t: '루틴', q: 'What does your family usually do during a major holiday these days? Tell me about your holiday routine.',
    qk: '요즘 큰 명절에 가족이 보통 무엇을 하나요? 명절 루틴에 대해 말해주세요.',
    tip: '루틴 유형. 설날 하루 일정: 아침 차례(간소화) → 세배와 세뱃돈 → 점심 떡국 → 오후 윷놀이 → 저녁 처가. 순서대로 말하면 구조가 깔끔해요.',
    p: [
      ['MP', "These days, my family spends Seollal, the Lunar New Year, in a pretty fixed way, and it's a lot simpler than when I was a kid.", '요즘 우리 가족은 설날을 꽤 정해진 방식으로 보내는데, 제가 어릴 때보다 훨씬 간단해요.'],
      ['Body', "On the morning of Seollal, we go to my parents' house, which is about twenty minutes away. My younger brother and his wife come too. We do a short memorial ceremony for our ancestors, but my parents have made it much smaller than before, so the cooking only takes a few hours instead of two days.", '설날 아침에 20분 거리인 부모님 댁에 가요. 남동생 부부도 와요. 조상님께 간단히 차례를 지내는데, 부모님이 예전보다 훨씬 간소하게 하셔서 음식 준비도 이틀이 아니라 몇 시간이면 끝나요.'],
      ['Body', "Then comes the boys' favorite part. They bow to their grandparents and wish them a happy new year, and in return, they get money in envelopes. After that, we all eat tteokguk, rice cake soup. Eating it means you get one year older. In the afternoon, we play yunnori, a traditional board game, and it gets surprisingly competitive. My dad cheats every year.", '그다음이 아이들이 제일 좋아하는 순서예요. 할머니 할아버지께 세배를 하고 새해 인사를 드리면 봉투에 세뱃돈을 받아요. 그 뒤에 다 같이 떡국을 먹어요. 떡국을 먹으면 한 살 더 먹는다고 해요. 오후에는 전통 놀이인 윷놀이를 하는데 생각보다 승부욕이 불타요. 아빠는 매년 반칙을 하세요.'],
      ['Conclusion', "In the evening, we head over to my wife's parents' place and do it all over again, minus the ceremony. By the end of the day, I'm completely stuffed and worn out, but it's one of my favorite days of the year.", '저녁엔 처가로 가서 차례만 빼고 똑같이 한 번 더 해요. 하루가 끝나면 배도 터질 것 같고 녹초가 되지만, 1년 중 제일 좋아하는 날 중 하나예요.']
    ],
    v: [['fixed', '정해진'], ['memorial ceremony', '차례, 제사'], ['ancestor', '조상'], ['bow to', '~에게 절하다'], ['in return', '그 대가로, 답례로'], ['envelope', '봉투'], ['rice cake soup', '떡국'], ['competitive', '승부욕 강한, 경쟁적인'], ['cheat', '반칙하다, 속이다'], ['all over again', '처음부터 다시'], ['minus', '~을 빼고']]
  }]
},
{
  id: 'furniture', group: '돌발', icon: '🛋️', title: '가구',
  desc: '집에 있는 가구/가장 좋아하는 가구 묘사, 가구를 새로 산 경험, 가구 관련 문제 경험이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about the furniture in your home. What is your favorite piece of furniture, and why?',
    qk: '집에 있는 가구에 대해 말해주세요. 가장 좋아하는 가구는 무엇이고, 왜 좋아하나요?',
    tip: '장점(편안함) 뒤에 "처음부터 좋기만 했던 건 아니다"로 대조(가격·얼룩). 엄마·친구들의 반응을 섞으세요.',
    p: [
      ['MP', "My favorite piece of furniture is definitely the gray fabric sofa in my living room. I've had it for about two years, and I basically live on it.", '제가 가장 좋아하는 가구는 단연 거실에 있는 회색 패브릭 소파예요. 2년쯤 썼는데, 사실상 거기서 살아요.'],
      ['Body', "It's a three-seater, so it's big enough for me to lie down completely. The cushions are super soft, and it reclines, so I can put my feet up when I watch TV. No wonder I take more naps on that sofa than in my actual bed.", '3인용이라 완전히 누울 수 있을 만큼 커요. 쿠션이 엄청 푹신하고 리클라이너 기능이 있어서 TV 볼 때 다리를 올려놓을 수 있어요. 진짜 침대보다 그 소파에서 낮잠을 더 많이 잘 만도 하죠.'],
      ['Body', "But it wasn't all good from the start. It was way more expensive than I'd planned, almost two thousand dollars, and my mom thought I'd lost my mind. Also, since it's fabric, it stains easily. I spilled coffee on it in the first week and almost cried.", '그런데 처음부터 좋기만 했던 건 아니에요. 계획보다 훨씬 비싸서 거의 250만 원이었는데, 엄마는 제가 정신이 나간 줄 아셨어요. 그리고 패브릭이라 얼룩이 잘 생겨요. 첫 주에 커피를 쏟아서 거의 울 뻔했어요.'],
      ['Conclusion', "Even so, it was worth every penny. When my friends come over, they all fight over who gets to sit on it.", '그래도 한 푼도 아깝지 않았어요. 친구들이 놀러 오면 서로 거기 앉겠다고 싸워요.']
    ],
    v: [['piece of furniture', '가구 한 점'], ['fabric', '패브릭, 천'], ['basically live on it', '사실상 거기서 살다'], ['three-seater', '3인용 소파'], ['put my feet up', '다리를 올리고 쉬다'], ['take a nap', '낮잠 자다'], ["lose one's mind", '정신이 나가다'], ['stain', '얼룩지다'], ['spill', '쏟다'], ['worth every penny', '한 푼도 아깝지 않은'], ['fight over', '~을 두고 다투다']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you bought a new piece of furniture. What did you buy, and how did it go?',
    qk: '마지막으로 새 가구를 샀던 때에 대해 말해주세요. 무엇을 샀고 어떻게 됐나요?',
    tip: 'Recent + Problem 유형. 자신감("How hard can it be?") → 실패 → 이웃의 도움이라는 흐름이 대조와 타인을 동시에 보여줘요.',
    p: [
      ['MP', "Oh, where do I start? Last year, I bought a desk online for my home office, and putting it together turned into a total disaster.", '아, 어디서부터 말해야 할까요? 작년에 홈오피스용 책상을 온라인으로 샀는데, 조립하다가 완전 대참사가 났어요.'],
      ['Body', "I found a nice wooden desk on sale, and the reviews said it was a piece of cake to put together. When it arrived, though, there were like a hundred pieces and a manual with no words, just tiny pictures. I was like, 'How hard can it be?'", '괜찮은 원목 책상을 할인가에 찾았는데, 후기에선 조립이 식은 죽 먹기라고 했어요. 그런데 도착하니 부품이 백 개쯤 되고, 설명서엔 글은 없고 작은 그림만 있었어요. "이게 어려워 봤자지" 했죠.'],
      ['Body', "Two hours later, it dawned on me that I'd attached the drawers upside down. I had to take everything apart and start over. My neighbor heard all the banging and came over to check if I was okay. Thank goodness, he turned out to be really good at this kind of stuff, and he helped me finish it in thirty minutes.", '두 시간 뒤에야 서랍을 거꾸로 달았다는 걸 문득 깨달았어요. 전부 다시 분해하고 처음부터 해야 했어요. 이웃이 쾅쾅거리는 소리를 듣고 괜찮은지 보러 왔어요. 다행히 그분이 이런 걸 정말 잘하셔서 30분 만에 같이 끝냈어요.'],
      ['Conclusion', "Now the desk looks great, and my neighbor and I have become pretty close. But next time, I'm definitely paying extra for assembly.", '지금 책상은 아주 멋지고, 그 이웃이랑도 꽤 친해졌어요. 하지만 다음엔 무조건 돈 더 내고 조립 서비스 받을 거예요.']
    ],
    v: [['put together', '조립하다'], ['on sale', '할인 중인'], ['a piece of cake', '식은 죽 먹기'], ['manual', '설명서'], ['How hard can it be?', '어려워 봤자지'], ['upside down', '거꾸로'], ['take apart', '분해하다'], ['start over', '처음부터 다시 하다'], ['turn out to be', '알고 보니 ~이다'], ['pay extra', '추가 요금을 내다']]
  }, {
    t: '비교', q: 'How is the furniture in homes today different from the furniture in the past? Compare your home with your parents\' home.',
    qk: '요즘 집 가구는 예전 가구와 어떻게 다른가요? 당신의 집과 부모님 댁을 비교해 주세요.',
    tip: '비교 유형. 부모님 댁(무거운 원목, 자개장, 좌식) → 우리 집(조립식, 실용적, 온라인 구매) → 반전(자개장이 다시 유행). 반전 하나가 답변을 기억에 남게 해요.',
    p: [
      ['MP', "If you compared my parents' living room with ours, you'd think we lived in different centuries.", '부모님 댁 거실이랑 우리 집 거실을 비교하면 우리가 다른 세기에 산다고 생각할 거예요.'],
      ['Past', "My parents' furniture is big, heavy, and built to last forever. They have a huge wooden wardrobe decorated with mother-of-pearl, and it took four men to carry it when they moved. Back then, people sat on the floor a lot, so they had a low table instead of a big dining table. My parents bought most of it when they got married, and they've never replaced a single piece.", '부모님 가구는 크고 무겁고 평생 쓰게 만들어졌어요. 자개로 장식된 엄청 큰 원목 장롱이 있는데, 이사할 때 남자 네 명이 들어야 했어요. 그땐 사람들이 바닥에 많이 앉아서 큰 식탁 대신 좌식 상을 썼어요. 부모님은 대부분 결혼할 때 사셨고, 하나도 바꾼 적이 없어요.'],
      ['Present', "Our furniture is the opposite. It's light, simple, and I put most of it together myself after ordering it online. With two boys, everything has to be practical and easy to clean. Their beds have drawers underneath, and our sofa has a washable cover, because they spill juice on it all the time. The funny thing is that old mother-of-pearl furniture has become trendy again. Young people are buying it secondhand for their cafés, and my mom can't believe her wardrobe is suddenly cool.", '우리 집 가구는 정반대예요. 가볍고 단순하고, 대부분 온라인으로 주문해서 제가 직접 조립했어요. 아들이 둘이라 모든 게 실용적이고 청소하기 쉬워야 해요. 애들 침대 밑엔 서랍이 있고, 애들이 맨날 주스를 흘려서 소파 커버는 빨 수 있는 걸로 했어요. 웃긴 건 옛날 자개 가구가 다시 유행한다는 거예요. 젊은 사람들이 카페에 두려고 중고로 사는데, 엄마는 자기 장롱이 갑자기 멋있어진 걸 믿을 수 없어 하세요.'],
      ['Conclusion', "So furniture went from heavy and permanent to light and practical, and now it's coming back around in a funny way.", '그래서 가구는 무겁고 영구적인 것에서 가볍고 실용적인 걸로 바뀌었고, 지금은 재밌게 다시 돌아오고 있어요.']
    ],
    v: [['built to last', '오래가게 만들어진'], ['wardrobe', '옷장, 장롱'], ['mother-of-pearl', '자개'], ['replace', '바꾸다, 교체하다'], ['put together', '조립하다'], ['practical', '실용적인'], ['washable cover', '빨 수 있는 커버'], ['secondhand', '중고로'], ['practical', '실용적인'], ['come back around', '(유행이) 다시 돌아오다']]
  }, {
    t: '루틴', q: 'How do you usually shop for furniture? Tell me about the process, from deciding what to buy to getting it home.',
    qk: '가구는 보통 어떻게 사나요? 무엇을 살지 정하는 것부터 집에 들이기까지의 과정을 말해주세요.',
    tip: '루틴 유형. 측정(줄자, 사진) → 온라인 검색·후기 → 매장에서 직접 앉아 보기 → 주문·배송·조립 여부. 책상 조립 실패담(과거경험) 이후 생긴 규칙으로 마무리해요.',
    p: [
      ['MP', "Shopping for furniture is a slow process in my house, because my wife and I have very different tastes. She likes everything white and simple, and I like warm wood.", '우리 집에서 가구 사기는 느린 과정이에요. 아내랑 저는 취향이 완전히 다르거든요. 아내는 하얗고 심플한 걸 좋아하고, 저는 따뜻한 원목을 좋아해요.'],
      ['Body', "First, Seoyun measures the space with a tape measure and takes pictures. Then we both search online and send each other links for about a week. We read the reviews carefully, especially the bad ones, because they tell you the real problems, like whether the drawers break easily.", '먼저 서윤이가 줄자로 공간을 재고 사진을 찍어요. 그다음 일주일쯤 둘 다 온라인에서 검색하고 서로 링크를 보내요. 후기는 꼼꼼히 읽는데, 특히 나쁜 후기를 봐요. 서랍이 쉽게 망가지는지 같은 진짜 문제를 알려주거든요.'],
      ['Body', "If it's something big, like a sofa or a mattress, we always go to a store to try it out first. We sit on it, lie down on it, and the boys usually jump on it until a staff member gives us a look. Then we often go home and order the same thing online, because it's cheaper.", '소파나 매트리스처럼 큰 물건이면 꼭 매장에 가서 먼저 써봐요. 앉아 보고 누워 보고, 아이들은 보통 직원이 눈치를 줄 때까지 그 위에서 뛰어요. 그러고는 집에 와서 더 싸니까 같은 걸 온라인으로 주문할 때가 많아요.'],
      ['Conclusion', "After my desk disaster, we have one new rule. If it needs to be assembled, we pay a little extra for the delivery team to put it together. It's worth every penny.", '책상 사건 이후로 새 규칙이 하나 생겼어요. 조립이 필요한 거면 돈을 조금 더 내고 배송팀에게 조립을 맡겨요. 한 푼도 아깝지 않아요.']
    ],
    v: [['taste', '취향'], ['measure', '재다, 측정하다'], ['tape measure', '줄자'], ['send each other', '서로 보내다'], ['review', '후기'], ['try ~ out', '~을 시험해 보다'], ['staff member', '직원'], ['give A a look', 'A에게 눈치를 주다'], ['assemble', '조립하다'], ['pay a little extra', '돈을 조금 더 내다'], ['put together', '조립하다']]
  }]
},
{
  id: 'geo', group: '돌발', icon: '⛰️', title: '지형·야외활동',
  desc: '우리나라 지형(산·강·바다) 묘사, 사람들이 즐기는 야외 활동, 관련 경험이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Describe the geography of your country. What does it look like? Are there many mountains, rivers, or beaches?',
    qk: '당신 나라의 지형을 묘사해 주세요. 어떻게 생겼나요? 산, 강, 해변이 많나요?',
    tip: '큰 그림(반도, 70% 산) → 세부(동·서·남해 비교) → 결론 순서. 세 바다를 대조하는 게 핵심 디테일이에요.',
    p: [
      ['MP', "Korea is a peninsula, so it's surrounded by the sea on three sides, and about seventy percent of the country is covered with mountains.", '한국은 반도라서 삼면이 바다로 둘러싸여 있고, 국토의 약 70%가 산이에요.'],
      ['Body', "Because of that, wherever you are, you can see mountains in the distance, even in the middle of Seoul. That's why hiking is kind of a national hobby here. On weekends, the subway is full of middle-aged people in colorful hiking gear.", '그래서 어디에 있든, 심지어 서울 한복판에서도 멀리 산이 보여요. 그래서 등산이 거의 국민 취미예요. 주말엔 지하철이 알록달록한 등산복 차림의 중년분들로 가득해요.'],
      ['Body', "Each coast has a different feel. The East Sea has deep, clear blue water and sandy beaches. The West Sea is shallow and has huge mudflats, where you can dig for clams at low tide. And the South Sea has tons of little islands. Plus, there's Jeju Island, a volcanic island with a totally different landscape.", '해안마다 느낌이 달라요. 동해는 깊고 맑은 파란 바다와 모래사장이 있어요. 서해는 얕고 거대한 갯벌이 있어서 썰물 때 조개를 캘 수 있어요. 남해엔 작은 섬이 엄청 많아요. 게다가 완전히 다른 풍경의 화산섬인 제주도도 있어요.'],
      ['Conclusion', "So for a small country, there's a surprising variety. You can go from the mountains to the beach in just a couple of hours.", '그래서 작은 나라치고는 놀라울 만큼 다양해요. 두어 시간이면 산에서 바다로 갈 수 있어요.']
    ],
    v: [['peninsula', '반도'], ['surrounded by', '~로 둘러싸인'], ['in the distance', '멀리'], ['national hobby', '국민 취미'], ['middle-aged', '중년의'], ['hiking gear', '등산 장비(복)'], ['shallow', '얕은'], ['mudflat', '갯벌'], ['low tide', '썰물'], ['volcanic', '화산의'], ['landscape', '풍경'], ['variety', '다양성']]
  }, {
    t: '루틴', q: 'What do people in your country usually do outdoors? What outdoor activities are popular, and which ones do you enjoy?',
    qk: '당신 나라 사람들은 야외에서 주로 무엇을 하나요? 어떤 야외 활동이 인기 있고, 당신은 무엇을 즐기나요?',
    tip: '등산 vs 캠핑 대조 + 세대 대조(부모님 ↔ 20대). "used to ~ but recently ~"로 과거/현재 시제를 함께 보여주세요.',
    p: [
      ['MP', "Hiking and camping are probably the most popular outdoor activities in Korea, and I've been really into camping myself for a few years now.", '등산과 캠핑이 아마 한국에서 가장 인기 있는 야외 활동일 거예요. 저도 몇 년째 캠핑에 푹 빠져 있어요.'],
      ['Body', "Hiking has always been huge here, especially among older people. My parents go hiking almost every Saturday, and they always bring makgeolli, a rice wine, to drink at the top. Younger people used to think hiking was boring, but recently it's become trendy, and you see lots of people in their twenties posting summit photos on Instagram.", '등산은 원래 특히 나이 드신 분들 사이에서 엄청 인기였어요. 부모님은 거의 매주 토요일 등산을 가시고, 정상에서 마시려고 늘 막걸리를 챙기세요. 젊은 사람들은 예전엔 등산이 지루하다고 생각했는데, 최근엔 유행이 돼서 20대들이 인스타그램에 정상 인증샷을 많이 올려요.'],
      ['Body', "Camping, on the other hand, really took off during the pandemic. My friends and I go about once a month. We usually pitch a tent by a river, grill some meat, and sit around a campfire until late. The hardest part is actually booking a campsite, because they're fully booked weeks in advance.", '반면 캠핑은 팬데믹 기간에 확 떴어요. 저는 친구들이랑 한 달에 한 번쯤 가요. 보통 강가에 텐트를 치고, 고기를 굽고, 늦게까지 모닥불에 둘러앉아요. 제일 어려운 건 사실 캠핑장 예약이에요. 몇 주 전에 다 차버리거든요.'],
      ['Conclusion', "So whether it's hiking or camping, people here really love spending time in nature.", '그래서 등산이든 캠핑이든, 여기 사람들은 자연에서 시간 보내는 걸 정말 좋아해요.']
    ],
    v: [['be into', '~에 빠져 있다'], ['huge', '엄청 인기 있는'], ['summit', '정상'], ['trendy', '유행하는'], ['take off', '갑자기 인기를 얻다'], ['pitch a tent', '텐트를 치다'], ['sit around a campfire', '모닥불에 둘러앉다'], ['fully booked', '예약이 꽉 찬'], ['in advance', '미리'], ['whether A or B', 'A든 B든']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable trip to a mountain, river, or beach in your country. What happened there?',
    qk: '당신 나라의 산, 강, 바다로 간 기억에 남는 여행을 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 서해 갯벌(지형 묘사와 연결) → 작은아들과 조개 캐기(재미) → 밀물 사건(긴장) → 웃픈 결말. 차는 아빠 차를 빌리는 기존 설정이에요.',
    p: [
      ['MP', "The most memorable trip I've had in nature was a day at the mudflats on the West Sea with my younger son, and it ended up a lot more exciting than I'd planned.", '자연에서 보낸 가장 기억에 남는 여행은 작은아들이랑 서해 갯벌에 간 날인데, 계획했던 것보다 훨씬 스릴 있게 끝났어요.'],
      ['Body', "Last summer, my wife and our older son had a school event, so I borrowed my dad's car and drove our younger son to a fishing village about two hours from Seoul. At low tide, the sea just disappears, and you can walk out on the mud for what feels like miles. We rented rubber boots and little rakes, and he went crazy digging for clams. Every time he found one, he screamed like he'd found gold.", '작년 여름에 아내가 큰아들 학교 행사에 가야 해서, 아빠 차를 빌려 작은아들을 데리고 서울에서 두 시간쯤 걸리는 어촌에 갔어요. 썰물 때는 바다가 그냥 사라져서 갯벌 위를 한참 걸어 나갈 수 있어요. 고무장화랑 작은 갈퀴를 빌렸는데, 아들이 조개 캐는 데 완전히 빠졌어요. 하나 찾을 때마다 금이라도 찾은 것처럼 소리를 질렀어요.'],
      ['Body', "We were having so much fun that I didn't notice the water coming back in. Suddenly, a guide started blowing a whistle and waving at us. When I looked around, the water was already up to our ankles, and it was rising fast. I picked up my son, grabbed our bucket, and half-ran back to shore, slipping in the mud the whole way.", '너무 재밌어서 물이 다시 들어오는 걸 몰랐어요. 갑자기 안내원이 호루라기를 불며 우리한테 손을 흔들기 시작했어요. 둘러보니 물이 벌써 발목까지 차 있었고 빠르게 올라오고 있었어요. 아들을 안고 양동이를 챙겨서 내내 진흙에 미끄러지면서 반쯤 뛰다시피 해변으로 돌아왔어요.'],
      ['Conclusion', "We were totally fine, just covered in mud from head to toe. My son still tells everyone that his dad saved him from the ocean, and my wife still tells everyone that I almost lost our son.", '우린 완전히 괜찮았고, 그냥 머리부터 발끝까지 진흙투성이였어요. 아들은 아직도 아빠가 바다에서 구해줬다고 말하고 다니고, 아내는 아직도 제가 아들을 잃어버릴 뻔했다고 말하고 다녀요.']
    ],
    v: [['mudflat', '갯벌'], ['end up', '결국 ~하게 되다'], ['fishing village', '어촌'], ['low tide', '썰물'], ['rubber boots', '고무장화'], ['dig for', '~을 캐다'], ['come back in', '(물이) 다시 들어오다'], ['up to one\'s ankles', '발목까지'], ['shore', '해안, 물가'], ['from head to toe', '머리부터 발끝까지']]
  }, {
    t: '비교', q: 'Compare the mountains and the beaches in your country. What are the differences, and which do you prefer?',
    qk: '당신 나라의 산과 바다를 비교해 주세요. 차이점은 무엇이고 어느 쪽을 더 좋아하나요?',
    tip: '비교 유형. 산(어디서나 가까움, 사계절, 운동) vs 바다(동해·서해·남해 성격 차이, 여름·여행) → 내 선호(지금은 산, 아이들 때문에 바다). 지형 묘사 답변의 반도·산 70% 이야기와 이어져요.',
    p: [
      ['MP', "Korea has both great mountains and great beaches, but they offer really different experiences.", '한국엔 멋진 산과 멋진 바다가 다 있지만, 주는 경험은 완전히 달라요.'],
      ['Body', "Mountains are everywhere, so they're part of everyday life. There are mountains inside Seoul, and you can reach a trailhead by subway in thirty minutes. People hike in every season, from cherry blossoms in spring to snow in winter. It's more like exercise, and you go in hiking clothes with a packed lunch.", '산은 어디에나 있어서 일상의 일부예요. 서울 안에도 산이 있고, 지하철로 30분이면 등산로 입구에 갈 수 있어요. 봄 벚꽃부터 겨울 눈까지 사계절 내내 등산을 해요. 운동에 더 가깝고, 등산복에 도시락을 싸 들고 가요.'],
      ['Body', "Beaches, on the other hand, feel like a trip. And each coast has its own personality. The East Sea has deep blue water and sandy beaches. The West Sea is famous for mudflats and sunsets. The South Sea has hundreds of small islands. Going to the beach usually means a long drive and staying overnight, mostly in summer.", '반면에 바다는 여행 같은 느낌이에요. 그리고 해안마다 성격이 달라요. 동해는 물이 짙은 파란색이고 모래사장이 있어요. 서해는 갯벌과 노을로 유명해요. 남해에는 작은 섬이 수백 개 있어요. 바다에 간다는 건 보통 오래 운전하고 하룻밤 자고 오는 거고, 주로 여름이에요.'],
      ['Conclusion', "Personally, I'm a mountain person. It clears my head. But my boys love the beach, so our family vacations always end up by the sea. I guess that's what being a dad is.", '개인적으로 저는 산파예요. 머리가 맑아지거든요. 그런데 아이들은 바다를 좋아해서 가족 휴가는 늘 바닷가로 가게 돼요. 아빠라는 게 그런 거겠죠.']
    ],
    v: [['offer', '제공하다'], ['everyday life', '일상생활'], ['trailhead', '등산로 입구'], ['packed lunch', '도시락'], ['on the other hand', '반면에'], ['coast', '해안'], ['personality', '성격, 개성'], ['mudflat', '갯벌'], ['stay overnight', '하룻밤 묵다'], ['a mountain person', '산을 좋아하는 사람'], ["clear one's head", '머리를 맑게 하다']]
  }]
},
{
  id: 'shopping', group: '돌발', icon: '🛍️', title: '쇼핑',
  desc: '쇼핑 장소·습관 묘사, 쇼핑 방식의 변화(온라인 vs 오프라인), 기억에 남는 쇼핑 경험이 자주 나와요.',
  items: [{
    t: '비교', q: 'How has the way people shop changed over the years? Compare shopping in the past with shopping today.',
    qk: '사람들의 쇼핑 방식은 수년간 어떻게 변했나요? 과거와 현재의 쇼핑을 비교해 주세요.',
    tip: 'Past(엄마와 백화점) ↔ Present(새벽배송) 대조. 편리함 뒤의 단점(충동구매, 상자 더미)까지 말하면 AL 답변.',
    p: [
      ['MP', "These days, I buy almost everything online, even groceries, which would have been unthinkable ten years ago.", '요즘 저는 식료품까지 거의 모든 걸 온라인으로 사요. 10년 전엔 상상도 못 했을 일이죠.'],
      ['Past', "When I was younger, shopping meant going to a department store or a traditional market. My mom and I would spend the whole Saturday at the mall, trying on clothes and comparing prices. It was tiring, but it was also kind of a fun bonding time.", '어릴 땐 쇼핑이라고 하면 백화점이나 전통시장에 가는 거였어요. 엄마랑 토요일 하루 종일 쇼핑몰에서 옷 입어보고 가격 비교하며 보내곤 했어요. 피곤했지만 함께하는 즐거운 시간이기도 했어요.'],
      ['Present', "Now, with apps like Coupang, I can order something at midnight and get it at my door by 7 a.m. It's crazy convenient. The problem is, it's almost too easy. I keep buying things I don't need, and my apartment is full of cardboard boxes. My mom keeps telling me to stop wasting money.", '지금은 쿠팡 같은 앱으로 자정에 주문하면 아침 7시까지 문 앞에 와요. 말도 안 되게 편리하죠. 문제는 너무 쉽다는 거예요. 필요 없는 걸 계속 사게 되고, 집이 택배 상자로 가득해요. 엄마는 돈 낭비 그만하라고 계속 말씀하세요.'],
      ['Conclusion', "So shopping has become way faster and easier, but I kind of miss those Saturdays with my mom.", '그래서 쇼핑은 훨씬 빠르고 쉬워졌지만, 엄마랑 보내던 그 토요일들이 좀 그리워요.']
    ],
    v: [['unthinkable', '상상도 못 할'], ['department store', '백화점'], ['traditional market', '전통시장'], ['try on', '입어보다'], ['bonding time', '유대감을 쌓는 시간'], ['at my door', '문 앞에'], ['crazy convenient', '말도 안 되게 편리한'], ['almost too easy', '너무 쉬운'], ['cardboard box', '종이 상자'], ['waste money', '돈을 낭비하다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable shopping experience. Maybe you bought something special, or there was a problem with something you bought.',
    qk: '기억에 남는 쇼핑 경험을 말해주세요. 특별한 걸 샀거나 산 물건에 문제가 있었을 수도 있어요.',
    tip: 'Problem 유형 (RP12 교환/환불 상황과 표현이 겹쳐요). 웃음 → 짜증 → 해결 → 교훈으로 감정 흐름을 보여주세요.',
    p: [
      ['MP', "About six months ago, I ordered a winter coat online, and what showed up was a totally different coat, two sizes too small.", '6개월 전쯤 온라인으로 겨울 코트를 주문했는데, 완전히 다른 코트가 왔어요. 그것도 두 치수나 작은 거요.'],
      ['Body', "I'd been waiting for that coat for two weeks, so I was over the moon when the package arrived. But when I opened it, it was bright pink instead of navy, and I couldn't even zip it up. I actually laughed at first, but then I got really frustrated, because I had a trip coming up and needed it.", '2주 동안 기다린 코트라 택배가 왔을 때 날아갈 듯 기뻤어요. 그런데 열어보니 남색이 아니라 형광 분홍이었고, 지퍼도 안 잠겼어요. 처음엔 웃음이 났는데, 곧 여행이 있어서 꼭 필요했던 터라 정말 답답해졌어요.'],
      ['Body', "I contacted customer service through the chat, and at first, they said I'd have to pay for return shipping. I explained that it was their mistake and sent them photos. They checked and finally agreed to send the right coat for free, by express delivery.", '채팅으로 고객센터에 연락했더니 처음엔 반품 배송비를 제가 내야 한다고 했어요. 그쪽 실수라고 설명하고 사진을 보냈어요. 확인하더니 결국 맞는 코트를 무료로, 빠른 배송으로 보내주겠다고 했어요.'],
      ['Conclusion', "It arrived just one day before my trip. Lesson learned: always check the seller's reviews before ordering clothes online.", '여행 바로 전날 도착했어요. 교훈: 온라인으로 옷 살 땐 항상 판매자 후기부터 확인할 것.']
    ],
    v: [['show up', '나타나다, 도착하다'], ['two sizes too small', '두 치수나 작은'], ['package', '택배, 소포'], ['zip up', '지퍼를 잠그다'], ['frustrated', '답답한, 짜증 난'], ['coming up', '다가오는'], ['customer service', '고객센터'], ['return shipping', '반품 배송'], ['agree to', '~하기로 동의하다'], ['express delivery', '빠른 배송']]
  }, {
    t: '묘사', q: 'Describe a store or shopping place that you like to go to. Where is it, and what does it look like?',
    qk: '즐겨 가는 가게나 쇼핑 장소를 묘사해 주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '묘사 유형. 위치 → 첫인상(실내 정원·폭포) → 층별 구성 → 내가 하는 것 → 단점(주말 인파). 공간 묘사는 위에서 아래, 바깥에서 안쪽 순서로 하면 쉬워요.',
    p: [
      ['MP', "My favorite place to shop is a huge department store in Yeouido. It's about forty minutes from my place in Gangdong by subway, but it's worth the trip. To be honest, I go there more to walk around than to actually buy things.", '제가 제일 좋아하는 쇼핑 장소는 여의도에 있는 아주 큰 백화점이에요. 강동 집에서 지하철로 40분 정도 걸리지만 갈 만한 가치가 있어요. 솔직히 실제로 뭘 사기보다는 구경하러 더 자주 가요.'],
      ['Body', "What makes it special is that it doesn't feel like a normal department store. When you walk in, the ceiling is made of glass, so the whole place is full of natural light. On one of the upper floors, there's an indoor garden with real trees and grass, and there's even an artificial waterfall in the middle of the building. People sit on benches there like they're in a park.", '특별한 건 평범한 백화점 같지 않다는 거예요. 들어가면 천장이 유리로 돼 있어서 건물 전체에 자연광이 가득해요. 위층 중 한 곳엔 진짜 나무랑 잔디가 있는 실내 정원이 있고, 건물 한가운데엔 인공 폭포까지 있어요. 사람들이 공원에 온 것처럼 거기 벤치에 앉아 있어요.'],
      ['Body', "The basement has a giant food court with famous bakeries and restaurants from all over Seoul. There are also lots of pop-up stores that change every few weeks, so there's always something new to see. I usually grab a coffee, check out the pop-ups, and maybe buy one small thing, like a pair of socks.", '지하엔 서울 곳곳의 유명한 빵집과 식당이 모인 거대한 푸드코트가 있어요. 몇 주마다 바뀌는 팝업 스토어도 많아서 항상 새로 볼 게 있어요. 저는 보통 커피 한 잔 사서 팝업들을 구경하고, 양말 한 켤레 같은 작은 거 하나쯤 사요.'],
      ['Conclusion', "The only downside is that on weekends, it's so packed that you can barely move. So I try to go on weekday evenings when it's a lot quieter.", '유일한 단점은 주말엔 너무 붐벼서 거의 움직일 수가 없다는 거예요. 그래서 훨씬 한산한 평일 저녁에 가려고 해요.']
    ],
    v: [['department store', '백화점'], ['walk around', '돌아다니다, 구경하다'], ['natural light', '자연광'], ['upper floor', '위층'], ['indoor garden', '실내 정원'], ['artificial', '인공의'], ['basement', '지하'], ['pop-up store', '팝업 스토어'], ['check out', '구경하다, 살펴보다'], ['barely', '거의 ~ 못하다']]
  }, {
    t: '루틴', q: 'How do you usually shop for groceries? Tell me about your grocery shopping routine.',
    qk: '장은 보통 어떻게 보나요? 장보기 루틴에 대해 말해주세요.',
    tip: '루틴 유형. 평일(새벽배송 앱, 밤 11시 전 주문) → 주말(대형마트에 가족과, 아이들 카트 운전) → 시식 코너 · 결제. 온라인 vs 오프라인을 나눠 말하면 깔끔해요.',
    p: [
      ['MP', "My family shops for groceries in two ways: online during the week and at a big supermarket on the weekend.", '우리 가족은 두 가지 방식으로 장을 봐요. 평일엔 온라인으로, 주말엔 대형마트에서요.'],
      ['Body', "On weeknights, before going to bed, Seoyun and I check the fridge and order the basics on an early-morning delivery app, like milk, eggs, and fruit. If you order before eleven p.m., it's sitting in front of our door by seven the next morning. It still feels like magic to me.", '평일 밤엔 자기 전에 서윤이랑 냉장고를 확인하고 우유, 달걀, 과일 같은 기본적인 걸 새벽배송 앱으로 주문해요. 밤 11시 전에 주문하면 다음 날 아침 7시엔 현관 앞에 와 있어요. 저한텐 아직도 마법 같아요.'],
      ['Body', "On Saturday evenings, we all go to a big supermarket near our place for the big stuff, like meat, rice, and snacks for the week. The boys take turns pushing the cart, and their favorite part is the free samples. They walk around eating tiny pieces of dumplings and sausages until they're basically full. I try to stick to the list, but somehow I always come home with something extra, usually a new kind of ramen.", '토요일 저녁엔 다 같이 집 근처 대형마트에 가서 고기, 쌀, 일주일 치 간식 같은 큰 장을 봐요. 아이들은 번갈아 카트를 밀고, 제일 좋아하는 건 시식 코너예요. 만두랑 소시지 조각을 먹으면서 돌아다니다 거의 배가 불러요. 저는 목록대로만 사려고 하는데, 어쩐지 늘 뭔가 하나 더 사서 와요. 대개 새로 나온 라면이요.'],
      ['Conclusion', "Online is faster, but the Saturday trip has become a little family outing. I think we'd keep doing it even if we didn't need anything.", '온라인이 더 빠르지만, 토요일 장보기는 작은 가족 나들이가 됐어요. 필요한 게 없어도 계속 갈 것 같아요.']
    ],
    v: [['groceries', '식료품'], ['the basics', '기본적인 것들'], ['early-morning delivery', '새벽배송'], ['the big stuff', '큰 물건들'], ['take turns', '번갈아 하다'], ['cart', '카트'], ['free sample', '시식, 무료 샘플'], ['stick to', '~을 고수하다'], ['somehow', '어쩐지, 왠지'], ['outing', '나들이']]
  }]
},
{
  id: 'health', group: '돌발', icon: '🩺', title: '건강·병원',
  desc: '건강한 사람 묘사, 건강을 위해 하는 일, 병원에 갔던 경험이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Describe someone you know who is very healthy. What does that person do to stay healthy?',
    qk: '아는 사람 중 아주 건강한 사람을 묘사해 주세요. 그 사람은 건강을 위해 무엇을 하나요?',
    tip: '그 사람(50대) vs 나와 동료들(한참 어린데 더 약함)의 대조가 재미 포인트. "처음엔 유난이라 생각했는데"로 감정 변화도.',
    p: [
      ['MP', "The healthiest person I know is my coworker Minsu. He's in his fifties, but he has more energy than anyone in our office.", '제가 아는 가장 건강한 사람은 회사 동료 민수 씨예요. 50대인데 사무실에서 누구보다 에너지가 넘쳐요.'],
      ['Body', "Every morning, he wakes up at 5:30 and swims for an hour before work. And he never takes the elevator. Our office is on the ninth floor, and he always takes the stairs. Meanwhile, the rest of us get out of breath just walking to the café.", '매일 아침 5시 반에 일어나서 출근 전에 한 시간 수영을 해요. 그리고 엘리베이터를 절대 안 타요. 사무실이 9층인데 항상 계단으로 다녀요. 그동안 나머지 우리는 카페까지 걸어가는 것만으로도 숨이 차요.'],
      ['Body', "He's also super careful about what he eats. He brings a homemade lunch box with brown rice and vegetables, and he doesn't drink at all, even at company dinners. I'll admit, at first I thought he was a bit extreme. But then I saw his checkup results, and they were better than mine. And I'm about fifteen years younger!", '먹는 것도 엄청 신경 써요. 현미밥이랑 채소로 직접 싼 도시락을 가져오고, 회식 때도 술을 전혀 안 마셔요. 인정하자면 처음엔 좀 유난이라고 생각했어요. 그런데 건강검진 결과를 봤더니 저보다 좋더라고요. 저는 열다섯 살쯤 어린데요!'],
      ['Conclusion', "So he's really inspired me. I'm not waking up at 5:30 anytime soon, but at least I've started taking the stairs.", '그래서 정말 자극을 받았어요. 당분간 5시 반에 일어날 생각은 없지만, 최소한 계단은 이용하기 시작했어요.']
    ],
    v: [['in his fifties', '50대인'], ['take the stairs', '계단을 이용하다'], ['meanwhile', '한편, 그동안'], ['get out of breath', '숨이 차다'], ['careful about', '~에 신경 쓰는'], ['homemade lunch box', '직접 싼 도시락'], ['company dinner', '회식'], ['extreme', '극단적인, 유난스러운'], ['inspire', '자극을 주다, 영감을 주다'], ['at least', '최소한']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you went to see a doctor. Why did you go, and what happened?',
    qk: '마지막으로 병원에 갔던 때에 대해 말해주세요. 왜 갔고 무슨 일이 있었나요?',
    tip: 'Recent 유형. 무시 → 악화 → 진료 → 습관 변화의 흐름. 동료와 의사의 말(타인)을 인용하면 생생해져요.',
    p: [
      ['MP', "The last time I saw a doctor was about a month ago, because I'd had a terrible backache for almost two weeks.", '마지막으로 병원에 간 건 한 달 전쯤이에요. 거의 2주 동안 허리가 심하게 아팠거든요.'],
      ['Body', "At first, I just ignored it. I thought I'd slept wrong. But it kept getting worse, and one morning I could barely get out of bed. My coworkers noticed I was walking like an old man and told me to see a doctor right away.", '처음엔 그냥 무시했어요. 잠을 잘못 잤나 보다 했죠. 그런데 계속 심해지더니, 어느 날 아침엔 침대에서 겨우 일어났어요. 동료들이 제가 노인처럼 걷는 걸 보고 당장 병원 가라고 했어요.'],
      ['Body', "So I went to an orthopedic clinic near my office during lunch. The doctor took an X-ray and said it wasn't serious, just muscle strain from sitting with bad posture all day. She gave me some physical therapy and told me to stretch every hour. She also said, half-joking, that my back was older than I was.", '그래서 점심시간에 회사 근처 정형외과에 갔어요. 의사 선생님이 엑스레이를 찍더니 심각하진 않고, 하루 종일 나쁜 자세로 앉아 있어서 생긴 근육 긴장이라고 했어요. 물리치료를 해주고 매시간 스트레칭하라고 했어요. 반 농담으로 제 허리가 제 나이보다 늙었다고도 했어요.'],
      ['Conclusion', "After a few sessions, I felt way better. Now I set an alarm to stand up every hour, and I bought an ergonomic chair. Lesson learned: don't ignore pain.", '몇 번 치료받고 나니 훨씬 좋아졌어요. 이제 매시간 일어나도록 알람을 맞추고, 인체공학 의자도 샀어요. 교훈: 통증을 무시하지 말 것.']
    ],
    v: [['backache', '요통'], ['sleep wrong', '잠을 잘못 자다'], ['get worse', '악화되다'], ['barely', '겨우'], ['orthopedic clinic', '정형외과'], ['muscle strain', '근육 긴장(염좌)'], ['posture', '자세'], ['physical therapy', '물리치료'], ['half-joking', '반 농담으로'], ['ergonomic', '인체공학적인']]
  }, {
    t: '루틴', q: 'What do you do to stay healthy? Tell me about your daily or weekly routine for staying healthy.',
    qk: '건강을 유지하기 위해 무엇을 하나요? 건강을 위한 일상이나 주간 루틴을 말해주세요.',
    tip: '루틴 유형. 계기(허리 통증·건강검진, 기존 답변과 연결) → 매일 하는 것 → 주말에 하는 것 → 아직 못 고친 습관(솔직함). 완벽한 사람보다 노력하는 사람이 자연스러워요.',
    p: [
      ['MP', "Honestly, I didn't care much about my health until a bad checkup a couple of years ago, and then I hurt my back last year. Since then, I've built a simple routine, and I try to stick to it.", '솔직히 2년쯤 전 건강검진 결과가 나쁘게 나오고 작년에 허리까지 다치기 전까진 건강에 별로 신경을 안 썼어요. 그 후로 간단한 루틴을 만들었고 지키려고 노력해요.'],
      ['Body', "On weekdays, I take the stairs at the subway station instead of the escalator, and I set an alarm on my laptop to stand up and stretch every hour. My coworkers used to laugh at me, but now a few of them stretch with me. I also bring a big bottle of water to my desk, because I realized I was drinking more coffee than water.", '평일엔 지하철역에서 에스컬레이터 대신 계단을 이용하고, 노트북에 알람을 맞춰서 한 시간마다 일어나 스트레칭해요. 동료들이 처음엔 비웃었는데 지금은 몇 명이 같이 해요. 그리고 물보다 커피를 더 많이 마신다는 걸 깨닫고 큰 물병을 책상에 갖다 놔요.'],
      ['Body', "After work, I go for a run or a forty-minute walk along the river a few times a week. It's good for my body, and it really clears my head. On weekends, I cook a few healthy side dishes for the week, so I'm not tempted to order fried chicken at midnight. I also try to be in bed before midnight, which is the hardest part.", '퇴근 후엔 일주일에 몇 번씩 강을 따라 뛰거나 40분쯤 걸어요. 몸에도 좋고 머리도 정말 맑아져요. 주말엔 일주일 치 건강한 반찬을 몇 가지 만들어 둬서 한밤중에 치킨을 시키고 싶은 유혹을 안 받으려고 해요. 그리고 자정 전에 잠자리에 들려고 하는데, 그게 제일 어려워요.'],
      ['Conclusion', "I'm not perfect. I still have late-night ramen every now and then. But my last checkup results were much better, so I think it's working.", '완벽하진 않아요. 아직도 가끔 밤에 라면을 먹어요. 그래도 지난번 건강검진 결과가 훨씬 좋아져서 효과가 있는 것 같아요.']
    ],
    v: [['care about', '~에 신경 쓰다'], ['stick to', '~을 지키다, 고수하다'], ['take the stairs', '계단을 이용하다'], ['set an alarm', '알람을 맞추다'], ['laugh at', '~을 비웃다'], ['clear one\'s head', '머리를 맑게 하다'], ['side dishes', '반찬'], ['be tempted to', '~하고 싶은 유혹을 받다'], ['late-night', '야식의, 늦은 밤의'], ['checkup', '건강검진']]
  }, {
    t: '비교', q: "How have people's attitudes toward health changed in your country compared to the past?",
    qk: '당신 나라에서 건강에 대한 사람들의 태도는 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(아프면 병원, 회식·담배·야근이 당연) → Present(예방, 건강검진, 운동 앱, 정신 건강) → 부작용(건강 강박, 영양제) → 내 경우(허리 통증 이후). 건강 루틴 답변과 연결돼요.',
    p: [
      ['MP', "In Korea, people used to think about health only when they got sick. Now, it's something people think about every single day.", '한국에서는 예전엔 아플 때만 건강을 생각했어요. 지금은 매일매일 생각하는 거예요.'],
      ['Body', "When my dad was my age, office workers smoked at their desks, drank almost every night at company dinners, and worked until ten. That was just normal. Nobody exercised on purpose, and going to the doctor meant something was seriously wrong.", '아빠가 제 나이였을 땐 회사원들이 자리에서 담배를 피우고, 거의 매일 밤 회식에서 술을 마시고, 10시까지 일했어요. 그게 그냥 당연했어요. 일부러 운동하는 사람도 없었고, 병원에 간다는 건 뭔가 심각하게 잘못됐다는 뜻이었어요.'],
      ['Body', "Now it's all about prevention. Most companies pay for a full health checkup every year, and people actually compare their results. Everyone tracks their steps and sleep on their phones, and people in their twenties go to the gym like it's a part-time job. People also talk about mental health much more openly, which never happened before.", '지금은 온통 예방이에요. 대부분 회사가 매년 종합검진 비용을 내주고, 사람들은 실제로 결과를 서로 비교해요. 다들 휴대폰으로 걸음 수와 수면을 기록하고, 20대들은 무슨 아르바이트하듯 헬스장에 가요. 정신 건강에 대해서도 훨씬 터놓고 얘기하는데, 예전엔 없던 일이에요.'],
      ['Conclusion', "Of course, some people go too far. My coworker takes about ten different vitamins a day. But overall, I think it's a good change. I definitely wouldn't want to go back to my dad's office days.", '물론 너무 지나친 사람들도 있어요. 제 동료는 하루에 영양제를 열 가지쯤 먹어요. 그래도 전반적으로는 좋은 변화라고 생각해요. 아빠 시절 회사 생활로는 절대 돌아가고 싶지 않아요.']
    ],
    v: [['used to', '예전엔 ~했다'], ['company dinner', '회식'], ['on purpose', '일부러'], ['seriously', '심각하게'], ['prevention', '예방'], ['health checkup', '건강검진'], ['track', '기록하다, 추적하다'], ['mental health', '정신 건강'], ['openly', '터놓고, 공개적으로'], ['go too far', '지나치다'], ['overall', '전반적으로']]
  }]
},
{
  id: 'restaurant', group: '돌발', icon: '🍖', title: '외식·음식점',
  desc: '좋아하는 식당 묘사, 외식 습관, 외식 문화의 변화(비교)가 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about a restaurant you like to go to. What does it look like, and what kind of food does it serve?',
    qk: '자주 가는 식당에 대해 말해주세요. 어떻게 생겼고 어떤 음식을 파나요?',
    tip: '"고급스럽진 않지만"(단점) → "고기는 최고"(장점)의 대조. 사장님과 외국인 친구(타인)로 디테일을 채우세요.',
    p: [
      ['MP', "My favorite restaurant is a small Korean barbecue place within walking distance of my apartment. It's been around for over twenty years, and it's always packed.", '제가 제일 좋아하는 식당은 집에서 걸어갈 수 있는 작은 고깃집이에요. 20년 넘게 영업했고 항상 사람이 꽉 차 있어요.'],
      ['Body', "It's definitely not fancy. The tables are metal, there's smoke everywhere, and your clothes smell like meat for the rest of the day. But the pork belly is unbelievable. It's thick and juicy, and they grill it right in front of you over charcoal. And the side dishes are free and unlimited, plus the kimchi stew is amazing.", '절대 고급스럽진 않아요. 테이블은 철판이고, 연기가 자욱하고, 그날 하루 종일 옷에서 고기 냄새가 나요. 그런데 삼겹살이 말도 안 되게 맛있어요. 두툼하고 육즙이 가득한데, 눈앞에서 숯불에 구워줘요. 반찬은 무료로 무한 리필이고, 김치찌개도 끝내줘요.'],
      ['Body', "The owner is an elderly lady who calls everyone 'honey,' and she always gives me extra side dishes because I'm a regular. My friend who visited from the US said it was the best meal of his whole trip, better than any fancy restaurant.", '사장님은 모두를 "자기야"라고 부르시는 할머니인데, 제가 단골이라 늘 반찬을 더 챙겨주세요. 미국에서 놀러 온 친구는 어떤 고급 식당보다도 여기가 여행 중 최고의 식사였다고 했어요.'],
      ['Conclusion', "So whenever I've had a rough week, that's where I go. It's my comfort food spot.", '그래서 힘든 한 주를 보내면 늘 거기로 가요. 제 소울푸드 맛집이에요.']
    ],
    v: [['be around', '존재하다, 영업해 오다'], ['packed', '꽉 찬'], ['fancy', '고급스러운'], ['for the rest of the day', '그날 남은 시간 내내'], ['pork belly', '삼겹살'], ['juicy', '육즙이 많은'], ['over charcoal', '숯불에'], ['unlimited', '무제한의'], ['regular', '단골'], ['rough week', '힘든 한 주'], ['comfort food', '위로가 되는 음식']]
  }, {
    t: '비교', q: 'How has eating out changed in your country over the years? Compare eating out in the past and the present.',
    qk: '당신 나라의 외식 문화는 수년간 어떻게 변했나요? 과거와 현재를 비교해 주세요.',
    tip: 'Past(특별한 날의 짜장면) ↔ Present(배달 앱, 다양성). 물가 상승이라는 단점과 내 행동 변화로 결론.',
    p: [
      ['MP', "In Korea, eating out has gone from a special occasion to an everyday thing.", '한국에서 외식은 특별한 날의 일에서 일상적인 일로 바뀌었어요.'],
      ['Past', "When I was a kid, we only ate out on birthdays or when my dad got a bonus. We'd go to a Chinese restaurant and order jajangmyeon, and that felt like a huge treat. Most meals were home-cooked, and my mom spent hours in the kitchen every day.", '어릴 땐 생일이나 아빠가 보너스를 받았을 때만 외식을 했어요. 중국집에 가서 짜장면을 시켰는데, 그게 엄청난 특식처럼 느껴졌어요. 대부분의 끼니는 집밥이었고, 엄마는 매일 몇 시간씩 부엌에 계셨어요.'],
      ['Present', "Now, lots of people, especially single people and busy working couples, eat out or order delivery almost every day. There are restaurants for every taste, from Vietnamese to Mexican, and with delivery apps, you can get almost anything delivered in thirty minutes. The flip side is that prices have gone up a lot. A simple lunch is like ten dollars now, so my coworkers and I complain about 'lunchflation' all the time.", '지금은 많은 사람들, 특히 1인 가구나 맞벌이 부부는 거의 매일 외식하거나 배달을 시켜요. 베트남 음식부터 멕시코 음식까지 모든 취향의 식당이 있고, 배달 앱으로 거의 뭐든 30분 만에 받을 수 있어요. 반면 가격이 많이 올랐어요. 간단한 점심도 이제 만 원 정도라서, 동료들이랑 늘 "런치플레이션"이라고 불평해요.'],
      ['Conclusion', "So eating out is way more convenient and diverse now, but I've been trying to cook at home more to save money.", '그래서 외식은 훨씬 편리하고 다양해졌지만, 저는 돈을 아끼려고 집에서 더 많이 해 먹으려 하고 있어요.']
    ],
    v: [['eat out', '외식하다'], ['special occasion', '특별한 날'], ['a huge treat', '엄청난 별식(즐거움)'], ['home-cooked', '집에서 만든'], ['order delivery', '배달시키다'], ['for every taste', '모든 취향에 맞는'], ['get ~ delivered', '~을 배달받다'], ['the flip side', '반면, 이면'], ['go up', '오르다'], ['diverse', '다양한']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at a restaurant. What happened, and why do you remember it?',
    qk: '식당에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: '문제 → 반전 경험. 부모님 결혼기념일(배경) → 예약 실수(위기·당황) → 셰프의 배려(타인) → 오히려 최고의 저녁(반전 결말).',
    p: [
      ['MP', "The most memorable restaurant experience I've had was my parents' thirty-fifth wedding anniversary dinner. It started as a disaster and ended as the best dinner of the year.", '제일 기억에 남는 식당 경험은 부모님 결혼 35주년 기념 저녁이에요. 재앙으로 시작해서 올해 최고의 저녁으로 끝났어요.'],
      ['Body', "I'd booked a fancy Italian restaurant a month in advance, and I'd been bragging about it to my parents for weeks. But when we got there, the manager looked at his list and said, 'I'm sorry, your reservation is for next Saturday.' I'd picked the wrong date on the app. Every table was full, and I wanted to sink into the floor.", '한 달 전에 고급 이탈리안 식당을 예약했고, 몇 주 동안 부모님께 자랑을 했어요. 그런데 도착하니 매니저가 명단을 보더니 "죄송합니다, 예약이 다음 주 토요일로 되어 있네요"라고 했어요. 제가 앱에서 날짜를 잘못 고른 거예요. 테이블은 전부 꽉 차 있었고, 바닥으로 꺼지고 싶었어요.'],
      ['Body', "Then the chef came out and asked what the occasion was. When he heard it was their anniversary, he cleared a small table right next to the kitchen. It wasn't fancy at all, but we could watch the chefs cooking, and he kept bringing out little dishes that weren't even on the menu. At the end, he brought a dessert with 'Happy 35th' written in chocolate.", '그때 셰프가 나와서 무슨 날이냐고 물었어요. 기념일이라는 걸 듣고는 주방 바로 옆 작은 테이블을 치워주셨어요. 전혀 고급스럽진 않았지만 셰프들이 요리하는 걸 볼 수 있었고, 메뉴에도 없는 작은 요리들을 계속 내주셨어요. 마지막엔 초콜릿으로 "35주년 축하해요"라고 쓴 디저트를 가져다주셨어요.'],
      ['Conclusion', "My mom said it was better than any table by the window. Now we go back for every big family celebration, and I always double-check the date.", '엄마는 어떤 창가 자리보다 좋았다고 하셨어요. 지금은 집안에 큰 축하할 일이 있을 때마다 다시 가는데, 저는 항상 날짜를 두 번 확인해요.']
    ],
    v: [['wedding anniversary', '결혼기념일'], ['in advance', '미리'], ['brag about', '~을 자랑하다'], ['reservation', '예약'], ['sink into the floor', '바닥으로 꺼지고 싶다'], ['occasion', '특별한 일, 행사'], ['clear a table', '테이블을 치우다'], ['bring out', '내오다'], ['even on the menu', '메뉴에도 (없는)'], ['double-check', '두 번 확인하다']]
  }, {
    t: '루틴', q: 'When do you usually eat out, and who do you go with? Tell me about your routine when you go to a restaurant.',
    qk: '보통 언제 외식하고 누구와 가나요? 식당에 갈 때의 루틴을 말해주세요.',
    tip: '루틴 유형. 언제(금요일 저녁 가족 외식, 평일 점심 동료) → 식당 고르기(아이들이 번갈아 선택) → 웨이팅 앱 · 키오스크 주문 → 계산(동료들과는 번갈아 쏘기). 단골 고깃집(묘사)과 연결돼요.',
    p: [
      ['MP', "I eat out in two very different ways: quick lunches with my coworkers during the week, and a family dinner every Friday night.", '저는 아주 다른 두 가지 방식으로 외식해요. 평일엔 동료들과 빠른 점심, 금요일 밤마다 가족 저녁이요.'],
      ['Body', "At work, lunch is basically a race. At twelve sharp, my team walks out together, because the good places near our office fill up in ten minutes. We usually go to the same five places in rotation, like kimchi stew or noodles. We take turns paying, so nobody has to split the bill.", '회사에선 점심이 거의 경주예요. 12시 땡 하면 팀이 같이 나가는데, 회사 근처 괜찮은 식당은 10분이면 꽉 차거든요. 보통 김치찌개나 국수 같은 단골집 다섯 곳을 돌아가며 가요. 계산은 돌아가면서 해서 아무도 더치페이를 안 해도 돼요.'],
      ['Body', "Friday dinner is more relaxed. The boys take turns choosing the restaurant, so one week it's pork cutlet, and the next week it's the barbecue place near our apartment. If it's a popular place, I put our name on the waiting list through an app before we leave home, so we don't have to stand outside. These days, we often order on a tablet at the table, which the boys love doing.", '금요일 저녁은 더 여유로워요. 아이들이 번갈아 식당을 고르는데, 한 주는 돈가스, 다음 주는 집 근처 고깃집이에요. 인기 있는 곳이면 집에서 나가기 전에 앱으로 웨이팅을 걸어서 밖에서 기다리지 않아도 돼요. 요즘은 테이블에 있는 태블릿으로 주문할 때가 많은데, 아이들이 그걸 정말 좋아해요.'],
      ['Conclusion', "Friday dinner is my favorite meal of the week. No cooking, no dishes, and everyone's in a good mood because the weekend is starting.", '금요일 저녁은 일주일 중 제일 좋아하는 식사예요. 요리도 설거지도 없고, 주말이 시작되니까 다들 기분이 좋거든요.']
    ],
    v: [['eat out', '외식하다'], ['sharp', '(시각) 정각에'], ['fill up', '꽉 차다'], ['in rotation', '돌아가며, 교대로'], ['take turns', '번갈아 하다'], ['split the bill', '나눠서 계산하다'], ['pork cutlet', '돈가스'], ['waiting list', '대기 명단'], ['in a good mood', '기분이 좋은'], ['relaxed', '여유로운, 느긋한']]
  }]
},
{
  id: 'internet', group: '돌발', icon: '🌐', title: '인터넷',
  desc: '인터넷으로 주로 하는 일(루틴), 인터넷에서 겪은 기억에 남는 일·문제가 자주 나와요. 14·15번 인터넷 이슈와도 연결돼요.',
  items: [{
    t: '루틴', q: 'Tell me about how you use the internet. What websites or apps do you visit most often, and why?',
    qk: '인터넷을 어떻게 사용하는지 말해주세요. 가장 자주 방문하는 사이트나 앱은 무엇이고, 왜 그런가요?',
    tip: '앱 3개를 아침 → 회사 → 밤 시간 순서로 배치. 한국 서비스(네이버, 카톡)는 짧게 영어로 풀어주세요. 알고리즘의 단점 + 아내의 조언(타인)으로 대조.',
    p: [
      ['MP', "Let me think. I'm online pretty much all day, but the three things I use the most are YouTube, Naver, and KakaoTalk.", '음, 생각해 보면 저는 거의 하루 종일 온라인 상태지만, 가장 많이 쓰는 건 유튜브, 네이버, 카카오톡 세 가지예요.'],
      ['Body', "In the morning, I check the news on Naver while I have breakfast. Naver is like Korea's Google, but it does way more. You can search, read the news, check the weather, and even book restaurants. At work, I'm on KakaoTalk constantly, because that's how my team communicates, even more than email.", '아침엔 밥 먹으면서 네이버로 뉴스를 확인해요. 네이버는 한국의 구글 같은 건데, 훨씬 많은 걸 해요. 검색, 뉴스, 날씨 확인, 식당 예약까지 돼요. 회사에선 카카오톡을 계속 써요. 저희 팀은 이메일보다 카톡으로 더 많이 소통하거든요.'],
      ['Body', "And at night, YouTube is my go-to. I watch everything from cooking videos to English lessons. The scary part is the algorithm. It knows exactly what I like, so one 'quick video' turns into two hours. My wife set a screen-time limit on her phone because of that, and she keeps telling me to do the same.", '그리고 밤엔 유튜브가 단골이에요. 요리 영상부터 영어 강의까지 다 봐요. 무서운 건 알고리즘이에요. 제가 뭘 좋아하는지 정확히 알아서 "잠깐 한 편"이 두 시간이 돼요. 아내는 그래서 휴대폰에 사용 시간 제한을 걸었고, 저한테도 똑같이 하라고 계속 말해요.'],
      ['Conclusion', "So the internet makes my life way more convenient, but I'm trying to be more mindful of how much time I spend on it.", '그래서 인터넷 덕분에 생활이 훨씬 편해졌지만, 거기에 쓰는 시간에 더 신경 쓰려고 노력 중이에요.']
    ],
    v: [['be online', '온라인 상태이다'], ['way more', '훨씬 더 많이'], ['constantly', '끊임없이'], ['go-to', '단골, 늘 찾는 것'], ['everything from A to B', 'A부터 B까지 모든 것'], ['algorithm', '알고리즘'], ['turn into', '~이 되다'], ['screen-time limit', '사용 시간 제한'], ['mindful of', '~에 신경 쓰는, 의식하는']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had on the internet. Maybe you found something useful, or something unexpected happened.',
    qk: '인터넷에서 있었던 기억에 남는 경험을 말해주세요. 유용한 걸 찾았거나 예상치 못한 일이 있었을 수도 있어요.',
    tip: 'Memorable 유형. 과거(연락이 끊긴 이유) → 현재(SNS로 재회)의 대조가 스토리 안에 자연스럽게 들어가요. "like no time had passed"(과거완료)가 고급 포인트.',
    p: [
      ['MP', "About a year ago, I found my best friend from elementary school on Instagram after almost twenty years, and it was one of the happiest surprises of my life.", '1년 전쯤 인스타그램에서 거의 20년 만에 초등학교 때 단짝을 찾았는데, 인생에서 가장 행복한 서프라이즈 중 하나였어요.'],
      ['Body', "Her name is Yuna. We were inseparable until fourth grade, but then her family moved to Australia, and we lost touch. Back then, we didn't have smartphones, so we just exchanged a few letters and then stopped. I'd always wondered what happened to her.", '그 친구 이름은 유나예요. 4학년 때까지 붙어 다녔는데, 가족이 호주로 이민 가면서 연락이 끊겼어요. 그땐 스마트폰이 없어서 편지 몇 통 주고받다가 끊겼죠. 어떻게 지내는지 늘 궁금했어요.'],
      ['Body', "One night, I was scrolling through Instagram, and the app recommended an account under 'People you may know.' The profile picture had the exact smile I remembered. I sent her a message, kind of nervous, and she replied within five minutes, with like ten exclamation marks. She said she'd been looking for me too, but she couldn't remember how to spell my name in English.", '어느 날 밤 인스타그램을 넘기는데, "알 수도 있는 사람"에 어떤 계정이 추천됐어요. 프로필 사진 속 미소가 제 기억 속 그 미소 그대로였어요. 좀 떨리는 마음으로 메시지를 보냈는데, 5분 만에 느낌표 열 개쯤 붙여서 답장이 왔어요. 자기도 저를 찾고 있었는데, 제 이름 영어 철자가 기억이 안 났대요.'],
      ['Conclusion', "Last summer, she visited Korea, and we met up for dinner. It felt like no time had passed. That's when I really thought, the internet can be pretty amazing.", '작년 여름 유나가 한국에 와서 같이 저녁을 먹었어요. 시간이 하나도 안 흐른 것 같았어요. 그때 정말 인터넷이 꽤 대단하다고 생각했어요.']
    ],
    v: [['happiest surprise', '가장 행복한 뜻밖의 일'], ['inseparable', '떼려야 뗄 수 없는'], ['lose touch', '연락이 끊기다'], ['exchange a few letters', '편지를 몇 번 주고받다'], ['scroll through', '~을 넘겨 보다'], ['recommend', '추천하다'], ['nervous', '긴장한, 떨리는'], ['exclamation mark', '느낌표'], ['meet up', '만나다'], ['like no time had passed', '시간이 전혀 안 흐른 것처럼']]
  }, {
    t: '비교', q: 'How has the internet changed since you first started using it? Compare the past and the present.',
    qk: '처음 인터넷을 쓰기 시작한 이후로 인터넷은 어떻게 변했나요? 과거와 현재를 비교해 주세요.',
    tip: '비교 유형. 어린 시절(PC방, 미니홈피, 느린 속도) → 지금(항상 연결, 알고리즘, AI) → 장단점 의견. 구체적인 추억 하나가 Past를 살려요.',
    p: [
      ['MP', "When I first started using the internet, it was something you 'went on.' Now, it's just always there, like air.", '제가 처음 인터넷을 쓰기 시작했을 땐 인터넷은 "접속하는" 거였어요. 지금은 공기처럼 그냥 항상 있어요.'],
      ['Past', "In elementary school, we had one desktop computer in the living room, and I could only use it for an hour a day. Loading a single picture took forever. In college, everyone had a mini homepage on a Korean social network, and we spent hours decorating it and choosing background music. If you wanted to play online games with friends, you went to a PC bang, an internet café that smelled like instant noodles.", '초등학생 땐 거실에 데스크톱 한 대가 있었는데 하루에 한 시간만 쓸 수 있었어요. 사진 한 장 뜨는 데 한참 걸렸죠. 대학생 땐 다들 한국 SNS에 미니홈피가 있어서 몇 시간씩 꾸미고 배경음악을 골랐어요. 친구들이랑 온라인 게임을 하고 싶으면 컵라면 냄새 나는 PC방에 갔어요.'],
      ['Present', "Now I'm online from the moment I wake up until I fall asleep, mostly on my phone. Everything is personalized. Apps know what I like better than my friends do, and the videos just keep coming. These days, I even use AI chatbots at work to draft ideas. It's super convenient, but it's also harder to tell what's true, and I sometimes lose two hours scrolling without noticing.", '지금은 눈 뜨는 순간부터 잠들 때까지 온라인 상태예요. 주로 폰으로요. 모든 게 개인 맞춤이에요. 앱들이 친구들보다 제 취향을 더 잘 알고, 영상은 끝없이 나와요. 요즘엔 회사에서 AI 챗봇으로 아이디어 초안도 써요. 엄청 편하지만, 뭐가 사실인지 구별하기도 더 어렵고, 가끔은 모르는 새에 두 시간을 스크롤하며 날려요.'],
      ['Conclusion', "So the internet has become faster and smarter, but I kind of miss the days when I logged off and actually went outside.", '그래서 인터넷은 더 빠르고 똑똑해졌지만, 로그아웃하고 진짜 밖에 나가 놀던 시절이 좀 그리워요.']
    ],
    v: [['go on (the internet)', '(인터넷에) 접속하다'], ['take forever', '한참 걸리다'], ['decorate', '꾸미다'], ['internet café', 'PC방'], ['from the moment ~', '~하는 순간부터'], ['personalized', '개인 맞춤의'], ['keep coming', '계속 나오다'], ['draft', '초안을 쓰다'], ['tell what\'s true', '무엇이 사실인지 구별하다'], ['log off', '로그아웃하다']]
  }, {
    t: '이슈', q: 'What concerns do people in your country have about children and the internet? What do you think should be done?',
    qk: '당신 나라 사람들은 아이들과 인터넷에 대해 어떤 걱정을 하나요? 어떻게 해야 한다고 생각하나요?',
    tip: '이슈 유형. 문제 제시(아이들 스마트폰 사용 연령이 낮아짐) → 우려 1(짧은 영상 중독) → 우려 2(낯선 사람·개인정보, 보안 담당자 시선) → 해결책(금지보다 대화, 우리 집 규칙). 아빠 + 보안 전문가라는 두 입장이 강점이에요.',
    p: [
      ['MP', "As a dad of two boys and someone who works in cybersecurity, this is an issue I think about almost every day.", '아들 둘 아빠이자 사이버보안 일을 하는 사람으로서, 이건 제가 거의 매일 생각하는 문제예요.'],
      ['Body', "In Korea, kids get smartphones really early. Most of my older son's classmates got one in second or third grade. The biggest concern is short videos. They're designed to keep you watching, and kids can scroll for hours without noticing. Teachers say children can't focus on a whole book anymore.", '한국은 아이들이 스마트폰을 정말 일찍 가져요. 큰아들 반 친구들은 대부분 2, 3학년 때 생겼어요. 가장 큰 걱정은 짧은 영상이에요. 계속 보게 만들도록 설계돼서, 아이들은 모르는 새 몇 시간씩 스크롤을 해요. 선생님들은 아이들이 이제 책 한 권에 집중을 못 한다고 해요.'],
      ['Body', "The other concern, the one that scares me more, is safety. Kids share way too much online, like their school name or photos of their house, without realizing who can see it. Strangers can contact them through games and chat apps. At work, I see how easily adults get tricked, so kids are an even easier target.", '또 하나, 저를 더 무섭게 하는 건 안전이에요. 아이들은 누가 볼 수 있는지도 모르고 학교 이름이나 집 사진 같은 걸 너무 많이 올려요. 낯선 사람들이 게임이나 채팅 앱으로 연락할 수도 있어요. 회사에서 어른들도 얼마나 쉽게 속는지 보니까, 아이들은 훨씬 더 쉬운 표적이죠.'],
      ['Conclusion', "I don't think banning the internet works. Kids just find a way around it. Instead, parents need to talk with kids and teach them the risks, and apps need stronger age limits. At home, we have one rule: before you post anything, show it to Dad.", '인터넷을 금지하는 건 효과가 없다고 생각해요. 아이들은 어떻게든 빠져나갈 방법을 찾거든요. 대신 부모가 아이들과 대화하면서 위험을 가르쳐야 하고, 앱들도 연령 제한을 더 강하게 해야 해요. 우리 집엔 규칙이 하나 있어요. 뭘 올리기 전에 아빠한테 보여주기.']
    ],
    v: [['be designed to', '~하도록 설계되다'], ['scroll', '스크롤하다'], ['without noticing', '알아차리지 못한 채'], ['focus on', '~에 집중하다'], ['realize', '깨닫다'], ['contact', '연락하다'], ['get tricked', '속다'], ['target', '표적'], ['ban', '금지하다'], ['find a way around', '빠져나갈 방법을 찾다'], ['age limit', '연령 제한']]
  }]
},
{
  id: 'friends', group: '돌발', icon: '🤝', title: '친구·가족',
  desc: '친한 친구나 가족 묘사, 함께 하는 일, 관계의 변화(비교)가 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about one of your close friends. How did you meet, and what is that person like?',
    qk: '친한 친구 한 명에 대해 말해주세요. 어떻게 만났고, 어떤 사람인가요?',
    tip: '만난 계기(과거) → 성격 대조(정반대인 우리) → 지금의 관계. 친구 남편의 농담(타인)으로 둘의 관계를 보여주세요.',
    p: [
      ['MP', "My closest friend is Minji. We met in our first year of college, more than twenty years ago, and she's basically like a sister to me now.", '제일 친한 친구는 민지예요. 20년도 더 전에 대학교 1학년 때 만났는데, 이제는 거의 친남매 같아요.'],
      ['Body', "We met in a statistics class that we were both failing. We ended up studying together every night in the library, mostly complaining about the professor. Somehow, we both passed, and we've been close ever since.", '둘 다 낙제할 뻔한 통계학 수업에서 만났어요. 결국 매일 밤 도서관에서 같이 공부하게 됐는데, 주로 교수님 욕을 했죠. 어찌어찌 둘 다 통과했고, 그 후로 쭉 친해요.'],
      ['Body', "Personality-wise, we're total opposites. She's super organized and calm, while I'm a bit messy and emotional. When I'm freaking out about something, she's the one who says, 'Okay, let's think about this step by step.' And when she's too serious, I'm the one who drags her out to have fun. Her husband jokes that I'm the only reason she ever leaves the house.", '성격으로 보면 완전 정반대예요. 민지는 엄청 꼼꼼하고 차분한데, 저는 좀 덤벙대고 감정적이에요. 제가 뭔가로 난리 칠 때 "자, 하나씩 생각해 보자"라고 하는 게 민지고, 민지가 너무 진지할 때 끌고 나가서 놀게 하는 게 저예요. 민지 남편은 제가 아니면 민지가 집 밖에 안 나갈 거라고 농담해요.'],
      ['Conclusion', "These days, we're both busy, so we can only meet about once a month. But whenever we do, it feels like we just saw each other yesterday.", '요즘은 둘 다 바빠서 한 달에 한 번 정도밖에 못 만나요. 그래도 만날 때마다 어제 본 것 같은 느낌이에요.']
    ],
    v: [['basically', '사실상, 거의'], ['statistics', '통계학'], ['fail', '낙제하다'], ['somehow', '어찌어찌'], ['ever since', '그 이후로 쭉'], ['total opposites', '완전 정반대'], ['organized', '꼼꼼한, 체계적인'], ['messy', '덤벙대는, 지저분한'], ['freak out', '난리 치다, 기겁하다'], ['step by step', '하나씩, 차근차근'], ['drag out', '끌고 나가다']]
  }, {
    t: '비교', q: 'How have your relationships with your friends changed since you were younger?',
    qk: '어렸을 때와 비교해 친구들과의 관계는 어떻게 변했나요?',
    tip: 'Past(넓고 얕은 관계) ↔ Present(좁고 깊은 관계) 대조. 엄마의 말(타인)을 인용하면 결론에 무게가 실려요.',
    p: [
      ['MP', "Compared to when I was younger, I have fewer friends now, but the friendships I have are much deeper.", '어렸을 때와 비교하면 지금은 친구가 적지만, 지금의 우정은 훨씬 깊어요.'],
      ['Past', "In high school and college, I had a huge group of friends. We hung out almost every day, went to karaoke, and stayed out until late. Honestly, I didn't even know some of them that well. We were just together all the time because we were in the same class or club.", '고등학교와 대학 때는 친구 무리가 엄청 컸어요. 거의 매일 어울리고, 노래방 가고, 늦게까지 놀았어요. 솔직히 몇몇은 그렇게 잘 알지도 못했어요. 그냥 같은 반이나 동아리라서 늘 같이 있었던 거예요.'],
      ['Present', "Now that we're in our forties, everyone's busy with work, and most of us, including me, are married with kids. So we can't just meet up on a random Tuesday anymore. We have to plan weeks in advance. But I've realized that I only want to spend my limited free time with people who really matter to me. My mom says the same thing happened to her, that after forty, you know exactly who your real friends are.", '40대가 되니 다들 일로 바쁘고, 저를 포함해 대부분 결혼해서 아이가 있어요. 그래서 더 이상 아무 화요일에나 만날 수가 없어요. 몇 주 전에 미리 약속을 잡아야 해요. 그런데 한정된 자유 시간은 정말 소중한 사람들하고만 보내고 싶다는 걸 깨달았어요. 엄마도 똑같았대요. 마흔쯤 되면 진짜 친구가 누군지 정확히 알게 된다고요.'],
      ['Conclusion', "So I see my friends less often, but every meeting feels more meaningful. I guess that's just how it is when you grow up.", '그래서 친구들을 덜 자주 보지만, 만날 때마다 더 의미 있게 느껴져요. 크면 원래 그런 거겠죠.']
    ],
    v: [['friendship', '우정'], ['hang out', '어울리다'], ['stay out until late', '늦게까지 밖에서 놀다'], ['club', '동아리'], ['now that', '이제 ~이니까'], ['on a random Tuesday', '아무 평일에나'], ['in advance', '미리'], ['limited', '한정된'], ['matter to', '~에게 중요하다'], ['meaningful', '의미 있는'], ["that's just how it is", '원래 그런 거다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had with one of your friends. What happened?',
    qk: '친구와 함께한 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 민지의 결혼식(기존 설정) → 축가 중 가사를 까먹음(위기·감정) → 하객들이 함께 불러줌(반전) → 의미. 노래 가사는 직접 말하지 말고 상황만 묘사하세요.',
    p: [
      ['MP', "The most memorable moment with my friend Minji was at her wedding about two years ago, when I completely froze while singing in front of two hundred people.", '친구 민지와의 가장 기억에 남는 순간은 2년쯤 전 민지 결혼식에서 하객 200명 앞에서 노래하다가 완전히 얼어버린 때예요.'],
      ['Body', "In Korea, close friends often sing a song at the wedding, and Minji asked me to do it. I'm not a great singer, but I couldn't say no. I practiced the song every night for a month, even on the subway with my earphones, mouthing the words like a crazy person.", '한국에선 친한 친구가 결혼식에서 축가를 부르는 경우가 많은데, 민지가 저한테 부탁했어요. 노래를 잘하진 않지만 거절할 수가 없었어요. 한 달 동안 매일 밤 연습했고, 지하철에서도 이어폰 끼고 미친 사람처럼 입으로 가사를 따라 했어요.'],
      ['Body', "On the day, the first verse went perfectly. But then I looked at Minji, and she was crying, and my mind just went blank. I couldn't remember a single word. The music kept playing, and I stood there with the mic, frozen. Then, someone in the back started singing, and slowly the whole room joined in. Even the groom's grandpa was singing.", '당일에 1절은 완벽하게 했어요. 그런데 민지를 봤는데 울고 있어서 머릿속이 그냥 하얘졌어요. 한 단어도 기억이 안 났어요. 음악은 계속 나오는데 저는 마이크를 들고 얼어붙어 서 있었어요. 그때 뒤쪽에서 누군가 노래를 부르기 시작했고, 천천히 식장 전체가 따라 불렀어요. 신랑 할아버지까지 부르셨어요.'],
      ['Conclusion', "Minji says it was the best part of her wedding, and the video has been watched in her family group chat probably a hundred times. I'm still embarrassed, but I'm also kind of proud.", '민지는 그게 결혼식에서 제일 좋은 부분이었다고 하고, 그 영상은 민지네 가족 단톡방에서 아마 백 번은 재생됐을 거예요. 아직도 창피하지만 한편으론 좀 뿌듯해요.']
    ],
    v: [['freeze', '얼어붙다'], ['say no', '거절하다'], ['mouth the words', '소리 없이 입으로 따라 하다'], ['verse', '(노래의) 절'], ['my mind went blank', '머릿속이 하얘졌다'], ['keep -ing', '계속 ~하다'], ['join in', '함께하다, 참여하다'], ['groom', '신랑'], ['group chat', '단체 대화방'], ['embarrassed', '창피한']]
  }, {
    t: '루틴', q: 'How do you usually spend time with your friends these days? How often do you meet, and what do you do together?',
    qk: '요즘 친구들과 보통 어떻게 시간을 보내나요? 얼마나 자주 만나고 함께 무엇을 하나요?',
    tip: '루틴 유형. 40대 현실: 자주 못 만남 → 온라인(금요일 밤 게임, 단톡방) → 오프라인(한 달에 한 번 캠핑, 가족 동반 모임) → 결론. 게임·캠핑 답변의 대학 친구들과 이어져요.',
    p: [
      ['MP', "Now that I'm in my forties with two kids, I don't see my friends nearly as much as I used to, so we've found some creative ways to stay close.", '40대에 아이가 둘이다 보니 예전만큼 친구들을 자주 못 봐서, 가까이 지내는 나름의 방법을 찾았어요.'],
      ['Body', "Most of our friendship happens online now. My college friends and I have a group chat that never stops. It's mostly jokes and complaints about work, but it keeps us connected every day. And every Friday night, after the kids are asleep, we play an online game together for an hour or two, just like we did in college.", '이제 우정은 대부분 온라인에서 이어져요. 대학 친구들과 쉴 새 없이 울리는 단톡방이 있어요. 대부분 농담이랑 회사 불평이지만 덕분에 매일 연결돼 있어요. 그리고 매주 금요일 밤엔 아이들이 잠든 뒤에 대학 때처럼 한두 시간 같이 온라인 게임을 해요.'],
      ['Body', "In person, we try to meet about once a month. In warm weather, two of them and I go camping. A few times a year, we also have a family gathering, where everyone brings their spouse and kids. The kids play together, and we finally get to talk face to face. It's loud and chaotic, but it's the best.", '직접은 한 달에 한 번쯤 만나려고 해요. 날씨가 따뜻하면 그중 두 명이랑 캠핑을 가요. 1년에 몇 번은 다들 배우자와 아이들을 데리고 오는 가족 모임도 해요. 아이들은 같이 놀고, 우리는 드디어 얼굴 보고 이야기해요. 시끄럽고 정신없지만 최고예요.'],
      ['Conclusion', "We don't hang out every day like we did at twenty, but honestly, these friendships feel stronger than ever.", '스무 살 때처럼 매일 어울리진 않지만, 솔직히 이 우정은 그 어느 때보다 단단하게 느껴져요.']
    ],
    v: [['nearly as much as', '거의 ~만큼 (부정문: ~에 훨씬 못 미치게)'], ['stay close', '가깝게 지내다'], ['group chat', '단체 채팅방'], ['complaint', '불평'], ['keep A connected', 'A가 계속 연결되게 하다'], ['in person', '직접'], ['gathering', '모임'], ['spouse', '배우자'], ['face to face', '얼굴을 마주하고'], ['chaotic', '정신없는, 혼란스러운'], ['hang out', '어울리다, 놀다']]
  }]
},
{
  id: 'neighbor', group: '돌발', icon: '🏘️', title: '이웃',
  desc: '이웃 묘사, 이웃과의 경험, 이웃 관계의 변화(비교)가 자주 나와요. 층간소음은 15번 이슈로도 활용 가능.',
  items: [{
    t: '묘사', q: 'Tell me about your neighbors. Who are they, and what are they like?',
    qk: '이웃에 대해 말해주세요. 어떤 사람들이고 어떤가요?',
    tip: '"대부분 모르지만 두 명은 잘 안다"로 대조하며 시작. 좋은 이웃 둘 + 얼굴도 모르는 시끄러운 윗집으로 균형을 맞추세요.',
    p: [
      ['MP', "Like a lot of people living in apartments in Seoul, I'm embarrassed to say I don't know most of my neighbors. But there are two I know pretty well.", '부끄럽지만 서울 아파트에 사는 많은 사람들처럼 저도 이웃 대부분을 몰라요. 그래도 꽤 잘 아는 분이 두 분 있어요.'],
      ['Body', "The first is the elderly lady next door. She lives alone, and she's super sweet. Every time she makes kimchi or side dishes, she leaves some at my door with a little note. In return, I help her when she has trouble with her phone or wants to order something online.", '첫 번째는 옆집 할머니예요. 혼자 사시는데 정말 다정하세요. 김치나 반찬을 만드실 때마다 작은 쪽지와 함께 제 문 앞에 두고 가세요. 그 대신 저는 할머니가 휴대폰 때문에 곤란하시거나 온라인 주문을 하실 때 도와드려요.'],
      ['Body', "The second is the guy across the hall who helped me put together my desk. He's in his forties and works as an engineer, and we sometimes grab a beer on weekends. On the other hand, I feel bad for the family downstairs, because my boys run around a lot at night. So we put thick mats on the floor, and sometimes we bring them fruit to say sorry. Luckily, they're really understanding.", '두 번째는 제 책상 조립을 도와준 앞집 아저씨예요. 40대 엔지니어인데, 가끔 주말에 같이 맥주 한잔해요. 반면 아랫집엔 좀 미안해요. 우리 아들들이 밤에 많이 뛰어다니거든요. 그래서 바닥에 두꺼운 매트를 깔고, 가끔 사과의 뜻으로 과일을 갖다드려요. 다행히 정말 이해심 많은 분들이에요.'],
      ['Conclusion', "So it's a mix. But I think having even a couple of good neighbors makes a big difference when you live in a big apartment building.", '그래서 좋고 나쁜 게 섞여 있어요. 그래도 큰 아파트에 살 땐 좋은 이웃이 한두 명만 있어도 정말 큰 차이가 나요.']
    ],
    v: [['next door', '옆집에'], ['sweet', '다정한'], ['side dishes', '반찬'], ['in return', '그 대신, 보답으로'], ['have trouble with', '~ 때문에 곤란하다'], ['across the hall', '복도 건너편(앞집)에'], ['grab a beer', '맥주 한잔하다'], ['downstairs', '아랫집, 아래층'], ['run around', '뛰어다니다'], ['understanding', '이해심 많은'], ['make a big difference', '큰 차이를 만들다']]
  }, {
    t: '비교', q: 'How have relationships between neighbors changed in your country compared to the past?',
    qk: '당신 나라에서 이웃 간의 관계는 과거와 비교해 어떻게 변했나요?',
    tip: 'Past(엄마 세대의 골목 공동체) ↔ Present(아파트, 사생활, 층간소음 갈등). 결론에서 앞 답변의 김치 할머니를 다시 언급하면 연결성이 생겨요.',
    p: [
      ['MP', "In Korea, neighbors used to be almost like family, but now most people barely say hello to each other.", '한국에서 이웃은 예전엔 거의 가족 같았는데, 지금은 대부분 서로 인사도 잘 안 해요.'],
      ['Past', "When my parents were young, they lived in a small neighborhood where the houses were close together. My mom says everyone knew everyone. Neighbors shared food, watched each other's kids, and even helped with weddings and funerals. If someone's family member was sick, the whole street would help out.", '부모님이 어렸을 땐 집들이 다닥다닥 붙은 작은 동네에 사셨어요. 엄마 말로는 다들 서로를 알았대요. 이웃끼리 음식을 나누고, 서로 아이를 봐주고, 결혼식이나 장례식도 도왔대요. 누구네 가족이 아프면 온 동네가 나서서 도왔고요.'],
      ['Present', "Now, most people live in big apartment complexes, and everyone's busy. You can live next to someone for years and never learn their name. People also care more about privacy, so they don't want to get too close. And sadly, conflicts between neighbors, especially over noise between floors, have become a big social issue. Some fights have even ended up in court.", '지금은 대부분 큰 아파트 단지에 살고 다들 바빠요. 몇 년을 옆집에 살아도 이름조차 모를 수 있어요. 사생활도 더 중요하게 생각해서 너무 가까워지길 원하지 않아요. 그리고 안타깝게도 이웃 간 갈등, 특히 층간소음 문제는 큰 사회 문제가 됐어요. 법정까지 간 싸움도 있어요.'],
      ['Conclusion', "I understand why things changed, but I think we've lost something warm. That's why I really appreciate my neighbor who brings me kimchi.", '왜 그렇게 변했는지는 이해하지만, 따뜻한 무언가를 잃은 것 같아요. 그래서 김치를 갖다주시는 옆집 할머니가 정말 고마워요.']
    ],
    v: [['used to be', '예전엔 ~였다'], ['barely', '거의 ~않다'], ['close together', '다닥다닥 붙은'], ["watch each other's kids", '서로 아이를 봐주다'], ['funeral', '장례식'], ['help out', '돕다'], ['apartment complex', '아파트 단지'], ['privacy', '사생활'], ['conflict', '갈등'], ['noise between floors', '층간소음'], ['end up in court', '결국 법정까지 가다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had with one of your neighbors. What happened?',
    qk: '이웃과 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 옆집 할머니(기존 설정) → 한밤중 문이 잠김(문제) → 할머니의 초대와 대화(타인·감정) → 관계 변화(결말).',
    p: [
      ['MP', "The most memorable thing that happened with a neighbor was the night I locked myself out, and the lady next door rescued me.", '이웃과 있었던 가장 기억에 남는 일은 제가 문이 잠겨서 못 들어간 날 밤, 옆집 할머니가 저를 구해주신 일이에요.'],
      ['Body', "It was a freezing night in January, almost midnight. I'd just come back from a company dinner. My wife had taken the boys to her parents' place for the weekend, and my door lock's battery had died. I couldn't get in, my phone was at five percent, and the locksmith said it would take over an hour. I was sitting on the stairs, shivering, when the lady next door opened her door to see what the noise was.", '1월의 몹시 추운 밤, 거의 자정이었어요. 회식에서 막 돌아왔는데, 아내는 주말이라 애들을 데리고 처가에 가 있었고 도어락 배터리가 나간 거예요. 들어갈 수가 없었고, 폰 배터리는 5%였고, 열쇠 수리공은 한 시간 넘게 걸린다고 했어요. 계단에 앉아 덜덜 떨고 있는데 옆집 할머니가 무슨 소리인가 하고 문을 여셨어요.'],
      ['Body', "She said, 'Come in, come in, you'll freeze!' and before I knew it, I was sitting at her table with hot barley tea and a kimchi pancake she'd made for me. While we waited, she showed me photos of her son, who lives in Australia. She said she hadn't seen him in three years because the flight is so long. I could tell she was pretty lonely.", '"들어와, 들어와, 얼어 죽겠어!" 하시더니 어느새 저는 할머니 식탁에서 따뜻한 보리차랑 할머니가 부쳐주신 김치전을 먹고 있었어요. 기다리는 동안 호주에 사는 아드님 사진을 보여주셨어요. 비행기가 너무 오래 걸려서 3년째 못 봤다고 하셨어요. 많이 외로우신 게 느껴졌어요.'],
      ['Conclusion', "After that night, I set up video calls on her phone so she can see her son every week. And now I'm the one who brings her snacks.", '그날 밤 이후로 할머니 폰에 영상통화를 설정해 드려서 매주 아드님을 보실 수 있어요. 그리고 이젠 제가 간식을 챙겨 드려요.']
    ],
    v: [['lock oneself out', '문이 잠겨 못 들어가다'], ['rescue', '구하다'], ['company dinner', '회식'], ['the battery died', '배터리가 나갔다'], ['locksmith', '열쇠 수리공'], ['shiver', '덜덜 떨다'], ['before I knew it', '어느새'], ['barley tea', '보리차'], ['I could tell', '~라는 게 느껴졌다'], ['set up', '설정하다']]
  }, {
    t: '이슈', q: 'What kinds of problems do neighbors in your country often have with each other? How do people deal with them?',
    qk: '당신 나라에서 이웃끼리 흔히 겪는 문제는 무엇인가요? 사람들은 어떻게 대처하나요?',
    tip: '이슈 유형. 대표 문제(층간소음) → 왜 심각한지(아파트 구조, 뉴스 속 갈등) → 우리 집 사례(아들들 뛰는 소리, 매트·과일 선물·쪽지) → 해결책(소통과 배려). 한국적인 이슈라 설명 한 줄을 꼭 붙여요.',
    p: [
      ['MP', "The biggest problem between neighbors in Korea is noise between floors. There's even a special word for it, and as a dad of two boys living on the twelfth floor, I know it very well.", '한국에서 이웃 간 가장 큰 문제는 층간소음이에요. 그걸 뜻하는 단어가 따로 있을 정도인데, 12층에 사는 아들 둘 아빠로서 아주 잘 알아요.'],
      ['Body', "Most people live in apartment buildings, and the floors aren't very thick. So footsteps, furniture being moved, or a dropped toy can sound like thunder to the people downstairs. It sounds like a small thing, but it can cause serious fights. Sometimes it's even on the news, when neighbors end up in court.", '대부분 아파트에 사는데 바닥이 그렇게 두껍지 않아요. 그래서 발소리, 가구 끄는 소리, 떨어진 장난감 소리가 아랫집엔 천둥처럼 들릴 수 있어요. 사소해 보여도 심각한 싸움으로 번질 수 있어요. 가끔은 이웃끼리 소송까지 가서 뉴스에 나오기도 해요.'],
      ['Body', "When we moved in, the boys were six and eight, and they never walked. They ran everywhere. So we covered the floors with thick mats and made a rule: no jumping after eight p.m. We also visited the family downstairs with a box of fruit and a note from the boys saying sorry in advance. They were really kind about it, and now they even wave at the boys in the elevator.", '이사 왔을 때 아이들이 여섯 살, 여덟 살이었는데, 걸어 다니는 법이 없었어요. 어디든 뛰어다녔죠. 그래서 바닥에 두꺼운 매트를 깔고 저녁 8시 이후엔 뛰지 않기 규칙을 만들었어요. 아랫집에도 과일 한 상자랑 아이들이 미리 사과하는 쪽지를 들고 찾아갔어요. 아랫집이 정말 너그럽게 이해해 주셨고, 이제는 엘리베이터에서 아이들한테 손도 흔들어 주세요.'],
      ['Conclusion', "I think builders should make thicker floors, and the government has started requiring it. But until then, the best solution is simple: talk to your neighbors before there's a problem.", '건설사가 바닥을 더 두껍게 지어야 하고, 정부도 그걸 의무화하기 시작했어요. 하지만 그때까지는 해결책이 간단해요. 문제가 생기기 전에 이웃과 대화하는 거예요.']
    ],
    v: [['noise between floors', '층간소음'], ['footstep', '발소리'], ['downstairs', '아래층(에)'], ['cause', '일으키다'], ['end up in court', '결국 소송까지 가다'], ['cover A with B', 'A를 B로 덮다'], ['in advance', '미리'], ['be kind about', '~을 너그럽게 이해하다'], ['wave at', '~에게 손을 흔들다'], ['require', '의무화하다, 요구하다'], ['until then', '그때까지는']]
  }]
},
{
  id: 'appoint', group: '돌발', icon: '📅', title: '약속',
  desc: '어떤 약속을 어떻게 잡는지(루틴), 약속을 잊거나 늦은 경험(과거경험)이 자주 나와요.',
  items: [{
    t: '루틴', q: 'What kinds of appointments do you usually have? How do you make and keep track of them?',
    qk: '주로 어떤 약속이 있나요? 약속을 어떻게 잡고 관리하나요?',
    tip: '약속 종류(병원·미용실·친구) → 잡는 방법(앱·단톡방) → 관리법(캘린더). 예전엔 잘 잊었다(과거) vs 지금은 철저하다(현재) 대조.',
    p: [
      ['MP', "Most of my appointments are things like doctor visits, haircuts, and meeting friends, and I schedule pretty much all of them through apps.", '제 약속은 대부분 병원, 미용실, 친구 만나는 것 같은 건데, 거의 다 앱으로 잡아요.'],
      ['Body', "For hospitals and hair salons, I use Naver booking. You just pick a date and time, and you get a reminder the day before. It's super convenient, because I'm not a huge fan of making phone calls. For meeting friends, we usually decide in our group chat, which can take forever. Someone suggests a date, three people say they're busy, and we end up going back and forth for two days.", '병원이나 미용실은 네이버 예약을 써요. 날짜랑 시간만 고르면 전날 알림이 와요. 전화하는 걸 싫어해서 정말 편해요. 친구들 만날 땐 보통 단톡방에서 정하는데, 한참 걸려요. 누가 날짜를 제안하면 세 명이 바쁘다고 하고, 결국 이틀 동안 왔다 갔다 해요.'],
      ['Body', "To keep track of everything, I put it all in my phone calendar with an alarm thirty minutes before. Before I started doing that, I used to forget things all the time. My dentist even charged me a no-show fee once.", '전부 관리하려고 휴대폰 캘린더에 다 넣고 30분 전 알람을 맞춰둬요. 그러기 전엔 늘 깜빡했어요. 치과에서 노쇼 비용을 물린 적도 있어요.'],
      ['Conclusion', "So now I'm pretty organized, but it took a few embarrassing mistakes to get here.", '그래서 지금은 꽤 철저하지만, 여기까지 오는 데 창피한 실수를 몇 번 했어요.']
    ],
    v: [['appointment', '(병원 등의) 예약, 약속'], ['schedule', '일정을 잡다'], ['reminder', '알림'], ['take forever', '한참 걸리다'], ['suggest', '제안하다'], ['go back and forth', '왔다 갔다 하다'], ['keep track of', '관리하다, 파악하다'], ['charge', '(요금을) 물리다'], ['no-show fee', '노쇼 비용'], ['organized', '철저한, 체계적인']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you missed or were late for an appointment. What happened, and how did you handle it?',
    qk: '약속을 놓치거나 늦었던 경험을 말해주세요. 무슨 일이 있었고 어떻게 대처했나요?',
    tip: 'Problem 유형. 약속(작은아들 태권도 픽업) → 실수(회의에 묻혀 잊음, 부재중 전화 세 통) → 솔직한 사과 → 반전(아들은 사범님과 발차기 특훈 중). "But here\'s the funny part"로 반전을 예고하면 듣는 사람이 집중해요.',
    p: [
      ['MP', "Last spring, I completely forgot to pick up my younger son from his taekwondo class, and I still feel bad about it.", '작년 봄에 작은아들을 태권도장에서 데려오는 걸 완전히 까먹었는데, 아직도 미안해요.'],
      ['Body', "My wife usually picks him up, but that day she had a late meeting, so she asked me to get him at six. I said, No problem. But that afternoon, a security issue came up at work, and I ended up in a meeting room for three hours with my phone on silent. When I finally came out at six forty, I had three missed calls from the taekwondo studio.", '보통은 아내가 데려오는데, 그날은 아내가 늦게까지 회의가 있어서 6시에 데려와 달라고 했어요. 저는 문제없다고 했죠. 그런데 그날 오후 회사에 보안 문제가 터져서, 휴대폰을 무음으로 해둔 채 회의실에 세 시간이나 갇혀 있었어요. 6시 40분에 겨우 나왔더니 태권도장에서 부재중 전화가 세 통 와 있었어요.'],
      ['Body', "My heart dropped. I called right away and told the instructor the honest truth. I apologized about ten times and jumped in a taxi. The whole ride, I was imagining my son sitting alone by the door, crying.", '심장이 쿵 내려앉았어요. 바로 전화해서 사범님께 솔직하게 다 말씀드렸어요. 열 번은 사과하고 택시에 뛰어올랐어요. 가는 내내 아들이 문 옆에 혼자 앉아서 울고 있는 모습이 떠올랐어요.'],
      ['Conclusion', "But here's the funny part. When I ran in, he was in the middle of the gym, doing kicks with the instructor, who had given him a free private lesson. He looked at me and said, Dad, can you be late again next week? Since then, everything goes in my calendar with two alarms, no exceptions.", '그런데 웃긴 건 여기서부터예요. 뛰어 들어갔더니 아들은 도장 한가운데서 사범님이랑 발차기를 하고 있었어요. 사범님이 공짜로 개인 레슨을 해주신 거예요. 아들은 저를 보더니 아빠, 다음 주에도 늦게 와줄 수 있어? 하더라고요. 그 뒤로는 예외 없이 모든 걸 알람 두 개와 함께 캘린더에 넣어요.']
    ],
    v: [['pick up', '(사람을) 데리러 가다'], ['feel bad about', '~에 대해 미안해하다'], ['come up', '(일이) 생기다'], ['on silent', '무음으로'], ['missed call', '부재중 전화'], ['my heart dropped', '심장이 쿵 내려앉았다'], ['the honest truth', '있는 그대로의 사실'], ['instructor', '사범, 강사'], ['in the middle of', '~의 한가운데에서'], ['private lesson', '개인 레슨'], ['no exceptions', '예외 없이']]
  }, {
    t: '비교', q: 'How have the ways people make and keep appointments changed compared to the past?',
    qk: '사람들이 약속을 정하고 지키는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(집 전화, 서점 앞에서 무작정 기다림) → Present(단톡방, 위치 공유, 당일 취소) → 장단점 정리. 부모님 연애 일화(타인)로 Past를 생생하게.',
    p: [
      ['MP', "Making appointments has become much easier, but ironically, I think people have become less serious about keeping them.", '약속 잡기는 훨씬 쉬워졌는데, 아이러니하게도 사람들이 약속을 덜 진지하게 지키게 된 것 같아요.'],
      ['Past', "When my parents were dating, there were no cell phones. They had to agree on an exact time and place in advance, usually in front of a big bookstore downtown. My mom told me that once my dad was an hour late because his bus broke down, and she just waited, because there was no way to contact him. She says if she'd left, I wouldn't exist.", '부모님이 연애하실 땐 휴대폰이 없었어요. 미리 정확한 시간과 장소를 정해야 했는데, 보통 시내 큰 서점 앞이었대요. 엄마 말로는 한번은 아빠 버스가 고장 나서 한 시간 늦었는데, 연락할 방법이 없어서 그냥 기다렸대요. 그때 가버렸으면 제가 없었을 거래요.'],
      ['Present', "Now we just make plans in a group chat, and we can change them anytime. If I'm running late, I send a quick message, and some friends even share their location so you can see them coming. But the downside is that people cancel at the last minute way too easily. Last month, three friends canceled dinner an hour before, with just a sad emoji.", '지금은 단톡방에서 약속을 잡고 언제든 바꿀 수 있어요. 늦을 것 같으면 짧게 메시지를 보내고, 어떤 친구들은 위치 공유까지 해서 오는 게 다 보여요. 단점은 사람들이 너무 쉽게 막판에 취소한다는 거예요. 지난달엔 친구 세 명이 우는 이모티콘 하나로 한 시간 전에 저녁 약속을 취소했어요.'],
      ['Conclusion', "So technology made appointments more flexible, but I think we lost a little bit of the patience and commitment my parents had.", '그래서 기술 덕분에 약속은 더 유연해졌지만, 부모님 세대가 가졌던 인내심이랑 책임감은 조금 잃은 것 같아요.']
    ],
    v: [['ironically', '아이러니하게도'], ['be serious about', '~을 진지하게 여기다'], ['agree on', '~에 합의하다, 정하다'], ['break down', '고장 나다'], ['make plans', '약속을 잡다'], ['run late', '늦어지다'], ['share one\'s location', '위치를 공유하다'], ['at the last minute', '막판에'], ['flexible', '유연한'], ['commitment', '책임감, 헌신']]
  }, {
    t: '묘사', q: 'Tell me about an important appointment you have coming up. What is it, and how are you preparing for it?',
    qk: '곧 있을 중요한 약속에 대해 말해주세요. 무엇이고, 어떻게 준비하고 있나요?',
    tip: '묘사 유형(현재·미래 시제). 약속 소개(다음 주 큰아들 학부모 상담) → 왜 중요한지(처음으로 아빠가 감) → 준비(질문 목록, 휴가 신청) → 기대와 걱정. 다가오는 약속 질문은 미래 시제를 섞어요.',
    p: [
      ['MP', "The most important appointment I have coming up is a parent-teacher meeting at my older son's school next Thursday.", '곧 있을 가장 중요한 약속은 다음 주 목요일 큰아들 학교의 학부모 상담이에요.'],
      ['Body', "Usually, my wife goes to these meetings, but this time she has a business trip, so I'm going alone for the first time. I'm not gonna lie, I'm a little more nervous than I'd like to admit. I present to company executives all the time, but sitting in a tiny chair in a fifth-grade classroom feels different.", '보통은 아내가 상담에 가는데, 이번엔 아내가 출장이라 처음으로 혼자 가요. 솔직히 인정하고 싶은 것보다 조금 더 긴장돼요. 회사 임원들 앞에서는 늘 발표하는데, 5학년 교실의 조그만 의자에 앉는 건 느낌이 달라요.'],
      ['Body', "So I'm preparing like it's a work meeting. I've taken half a day off, and I've made a list of questions with my wife. How is he doing with his friends? Is he speaking up in class? Is there anything we should work on at home? I've also asked my son if there's anything he wants me to know, and he just said, Please don't embarrass me.", '그래서 회사 회의처럼 준비하고 있어요. 반차를 냈고, 아내랑 질문 목록도 만들었어요. 친구들이랑은 잘 지내는지, 수업 시간에 발표는 잘 하는지, 집에서 신경 써야 할 게 있는지요. 아들한테도 아빠가 알아야 할 게 있냐고 물었더니, 제발 창피하게만 하지 말라고 하더라고요.'],
      ['Conclusion', "I'm hoping to hear good things, but either way, I'm glad I get to see what his school life is really like. And I promised I won't embarrass him. Probably.", '좋은 얘기를 듣길 바라지만, 어떻든 아이의 학교생활이 실제로 어떤지 볼 수 있어서 좋아요. 그리고 창피하게 안 하겠다고 약속했어요. 아마도요.']
    ],
    v: [['coming up', '다가오는'], ['parent-teacher meeting', '학부모 상담'], ['admit', '인정하다'], ['executive', '임원'], ['take ~ off', '(휴가를) 내다'], ['speak up', '의견을 말하다, 발표하다'], ['work on', '~을 노력하다, 개선하다'], ['embarrass', '창피하게 하다'], ['either way', '어떻든, 어느 쪽이든'], ['get to', '~할 기회를 얻다']]
  }]
},
{
  id: 'fashion', group: '돌발', icon: '👕', title: '패션·옷',
  desc: '우리나라 사람들이 입는 옷·유행 묘사, 패션의 변화(비교), 옷 쇼핑 경험이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about the clothes people in your country usually wear. What kind of fashion is popular these days?',
    qk: '당신 나라 사람들이 주로 입는 옷에 대해 말해주세요. 요즘 어떤 패션이 유행인가요?',
    tip: '평소 스타일 vs 겨울(롱패딩)의 대조. "펭귄 떼" 같은 비유와 외국인 친구의 관찰(타인)이 기억에 남는 디테일이에요.',
    p: [
      ['MP', "These days in Korea, a comfortable, casual style is really in. People care a lot about looking stylish, but without looking like they tried too hard.", '요즘 한국에선 편하고 캐주얼한 스타일이 정말 유행이에요. 사람들은 멋져 보이는 데 신경을 많이 쓰지만, 너무 애쓴 티는 안 나게 하려고 해요.'],
      ['Body', "On the streets of Seoul, you see lots of oversized shirts, wide pants, and sneakers. Neutral colors like beige, gray, and black are popular, and a lot of couples wear matching outfits, which foreigners find really funny. Also, athleisure, like leggings and track jackets, is everywhere, even at cafés and offices.", '서울 거리에선 오버사이즈 셔츠, 와이드 팬츠, 운동화를 많이 볼 수 있어요. 베이지, 회색, 검정 같은 무채색이 인기고, 커플룩을 입는 커플도 많은데 외국인들은 그걸 정말 재밌어해요. 그리고 레깅스나 트랙 재킷 같은 애슬레저룩이 카페든 사무실이든 어디에나 있어요.'],
      ['Body', "In winter, though, it's a whole different story. Almost everyone wears the same long black padded coat, so the subway looks like a sea of penguins. My friend from France said it was the first thing she noticed when she came to Korea.", '그런데 겨울엔 완전히 다른 얘기예요. 거의 모두가 똑같은 검정 롱패딩을 입어서 지하철이 펭귄 떼처럼 보여요. 프랑스에서 온 친구는 한국에 와서 그게 제일 먼저 눈에 띄었대요.'],
      ['Conclusion', "Personally, I like simple, clean clothes. I usually wear a shirt and slacks to work, and a hoodie and jeans on weekends.", '개인적으로 저는 심플하고 깔끔한 옷을 좋아해요. 회사엔 보통 셔츠에 슬랙스를 입고, 주말엔 후드티에 청바지를 입어요.']
    ],
    v: [['be in', '유행이다'], ['stylish', '멋진, 세련된'], ['try too hard', '너무 애쓰다'], ['oversized', '오버사이즈의'], ['neutral colors', '무채색'], ['matching outfits', '커플룩'], ['athleisure', '애슬레저(운동복 겸 일상복)'], ['a whole different story', '완전히 다른 얘기'], ['padded coat', '패딩'], ['a sea of', '~의 물결, 떼'], ['slacks', '슬랙스'], ['hoodie', '후드티']]
  }, {
    t: '비교', q: 'How has fashion in your country changed compared to the past?',
    qk: '당신 나라의 패션은 과거와 비교해 어떻게 변했나요?',
    tip: 'Past(모두 같은 패딩, 등골 브레이커) ↔ Present(개성, 빈티지, 중고). 한국식 신조어는 영어로 직역하고 뜻을 덧붙이면 재치 있게 들려요.',
    p: [
      ['MP', "I'd say fashion in Korea has gone from everyone following one trend to people expressing their own style.", '한국 패션은 모두가 하나의 유행을 따르던 데서 각자 자기 스타일을 표현하는 쪽으로 바뀌었다고 생각해요.'],
      ['Past', "About fifteen years ago, when my younger cousin was in middle school, every student wore exactly the same thing. There was this one brand of black puffy jacket that literally every student had. It was so expensive that people called it the 'backbone breaker,' because it broke parents' backs to pay for it. If you didn't have one, you kind of felt left out.", '15년쯤 전, 사촌 동생이 중학생일 때는 학생들이 다 똑같은 걸 입었어요. 말 그대로 모든 학생이 가진 검정 패딩 브랜드가 있었어요. 너무 비싸서 부모님 등골 휘게 한다고 "등골 브레이커"라고 불렀어요. 그게 없으면 좀 소외감을 느꼈죠.'],
      ['Present', "Now, people are much more open to different styles. Some people dress vintage, some go minimalist, and others mix and match. Thanks to social media, it's easy to find your own taste. Secondhand shopping has also become trendy, especially among young people who care about the environment. My younger cousin buys almost all of her clothes from vintage stores.", '지금은 사람들이 다양한 스타일에 훨씬 열려 있어요. 빈티지로 입는 사람도, 미니멀하게 입는 사람도, 이것저것 섞어 입는 사람도 있어요. 소셜미디어 덕분에 자기 취향을 찾기도 쉬워요. 중고 쇼핑도 유행이 됐는데, 특히 환경을 생각하는 젊은 층에서요. 제 어린 사촌은 옷을 거의 다 빈티지 가게에서 사요.'],
      ['Conclusion', "Of course, trends still exist, but I think people are much more confident about being different now, and I really like that.", '물론 아직 유행은 있지만, 사람들이 이제 남과 다른 것에 훨씬 자신감을 갖는 것 같아서 정말 좋아요.']
    ],
    v: [['express', '표현하다'], ['puffy jacket', '패딩 점퍼'], ['literally', '말 그대로'], ['backbone breaker', '등골 브레이커'], ['feel left out', '소외감을 느끼다'], ['open to', '~에 열려 있는'], ['vintage', '빈티지'], ['go minimalist', '미니멀하게 하다'], ['mix and match', '섞어서 매치하다'], ['secondhand', '중고의'], ['confident', '자신감 있는']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you bought clothes that you regretted, or had a fashion mistake. What happened?',
    qk: '사고 나서 후회한 옷이나 패션 실수에 대해 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 유행 따라 산 옷(배경) → 첫 출근 날 입고 나감(사건) → 주변 반응(타인) → 교훈. 자기 비하 유머가 자연스러운 AL 톤이에요.',
    p: [
      ['MP', "My biggest fashion mistake was a bright yellow oversized coat I bought a few years ago, because an influencer made it look amazing.", '제 최대 패션 실수는 몇 년 전에 산 샛노란 오버사이즈 코트예요. 한 인플루언서가 그걸 너무 멋지게 입어서 샀어요.'],
      ['Body', "I saw it in a video, and the guy looked like a model in Paris. It was on sale online for half price, so I ordered it without even thinking. When it arrived, it was way bigger than I expected, but I told myself, 'That's the style. It's supposed to be big.'", '영상에서 봤는데 그 사람은 파리의 모델 같았어요. 온라인에서 반값 세일 중이라 생각도 안 하고 주문했어요. 도착해 보니 예상보다 훨씬 컸지만 "이게 스타일이야. 원래 크게 입는 거야"라고 스스로를 설득했어요.'],
      ['Body', "I wore it to work the next Monday, feeling really confident. In the elevator, my team leader looked at me and asked, 'Are you working part-time as a crossing guard?' Everyone burst out laughing. Then, when I got home that evening, my younger son pointed at me and called me a giant banana. That was it for me.", '그다음 월요일에 자신만만하게 입고 출근했어요. 엘리베이터에서 팀장님이 저를 보더니 "교통정리 아르바이트해?"라고 물으셨어요. 다들 빵 터졌죠. 그리고 그날 저녁 집에 갔더니 작은아들이 저를 가리키며 왕바나나라고 불렀어요. 그걸로 끝이었어요.'],
      ['Conclusion', "I gave it to a donation box the next week. Since then, I always try clothes on in a real store before buying, and I don't trust influencers who are six feet tall.", '그다음 주에 기부함에 넣었어요. 그 후로는 사기 전에 꼭 실제 매장에서 입어보고, 키 185cm 인플루언서는 믿지 않아요.']
    ],
    v: [['oversized', '오버사이즈의'], ['on sale', '세일 중인'], ['without even thinking', '생각도 안 하고'], ["it's supposed to be", '원래 ~하게 되어 있다'], ['confident', '자신 있는'], ['crossing guard', '교통정리 요원'], ['burst out laughing', '빵 터지다'], ['point at', '~을 가리키다'], ['that was it', '그걸로 끝이었다'], ['try on', '입어 보다']]
  }, {
    t: '루틴', q: 'What do you usually wear on weekdays and on weekends? How do you usually shop for clothes?',
    qk: '평일과 주말에 보통 어떤 옷을 입나요? 옷은 보통 어떻게 사나요?',
    tip: '루틴 유형. 평일(비즈니스 캐주얼, 셔츠 다섯 벌 로테이션) → 주말(편한 옷, 아이들과 맞춘 운동복) → 쇼핑(온라인 정기 세일, 아내가 최종 결정). 노란 코트 실패담 이후 생긴 규칙으로 마무리해요.',
    p: [
      ['MP', "My style is pretty simple, and I'd say I have two uniforms: one for weekdays and one for weekends.", '제 스타일은 꽤 단순해서, 유니폼이 두 벌 있다고 할 수 있어요. 평일용이랑 주말용이요.'],
      ['Body', "On weekdays, I wear business casual. My company doesn't require a suit, so I wear a plain shirt, dark pants, and comfortable shoes. I have five shirts in basically the same colors, white, light blue, and gray, and I just rotate them. That way, I never have to think about what to wear at seven in the morning.", '평일엔 비즈니스 캐주얼을 입어요. 회사에서 정장을 요구하지 않아서 무지 셔츠에 어두운 바지, 편한 신발을 신어요. 흰색, 하늘색, 회색으로 거의 같은 색 셔츠가 다섯 벌 있는데 그냥 돌려 입어요. 그러면 아침 7시에 뭘 입을지 고민할 필요가 없어요.'],
      ['Body', "On weekends, it's all about comfort. I wear a hoodie, jeans or track pants, and sneakers, because I'm usually chasing my boys around a park. My wife once bought matching tracksuits for the three of us, and the boys love wearing them when we go out together.", '주말엔 무조건 편한 게 최고예요. 보통 공원에서 아이들을 쫓아다니니까 후드티에 청바지나 트레이닝 바지, 운동화를 신어요. 아내가 한번은 우리 셋이 맞춰 입을 트레이닝복을 사 왔는데, 아이들은 같이 나갈 때 그걸 입는 걸 정말 좋아해요.'],
      ['Conclusion', "I buy almost all my clothes online during big seasonal sales. But after my yellow coat disaster, I have one rule: before I click buy, I send the link to my wife. If she doesn't reply, the answer is no.", '옷은 거의 다 큰 시즌 세일 때 온라인으로 사요. 그런데 노란 코트 사건 이후 규칙이 하나 생겼어요. 구매 버튼을 누르기 전에 아내한테 링크를 보내는 거예요. 답이 없으면 안 된다는 뜻이에요.']
    ],
    v: [['uniform', '유니폼, 늘 입는 옷'], ['business casual', '비즈니스 캐주얼'], ['plain', '무늬 없는, 수수한'], ['rotate', '돌려 쓰다, 교대로 하다'], ['that way', '그렇게 하면'], ['be all about', '~이 전부다, 가장 중요하다'], ['hoodie', '후드티'], ['track pants', '트레이닝 바지'], ['chase ~ around', '~을 쫓아다니다'], ['matching', '맞춰 입은, 짝을 이루는'], ['seasonal sale', '시즌 세일']]
  }]
},
{
  id: 'salon', group: '돌발', icon: '💇', title: '미용실',
  desc: '자주 가는 미용실 묘사, 미용실에서 하는 일, 미용실에서 생긴 문제(과거경험)가 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about the hair salon you usually go to. Where is it, and what does it look like?',
    qk: '주로 가는 미용실에 대해 말해주세요. 어디에 있고 어떻게 생겼나요?',
    tip: '감각 묘사(빵 냄새)로 시작해 공간 → 사람(디자이너) 순서. 강남 고급 미용실과의 대조가 "왜 여기만 가는지"를 설득력 있게 해줘요.',
    p: [
      ['MP', "I go to a small hair salon about five minutes from my apartment, and I've been going to the same stylist for about three years, ever since we moved here.", '집에서 5분 거리의 작은 미용실에 다니는데, 이사 온 뒤로 3년째 같은 디자이너한테 머리를 해요.'],
      ['Body', "It's on the second floor above a bakery, so it always smells like fresh bread when you walk up the stairs. Inside, it's bright and simple, with white walls, four chairs facing big mirrors, and a little waiting area with magazines and free coffee. In the back, there are reclining chairs for hair washing, and honestly, the head massage there is the best part.", '빵집 위 2층에 있어서 계단을 올라가면 늘 갓 구운 빵 냄새가 나요. 안은 밝고 심플한데, 흰 벽에 큰 거울을 마주한 의자 네 개, 잡지와 무료 커피가 있는 작은 대기 공간이 있어요. 안쪽엔 젖혀지는 샴푸 의자가 있는데, 솔직히 거기서 받는 두피 마사지가 제일 좋아요.'],
      ['Body', "My stylist, Hyejin, is the main reason I keep going back. She remembers exactly how I like my hair and never tries to talk me into something weird. I tried a fancy salon in Gangnam once, and they charged me twice as much for a haircut I hated. Hyejin just shook her head when she saw it and fixed it for free.", '디자이너 혜진 씨가 계속 거기 가는 가장 큰 이유예요. 제가 원하는 스타일을 정확히 기억하고, 이상한 걸 권하지도 않아요. 한 번 강남의 고급 미용실에 가봤는데, 두 배 가격에 마음에 안 드는 머리를 해줬어요. 혜진 씨는 그걸 보더니 고개를 젓고 무료로 고쳐줬어요.'],
      ['Conclusion', "So it's not fancy, but I trust her completely. Finding a good stylist is like finding a good doctor.", '그래서 고급스럽진 않지만 완전히 믿어요. 좋은 디자이너를 찾는 건 좋은 의사를 찾는 것과 같아요.']
    ],
    v: [['stylist', '헤어 디자이너'], ['smell like', '~ 냄새가 나다'], ['reclining chair', '젖혀지는 의자'], ['head massage', '두피 마사지'], ['keep going back', '계속 다시 가다'], ['talk ~ into', '~를 설득해서 ...하게 하다'], ['charge', '(요금을) 받다'], ['twice as much', '두 배 가격'], ['shake one\'s head', '고개를 젓다'], ['trust', '믿다']]
  }, {
    t: '과거경험', q: 'Tell me about a time when you had a problem at a hair salon. What happened?',
    qk: '미용실에서 문제가 있었던 때에 대해 말해주세요. 무슨 일이 있었나요?',
    tip: 'Problem 유형. 하필 중요한 날 전(긴장감) → 망한 머리 → 결혼식장 반응(이모의 시선, 아들의 한마디) → 단골 디자이너가 수습. 앞 묘사 답변과 연결돼요.',
    p: [
      ['MP', "The worst haircut of my life was right before my cousin's wedding, about two years ago.", '인생 최악의 머리는 2년 전쯤 사촌 결혼식 직전이었어요.'],
      ['Body', "I was on a business trip in Busan, and I needed a trim before the wedding, so I walked into a random salon near my hotel. I showed the stylist a picture and said, 'Just a little shorter, please.' But she was chatting on the phone the whole time, and when she finally turned me toward the mirror, I was in shock. It was way too short on one side, and there was basically a bald spot behind my ear.", '부산 출장 중이었는데 결혼식 전에 머리를 좀 다듬어야 해서 호텔 근처 아무 미용실에 들어갔어요. 디자이너에게 사진을 보여주며 "조금만 짧게 해주세요"라고 했어요. 그런데 그분이 내내 통화를 하더니, 마침내 거울 쪽으로 돌려줬을 때 저는 충격받았어요. 한쪽은 너무 짧았고, 귀 뒤엔 거의 땜빵이 있었어요.'],
      ['Body', "I was too shy to complain, so I just paid and left. At the wedding, my aunt kept staring at my head, and my younger son, who was seven, asked really loudly, 'Dad, what happened to your hair?' Everyone laughed. I wanted to hide behind the wedding cake.", '너무 소심해서 따지지도 못하고 그냥 돈 내고 나왔어요. 결혼식에서 이모는 계속 제 머리를 쳐다보셨고, 당시 일곱 살이던 작은아들은 아주 큰 소리로 "아빠, 머리 왜 그래?"라고 물었어요. 다들 웃었죠. 웨딩 케이크 뒤에 숨고 싶었어요.'],
      ['Conclusion', "When I got back to Seoul, Hyejin fixed it as much as she could. Since then, I never get my hair cut at a random place before an important event. Lesson learned.", '서울에 돌아와서 혜진 씨가 최대한 고쳐줬어요. 그 후로는 중요한 일 전엔 절대 아무 데서나 머리를 자르지 않아요. 교훈을 얻었죠.']
    ],
    v: [['business trip', '출장'], ['trim', '다듬기'], ['random', '아무, 무작위의'], ['in shock', '충격받은'], ['bald spot', '땜빵, 머리가 빈 곳'], ['too shy to', '너무 소심해서 ~하지 못하는'], ['stare at', '~을 빤히 보다'], ['hide behind', '~ 뒤에 숨다'], ['as much as she could', '그녀가 할 수 있는 만큼'], ['get my hair cut', '머리를 자르다']]
  }, {
    t: '비교', q: 'How have hair salons or hairstyles changed compared to the past?',
    qk: '미용실이나 헤어스타일은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. 아빠 따라간 동네 이발소(Past) → 남자도 미용실·펌·앱 예약(Present) → 가격 상승 불평으로 마무리. 스타일리스트 혜진은 기존 설정이에요.',
    p: [
      ['MP', "When I was a kid, getting a haircut was a five-minute chore. Now, for a lot of guys my age, it's a whole routine with appointments, perms, and styling products.", '어렸을 때 머리 자르는 건 5분짜리 귀찮은 일이었어요. 지금은 제 또래 남자들한테 예약, 펌, 스타일링 제품까지 하나의 루틴이에요.'],
      ['Past', "My dad used to take me to an old barbershop in our neighborhood with a spinning red-white-and-blue pole outside. The barber was an old man who only knew one haircut. He'd just cut it short on the sides, and that was it. No appointment, no choice, and it cost about the same as a bowl of noodles. Salons were mostly for women back then.", '아빠가 저를 빨강·하양·파랑 기둥이 빙글빙글 도는 동네 오래된 이발소에 데려가곤 하셨어요. 이발사는 할아버지셨는데 할 줄 아는 머리가 하나뿐이었어요. 옆을 짧게 자르면 끝이었죠. 예약도 선택권도 없었고, 국수 한 그릇 값 정도였어요. 그땐 미용실은 주로 여자들이 가는 곳이었어요.'],
      ['Present', "Now most guys go to salons, and lots of them get perms to add volume, including me. I book my appointment with Hyejin on an app, look at her portfolio, and even pay in advance. There are also salons only for men, with whiskey and video games while you wait. The biggest change, though, is the price. A cut and a perm can cost more than my weekly groceries.", '지금은 대부분 남자들도 미용실에 가고, 저를 포함해서 볼륨을 넣으려고 펌을 하는 사람도 많아요. 저는 앱으로 혜진 씨한테 예약하고, 포트폴리오도 보고, 선결제까지 해요. 기다리는 동안 위스키랑 비디오 게임이 있는 남성 전용 미용실도 있어요. 그래도 제일 큰 변화는 가격이에요. 커트랑 펌을 하면 일주일 장보기 값보다 더 나올 수 있어요.'],
      ['Conclusion', "So I definitely look better now than I did in those barbershop days, but my wallet misses that old man a lot.", '그래서 확실히 이발소 시절보다 지금이 더 보기 좋지만, 제 지갑은 그 할아버지를 많이 그리워해요.']
    ],
    v: [['chore', '귀찮은 일'], ['perm', '펌, 파마'], ['styling product', '스타일링 제품'], ['barbershop', '이발소'], ['barber', '이발사'], ['add volume', '볼륨을 넣다'], ['portfolio', '포트폴리오, 작업 사진'], ['pay in advance', '선결제하다'], ['groceries', '장보기, 식료품'], ['miss', '그리워하다']]
  }, {
    t: '루틴', q: 'What do you usually do when you get a haircut? Tell me about the process, from making an appointment to leaving the salon.',
    qk: '머리를 자를 때 보통 무엇을 하나요? 예약부터 미용실을 나올 때까지 과정을 말해주세요.',
    tip: '루틴 유형. 예약(앱, 한 달에 한 번) → 도착(커피, 사진 보여주기는 이제 필요 없음) → 커트·샴푸·스타일링 → 아들들과 같이 가는 날. 부산 미용실 실패담 이후 단골만 간다는 점과 이어져요.',
    p: [
      ['MP', "I get my hair cut about once a month at the same salon near my apartment, and the whole thing is so routine now that I barely have to say a word.", '한 달에 한 번쯤 집 근처 같은 미용실에서 머리를 자르는데, 이제는 너무 익숙해서 거의 말 한마디 할 필요가 없어요.'],
      ['Body', "I book a time on an app, usually on a Saturday afternoon. When I walk in, the receptionist offers me coffee, and I sit in the waiting area for a few minutes. My stylist has been cutting my hair for three years, so she just asks, The usual? I say yes, and that's pretty much our whole conversation about my hair.", '보통 토요일 오후로 앱에서 시간을 예약해요. 들어가면 직원분이 커피를 권하고, 대기석에서 몇 분 기다려요. 담당 디자이너가 3년째 제 머리를 잘라서 그냥 늘 하던 대로요? 하고 물어요. 제가 네 하면 머리에 대한 대화는 그걸로 거의 끝이에요.'],
      ['Body', "The cut takes about twenty minutes. Then someone washes my hair, which is hands down the most relaxing part of my month. After that, she styles it with a little wax and shows me the back with a mirror. Every other month, I bring my two boys too, and the salon gets a lot louder.", '커트는 20분쯤 걸려요. 그다음에 머리를 감겨주는데, 두말할 것 없이 한 달 중 제일 편안한 시간이에요. 그 뒤에 왁스로 살짝 스타일링해 주고 거울로 뒷머리를 보여줘요. 두 달에 한 번은 아들 둘도 데려가서 미용실이 훨씬 시끄러워져요.'],
      ['Conclusion', "After my disaster in Busan, I learned my lesson. I'll travel across the city if I have to, but I'm never letting a stranger cut my hair again.", '부산에서 망한 뒤로 교훈을 얻었어요. 필요하면 도시를 가로질러서라도 가지, 모르는 사람한테 다시는 머리를 안 맡길 거예요.']
    ],
    v: [["get one's hair cut", '머리를 자르다'], ['barely', '거의 ~않다'], ['book', '예약하다'], ['receptionist', '접수 직원'], ['waiting area', '대기 공간'], ['the usual', '늘 하던 것'], ['style', '스타일링하다'], ['every other month', '두 달에 한 번'], ["learn one's lesson", '교훈을 얻다'], ['across the city', '도시를 가로질러']]
  }]
},
{
  id: 'chores', group: '돌발', icon: '🧹', title: '집안일',
  desc: '내가 하는 집안일(루틴), 집안일 분담의 변화(비교), 집안일 관련 경험이 자주 나와요.',
  items: [{
    t: '루틴', q: 'Tell me about the household chores you do. Which chores do you do, and how often do you do them?',
    qk: '하는 집안일에 대해 말해주세요. 어떤 집안일을, 얼마나 자주 하나요?',
    tip: '빈도별(매일 → 주 2회 → 주말)로 구조화. 가장 싫은 일 vs 좋아하는 일의 대조, 로봇청소기에 대한 엄마의 반응(타인)으로 마무리 디테일.',
    p: [
      ['MP', "With two boys at home, the house gets messy really fast, so my wife and I have come up with a pretty efficient system.", '아들 둘이 있으니 집이 금방 엉망이 돼서, 아내랑 꽤 효율적인 시스템을 만들었어요.'],
      ['Body', "Every day, I wash the dishes right after dinner, and the boys have to make their own beds in the morning. We do laundry almost every day, because the boys go through clothes like crazy. I run the washing machine before I leave for work, so it's done by the time I get home. And every Sunday morning, we do a big clean together: I vacuum, mop the floors, and clean the bathroom, and the boys sort the recycling.", '매일 저는 저녁 먹고 바로 설거지를 하고, 아이들은 아침에 자기 이불을 직접 정리해야 해요. 애들이 옷을 엄청 갈아입어서 빨래는 거의 매일 해요. 출근 전에 세탁기를 돌려두면 퇴근할 때쯤 끝나 있어요. 그리고 매주 일요일 아침엔 다 같이 대청소를 해요. 저는 청소기 돌리고, 바닥 닦고, 욕실 청소를 하고, 애들은 분리수거할 걸 정리해요.'],
      ['Body', "My least favorite chore is cleaning the bathroom. Scrubbing the tiles is the worst. On the other hand, I kind of enjoy vacuuming, because it's quick and you can see the results right away. Last year, I bought a robot vacuum, which was a total game changer. My mom says I'm lazy for using it, but I'm pretty sure she secretly wants one too.", '제일 싫은 집안일은 욕실 청소예요. 타일 문지르는 게 최악이에요. 반면 청소기 돌리는 건 좀 좋아해요. 빠르고 결과가 바로 보이거든요. 작년에 로봇청소기를 샀는데 완전 신세계였어요. 엄마는 그런 거 쓰면 게으르다고 하시는데, 분명 몰래 하나 갖고 싶어 하실 거예요.'],
      ['Conclusion', "So keeping our place clean takes some teamwork, but coming home to a clean apartment is totally worth it.", '그래서 집을 깨끗하게 유지하려면 온 가족이 손발을 맞춰야 하지만, 깨끗한 집에 돌아오는 건 충분히 그럴 가치가 있어요.']
    ],
    v: [['chore', '집안일'], ['come up with', '생각해 내다'], ['efficient', '효율적인'], ['make one\'s bed', '이불을 정리하다'], ['go through clothes', '옷을 많이 갈아입다'], ['run the washing machine', '세탁기를 돌리다'], ['mop', '(대걸레로) 닦다'], ['least favorite', '가장 싫어하는'], ['scrub', '문질러 닦다'], ['see the results', '결과를 보다'], ['robot vacuum', '로봇청소기'], ['secretly', '몰래']]
  }, {
    t: '비교', q: 'How have household chores changed compared to the past? Who did the chores in your home when you were growing up, and how is it different now?',
    qk: '집안일은 과거와 비교해 어떻게 변했나요? 어릴 때 집에서는 누가 집안일을 했고, 지금은 어떻게 다른가요?',
    tip: '두 가지 변화(누가 하는지 + 어떻게 하는지)를 Past/Present에 각각 대응. 결론에서 아빠의 변화로 개인적인 반전을 주면 AL다운 마무리.',
    p: [
      ['MP', "Household chores have changed a lot, both in how we do them and in who does them.", '집안일은 하는 방식과 하는 사람 둘 다 많이 바뀌었어요.'],
      ['Past', "When I was growing up, my mom did almost all the housework, even though she also worked part-time. My dad's only job was taking out the trash, and he thought that was a big contribution. Everything took longer, too. My mom hand-washed a lot of our clothes and swept the floors with a broom every day.", '제가 자랄 땐 엄마도 파트타임으로 일하셨는데 집안일은 거의 다 엄마가 하셨어요. 아빠가 하는 일은 쓰레기 버리기뿐이었는데, 그걸로 큰 기여를 한다고 생각하셨어요. 모든 게 더 오래 걸리기도 했어요. 엄마는 옷을 손빨래로 많이 하셨고 매일 빗자루로 바닥을 쓰셨어요.'],
      ['Present', "Now, things are really different. In most young couples I know, both people work, so they split the chores pretty equally. My friend and her husband even have a chore chart on the fridge. Technology helps a lot too. There are robot vacuums, dishwashers, and dryers, and you can even hire a cleaning service through an app for a few hours.", '지금은 정말 달라요. 제가 아는 젊은 부부들은 대부분 맞벌이라서 집안일을 꽤 공평하게 나눠요. 제 친구 부부는 냉장고에 집안일 분담표까지 붙여놨어요. 기술도 많이 도와줘요. 로봇청소기, 식기세척기, 건조기가 있고, 앱으로 몇 시간 청소 서비스를 부를 수도 있어요.'],
      ['Conclusion', "My dad has changed too, actually. Since he retired, he does the cooking twice a week, and my mom says it's the best thing that's ever happened to their marriage.", '사실 아빠도 변하셨어요. 은퇴하신 후로 일주일에 두 번 요리를 하시는데, 엄마는 그게 결혼 생활에서 일어난 최고의 일이래요.']
    ],
    v: [['housework', '집안일'], ['part-time', '파트타임으로'], ['contribution', '기여'], ['hand-wash', '손빨래하다'], ['sweep', '(빗자루로) 쓸다'], ['broom', '빗자루'], ['split ~ equally', '~을 공평하게 나누다'], ['chore chart', '집안일 분담표'], ['dishwasher', '식기세척기'], ['dryer', '건조기'], ['hire', '고용하다, 부르다'], ['retire', '은퇴하다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while doing household chores. Maybe something went wrong.',
    qk: '집안일을 하다가 있었던 기억에 남는 경험을 말해주세요. 뭔가 잘못된 일이 있었을 수도 있어요.',
    tip: '문제 경험. 빨래 실수(원인) → 분홍 셔츠 발견(감정) → 회사 발표 날 입고 감(전개) → 동료 반응(타인·반전) → 교훈.',
    p: [
      ['MP', "My most memorable chore disaster was the day I turned all my white work shirts pink, right before a big presentation.", '제일 기억에 남는 집안일 참사는 중요한 발표 직전에 흰 회사 셔츠를 전부 분홍색으로 만들어 버린 날이에요.'],
      ['Body', "I was in a hurry on a Sunday night and threw everything into the washing machine together. I didn't notice that one red sock had gotten mixed in with my whites. When I opened the machine an hour later, all five of my white shirts were a soft, baby pink. I tried washing them again with bleach, but they only got a little lighter.", '일요일 밤에 서두르다가 빨래를 전부 한꺼번에 세탁기에 넣었어요. 빨간 양말 한 짝이 흰 옷 사이에 섞인 걸 몰랐어요. 한 시간 뒤 세탁기를 열어보니 흰 셔츠 다섯 장이 전부 연한 아기 분홍색이 돼 있었어요. 표백제 넣고 다시 빨아봤는데 아주 조금만 연해졌어요.'],
      ['Body', "The problem was that I had a presentation in front of the executives the next morning, and every store was closed. So I had no choice but to wear a pink shirt. I walked into the office ready to be teased. But surprisingly, the head of our division said she loved my shirt and asked where I'd bought it. My team leader just gave me a confused thumbs-up.", '문제는 다음 날 아침에 임원들 앞에서 발표가 있었는데 가게가 다 문을 닫았다는 거예요. 그래서 분홍 셔츠를 입을 수밖에 없었어요. 놀림받을 각오를 하고 사무실에 들어갔어요. 그런데 놀랍게도 본부장님이 셔츠가 너무 예쁘다며 어디서 샀냐고 물었어요. 팀장님은 어리둥절한 표정으로 엄지를 들어주셨어요.'],
      ['Conclusion', "The presentation went great, and I actually still wear those shirts. But now I sort my laundry by color like my life depends on it.", '발표는 잘됐고, 사실 그 셔츠들은 아직도 입어요. 그래도 지금은 목숨이 걸린 것처럼 빨래를 색깔별로 나눠요.']
    ],
    v: [['disaster', '참사, 재앙'], ['in a hurry', '서둘러'], ['get mixed in with', '~에 섞여 들어가다'], ['whites', '흰 옷(빨래)'], ['bleach', '표백제'], ['have no choice but to', '~할 수밖에 없다'], ['be teased', '놀림받다'], ['thumbs-up', '엄지 척'], ['sort ~ by color', '~을 색깔별로 분류하다'], ['like one\'s life depends on it', '목숨이 걸린 것처럼']]
  }, {
    t: '묘사', q: 'Tell me about the home appliances that help you with household chores. Which one do you use the most, and why?',
    qk: '집안일을 도와주는 가전제품에 대해 말해주세요. 무엇을 가장 많이 쓰고, 왜 그런가요?',
    tip: '묘사 유형. 가전 소개(세탁기·건조기·식기세척기·로봇청소기) → 최애 하나 집중 묘사(로봇청소기: 생김새·작동·별명) → 에피소드(레고 조각, 아이들의 반응) → 결론.',
    p: [
      ['MP', "With two boys in the house, we rely on a lot of machines, but my favorite is definitely our robot vacuum cleaner.", '집에 아들이 둘이라 기계에 많이 의존하는데, 제일 좋아하는 건 단연 로봇청소기예요.'],
      ['Body', "We have the usual ones: a washing machine, a dryer, and a dishwasher. The dryer was the best purchase we made after the boys were born, because there's laundry every single day. But the robot vacuum is the one that changed our lives.", '세탁기, 건조기, 식기세척기 같은 흔한 것들이 있어요. 건조기는 아이들이 태어나고 나서 한 최고의 구매였어요. 빨래가 하루도 빠짐없이 나오거든요. 그래도 우리 삶을 바꾼 건 로봇청소기예요.'],
      ['Body', "It's a round, flat machine, about the size of a large pizza, and it's dark gray. Every morning at ten, when everyone's out, it starts on its own, vacuums and mops the whole apartment, and goes back to its station to charge. I can even check the map of where it cleaned on my phone. The boys named it Dubu, which means tofu, and they talk to it like a pet.", '크기는 큰 피자만 하고 둥글납작하고 진회색이에요. 매일 아침 10시, 다들 나가고 나면 혼자 작동해서 집 전체를 청소하고 물걸레질까지 한 다음 충전대로 돌아가요. 어디를 청소했는지 휴대폰으로 지도까지 볼 수 있어요. 아이들이 두부라는 이름을 붙여줬는데, 반려동물한테 하듯 말을 걸어요.'],
      ['Conclusion', "The only problem is Lego. Dubu has swallowed a few pieces, so now the boys have to pick up their toys before school, or Dubu eats them. Hands down, it's the best cleaning rule we've ever had.", '유일한 문제는 레고예요. 두부가 조각을 몇 개 삼킨 적이 있어서, 이제 아이들은 학교 가기 전에 장난감을 치워야 해요. 안 그러면 두부가 먹어버리니까요. 두말할 것 없이 우리 집 최고의 청소 규칙이에요.']
    ],
    v: [['rely on', '~에 의존하다'], ['robot vacuum cleaner', '로봇청소기'], ['dryer', '건조기'], ['dishwasher', '식기세척기'], ['purchase', '구매(품)'], ['on its own', '스스로, 혼자'], ['vacuum', '진공청소기로 청소하다'], ['mop', '걸레질하다'], ['name', '이름을 붙이다'], ['swallow', '삼키다'], ['pick up', '치우다, 줍다']]
  }]
},
{
  id: 'library', group: '돌발', icon: '📚', title: '도서관',
  desc: '우리나라 도서관 묘사, 도서관에서 하는 일, 도서관에서 있었던 경험이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Tell me about the libraries in your country. What do they look like, and what can people do there?',
    qk: '당신 나라의 도서관에 대해 말해주세요. 어떻게 생겼고 사람들은 거기서 무엇을 할 수 있나요?',
    tip: '층별 묘사(1층 → 꼭대기 층)로 공간 구조를 보여주고, 어린 시절 도서관(어둡고 엄격)과 지금(커뮤니티 센터)의 대조로 마무리.',
    p: [
      ['MP', "Libraries in Korea have become really modern and comfortable, and the one I go to most is the public library near my apartment.", '한국 도서관은 정말 현대적이고 편안해졌는데, 제가 가장 자주 가는 곳은 집 근처 공공도서관이에요.'],
      ['Body', "It's a four-story building with huge windows, so it's really bright. The first floor is a children's area with colorful bookshelves and floor cushions. The second and third floors have regular books and quiet reading rooms. And on the top floor, there's a study room that's always packed with students preparing for exams. It's free to use, and you can borrow up to five books for two weeks.", '창문이 큰 4층 건물이라 정말 밝아요. 1층은 알록달록한 책장과 바닥 쿠션이 있는 어린이 공간이에요. 2, 3층엔 일반 도서와 조용한 열람실이 있어요. 그리고 꼭대기 층엔 시험 준비하는 학생들로 늘 꽉 찬 자습실이 있어요. 무료로 이용할 수 있고, 최대 다섯 권을 2주 동안 빌릴 수 있어요.'],
      ['Body', "What surprised me is how many other services there are now. They have free classes, like English conversation and coding for kids, and you can even borrow e-books through an app. When I was a kid, libraries were kind of dark and strict, and the librarian would shush you if you even whispered.", '놀라웠던 건 요즘엔 다른 서비스가 정말 많다는 거예요. 영어 회화나 어린이 코딩 같은 무료 강좌가 있고, 앱으로 전자책도 빌릴 수 있어요. 제가 어렸을 땐 도서관이 좀 어둡고 엄격해서, 속삭이기만 해도 사서 선생님이 "쉿" 하셨어요.'],
      ['Conclusion', "Now they feel more like community centers. I usually go every other Saturday with my boys, just to read and relax.", '이제는 주민 센터 같은 느낌이에요. 저는 보통 격주 토요일에 아이들이랑 그냥 책 읽고 쉬러 가요.']
    ],
    v: [['modern', '현대적인'], ['four-story', '4층짜리의'], ['bookshelves', '책장'], ['reading room', '열람실'], ['packed with', '~로 꽉 찬'], ['borrow', '빌리다'], ['up to', '최대 ~까지'], ['e-book', '전자책'], ['strict', '엄격한'], ['librarian', '사서'], ['shush', '쉿 하다'], ['community center', '주민 센터, 커뮤니티 센터']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at a library.',
    qk: '도서관에서 있었던 기억에 남는 경험을 말해주세요.',
    tip: 'Memorable 유형. 갇힌 상황(공포) → 경비원의 의외의 친절(타인의 감정) → 시험 합격. "공부한 것보다 그 친절이 더 기억난다"는 결론이 감정을 남겨요.',
    p: [
      ['MP', "When I was preparing for a big exam in college, I practically lived in the library for three months, and one night there is something I'll never forget.", '대학 때 큰 시험을 준비하면서 석 달 동안 거의 도서관에서 살았는데, 거기서 있었던 어느 밤은 절대 못 잊어요.'],
      ['Body', "It was my senior year, and I was studying for a company entrance exam. I went to the library every day from 8 a.m. until it closed at midnight. One night, I was so exhausted that I fell asleep at my desk. When I woke up, the lights were off, and the whole building was silent. I'd been locked in!", '4학년 때 기업 입사 시험을 준비하고 있었어요. 매일 아침 8시부터 자정 문 닫을 때까지 도서관에 있었어요. 어느 날 밤 너무 지쳐서 책상에서 잠이 들었어요. 깨어보니 불은 다 꺼져 있고 건물 전체가 조용했어요. 갇힌 거예요!'],
      ['Body', "I panicked and called the security number on the door. The security guard came, and instead of being annoyed, he laughed and said I was the third student that month. Then he handed me a can of coffee and said, 'Good luck on your exam. Don't study too hard.' It was such a small thing, but it really cheered me up.", '패닉에 빠져서 문에 적힌 경비실 번호로 전화했어요. 경비 아저씨가 오셨는데, 짜증 내시기는커녕 웃으시면서 이번 달에만 세 번째 학생이라고 하셨어요. 그러고는 캔커피를 건네주시면서 "시험 잘 봐요. 너무 무리하지 말고"라고 하셨어요. 정말 사소한 일이었지만 큰 힘이 됐어요.'],
      ['Conclusion', "I ended up passing the exam, and whenever I think about that time, I remember that guard's kindness more than anything I studied.", '결국 시험에 합격했는데, 그때를 생각하면 공부한 어떤 것보다 그 경비 아저씨의 친절이 더 기억나요.']
    ],
    v: [['practically', '거의, 사실상'], ['senior year', '(대학) 4학년'], ['entrance exam', '입사/입학 시험'], ['exhausted', '녹초가 된'], ['fall asleep', '잠들다'], ['be locked in', '갇히다'], ['security guard', '경비원'], ['instead of', '~하는 대신'], ['hand', '건네주다'], ['cheer ~ up', '~에게 힘을 주다'], ['more than anything', '그 무엇보다']]
  }, {
    t: '비교', q: 'How have libraries changed compared to the past? What are the differences?',
    qk: '도서관은 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '비교 유형. Past(시험 공부 공간, 엄격한 정숙, 대출 카드) → Present(복합 문화 공간, 전자책, 무인 대출) → 내 이용 방식으로 마무리.',
    p: [
      ['MP', "Libraries in Korea have changed from silent study rooms into places where people actually want to hang out.", '한국의 도서관은 조용한 공부방에서 사람들이 실제로 놀러 가고 싶은 곳으로 바뀌었어요.'],
      ['Past', "When I was in high school, the library was basically a place to study for exams. Students lined up before it opened to get a seat, and it was so quiet that you could hear a pen drop. If your phone rang, the librarian would give you a terrifying look. To borrow a book, you had to search through a card catalog or ask the staff, which was kind of a hassle.", '고등학교 때 도서관은 거의 시험공부하는 곳이었어요. 학생들이 자리를 맡으려고 문 열기 전부터 줄을 섰고, 펜 떨어지는 소리가 들릴 정도로 조용했어요. 폰이 울리면 사서 선생님이 무서운 눈빛을 보냈어요. 책을 빌리려면 목록 카드를 뒤지거나 직원한테 물어봐야 해서 좀 번거로웠어요.'],
      ['Present', "Now, many libraries are bright and open, with cafés, comfy sofas, and even rooftop gardens. Some have kids' areas where it's totally fine to make noise. You can check out books at a machine in seconds, borrow e-books on an app, and pick up reserved books from a locker at the subway station. There's even a huge library in the middle of a shopping mall in Gangnam that's become a tourist spot.", '지금은 많은 도서관이 밝고 탁 트여 있고, 카페, 푹신한 소파, 심지어 옥상 정원까지 있어요. 떠들어도 전혀 괜찮은 어린이 공간이 있는 곳도 있어요. 기계로 몇 초 만에 대출하고, 앱으로 전자책을 빌리고, 예약한 책을 지하철역 보관함에서 찾을 수도 있어요. 강남의 쇼핑몰 한가운데엔 관광 명소가 된 거대한 도서관도 있어요.'],
      ['Conclusion', "I like the new style much better. I don't study for exams anymore, so for me, the library has become a free café with unlimited books.", '저는 새로운 방식이 훨씬 좋아요. 이제 시험공부는 안 하니까, 저한테 도서관은 책이 무제한인 무료 카페가 됐어요.']
    ],
    v: [['hang out', '시간을 보내다, 놀다'], ['line up', '줄을 서다'], ['hear a pen drop', '펜 떨어지는 소리까지 들리다'], ['librarian', '사서'], ['card catalog', '도서 목록 카드'], ['hassle', '번거로운 일'], ['comfy', '편안한, 푹신한'], ['check out a book', '책을 대출하다'], ['reserved', '예약된'], ['tourist spot', '관광 명소']]
  }, {
    t: '루틴', q: 'What do you usually do when you go to the library? How often do you go, and who do you go with?',
    qk: '도서관에 가면 보통 무엇을 하나요? 얼마나 자주, 누구와 가나요?',
    tip: '루틴 유형. 언제(격주 토요일 오후, 아들들과) → 1층 어린이실(아이들 책 고르기, 1인 5권) → 나는 2층 열람실(신문·잡지·논픽션) → 반납과 다음 목록. 도서관 묘사 답변(4층 건물, 1층 어린이실)과 맞춰요.',
    p: [
      ['MP', "I go to the public library near my apartment every other Saturday, and it's become a little ritual with my two boys.", '저는 격주 토요일마다 집 근처 공공도서관에 가는데, 두 아들과의 작은 의식이 됐어요.'],
      ['Body', "We usually go after lunch. First, we return the books from two weeks ago at the machine by the entrance. Then the boys head straight to the children's area on the first floor. Each of us can borrow five books, so they spend a long time choosing. My younger son always goes for comic books about science, and my older son is into mystery novels these days.", '보통 점심 먹고 가요. 먼저 입구 옆 기계에 2주 전에 빌린 책을 반납해요. 그러면 아이들은 1층 어린이실로 곧장 가요. 한 사람당 다섯 권까지 빌릴 수 있어서 고르는 데 한참 걸려요. 작은아들은 늘 과학 만화책을 고르고, 큰아들은 요즘 추리소설에 빠져 있어요.'],
      ['Body', "While they're choosing, I go up to the reading room on the second floor. I read magazines I'd never pay for, like ones about architecture or cooking, and I look for my next nonfiction book. It's the only hour of my week when nobody needs anything from me.", '아이들이 고르는 동안 저는 2층 열람실로 올라가요. 건축이나 요리 잡지처럼 돈 주고는 안 살 잡지를 읽고, 다음에 읽을 논픽션 책을 찾아요. 일주일 중 아무도 저한테 뭘 바라지 않는 유일한 한 시간이에요.'],
      ['Conclusion', "After that, we check out our fifteen books with our cards and walk home with heavy bags. On the way, we stop for ice cream. The boys say that's the real reason they come.", '그다음에 카드로 열다섯 권을 대출해서 무거운 가방을 들고 걸어서 집에 와요. 오는 길에 아이스크림을 먹으러 들러요. 아이들은 그게 진짜 오는 이유래요.']
    ],
    v: [['every other Saturday', '격주 토요일'], ['ritual', '의식, 늘 하는 일'], ['return', '반납하다'], ['head straight to', '~로 곧장 가다'], ['borrow', '빌리다'], ['go for', '~을 고르다'], ['be into', '~에 빠져 있다'], ['reading room', '열람실'], ['architecture', '건축'], ['check out', '(책을) 대출하다']]
  }]
},
{
  id: 'industry', group: '돌발', icon: '🏭', title: '산업·회사',
  desc: '돌발: 우리나라의 대표 산업, 내가 일하는 업계의 변화. 14·15번(어드밴스)에서도 자주 나오는 주제라 같이 준비하면 효율적이에요.',
  items: [{
    t: '묘사', q: 'Tell me about a well-known industry in your country. What is it, and why is it famous?',
    qk: '당신 나라의 잘 알려진 산업에 대해 말해주세요. 어떤 산업이고 왜 유명한가요?',
    tip: '반도체·자동차처럼 뻔한 답 대신 "콘텐츠 산업(웹툰)"으로 구체적 MP. 과거(아무도 몰랐던 K-드라마) → 현재(세계 1위)로 대조.',
    p: [
      ['MP', "Korea is famous for things like smartphones and cars, but the industry I find most interesting is the content industry: K-pop, dramas, and especially webtoons.", '한국은 스마트폰이나 자동차로 유명하지만, 제가 제일 흥미롭게 보는 산업은 콘텐츠 산업이에요. K팝, 드라마, 특히 웹툰이요.'],
      ['Past', "When I studied in Australia for a semester in college, about twenty years ago, almost nobody there knew anything about Korean culture. When I said I was Korean, people asked me about North Korea or kimchi, and that was about it.", '20년쯤 전 대학 때 호주에서 한 학기 공부했을 때, 거기선 한국 문화에 대해 아는 사람이 거의 없었어요. 한국 사람이라고 하면 북한이나 김치 얘기를 묻는 게 다였죠.'],
      ['Present', "Now it's completely different. Korean dramas are always in Netflix's global top ten, and webtoons, which are comics you read by scrolling down on your phone, are turned into movies and series all over the world. My American coworker binge-read a webtoon in one weekend and then told me about the plot like it was the best thing ever written. It was a Korean story I hadn't even heard of.", '지금은 완전히 달라요. 한국 드라마는 늘 넷플릭스 글로벌 톱10에 있고, 휴대폰으로 아래로 스크롤해서 보는 만화인 웹툰이 전 세계에서 영화와 시리즈로 만들어져요. 미국인 동료는 주말 동안 웹툰 하나를 정주행하고 나서 역사상 최고의 이야기인 것처럼 줄거리를 설명해 줬어요. 저는 들어본 적도 없는 한국 이야기였어요.'],
      ['Conclusion', "So I think content has become one of Korea's most powerful exports. Honestly, it makes me kind of proud.", '그래서 콘텐츠가 한국의 가장 강력한 수출품 중 하나가 됐다고 생각해요. 솔직히 좀 뿌듯해요.']
    ],
    v: [['content industry', '콘텐츠 산업'], ['semester', '학기'], ['that was about it', '그게 다였다'], ['global top ten', '글로벌 톱10'], ['be turned into', '~로 만들어지다'], ['binge-read', '정주행하다(읽기)'], ['plot', '줄거리'], ["haven't even heard of", '들어본 적도 없다'], ['export', '수출품'], ['proud', '자랑스러운, 뿌듯한']]
  }, {
    t: '비교', q: 'How has the industry you work in changed over the years? What are the biggest changes?',
    qk: '당신이 일하는 업계는 몇 년 사이 어떻게 변했나요? 가장 큰 변화는 무엇인가요?',
    tip: '업계 변화를 "내 업무 하루"로 보여주면 추상적이지 않아요. 과거(인터넷에 안 연결된 기기·문 잠그기) vs 현재(네트워크 연결·랜섬웨어·보안 인증·AI), 팀장님의 말로 대조.',
    p: [
      ['MP', "I work in cybersecurity at a medical device company, and my field has changed more in the last ten years than in the twenty years before that.", '저는 의료기기 회사에서 사이버보안을 하는데, 이 분야는 지난 20년보다 최근 10년 동안 더 많이 변했어요.'],
      ['Past', "When my team leader started his career, medical machines weren't even connected to the internet. An ultrasound machine just sat in an exam room, so nobody worried about hackers. He says security basically meant locking the door and putting a password on the office computers.", '팀장님이 처음 일을 시작했을 땐 의료기기가 인터넷에 연결조차 안 돼 있었대요. 초음파 기기는 진료실에 그냥 놓여 있을 뿐이라 해커 걱정을 하는 사람이 없었다고요. 보안이라고 해봐야 문 잠그고 사무실 컴퓨터에 비밀번호 거는 정도였대요.'],
      ['Present', "Now, almost every machine in a hospital is connected to a network, so it can send images straight to a doctor's computer and get software updates. That's really convenient, but it also means a hacker could break in. There have been ransomware attacks on hospitals around the world, where surgeries had to be canceled. So now, security is built into a product from day one, and many countries won't let you sell a device unless you prove it's secure. AI also helps us spot strange activity in seconds, but the problem is, hackers use AI too.", '지금은 병원의 거의 모든 기기가 네트워크에 연결돼 있어서, 영상을 의사 컴퓨터로 바로 보내고 소프트웨어 업데이트도 받아요. 정말 편리하지만, 그만큼 해커가 침입할 수도 있다는 뜻이에요. 전 세계적으로 병원이 랜섬웨어 공격을 받아 수술을 취소해야 했던 일도 있었어요. 그래서 이제는 보안을 제품 개발 첫날부터 설계에 넣고, 보안을 증명하지 못하면 판매를 허가하지 않는 나라도 많아요. AI 덕분에 이상한 활동을 몇 초 만에 잡아내기도 하지만, 문제는 해커들도 AI를 쓴다는 거예요.'],
      ['Conclusion', "So my job is more important than ever, but also more stressful, because hackers never sleep. My team leader says he misses the days when a lock on the door was enough.", '그래서 제 일은 그 어느 때보다 중요해졌지만 스트레스도 커졌어요. 해커는 잠을 안 자니까요. 팀장님은 문 잠그는 걸로 충분하던 시절이 그립다고 하세요.']
    ],
    v: [["start one's career", '일을 시작하다'], ['be connected to', '~에 연결되다'], ['exam room', '진료실'], ['break in', '침입하다'], ['ransomware attack', '랜섬웨어 공격'], ['be built into', '~에 내장되다'], ['from day one', '처음부터'], ['spot', '발견하다, 잡아내다'], ['more ~ than ever', '그 어느 때보다 ~한'], ['miss the days when', '~하던 시절이 그립다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had at work. What happened, and how did it turn out?',
    qk: '직장에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었고 결과는 어땠나요?',
    tip: '문제 해결 경험. 가짜 인사팀 메일(배경) → 200명 클릭(위기) → 팀의 대처(타인·과정) → 오히려 화제가 된 결말(반전). 보안 용어는 쉽게 풀어서.',
    p: [
      ['MP', "The most memorable day at work was last year, when a fake email almost tricked half our company.", '직장에서 가장 기억에 남는 날은 작년에 가짜 메일 하나에 회사 절반이 속을 뻔한 날이에요.'],
      ['Body', "It looked exactly like a message from our HR team, saying everyone had to check their year-end bonus through a link. It came in right at lunchtime, and by the time my coworker Sungmin noticed it, over two hundred people had already clicked it. For a second, our whole team went silent.", '인사팀에서 보낸 메일과 똑같아 보였는데, 모두 링크로 연말 성과급을 확인하라는 내용이었어요. 딱 점심시간에 들어왔고, 동료 성민이가 알아챘을 땐 이미 200명 넘게 클릭한 상태였어요. 한순간 우리 팀 전체가 조용해졌어요.'],
      ['Body', "Then everything happened at once. We blocked the link, reset the password of everyone who had clicked, and checked their computers one by one. Sungmin and I wrote the company-wide alert, and instead of a scary warning, we made it funny, with a picture of a fishing hook that said, 'Please don't take the bait.' Three hours later, we confirmed that nothing had been stolen.", '그다음엔 모든 일이 한꺼번에 벌어졌어요. 링크를 차단하고, 클릭한 사람들 비밀번호를 전부 초기화하고, 컴퓨터를 하나하나 점검했어요. 성민이랑 저는 전 직원 공지를 썼는데, 무서운 경고 대신 낚싯바늘 그림에 "미끼를 물지 마세요"라고 재밌게 만들었어요. 세 시간 뒤에 빼앗긴 정보가 없다는 걸 확인했어요.'],
      ['Conclusion', "Surprisingly, our fishing hook became a running joke all over the company, and now people report suspicious emails to us way more than before. My boss still says it was the best security training we've ever done, and it was free.", '놀랍게도 그 낚싯바늘이 회사 전체의 유행어가 돼서, 이제는 사람들이 수상한 메일을 예전보다 훨씬 많이 신고해요. 상사는 아직도 그게 우리가 한 최고의 보안 교육이었고 공짜였다고 말해요.']
    ],
    v: [['trick', '속이다'], ['year-end bonus', '연말 성과급'], ['go silent', '조용해지다'], ['at once', '한꺼번에'], ['reset a password', '비밀번호를 초기화하다'], ['one by one', '하나하나'], ['company-wide', '전사적인'], ['take the bait', '미끼를 물다'], ['running joke', '두고두고 하는 농담'], ['suspicious', '수상한']]
  }, {
    t: '이슈', q: 'What are some challenges that the industry you work in is facing? Why are these challenges important?',
    qk: '당신이 일하는 업계가 직면한 과제는 무엇인가요? 왜 중요한가요?',
    tip: '이슈 유형. 업계 소개(의료기기 보안) → 과제 1(오래된 기기, 업데이트 어려움) → 과제 2(보안 인력 부족) → 왜 중요한지(환자 안전과 직결) → 해결 노력. 산업 비교 답변(인터넷 연결 이전·이후)과 이어져요.',
    p: [
      ['MP', "I work in cybersecurity for a medical device company, and I'd say our industry is facing two big challenges right now.", '저는 의료기기 회사에서 사이버보안을 맡고 있는데, 우리 업계는 지금 두 가지 큰 과제에 직면해 있다고 생각해요.'],
      ['Body', "The first is old equipment. Hospitals use machines for ten years or more, but software gets old much faster than that. Many machines run on systems that aren't supported anymore, and you can't just update them like a phone. A hospital can't shut down an ultrasound machine in the middle of the day.", '첫째는 오래된 장비예요. 병원은 기계를 10년 넘게 쓰는데, 소프트웨어는 그보다 훨씬 빨리 낡아요. 많은 기기가 더는 지원되지 않는 시스템으로 돌아가는데, 휴대폰처럼 그냥 업데이트할 수가 없어요. 병원이 한낮에 초음파 기기를 끌 수는 없으니까요.'],
      ['Body', "The second is people. There just aren't enough security experts, especially ones who understand both hospitals and technology. My team has had an open position for almost a year. Meanwhile, hackers are getting more organized every year.", '둘째는 사람이에요. 보안 전문가가 그냥 부족해요. 특히 병원과 기술을 둘 다 아는 사람은 더요. 우리 팀도 거의 1년째 자리가 비어 있어요. 그 사이 해커들은 해마다 더 조직적으로 변하고 있고요.'],
      ['Conclusion', "This matters because in our field, a security problem isn't just about data. It's about patient safety. So we're designing security into new machines from the start, and I spend more time training younger engineers. It's a slow fix, but it's the right one.", '이게 중요한 건 우리 분야에선 보안 문제가 단순히 데이터 문제가 아니기 때문이에요. 환자 안전 문제예요. 그래서 새 기기는 처음부터 보안을 넣어서 설계하고, 저는 젊은 엔지니어들을 가르치는 데 시간을 더 쓰고 있어요. 느린 해결책이지만 옳은 방법이에요.']
    ],
    v: [['face', '직면하다'], ['challenge', '과제, 어려움'], ['equipment', '장비'], ['run on', '~으로 작동하다'], ['support', '지원하다'], ['shut down', '끄다, 중단하다'], ['open position', '공석'], ['organized', '조직적인'], ['patient safety', '환자 안전'], ['from the start', '처음부터'], ['fix', '해결책']]
  }]
},
{
  id: 'school', group: '돌발', icon: '🏫', title: '학교·교육',
  desc: '돌발: 다녔던 학교 묘사, 학창 시절 기억에 남는 경험. 14번 "교육의 변화", 15번 "사교육 이슈"와 연결돼요.',
  items: [{
    t: '묘사', q: 'Describe the high school you went to. What was it like, and what did you do there?',
    qk: '다녔던 고등학교를 묘사해 주세요. 어떤 곳이었고, 거기서 무엇을 했나요?',
    tip: '건물 묘사는 짧게, 한국만의 학교 생활(야자·급식·교복)을 길게. "그땐 싫었지만 지금은 그리운" 감정 대조로 마무리.',
    p: [
      ['MP', "I went to an all-boys high school in Seoul, and the first thing I remember is the long hill we had to climb every morning to get there.", '저는 서울에 있는 남고를 다녔는데, 제일 먼저 떠오르는 건 매일 아침 등교하려면 올라야 했던 긴 언덕이에요.'],
      ['Body', "The building itself was old and pretty plain: four floors of gray concrete with a big dirt field in front. In winter, the classrooms were freezing, so we wore our padded jackets over our school uniforms, even though it was against the rules. Our teachers just gave up on that one.", '건물 자체는 낡고 꽤 밋밋했어요. 회색 콘크리트 4층 건물에 앞에는 큰 흙 운동장이 있었죠. 겨울엔 교실이 꽁꽁 얼어서 규칙 위반인데도 교복 위에 패딩을 입었어요. 선생님들도 그건 포기하셨어요.'],
      ['Body', "What made it really Korean was the schedule. Classes ended around four, but then we had 'night self-study' until ten, sitting in silence and solving workbooks. The only thing we looked forward to was lunch and dinner in the cafeteria, especially on fried chicken days. Everyone would literally run down the stairs when the bell rang.", '정말 한국적이었던 건 일과였어요. 수업은 4시쯤 끝났지만 그 후 밤 10시까지 "야간 자율학습"을 하면서 조용히 앉아 문제집을 풀었어요. 유일하게 기다려지던 건 급식실 점심이랑 저녁, 특히 치킨 나오는 날이었어요. 종이 울리면 다들 말 그대로 계단을 뛰어 내려갔죠.'],
      ['Conclusion', "Back then, I couldn't wait to graduate. But now, whenever I meet my high school friends, we end up talking about those nights and laughing for hours.", '그땐 빨리 졸업하고 싶어서 안달이었어요. 그런데 지금은 고등학교 친구들을 만나면 결국 그 밤들 얘기를 하면서 몇 시간씩 웃어요.']
    ],
    v: [['all-boys school', '남학교'], ['plain', '밋밋한, 수수한'], ['dirt field', '흙 운동장'], ['freezing', '꽁꽁 얼 듯 추운'], ['padded jacket', '패딩 점퍼'], ['against the rules', '규칙 위반인'], ['give up on', '~을 포기하다'], ['in silence', '조용히'], ['cafeteria', '급식실, 구내식당'], ["can't wait to", '~하고 싶어 안달이다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable teacher or experience from your school days. What happened, and why do you remember it?',
    qk: '학창 시절 기억에 남는 선생님이나 경험에 대해 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?',
    tip: '오픽 준비생에게 딱 맞는 소재: 영어 말하기를 처음 칭찬해 준 선생님. 창피함 → 칭찬(타인의 말) → 지금 시험 준비까지 연결.',
    p: [
      ['MP', "The teacher I remember most is my English teacher in my second year of high school, Ms. Park. She's actually part of the reason I'm still studying English.", '제가 제일 기억하는 선생님은 고2 때 영어 선생님인 박 선생님이에요. 사실 제가 아직도 영어 공부를 하는 이유 중 하나예요.'],
      ['Body', "Back then, English class was all about grammar and reading for the college entrance exam. Nobody actually spoke. But Ms. Park started every class with a two-minute speech, and each day a different student had to talk about anything in English. When it was my turn, I talked about my favorite movie, and I was so nervous that my voice was shaking. The whole class giggled when I said 'chicken' instead of 'kitchen.'", '그때 영어 수업은 수능용 문법과 독해가 전부였어요. 실제로 말하는 사람은 없었죠. 그런데 박 선생님은 매 수업을 2분 스피치로 시작했고, 매일 다른 학생이 아무 주제로나 영어로 말해야 했어요. 제 차례가 됐을 때 좋아하는 영화 얘기를 했는데, 너무 긴장해서 목소리가 떨렸어요. "kitchen" 대신 "chicken"이라고 했을 땐 반 전체가 킥킥거렸고요.'],
      ['Body', "I wanted to disappear. But after class, she called me over and said, 'Your grammar wasn't perfect, but you made everyone listen. That's what real speaking is.' Nobody had ever said anything like that to me about English. I went home and practiced talking to myself in the mirror that night.", '쥐구멍에 숨고 싶었어요. 그런데 수업 끝나고 선생님이 저를 불러서 "문법은 완벽하지 않았지만 모두가 귀 기울이게 만들었어. 그게 진짜 말하기야"라고 하셨어요. 영어에 대해 그런 말을 해준 사람은 처음이었어요. 그날 밤 집에 가서 거울 보며 혼잣말을 연습했어요.'],
      ['Conclusion', "So whenever I prepare for a speaking test like this one, I still think about what she said. I hope she'd be proud.", '그래서 지금 같은 말하기 시험을 준비할 때마다 아직도 그 말을 떠올려요. 선생님이 뿌듯해하셨으면 좋겠어요.']
    ],
    v: [['part of the reason', '이유 중 하나'], ['be all about', '~가 전부다'], ['college entrance exam', '대학 입시(수능)'], ['my turn', '내 차례'], ['nervous', '긴장한'], ['giggle', '킥킥거리다'], ['want to disappear', '쥐구멍에 숨고 싶다'], ['call ~ over', '~를 불러오다'], ['talk to oneself', '혼잣말하다'], ['be proud', '자랑스러워하다']]
  }, {
    t: '루틴', q: 'What was a typical day like when you were in high school? Tell me about your daily routine back then.',
    qk: '고등학교 때 평범한 하루는 어땠나요? 그때의 일과를 말해주세요.',
    tip: '루틴 유형(과거). 아침 등교 → 수업 → 야간 자율학습 → 귀가 순으로, would(I\'d wake up, we\'d eat)로 과거 습관을 표현하세요. 언덕길·야자는 기존 설정과 같아요.',
    p: [
      ['MP', "Looking back, my high school days were basically one long day that repeated itself for three years. It was exhausting, but it's also where I made my best memories.", '돌이켜 보면 고등학교 시절은 3년 동안 반복된 하나의 긴 하루 같았어요. 지치긴 했지만 최고의 추억도 거기서 만들었어요.'],
      ['Body', "I'd wake up at six thirty, eat a quick breakfast my mom made, and climb that long hill to school, usually half asleep. Classes started at eight, and we had seven periods. Between classes, there were only ten-minute breaks, so most of us just put our heads down on our desks and napped. Lunch was the highlight of the day, and we'd run to the cafeteria the second the bell rang.", '6시 반에 일어나서 엄마가 차려주신 아침을 후다닥 먹고, 보통 반쯤 잠든 채로 그 긴 언덕을 올라 학교에 갔어요. 수업은 8시에 시작했고 7교시까지 있었어요. 쉬는 시간이 10분밖에 안 돼서 대부분 책상에 엎드려 잤어요. 점심이 하루의 하이라이트라서 종이 울리자마자 급식실로 뛰어갔어요.'],
      ['Body', "After regular classes ended at four, we'd eat dinner at school and then do 'night self-study' until ten. Officially, we were supposed to study the whole time, but we'd secretly pass notes or read comic books hidden inside our textbooks. When I finally got home around eleven, I'd take a shower, check my messages, and fall asleep the moment I hit the bed.", '정규 수업이 4시에 끝나면 학교에서 저녁을 먹고 10시까지 "야간 자율학습"을 했어요. 공식적으론 내내 공부해야 했지만 몰래 쪽지를 주고받거나 교과서 안에 숨긴 만화책을 읽었어요. 11시쯤 드디어 집에 오면 샤워하고 메시지 확인하고, 침대에 눕자마자 잠들었어요.'],
      ['Conclusion', "It sounds tough, and it was. But I spent so much time with my classmates that they felt like family, and some of them are still my closest friends.", '힘들게 들리죠, 실제로 힘들었어요. 그래도 반 친구들이랑 워낙 오래 함께 있어서 가족 같았고, 그중 몇 명은 지금도 제일 친한 친구예요.']
    ],
    v: [['looking back', '돌이켜 보면'], ['repeat itself', '반복되다'], ['exhausting', '진이 빠지는'], ['half asleep', '반쯤 잠든'], ['period', '교시'], ['put one\'s head down', '엎드리다'], ['the second ~', '~하자마자'], ['be supposed to', '~하기로 되어 있다'], ['pass notes', '쪽지를 주고받다'], ['the moment I hit the bed', '침대에 눕자마자']]
  }, {
    t: '비교', q: 'How is education in your country today different from when you were a student? Compare the past and the present.',
    qk: '오늘날 당신 나라의 교육은 학생 시절과 비교해 어떻게 다른가요? 과거와 현재를 비교해 주세요.',
    tip: '비교 유형. Past(한 반 50명, 칠판·분필, 체벌, 야자) → Present(20명대, 태블릿·전자칠판, 토론·프로젝트, 학원은 여전) → 의견. 아들들 학교를 근거로 쓰면 구체적이에요.',
    p: [
      ['MP', "When I compare my school days with my sons' school life, it feels like two different worlds, although one thing hasn't changed at all.", '제 학창 시절과 아들들의 학교생활을 비교하면 다른 세상 같아요. 한 가지는 전혀 변하지 않았지만요.'],
      ['Body', "When I was in school, there were about fifty students in one class. The teacher wrote on a blackboard with chalk, and we just copied everything into our notebooks. Teachers were really strict, and some even hit students with a stick. In high school, we stayed at school studying until ten at night.", '제가 학교 다닐 땐 한 반에 50명쯤 있었어요. 선생님은 칠판에 분필로 쓰고, 우리는 그걸 공책에 그대로 받아 적었어요. 선생님들은 정말 엄했고, 몽둥이로 때리는 분들도 있었어요. 고등학교 땐 밤 10시까지 학교에 남아 공부했어요.'],
      ['Body', "My sons' classes have about twenty-five kids. They use tablets and a big digital board, and a lot of the learning is through group projects and discussions. My older son recently made a presentation about recycling with three classmates, and they even made a short video. Teachers are much friendlier, and hitting students is completely banned, of course.", '아들들 반은 25명 정도예요. 태블릿이랑 큰 전자칠판을 쓰고, 많은 수업이 모둠 프로젝트와 토론으로 이뤄져요. 큰아들은 최근에 친구 셋이랑 재활용에 대한 발표를 했는데, 짧은 영상까지 만들었어요. 선생님들은 훨씬 친근하고, 체벌은 당연히 완전히 금지됐어요.'],
      ['Conclusion', "What hasn't changed is the pressure. Kids still go to hagwons, private academies, after school, sometimes until late at night. My younger son goes to three, and even that feels like a lot. I hope that part changes by the time they're in high school.", '변하지 않은 건 압박감이에요. 아이들은 여전히 방과 후에 학원에 가고, 가끔은 밤늦게까지 있어요. 우리 작은아들은 세 군데를 다니는데, 그것도 많다고 느껴져요. 아이들이 고등학생이 될 때쯤엔 그 부분이 바뀌었으면 좋겠어요.']
    ],
    v: [['school days', '학창 시절'], ['blackboard', '칠판'], ['chalk', '분필'], ['copy', '베끼다, 옮겨 적다'], ['strict', '엄격한'], ['group project', '모둠 프로젝트'], ['discussion', '토론'], ['make a presentation', '발표하다'], ['be banned', '금지되다'], ['pressure', '압박'], ['private academy', '학원'], ['by the time', '~할 때쯤']]
  }]
},
{
  id: 'freetime', group: '돌발', icon: '⏳', title: '자유시간·여가',
  desc: '돌발: 사람들의 여가 활용과 그 변화, 최근 보낸 자유로운 하루. 서베이 여가 활동 답변을 모두 끌어와 쓸 수 있는 만능 주제예요.',
  items: [{
    t: '비교', q: 'How do people in your country spend their free time? How is it different from the past?',
    qk: '당신 나라 사람들은 자유시간을 어떻게 보내나요? 과거와 어떻게 다른가요?',
    tip: '과거(가족이 TV 앞에 모임) vs 현재(각자 OTT·원데이 클래스·자기계발). "갓생" 같은 트렌드어를 영어로 풀어 설명하면 어휘력 점수.',
    p: [
      ['MP', "Free time in Korea has changed from something people did together to something people do alone, and also from resting to self-improvement.", '한국의 여가는 함께하는 것에서 혼자 하는 것으로, 그리고 쉬는 것에서 자기계발로 바뀌었어요.'],
      ['Past', "When I was a kid, free time meant the whole family sitting in front of one TV on Sunday night, watching the same variety show and arguing over the remote. My dad's idea of a perfect weekend was a nap and a hiking trip with his coworkers.", '어릴 땐 여가라고 하면 일요일 밤에 온 가족이 TV 한 대 앞에 앉아 같은 예능을 보면서 리모컨 쟁탈전을 벌이는 거였어요. 아빠가 생각하는 완벽한 주말은 낮잠, 그리고 직장 동료들과의 등산이었죠.'],
      ['Present', "Now, everyone has their own screen, so even families at home watch different shows in different rooms. And a lot of young people try to use their free time productively. There's even a word for it in Korean, 'gat-saeng,' which means living a super disciplined life. My friends take one-day pottery classes, study for certificates, or run marathons. I mean, sometimes our free time feels busier than work.", '지금은 다들 자기 화면이 있어서 가족끼리도 각자 방에서 다른 걸 봐요. 그리고 많은 젊은 사람들이 자유시간을 생산적으로 쓰려고 해요. 한국어로 "갓생"이라는 말도 있는데, 아주 자기관리가 철저한 삶을 뜻해요. 제 친구들은 원데이 도자기 클래스를 듣거나 자격증 공부를 하거나 마라톤을 뛰어요. 그러니까, 가끔은 여가가 일보다 더 바쁘게 느껴져요.'],
      ['Conclusion', "I think it's great that people invest in themselves, but I also think we've forgotten how to just do nothing. Sometimes I miss my dad's lazy Sundays.", '사람들이 자기 자신에게 투자하는 건 좋다고 생각하지만, 그냥 아무것도 안 하는 법은 잊어버린 것 같아요. 가끔 아빠의 느긋한 일요일이 그리워요.']
    ],
    v: [['self-improvement', '자기계발'], ['variety show', '예능 프로그램'], ['argue over the remote', '리모컨을 두고 다투다'], ["one's idea of", '~가 생각하는 …'], ['productively', '생산적으로'], ['disciplined', '자기관리가 철저한'], ['certificate', '자격증'], ['invest in oneself', '자신에게 투자하다'], ['do nothing', '아무것도 안 하다'], ['lazy', '느긋한, 게으른']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you had a completely free day. What did you do, and how did you feel?',
    qk: '마지막으로 완전히 자유로운 하루를 보낸 게 언제인가요? 무엇을 했고 기분이 어땠나요?',
    tip: '최근 경험 유형. 거창한 계획 → 아무것도 안 함(반전) → 죄책감 → 의외의 만족. 친구의 반응(타인)으로 결론에 힘을 실어요.',
    p: [
      ['MP', "The last time I had a completely free day was about a month ago, on a Saturday. My wife had taken the boys to her parents' place for the weekend, and I had no plans at all, which almost never happens.", '마지막으로 완전히 자유로운 하루를 보낸 건 한 달쯤 전 토요일이었어요. 아내가 아이들을 데리고 주말 동안 처가에 가서 약속이 하나도 없었는데, 거의 없는 일이에요.'],
      ['Body', "On Friday night, I made this ambitious list: go to the gym, clean the whole apartment, read fifty pages, and try a new brunch place. But on Saturday morning, I woke up at eleven, and it was raining. So I made myself a cup of coffee and lay on the sofa, just for a minute. And then the minute became the whole afternoon. I watched four episodes of a drama and ordered tteokbokki for lunch.", '금요일 밤에 야심 찬 목록을 만들었어요. 헬스장 가기, 집 전체 청소, 책 50쪽 읽기, 새 브런치 가게 가보기. 그런데 토요일 아침 11시에 일어났더니 비가 오고 있었어요. 그래서 커피 한 잔 타서 딱 1분만 소파에 누웠는데, 그 1분이 오후 전체가 됐어요. 드라마 네 편을 보고 점심으로 떡볶이를 시켜 먹었죠.'],
      ['Body', "Around six, I started to feel guilty, like I'd wasted the whole day. I texted my friend Minji to complain about myself. But she replied, 'You've worked late every night this month. Your body is just asking for a break.' That actually changed how I felt. I stopped feeling guilty and took a long walk by the river when the rain stopped.", '6시쯤 되니까 하루를 통째로 날린 것 같아 죄책감이 들기 시작했어요. 친구 민지한테 제 자신을 한탄하는 문자를 보냈죠. 그런데 민지가 "너 이번 달 매일 야근했잖아. 몸이 좀 쉬자고 하는 거야"라고 답장했어요. 그 말에 기분이 완전히 바뀌었어요. 죄책감을 내려놓고, 비가 그치자 강가를 오래 걸었어요.'],
      ['Conclusion', "On Monday, I felt more refreshed than I had in months. So now I think doing nothing every once in a while is actually doing something.", '월요일엔 몇 달 만에 가장 개운했어요. 그래서 이제는 가끔 아무것도 안 하는 게 사실 뭔가를 하는 거라고 생각해요.']
    ],
    v: [['ambitious', '야심 찬'], ['make oneself a cup of coffee', '커피를 한 잔 타다'], ['just for a minute', '딱 잠깐만'], ['episode', '(드라마) 한 편'], ['feel guilty', '죄책감을 느끼다'], ['complain about', '~에 대해 불평하다'], ['ask for a break', '쉬자고 하다'], ['take a walk', '산책하다'], ['refreshed', '개운한, 상쾌한'], ['every once in a while', '가끔']]
  }, {
    t: '루틴', q: 'What do you usually do in your free time on weekdays after work? Tell me about your routine.',
    qk: '평일 퇴근 후 자유시간에 보통 무엇을 하나요? 일상을 말해주세요.',
    tip: '루틴 유형. 퇴근 → 저녁 → 운동 → 공부·휴식 → 금요일 예외 순서로. "first / after that / once / on Fridays" 같은 연결어로 흐름을 만드세요.',
    p: [
      ['MP', "On weekdays, I only have about three or four hours of free time after work, so I've gotten pretty good at using it well.", '평일엔 퇴근 후 자유시간이 서너 시간밖에 없어서 그 시간을 꽤 알차게 쓰게 됐어요.'],
      ['Body', "I usually get home around seven thirty. First, I change into comfy clothes, and we have dinner as a family, usually something simple, like kimchi fried rice. After that, I help the boys with their homework, and if the weather's nice, I go for a short walk along the Han River.", '보통 7시 반쯤 집에 와요. 먼저 편한 옷으로 갈아입고, 김치볶음밥 같은 간단한 걸로 가족이 다 같이 저녁을 먹어요. 그다음엔 아이들 숙제를 봐주고, 날씨가 좋으면 한강을 따라 잠깐 산책해요.'],
      ['Body', "Once the boys are in bed, I spend about thirty minutes studying English, mostly practicing speaking out loud for this test. Then I watch an episode of a drama with my wife, which is my little reward for surviving the day, or I read a few pages of a book until I get sleepy. On Fridays, though, everything changes. We eat out as a family, and after the kids are asleep, I play an online game with my college friends, and I don't think about my routine at all.", '아이들이 자고 나면 30분 정도 영어 공부를 하는데, 주로 이 시험 때문에 소리 내서 말하기 연습을 해요. 그다음엔 하루를 버틴 저한테 주는 작은 보상으로 아내랑 드라마 한 편을 보거나, 졸릴 때까지 책을 몇 쪽 읽어요. 그런데 금요일엔 모든 게 달라져요. 가족끼리 외식을 하고, 아이들이 잠들면 대학 친구들이랑 온라인 게임을 해서 루틴은 전혀 생각 안 해요.'],
      ['Conclusion', "It's a simple routine, but it helps me separate work from my personal life, and that keeps me sane.", '단순한 루틴이지만 일과 개인 생활을 분리하는 데 도움이 되고, 그게 제 정신 건강을 지켜줘요.']
    ],
    v: [['get good at', '~을 잘하게 되다'], ['change into', '~으로 갈아입다'], ['help ~ with homework', '~의 숙제를 봐주다'], ['reward', '보상'], ['go for a walk', '산책하러 가다'], ['out loud', '소리 내어'], ['get sleepy', '졸리다'], ['eat out', '외식하다'], ['separate A from B', 'A와 B를 분리하다'], ['keep someone sane', '정신 건강을 지켜주다']]
  }, {
    t: '묘사', q: 'What do you like to do most in your free time? Describe the activity and tell me why you enjoy it.',
    qk: '자유시간에 가장 좋아하는 활동은 무엇인가요? 그 활동을 묘사하고 왜 즐기는지 말해주세요.',
    tip: '묘사 유형. 활동 소개(토요일 아침 아들들 축구 경기 보기·코치 보조) → 장면 묘사(학교 운동장, 부모 응원석) → 내 역할과 에피소드 → 좋아하는 이유. 자유시간 루틴(평일 저녁)과 겹치지 않게 주말로 잡았어요.',
    p: [
      ['MP', "My favorite thing to do in my free time these days isn't really for me. It's watching my sons play soccer on Saturday mornings.", '요즘 자유시간에 제일 좋아하는 건 사실 저를 위한 게 아니에요. 토요일 아침에 아들들 축구 경기를 보는 거예요.'],
      ['Body', "They both play on a kids' soccer team in our neighborhood. The games are at an elementary school field, a dusty dirt field with old goals and a little stand on one side. Around nine, parents show up with coffee and folding chairs, and it gets surprisingly loud. Some dads take it way too seriously and yell at the referee, who is basically a college student.", '둘 다 동네 유소년 축구팀에서 뛰어요. 경기는 초등학교 운동장에서 하는데, 낡은 골대에 한쪽엔 작은 관중석이 있는 흙먼지 날리는 운동장이에요. 9시쯤 되면 부모들이 커피랑 접이식 의자를 들고 나타나는데 생각보다 엄청 시끄러워져요. 어떤 아빠들은 너무 진지해서 사실상 대학생인 심판한테 소리를 질러요.'],
      ['Body', "A few months ago, the coach asked if I could help, so now I set up the cones and hand out water. My younger son is a goalkeeper, and he's fearless. My older son plays defense and never stops talking to his teammates. Watching them, I see sides of them that I never see at home.", '몇 달 전에 코치님이 도와줄 수 있냐고 물어서, 이제는 콘을 놓고 물을 나눠줘요. 작은아들은 골키퍼인데 겁이 없어요. 큰아들은 수비를 보는데 팀원들한테 쉬지 않고 말을 걸어요. 아이들을 보면 집에선 못 보는 모습들이 보여요.'],
      ['Conclusion', "It's only two hours a week, but it's the part of the weekend I look forward to the most. They're growing up fast, and I don't want to miss it.", '일주일에 두 시간뿐이지만 주말 중 제일 기다려지는 시간이에요. 아이들이 빨리 크니까 그걸 놓치고 싶지 않아요.']
    ],
    v: [['dusty', '먼지투성이의'], ['stand', '관중석, 스탠드'], ['folding chair', '접이식 의자'], ['take ~ seriously', '~을 진지하게 여기다'], ['yell at', '~에게 소리 지르다'], ['referee', '심판'], ['hand out', '나눠주다'], ['fearless', '겁 없는'], ['play defense', '수비를 보다'], ['teammate', '팀원'], ['grow up', '자라다']]
  }]
},
{
  id: 'car', group: '돌발', icon: '🚙', title: '자동차·운전',
  desc: '돌발: 운전 습관·내 차, 자동차의 변화(전기차·자율주행). 교통 돌발, 렌터카 롤플레이와 소재를 공유해요.',
  items: [{
    t: '묘사', q: 'Do you drive? Tell me about your car or the way you usually get around.',
    qk: '운전을 하나요? 당신의 차나 평소 이동 방법에 대해 말해주세요.',
    tip: '차가 없으면 "없는 이유"로 묘사하면 돼요. 서울의 주차·교통 현실 vs 가끔 빌리는 아빠 차, 아빠의 잔소리(타인)로 생동감.',
    p: [
      ['MP', "I have a driver's license, but I actually don't own a car. Living in Seoul, I just don't need one most of the time.", '운전면허는 있지만 사실 차는 없어요. 서울에 살다 보니 대부분은 필요가 없어요.'],
      ['Body', "The subway takes me pretty much everywhere, and it's way faster than driving during rush hour. Plus, parking in Seoul is a nightmare. My apartment building only has enough spaces for about half the residents, and in the city center, parking can cost more than lunch. When I did the math, owning a car would cost me hundreds of dollars a month for something I'd use on weekends.", '지하철이 거의 어디든 데려다주고, 출퇴근 시간엔 운전보다 훨씬 빨라요. 게다가 서울에서 주차는 악몽이에요. 저희 아파트는 주차 공간이 입주민 절반 정도밖에 안 되고, 도심에선 주차비가 점심값보다 비쌀 때도 있어요. 계산해 보니 주말에만 쓸 걸 위해 차 유지에 매달 수십만 원이 들겠더라고요.'],
      ['Body', "When I do need a car, like when I take my parents somewhere or go camping, I borrow my dad's car. It's a ten-year-old gray sedan that he takes better care of than himself. Every time I return it, he walks around it slowly, checking for scratches, like a detective. If there's even a little dust on the dashboard, I hear about it.", '정말 차가 필요할 땐, 부모님을 모시고 어디 가거나 캠핑 갈 때처럼요, 아빠 차를 빌려요. 아빠가 자기 몸보다 더 아끼는 10년 된 회색 세단이에요. 돌려드릴 때마다 아빠는 탐정처럼 천천히 차 주위를 돌며 흠집을 확인하세요. 대시보드에 먼지라도 조금 있으면 한 소리 들어요.'],
      ['Conclusion', "So for now, I'm happy without a car. Maybe if I move out of the city someday, I'll get an electric one, and my dad can inspect that too.", '그래서 지금은 차 없이도 만족해요. 언젠가 도시를 떠나면 전기차를 살 것 같은데, 그것도 아빠가 검사하시겠죠.']
    ],
    v: [['own a car', '차를 소유하다'], ['take me (pretty much) everywhere', '(거의) 어디든 데려다주다'], ['rush hour', '출퇴근 혼잡 시간'], ['a nightmare', '악몽'], ['do the math', '계산해 보다'], ['take care of', '~을 아끼다, 관리하다'], ['scratch', '흠집'], ['detective', '탐정'], ['hear about it', '한 소리 듣다'], ['inspect', '검사하다']]
  }, {
    t: '비교', q: 'How have cars changed compared to the past? Talk about the differences between cars in the past and cars today.',
    qk: '자동차는 과거와 비교해 어떻게 변했나요? 예전 차와 요즘 차의 차이를 말해주세요.',
    tip: '과거(수동 기어·종이 지도) vs 현재(전기차·자동 주차·내비). 아빠가 새 기능을 못 믿는 반응(타인)으로 세대 대조까지.',
    p: [
      ['MP', "Cars have changed so much that my dad's first car and the cars today feel like completely different machines.", '자동차가 너무 많이 변해서 아빠의 첫 차와 요즘 차는 완전히 다른 기계처럼 느껴져요.'],
      ['Past', "My dad's first car, back in the nineties, had a manual transmission, no air bags, and you had to roll down the windows with a handle. There was no navigation either, so my mom sat in the passenger seat with a huge paper map, and they argued about directions on every family trip. I remember being carsick in the back seat while they fought about which exit to take.", '90년대 아빠의 첫 차는 수동 기어에 에어백도 없었고, 창문은 손잡이를 돌려서 내려야 했어요. 내비게이션도 없어서 엄마가 조수석에서 커다란 종이 지도를 들고 계셨고, 가족 여행 때마다 길 때문에 다투셨어요. 두 분이 어느 출구로 나갈지 싸우는 동안 뒷자리에서 멀미하던 기억이 나요.'],
      ['Present', "Today, cars are basically computers on wheels. A lot of new cars are electric, so they're super quiet. They can keep their lane on the highway, brake by themselves, and even park themselves. When my cousin showed my dad the automatic parking feature, my dad refused to let go of the steering wheel. He just didn't trust it.", '요즘 차는 사실상 바퀴 달린 컴퓨터예요. 신차 중엔 전기차가 많아서 정말 조용해요. 고속도로에서 차선을 유지하고, 스스로 브레이크를 밟고, 주차까지 알아서 해요. 사촌이 아빠한테 자동 주차 기능을 보여줬을 때 아빠는 끝까지 핸들을 안 놓으셨어요. 그냥 못 믿으시더라고요.'],
      ['Conclusion', "Cars are much safer and more convenient now. But I kind of miss those noisy family trips with the paper map.", '지금 차는 훨씬 안전하고 편리해요. 그래도 종이 지도 들고 시끌벅적했던 가족 여행이 좀 그리워요.']
    ],
    v: [['manual transmission', '수동 변속기'], ['roll down the window', '창문을 내리다'], ['passenger seat', '조수석'], ['directions', '길 안내'], ['carsick', '차멀미하는'], ['computers on wheels', '바퀴 달린 컴퓨터'], ["keep one's lane", '차선을 유지하다'], ['by themselves', '스스로'], ['let go of', '~을 놓다'], ['steering wheel', '핸들']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had while driving or riding in a car. What happened?',
    qk: '운전하거나 차를 타다가 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '문제 경험. 아빠 차를 빌림(기존 설정) → 주차장 기둥에 긁힘(사건·당황) → 몰래 수리 계획(감정) → 아빠가 단번에 알아챔(반전·웃음).',
    p: [
      ['MP', "My most memorable driving experience was when I scratched my dad's car and tried to hide it from him. Spoiler: it didn't work.", '제일 기억에 남는 운전 경험은 아빠 차를 긁고 아빠한테 숨기려고 했던 일이에요. 스포하자면, 실패했어요.'],
      ['Body', "Last spring, I borrowed his car to go camping with friends. On the way back, I stopped at a big shopping mall, and the underground parking lot was super narrow and full of pillars. While I was backing into a spot, I heard a horrible scraping sound. When I got out, there was a long white scratch on the back bumper.", '작년 봄에 친구들이랑 캠핑 가려고 아빠 차를 빌렸어요. 돌아오는 길에 큰 쇼핑몰에 들렀는데, 지하 주차장이 엄청 좁고 기둥이 가득했어요. 후진 주차를 하는데 끔찍하게 긁히는 소리가 났어요. 내려서 보니 뒤 범퍼에 긴 하얀 자국이 나 있었어요.'],
      ['Body', "I knew my dad loved that car more than anything, so I panicked. I found a repair shop that could fix it the next morning, and I told my dad I needed the car for one more day. It cost me almost three hundred dollars, but it looked perfect. I returned it with a full tank of gas, feeling very proud of myself.", '아빠가 그 차를 무엇보다 아끼는 걸 알아서 당황했어요. 다음 날 아침에 고칠 수 있는 정비소를 찾았고, 아빠한텐 차가 하루 더 필요하다고 했어요. 거의 40만 원 들었지만 완벽해 보였어요. 기름을 가득 채워서 아주 뿌듯한 마음으로 돌려드렸어요.'],
      ['Conclusion', "But my dad walked around the car once, touched the bumper, and said, 'This paint is newer than the rest.' I had to confess everything. He laughed and said next time, just tell him, because the lying cost me more than the scratch.", '그런데 아빠가 차를 한 바퀴 돌더니 범퍼를 만져보고는 "여기 페인트가 다른 데보다 새거네"라고 하셨어요. 전부 털어놔야 했죠. 아빠는 웃으시면서 다음엔 그냥 말하라고, 거짓말이 긁힌 것보다 더 비쌌다고 하셨어요.']
    ],
    v: [['scratch', '긁다, 긁힌 자국'], ['spoiler', '스포(결말 미리 말하기)'], ['underground parking lot', '지하 주차장'], ['pillar', '기둥'], ['back into a spot', '후진 주차하다'], ['scraping sound', '긁히는 소리'], ['repair shop', '정비소'], ['a full tank of gas', '기름을 가득 채운 상태'], ['walk around', '~의 주변을 돌다'], ['confess', '털어놓다, 자백하다']]
  }, {
    t: '루틴', q: 'When you need to drive, what do you usually do? Tell me about your routine before, during, and after driving.',
    qk: '운전해야 할 때 보통 무엇을 하나요? 운전 전, 운전 중, 운전 후의 루틴을 말해주세요.',
    tip: '루틴 유형. 차가 없어서 아빠 차를 빌리는 설정 → 전(미리 전화, 사진으로 차 상태 기록) → 중(내비, 아이들 간식·음악 규칙) → 후(기름 가득, 세차). 긁힌 차를 숨기려다 들킨 과거경험 이후 생긴 습관이 포인트예요.',
    p: [
      ['MP', "I don't own a car, so whenever I need to drive, I borrow my dad's, and I have a very careful routine for it.", '저는 차가 없어서 운전해야 할 때마다 아빠 차를 빌리는데, 그걸 위한 아주 꼼꼼한 루틴이 있어요.'],
      ['Body', "First, I call my dad at least a few days ahead, because he likes to plan. When I pick up the car, I walk around it and take pictures of every side. That's a habit I started after I scratched it last spring. This way, there's proof of any marks that were already there.", '먼저 아빠가 계획 세우는 걸 좋아하셔서 최소 며칠 전엔 전화를 드려요. 차를 가지러 가면 한 바퀴 돌면서 사방을 사진으로 찍어요. 지난봄에 차를 긁은 뒤로 생긴 습관이에요. 이렇게 하면 원래 있던 흠집의 증거가 남거든요.'],
      ['Body', "While I'm driving, I always use a navigation app, even for places I know, because Seoul traffic changes so fast. The boys sit in the back with snacks, and we have a music rule. Each person gets to choose one song, in turns. It stops most of the fighting.", '운전 중엔 아는 길이라도 항상 내비 앱을 써요. 서울은 교통 상황이 워낙 빨리 바뀌니까요. 아이들은 간식을 들고 뒤에 앉고, 우리는 음악 규칙이 있어요. 한 사람씩 돌아가며 한 곡씩 고르는 거예요. 그러면 싸움이 거의 사라져요.'],
      ['Conclusion', "Before I return the car, I fill up the tank and take it through a car wash. My dad says the car comes back cleaner than when it left, so he never says no. That's a pretty good deal, if you ask me.", '차를 돌려드리기 전엔 기름을 가득 채우고 세차장에 들러요. 아빠는 차가 나갈 때보다 더 깨끗하게 돌아온다며 절대 거절을 안 하세요. 제 생각엔 꽤 괜찮은 거래예요.']
    ],
    v: [['own', '소유하다'], ['ahead', '미리'], ['pick up', '가지러 가다, 찾아오다'], ['scratch', '긁다'], ['proof', '증거'], ['mark', '흠집, 자국'], ['navigation app', '내비게이션 앱'], ['in turns', '차례로'], ['fill up the tank', '기름을 가득 채우다'], ['car wash', '세차장'], ['say no', '거절하다'], ['deal', '거래']]
  }]
},
{
  id: 'town', group: '돌발', icon: '🏙️', title: '동네',
  desc: '돌발: 사는 동네 묘사, 동네의 변화. 이웃·거주지 답변과 이어서 쓰면 일관된 캐릭터가 돼요.',
  items: [{
    t: '묘사', q: 'Describe the neighborhood you live in. What is it like, and what can you find there?',
    qk: '당신이 사는 동네를 묘사해 주세요. 어떤 곳이고 무엇이 있나요?',
    tip: '위치 → 대표 장소(강변·시장) → 장단점 대조. "조용하지만 지루하지 않은" 같은 대조 문장으로 MP를 잡으면 깔끔해요.',
    p: [
      ['MP', "I live in a quiet residential neighborhood in Gangdong, in the east of Seoul, about ten minutes' walk from the Han River. It's calm, but it's definitely not boring.", '저는 서울 동쪽 강동구의 조용한 주택가에 사는데, 한강까지 걸어서 10분 정도예요. 조용하지만 절대 지루하진 않아요.'],
      ['Body', "Most of the buildings are apartment complexes, with small parks and playgrounds in between. The best part is the riverside park. In the evenings, it's full of people jogging, riding bikes, and having fried chicken picnics on the grass. That's where I go to clear my head after work.", '건물은 대부분 아파트 단지고, 그 사이사이에 작은 공원과 놀이터가 있어요. 제일 좋은 건 한강공원이에요. 저녁이면 조깅하는 사람, 자전거 타는 사람, 잔디밭에서 치킨 먹으며 소풍하는 사람들로 가득해요. 퇴근 후 머리 식히러 가는 곳이에요.'],
      ['Body', "There's also an old traditional market near the subway station. It's a little messy and loud, but the food is amazing, and the lady at the dumpling stand always gives me an extra dumpling because she says I look too skinny. On the other hand, the area doesn't have many trendy restaurants, so when friends visit, we usually go somewhere else.", '지하철역 근처엔 오래된 전통시장도 있어요. 좀 어수선하고 시끄럽지만 음식이 끝내주고, 만두 가게 아주머니는 제가 너무 말라 보인다며 항상 만두 하나를 더 주세요. 반면에 동네에 트렌디한 식당은 별로 없어서, 친구들이 오면 보통 다른 데로 가요.'],
      ['Conclusion', "So it's not the fanciest neighborhood, but it feels like home. I can't imagine living anywhere else right now.", '그래서 가장 화려한 동네는 아니지만 집 같은 곳이에요. 지금은 다른 곳에 사는 걸 상상할 수 없어요.']
    ],
    v: [['residential neighborhood', '주택가'], ["ten minutes' walk", '걸어서 10분'], ['apartment complex', '아파트 단지'], ['in between', '사이사이에'], ['riverside park', '강변 공원'], ['clear my head', '머리를 식히다'], ['messy', '어수선한'], ['stand', '노점, 가판대'], ['skinny', '마른'], ['feel like home', '집처럼 편하다']]
  }, {
    t: '비교', q: 'How has your neighborhood changed since you first moved there? What are the differences?',
    qk: '처음 이사 왔을 때와 비교해 동네가 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: '좋아진 점(새 지하철역) vs 아쉬운 점(단골 가게가 프랜차이즈로). 오래된 가게 사장님의 말(타인의 감정)로 대조를 선명하게.',
    p: [
      ['MP', "My neighborhood has changed a lot in the three years I've lived there. Some changes made life easier, but some made me a little sad.", '제가 산 3년 동안 동네가 많이 변했어요. 생활이 편해진 것도 있지만 조금 슬퍼진 것도 있어요.'],
      ['Past', "When I first moved in, the nearest subway station was a twenty-minute bus ride away, so my commute was really long. The streets were full of small family-run shops: a tiny bookstore, an old barbershop, and a bakery where the owner knew everyone's name.", '처음 이사 왔을 땐 가장 가까운 지하철역이 버스로 20분 거리라 출퇴근이 정말 길었어요. 거리엔 작은 가족 가게들이 가득했죠. 아주 작은 서점, 오래된 이발소, 그리고 사장님이 모든 사람 이름을 아는 빵집이요.'],
      ['Present', "Then, about two years ago, a new subway line opened right in our neighborhood. My commute got twenty minutes shorter, and apartment prices went way up. But rent for shops went up too, and the little bakery couldn't afford it anymore. On its last day, the owner gave out free bread and told me, 'I watched this street grow up.' Now it's a franchise coffee shop that looks exactly like every other one.", '그러다 2년쯤 전에 새 지하철 노선이 바로 우리 동네에 개통했어요. 출퇴근이 20분 줄었고 아파트값도 확 올랐죠. 그런데 상가 임대료도 올라서 그 작은 빵집은 더 이상 버틸 수 없었어요. 마지막 날 사장님은 빵을 무료로 나눠주시면서 "이 거리가 크는 걸 다 봤는데"라고 하셨어요. 지금 거기는 다른 데랑 똑같이 생긴 프랜차이즈 커피숍이에요.'],
      ['Conclusion', "So the neighborhood is more convenient now, but it's lost a bit of its character. I try to shop at the few local stores that are left.", '그래서 동네는 더 편리해졌지만 특유의 개성을 조금 잃었어요. 저는 남아 있는 몇 안 되는 동네 가게를 이용하려고 해요.']
    ],
    v: [['a twenty-minute bus ride away', '버스로 20분 거리'], ['family-run', '가족이 운영하는'], ['barbershop', '이발소'], ['open', '개통하다, 문을 열다'], ['go way up', '확 오르다'], ['rent', '임대료, 월세'], ["can't afford", '감당할 수 없다'], ['give out', '나눠주다'], ['franchise', '프랜차이즈'], ['lose (a bit of) its character', '(조금) 특색을 잃다']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable experience you had in your neighborhood. What happened?',
    qk: '동네에서 있었던 기억에 남는 경험을 말해주세요. 무슨 일이 있었나요?',
    tip: '과거경험 유형. 한강공원 산책(동네 묘사와 연결) → 길 잃은 아이 발견(사건) → 찾아주는 과정(긴장) → 엄마와의 재회(감동 결말).',
    p: [
      ['MP', "The most memorable thing that's happened in my neighborhood was the evening I helped a lost little boy find his mom at the riverside park.", '동네에서 있었던 가장 기억에 남는 일은 한강공원에서 길 잃은 남자아이가 엄마를 찾도록 도와준 저녁이에요.'],
      ['Body', "It was a Saturday last summer, and the park was packed with families having picnics. I was walking by the convenience store when I saw a boy, maybe five years old, standing alone and crying so hard he could barely breathe. Everyone was walking past him, probably thinking his parents were nearby. So I knelt down and asked him where his mom was.", '작년 여름 토요일이었는데, 공원은 소풍 나온 가족들로 꽉 차 있었어요. 편의점 옆을 지나가는데 다섯 살쯤 된 남자아이가 혼자 서서 숨도 못 쉴 정도로 울고 있었어요. 다들 부모가 근처에 있겠거니 하고 그냥 지나쳤어요. 그래서 무릎을 꿇고 엄마가 어디 있냐고 물어봤어요.'],
      ['Body', "He only knew that his mom had a 'blue mat' and that he'd gone to look at the bikes. There were probably fifty blue mats in that park. I bought him a popsicle to calm him down, and we walked along the grass together, shouting 'Mom!' After about twenty minutes, a woman came running toward us, completely pale. She hugged him so tight that he dropped his popsicle.", '아이가 아는 건 엄마가 "파란 돗자리"를 폈다는 것과 자기가 자전거를 보러 갔었다는 것뿐이었어요. 그 공원엔 파란 돗자리가 아마 쉰 개는 있었을 거예요. 진정시키려고 아이스크림을 하나 사주고, 같이 잔디밭을 따라 걸으며 "엄마!"라고 외쳤어요. 20분쯤 지나자 한 여자분이 얼굴이 하얗게 질려서 우리 쪽으로 달려오셨어요. 아이를 너무 꽉 안아서 아이가 아이스크림을 떨어뜨렸어요.'],
      ['Conclusion', "She thanked me about ten times. Now, whenever I see a kid alone in the park, I always stop and check. It really made me feel like part of the neighborhood.", '그분이 열 번쯤 고맙다고 하셨어요. 지금은 공원에서 혼자 있는 아이를 보면 항상 멈춰서 확인해요. 그 일로 정말 동네의 일원이 된 느낌을 받았어요.']
    ],
    v: [['riverside park', '강변 공원'], ['be packed with', '~로 꽉 차다'], ['barely breathe', '숨도 제대로 못 쉬다'], ['walk past', '지나쳐 가다'], ['kneel down', '무릎을 꿇다'], ['mat', '돗자리'], ['popsicle', '막대 아이스크림'], ['calm ~ down', '~을 진정시키다'], ['pale', '창백한'], ['part of the neighborhood', '동네의 일원']]
  }, {
    t: '루틴', q: 'What do you usually do in your neighborhood on weekends? Tell me about the places you go and what you do there.',
    qk: '주말에 동네에서 보통 무엇을 하나요? 가는 곳과 하는 일을 말해주세요.',
    tip: '루틴 유형. 토요일 아침(축구·빵집) → 오후(도서관·한강공원) → 일요일(시장, 단골 가게 사람들). 동네 장소를 시간순으로 엮으면 동네 묘사 답변까지 함께 복습돼요.',
    p: [
      ['MP', "On weekends, I barely leave my neighborhood, because almost everything my family needs is within walking distance.", '주말엔 동네를 거의 벗어나지 않아요. 우리 가족에게 필요한 게 거의 다 걸어갈 수 있는 거리에 있거든요.'],
      ['Body', "Saturday starts at the bakery on the corner. It opens at seven, and if you go early, the salt bread is still warm. I pick up a bag for breakfast on my way back from my morning bike ride, while the boys get ready for soccer. After their game, we usually have lunch at a small noodle place, where the owner already knows our order.", '토요일은 모퉁이 빵집에서 시작해요. 7시에 문을 여는데, 일찍 가면 소금빵이 아직 따뜻해요. 아침 자전거를 타고 돌아오는 길에, 아이들이 축구 갈 준비를 하는 동안 아침거리로 한 봉지 사요. 경기가 끝나면 보통 작은 국숫집에서 점심을 먹는데, 사장님이 이미 우리 주문을 알고 계세요.'],
      ['Body', "In the afternoon, we either go to the library or walk down to the Han River park, depending on the weather. On Sunday evenings, Seoyun and I go to the traditional market near the station for vegetables and side dishes. The lady at the side dish stall always gives the boys an extra piece of fried fish cake.", '오후엔 날씨에 따라 도서관에 가거나 한강공원까지 걸어 내려가요. 일요일 저녁엔 서윤이랑 역 근처 전통시장에 채소랑 반찬을 사러 가요. 반찬 가게 아주머니는 늘 아이들한테 어묵튀김을 하나씩 더 주세요.'],
      ['Conclusion', "It's not exciting, but I love that people in my neighborhood know my name and my kids. After three years, it really feels like home.", '흥미진진하진 않지만, 동네 사람들이 제 이름과 아이들을 알아봐 주는 게 정말 좋아요. 3년이 지나니 진짜 우리 동네 같아요.']
    ],
    v: [['within walking distance', '걸어갈 수 있는 거리에'], ['on the corner', '모퉁이에'], ['salt bread', '소금빵'], ['get ready for', '~할 준비를 하다'], ['owner', '사장, 주인'], ['either A or B', 'A 아니면 B'], ['depending on', '~에 따라'], ['traditional market', '전통시장'], ['side dish', '반찬'], ['stall', '가판, 노점'], ['feel like home', '내 집처럼 편하다']]
  }]
},
{
  id: 'delivery', group: '돌발', icon: '📦', title: '택배·우체국',
  desc: '돌발: 택배를 보내고 받는 방법, 배송 문제 경험. 한국의 새벽배송·택배 문화가 외국인에게 신선한 소재예요.',
  items: [{
    t: '루틴', q: 'How do you usually send and receive packages? Tell me about the process in detail.',
    qk: '보통 택배를 어떻게 보내고 받나요? 과정을 자세히 말해주세요.',
    tip: '받기(새벽배송·문 앞) vs 보내기(편의점 택배·우체국) 대조. 엄마가 챙겨 주는 반찬 상자 같은 가족 디테일이 따뜻함을 더해요.',
    p: [
      ['MP', "I receive packages almost every day, but I only send them a few times a year, so the two experiences are really different.", '택배는 거의 매일 받지만 보내는 건 1년에 몇 번뿐이라 둘은 정말 다른 경험이에요.'],
      ['Body', "Receiving is super easy in Korea. I order things on a shopping app before midnight, and they're sitting in front of my door by seven the next morning. I get a text with a photo of the package at my door. The delivery person never rings the bell, especially that early; they just leave it there. Sometimes I order something at night, half asleep, and get surprised in the morning.", '한국에선 받는 건 정말 쉬워요. 자정 전에 쇼핑 앱으로 주문하면 다음 날 아침 7시까지 문 앞에 와 있어요. 문 앞에 놓인 택배 사진이 문자로 와요. 이른 시간이라 기사님은 벨도 안 누르고 그냥 두고 가세요. 가끔은 밤에 비몽사몽 주문하고 아침에 깜짝 놀라기도 해요.'],
      ['Body', "Sending is more work. When I send something small, like a gift for a friend, I just drop it off at a convenience store, where you can print a label and pay right at the counter. But for my wife's aunt in Canada, I go to the post office, because it's more reliable. My mom, on the other hand, doesn't trust delivery at all. Every time I visit, she hands me a box of homemade side dishes, wrapped in about five layers of plastic so the kimchi doesn't leak.", '보내는 건 좀 더 일이에요. 친구 선물처럼 작은 걸 보낼 땐 편의점에 맡기는데, 거기서 바로 송장을 출력하고 계산대에서 결제할 수 있어요. 그런데 캐나다에 계신 아내 이모님께 보낼 땐 더 믿을 만해서 우체국에 가요. 반면 엄마는 택배를 아예 안 믿으세요. 제가 갈 때마다 직접 만든 반찬을 한 상자 들려 보내시는데, 김치가 안 새도록 비닐로 다섯 겹쯤 싸 주세요.'],
      ['Conclusion', "So I'm on the receiving end most of the time, and hands down, my mom's boxes are the best deliveries I get.", '그래서 저는 대부분 받는 쪽인데, 두말할 것 없이 엄마 택배가 제가 받는 최고의 배송이에요.']
    ],
    v: [['package', '택배, 소포'], ['be sitting in front of my door', '문 앞에 놓여 있다'], ['ring the bell', '벨을 누르다'], ['half asleep', '비몽사몽으로'], ['drop off', '맡기다, 갖다 놓다'], ['print a label', '송장을 출력하다'], ['reliable', '믿을 만한'], ['on the other hand', '반면에'], ['side dishes', '반찬'], ['on the receiving end', '받는 쪽인']]
  }, {
    t: '과거경험', q: 'Have you ever had a problem with a delivery? Tell me what happened and how you solved it.',
    qk: '배송에 문제가 생긴 적이 있나요? 무슨 일이 있었고 어떻게 해결했나요?',
    tip: '문제 경험 유형. 사라진 택배(사실) → 추리(감정의 오르내림) → 기사님이 호수를 착각한 배송 실수라는 반전 → 이웃과 친해진 결말.',
    p: [
      ['MP', "Yes. Last fall, a birthday gift I'd ordered for my mom disappeared, and it turned into a little mystery in my building.", '네. 작년 가을에 엄마 생신 선물로 주문한 게 사라졌는데, 우리 건물에서 작은 미스터리가 됐어요.'],
      ['Body', "The app said it had been delivered, and there was even a photo of it in front of a door. But it wasn't my door. I checked the hallway, the lobby, and even the trash room. Nothing. My mom's birthday was in two days, so I was really stressed. I called the delivery company, and they said they'd check, but nobody called back.", '앱에는 배송 완료라고 나오고 문 앞에 놓인 사진까지 있었어요. 그런데 그게 저희 집 문이 아니었어요. 복도, 로비, 심지어 분리수거장까지 찾아봤는데 없었어요. 엄마 생신이 이틀 남아서 정말 스트레스받았죠. 택배사에 전화했더니 확인해 보겠다고 했는데 아무도 다시 연락이 없었어요.'],
      ['Body', "So I played detective. I looked at the photo closely and noticed a small sticker on the door, a cartoon cat. I walked up and down every floor and finally found that door, on the ninth floor instead of the twelfth. When I knocked, a guy about my age opened it, holding my package. It turned out the driver had just left it at the wrong unit, 903 instead of 1203. He was probably in a rush and misread the number. The guy had been trying to figure out why he received a lady's scarf.", '그래서 탐정 놀이를 했어요. 사진을 자세히 보다가 문에 붙은 작은 고양이 캐릭터 스티커를 발견했어요. 층마다 오르내리다가 12층이 아니라 9층에서 드디어 그 문을 찾았어요. 노크하니까 제 또래 남자가 제 택배를 들고 문을 열었어요. 알고 보니 기사님이 1203호가 아니라 903호에 잘못 두고 간 거였어요. 아마 바빠서 호수를 잘못 보신 것 같아요. 그 사람은 왜 자기한테 여성용 스카프가 왔는지 고민하고 있었대요.'],
      ['Conclusion', "We both cracked up. We swapped numbers, and now we text each other whenever a package ends up at the wrong door, which happens about once a month.", '둘 다 빵 터졌어요. 그때 번호를 주고받아서, 지금은 택배가 잘못 가면 서로 문자해요. 한 달에 한 번쯤은 그래요.']
    ],
    v: [['disappear', '사라지다'], ['turn into', '~이 되다'], ['hallway', '복도'], ['call back', '다시 전화하다'], ['play detective', '탐정 놀이를 하다'], ['look at ~ closely', '자세히 보다'], ['walk up and down', '오르내리다'], ['it turned out', '알고 보니'], ['leave ~ at the wrong unit', '~을 다른 호수에 두고 가다'], ['misread', '잘못 읽다'], ['swap numbers', '번호를 주고받다'], ['figure out', '알아내다']]
  }, {
    t: '비교', q: 'How have delivery services changed compared to the past? What are the biggest differences?',
    qk: '택배·배송 서비스는 과거와 비교해 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: '비교 유형. Past(며칠 걸림, 집에 있어야 함, 우체국 방문) → Present(새벽배송·실시간 추적·문 앞 배송) → 그림자(과대 포장·기사님 노동)로 의견 마무리.',
    p: [
      ['MP', "Delivery in Korea has become so fast that sometimes my package arrives before I even remember ordering it.", '한국의 배송은 너무 빨라져서 가끔은 주문한 걸 기억하기도 전에 택배가 와요.'],
      ['Past', "When I was a kid, getting a package was a big event. It usually took three or four days, and someone had to be home to sign for it. If nobody was there, the driver left a slip on the door, and my mom had to go to the post office to pick it up. Most people didn't buy much online anyway, because they didn't trust it.", '제가 어렸을 땐 택배 받는 게 큰 이벤트였어요. 보통 3~4일 걸렸고, 누군가 집에 있어서 서명을 해야 했어요. 아무도 없으면 기사님이 문에 쪽지를 붙이고 가서 엄마가 우체국까지 찾으러 가셔야 했어요. 어차피 대부분 사람들은 온라인을 못 믿어서 별로 사지도 않았어요.'],
      ['Present', "Now, if I order groceries before midnight, they're at my door by seven the next morning. It's called dawn delivery. I can track my package in real time, and I get a photo when it's dropped off. I don't even have to be home. On the other hand, there's way too much packaging. I once got a single lip balm in a box big enough for a pair of shoes. And I've read news about delivery drivers working crazy hours.", '지금은 자정 전에 장을 보면 다음 날 아침 7시까지 문 앞에 와 있어요. 새벽배송이라고 해요. 택배를 실시간으로 추적할 수 있고, 배송되면 사진도 와요. 집에 있을 필요도 없어요. 반면에 포장이 너무 과해요. 한번은 립밤 하나가 신발 한 켤레 들어갈 만한 상자에 왔어요. 그리고 택배 기사님들이 말도 안 되게 오래 일한다는 뉴스도 봤어요.'],
      ['Conclusion', "So I love how convenient it is, but I try not to order things I don't really need right away. A one-day wait won't kill me.", '그래서 편리함은 정말 좋지만, 당장 필요하지 않은 건 주문하지 않으려고 해요. 하루 기다린다고 큰일 나지 않으니까요.']
    ],
    v: [['package', '택배, 소포'], ['sign for', '서명하고 받다'], ['slip', '(부재) 쪽지'], ['pick up', '찾아오다'], ['groceries', '식료품'], ['dawn delivery', '새벽배송'], ['track', '추적하다'], ['in real time', '실시간으로'], ['drop off', '내려놓다, 배달하다'], ["won't kill me", '큰일 나지 않는다']]
  }, {
    t: '묘사', q: 'Describe the post office near your home. Where is it, what does it look like, and what can you do there?',
    qk: '집 근처 우체국을 묘사해 주세요. 어디에 있고, 어떻게 생겼고, 거기서 무엇을 할 수 있나요?',
    tip: '묘사 유형. 위치(역 근처 상가 1층) → 내부(번호표, 창구, 포장 테이블, 무료 상자·테이프) → 할 수 있는 일(택배·국제우편·은행 업무) → 내가 가는 때(명절 선물, 출장지 동료에게 보낼 물건). 루틴 답변의 보내기 과정과 이어져요.',
    p: [
      ['MP', "The post office I go to is about a ten-minute walk from my apartment, on the first floor of a building right next to the subway station.", '제가 가는 우체국은 집에서 걸어서 10분쯤 거리, 지하철역 바로 옆 건물 1층에 있어요.'],
      ['Body', "It's small but very organized. When you walk in, there's a ticket machine, and you choose between mail and banking, because Korean post offices also work like a bank. There are four or five counters along the back wall. On the right side, there's a long table where you can pack your things, with free tape, scissors, and pens. You can also buy boxes in different sizes for just a few hundred won.", '작지만 아주 정돈돼 있어요. 들어가면 번호표 기계가 있는데 우편이랑 금융 중에 골라요. 한국 우체국은 은행 역할도 하거든요. 안쪽 벽을 따라 창구가 네다섯 개 있어요. 오른쪽엔 물건을 포장할 수 있는 긴 테이블이 있고, 테이프, 가위, 펜이 무료로 있어요. 여러 크기의 상자도 몇백 원이면 살 수 있어요.'],
      ['Body', "Besides sending packages, you can send letters overseas, pay bills, and even buy local specialty foods, like apples or rice, during holidays. The staff are always busy, but they're patient, especially with older people.", '택배 보내기 말고도 해외로 편지를 보내고, 공과금을 내고, 명절엔 사과나 쌀 같은 지역 특산물까지 살 수 있어요. 직원분들은 늘 바쁘지만 특히 어르신들한테 참을성 있게 대해요.'],
      ['Conclusion', "I mostly go there before Chuseok to send gifts to my wife's relatives, and the line goes out the door. So my tip is simple: go early on a weekday morning.", '저는 주로 추석 전에 처가 친척들께 선물을 보내러 가는데, 줄이 문밖까지 서요. 그래서 제 팁은 간단해요. 평일 아침 일찍 가세요.']
    ],
    v: [['organized', '정돈된'], ['ticket machine', '번호표 기계'], ['choose between', '~ 중에 고르다'], ['counter', '창구'], ['pack', '포장하다'], ['besides', '~ 말고도'], ['overseas', '해외로'], ['specialty food', '특산물'], ['patient', '참을성 있는'], ['relative', '친척'], ['go out the door', '문밖까지 늘어서다']]
  }]
},
{
  id: 'adv14', group: '어드밴스', icon: '⚖️', title: '14번 · 비교/변화',
  desc: 'Time 유형: General MP → Past → Present → Conclusion. Non-Time 유형: General MP → A → B → Conclusion. 개인 경험을 근거로 넣으면 추상적인 주제도 생생해져요.',
  items: [{
    t: '이슈', q: 'What kinds of concerns do people have about internet use? How have these concerns changed over time?',
    qk: '인터넷 사용에 대해 사람들은 어떤 우려를 갖고 있나요? 이런 우려는 시간이 지나며 어떻게 변했나요?',
    tip: '14번 Time 구조: General MP → Past(개인 경험) → Present(변화 + 예시) → Conclusion. 개인 에피소드를 넣으면 추상적 이슈도 생생해져요.',
    p: [
      ['MP', "It goes without saying that the internet is part of our lives now. I can't even imagine a single day without it. But of course, there are some concerns that come with it, especially about security and privacy.", '인터넷이 이제 우리 삶의 일부라는 건 말할 필요도 없죠. 인터넷 없는 하루는 상상도 못 해요. 하지만 당연히 따라오는 우려들도 있어요, 특히 보안과 개인정보요.'],
      ['Past', "About ten years ago, security was pretty weak. I actually learned that the hard way. I clicked on a link in a text message that looked like it was from a delivery company, and a few days later, someone tried to log into my email from another country. I work in security, so I was beyond embarrassed, and my team still hasn't let me forget it.", '10년 전쯤엔 보안이 꽤 약했어요. 사실 저도 호되게 겪었어요. 택배 회사에서 온 것 같은 문자 링크를 눌렀는데, 며칠 뒤 누군가 해외에서 제 이메일에 로그인하려고 했어요. 보안 일을 하는 사람이라 너무 창피했고, 팀원들은 아직도 그 얘기를 꺼내요.'],
      ['Present', "These days, security has gotten a lot better. We have things like fingerprint login and two-factor verification, so it's much harder to get hacked. But now, the bigger concern is privacy. Apps collect so much personal data, like where we go and what we buy, and we don't really know how it's being used.", '요즘은 보안이 훨씬 좋아졌어요. 지문 로그인이나 2단계 인증 같은 게 있어서 해킹당하기가 훨씬 어려워요. 하지만 이제 더 큰 우려는 개인정보예요. 앱들이 우리가 어디 가고 뭘 사는지 같은 개인 데이터를 엄청 수집하는데, 그게 어떻게 쓰이는지 잘 모르잖아요.'],
      ['Conclusion', "So I'd say the concern has shifted from getting hacked to being watched. I'm much more careful now, but I think companies need to be more transparent.", '그래서 우려가 "해킹당하는 것"에서 "감시당하는 것"으로 옮겨갔다고 봐요. 저도 훨씬 조심하지만 기업들이 더 투명해져야 한다고 생각해요.']
    ],
    v: [['it goes without saying that', '~은 말할 필요도 없다'], ['come with', '~에 따르다, 수반되다'], ['learn the hard way', '호되게 겪고 배우다'], ['beyond embarrassed', '창피해서 어쩔 줄 모르는'], ['two-factor verification', '2단계 인증'], ['get hacked', '해킹당하다'], ['personal data', '개인 정보'], ['shift from A to B', 'A에서 B로 옮겨가다'], ['transparent', '투명한']]
  }, {
    t: '비교', q: 'How has the way people communicate changed compared to the past? Talk about the technology people use to communicate.',
    qk: '사람들이 소통하는 방식은 과거와 비교해 어떻게 변했나요? 소통에 쓰는 기술에 대해 말해주세요.',
    tip: 'Time 유형. Past에 어린 시절 집 전화 에피소드(구체적 장면)를, Present에 사촌의 "전화 공포"(타인)를 넣어 대조를 선명하게.',
    p: [
      ['MP', "I think the way people communicate has changed completely, mostly because of smartphones. We text way more than we talk now.", '사람들의 소통 방식은 주로 스마트폰 때문에 완전히 바뀌었다고 생각해요. 이제는 통화보다 문자를 훨씬 많이 하죠.'],
      ['Past', "When I was in elementary school, my family had one landline phone in the living room. If I wanted to call a friend, I had to call their house, and usually their mom picked up. I'd have to say, 'Hello, this is Hwanjun. Is Jaehyun home?' It was so nerve-racking! And if you made plans, you just had to show up on time, because there was no way to text 'running late.'", '초등학생 때 우리 집엔 거실에 집 전화가 한 대 있었어요. 친구한테 전화하려면 친구 집으로 걸어야 했고, 보통 친구 엄마가 받으셨어요. "안녕하세요, 환준인데요. 재현이 집에 있어요?"라고 해야 했죠. 정말 떨렸어요! 그리고 약속을 잡으면 그냥 제시간에 나가야 했어요. "좀 늦어"라고 문자 보낼 방법이 없었으니까요.'],
      ['Present', "These days, almost everyone communicates through messaging apps like KakaoTalk. We send texts, emojis, and voice messages all day long, and you can talk to ten people in a group chat at once. It's super convenient. But the funny thing is, a lot of young people now hate phone calls. My younger cousin told me she gets anxious when her phone rings, so she just lets it go to voicemail.", '요즘은 거의 모두가 카카오톡 같은 메신저 앱으로 소통해요. 하루 종일 문자, 이모티콘, 음성 메시지를 보내고, 단톡방에선 열 명과 동시에 대화할 수 있어요. 정말 편리하죠. 그런데 재밌는 건 요즘 젊은 사람들이 전화를 싫어한다는 거예요. 제 어린 사촌은 전화가 울리면 불안해서 그냥 음성사서함으로 넘긴대요.'],
      ['Conclusion', "So communication has become faster and easier, but I feel like we've lost some of the personal touch. Sometimes I miss just hearing someone's voice.", '그래서 소통은 더 빠르고 쉬워졌지만, 인간적인 느낌은 좀 잃은 것 같아요. 가끔은 그냥 누군가의 목소리를 듣는 게 그리워요.']
    ],
    v: [['landline', '유선 전화, 집 전화'], ['pick up', '(전화를) 받다'], ['nerve-racking', '조마조마한, 긴장되는'], ['show up', '나타나다'], ['running late', '좀 늦어지는'], ['all day long', '하루 종일'], ['at once', '동시에'], ['anxious', '불안한'], ['go to voicemail', '음성사서함으로 넘어가다'], ['personal touch', '인간적인 느낌']]
  }, {
    t: '비교', q: 'How has the way people work in your country changed compared to the past? What are the biggest differences?',
    qk: '당신 나라 사람들의 일하는 방식은 과거와 비교해 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: '직장인 설정에 딱 맞는 Time 유형. 아빠 세대(Past) vs 우리 팀(Present)으로 대조하고, 결론에서 단점도 하나 인정하면 균형 잡힌 답변이 돼요.',
    p: [
      ['MP', "The biggest change I've noticed is that work has become much more flexible, especially after the pandemic.", '제가 느낀 가장 큰 변화는 특히 팬데믹 이후로 일하는 방식이 훨씬 유연해졌다는 거예요.'],
      ['Past', "When my dad was working, it was totally normal to stay at the office until ten or eleven at night. Leaving before your boss was seen as rude. And after work, there were company dinners almost every week, with lots of drinking. My dad says he barely saw us on weekdays when we were little.", '아빠가 일하실 땐 밤 10시, 11시까지 회사에 남아 있는 게 완전히 당연했어요. 상사보다 먼저 퇴근하면 무례하다고 여겨졌죠. 그리고 퇴근 후엔 거의 매주 술을 많이 마시는 회식이 있었어요. 아빠는 우리가 어렸을 때 평일엔 우리 얼굴을 거의 못 봤다고 하세요.'],
      ['Present', "Now, things are really different. There's a 52-hour limit on the work week, and a lot of companies, including mine, let people work from home a couple of days a week. Young employees also care much more about work-life balance. On my team, people leave right at six, and nobody thinks it's rude. Company dinners still happen, but they're shorter, and nobody forces you to drink.", '지금은 정말 달라요. 주 52시간 상한제가 있고, 저희 회사를 포함해 많은 회사가 주 2회 정도 재택근무를 허용해요. 젊은 직원들은 워라밸도 훨씬 중요하게 생각해요. 저희 팀은 6시 땡 하면 퇴근하는데 아무도 무례하다고 생각 안 해요. 회식은 아직 있지만 더 짧아졌고, 아무도 술을 강요하지 않아요.'],
      ['Conclusion', "Of course, it's not perfect. Some people find it hard to separate work and home when they work remotely. But all in all, I think it's a step in the right direction.", '물론 완벽하진 않아요. 원격 근무를 하면 일과 집을 분리하기 어렵다는 사람들도 있어요. 하지만 전체적으로 보면 올바른 방향으로 가는 한 걸음이라고 생각해요.']
    ],
    v: [['flexible', '유연한'], ['be seen as', '~로 여겨지다'], ['rude', '무례한'], ['company dinner', '회식'], ['barely', '거의 ~않다'], ['work from home', '재택근무하다'], ['work-life balance', '워라밸, 일과 삶의 균형'], ['force', '강요하다'], ['separate A and B', 'A와 B를 분리하다'], ['work remotely', '원격 근무하다']]
  }, {
    t: '비교', q: 'Compare living in a big city with living in the countryside. What are the advantages and disadvantages of each?',
    qk: '대도시에 사는 것과 시골에 사는 것을 비교해 주세요. 각각의 장단점은 무엇인가요?',
    tip: 'Non-Time 유형: General MP → A(도시) → B(시골) → Conclusion. A와 B를 같은 기준(편의·비용·환경·의료)으로 맞대응시키세요.',
    p: [
      ['MP', "City life versus country life? Well, they're like two completely different worlds, and I've actually experienced both.", '도시 생활 대 시골 생활이요? 음, 완전히 다른 두 세계 같아요. 그리고 저는 둘 다 경험해 봤어요.'],
      ['A', "Let's start with the city. I live in Seoul now, and the biggest advantage is convenience. Everything is within a ten-minute walk: cafés, hospitals, gyms, subway stations. There are also more job opportunities and cultural events. But it's crowded, noisy, and living here costs an arm and a leg. Our rent alone eats up a huge chunk of my salary.", '도시부터 시작할게요. 저는 지금 서울에 사는데, 가장 큰 장점은 편리함이에요. 카페, 병원, 헬스장, 지하철역까지 다 걸어서 10분 거리예요. 일자리 기회나 문화 행사도 더 많아요. 하지만 붐비고, 시끄럽고, 사는 데 돈이 엄청 들어요. 집세만 해도 월급의 큰 부분이 나가요.'],
      ['B', "Moving on to the countryside. My grandparents lived in a small village, and I spent every holiday there as a kid. The air is so clean, it's quiet, and life moves at a much slower pace. Houses are way cheaper too. The downside is that there's not much to do, and you need a car for everything. When my grandpa got sick, the nearest hospital was an hour away, which was really scary.", '시골로 넘어가 볼게요. 조부모님이 작은 마을에 사셔서 어릴 때 명절마다 거기서 지냈어요. 공기가 정말 깨끗하고, 조용하고, 삶의 속도가 훨씬 느려요. 집도 훨씬 싸고요. 단점은 할 게 별로 없고 모든 일에 차가 필요하다는 거예요. 할아버지가 편찮으셨을 때 가장 가까운 병원이 한 시간 거리여서 정말 무서웠어요.'],
      ['Conclusion', "So for now, the city suits me better because of my job. But honestly, when I retire, I'd love to move to the countryside and grow my own vegetables.", '그래서 지금은 일 때문에 도시가 더 잘 맞아요. 하지만 솔직히 은퇴하면 시골로 가서 채소를 직접 기르며 살고 싶어요.']
    ],
    v: [['two completely different worlds', '완전히 다른 두 세계'], ['within a ten-minute walk', '걸어서 10분 이내'], ['job opportunities', '일자리 기회'], ['rent', '월세, 집세'], ['at a slower pace', '더 느린 속도로'], ['the downside', '단점'], ["there's not much to do", '할 게 별로 없다'], ['the nearest', '가장 가까운'], ['suit', '~에게 맞다'], ['retire', '은퇴하다']]
  }, {
    t: '비교', q: 'Compare traveling alone with traveling with friends or family. What are the differences between the two?',
    qk: '혼자 여행하는 것과 친구나 가족과 여행하는 것을 비교해 주세요. 둘의 차이점은 무엇인가요?',
    tip: 'Non-Time 유형. 각 쪽에 "장점 → But 단점"을 넣어 이중 대조를 만들고, 결론은 "상황에 따라 다르다 + 내 기준"으로 마무리.',
    p: [
      ['MP', "Traveling alone versus traveling with others? I've done both, and trust me, they're totally different experiences.", '혼자 여행 대 같이 여행이요? 둘 다 해봤는데, 정말 완전히 다른 경험이에요.'],
      ['A', "When you travel with friends or family, it's just more fun. You can share meals, take pictures of each other, and laugh about stuff together. It also feels safer, and you can split costs like taxis and hotel rooms. But the problem is, you always have to compromise. On my last trip with friends, we argued for thirty minutes about where to eat dinner.", '친구나 가족과 여행하면 그냥 더 재밌어요. 같이 밥 먹고, 서로 사진 찍어주고, 같이 웃을 수 있죠. 더 안전하게 느껴지고, 택시나 호텔 방 같은 비용도 나눌 수 있어요. 하지만 문제는 항상 타협해야 한다는 거예요. 지난번 친구들과 여행에선 저녁 메뉴 정하는 데 30분을 싸웠어요.'],
      ['B', "Traveling alone is the complete opposite. You have total freedom. You can wake up whenever you want and change your plans on a whim. When I went to Osaka by myself last year, I spent four hours in a bookstore, and nobody complained. The downside is that it can get lonely, especially at dinner, and it costs more.", '혼자 여행은 정반대예요. 완전한 자유가 있어요. 원할 때 일어나고 즉흥적으로 계획을 바꿀 수 있어요. 작년에 혼자 오사카에 갔을 때 서점에서 네 시간을 보냈는데 아무도 불평 안 했어요. 단점은 특히 저녁 먹을 때 외로울 수 있고, 돈이 더 든다는 거예요.'],
      ['Conclusion', "So I think it depends on what you want. If I want to chill out and have fun, I go with friends. But if I want to recharge and think, I go alone.", '그래서 원하는 게 뭐냐에 달린 것 같아요. 쉬면서 즐기고 싶으면 친구들과 가고, 재충전하며 생각을 정리하고 싶으면 혼자 가요.']
    ],
    v: [['take pictures of each other', '서로 사진 찍어주다'], ['split costs', '비용을 나누다'], ['compromise', '타협하다'], ['argue (for ~) about', '~에 대해 (…동안) 다투다'], ['the complete opposite', '정반대'], ['total freedom', '완전한 자유'], ['on a whim', '즉흥적으로'], ['by myself', '혼자서'], ['get lonely', '외로워지다'], ['it depends on', '~에 달려 있다']]
  }, {
    t: '비교', q: 'How has education in your country changed since you were a student? What are the biggest differences?',
    qk: '당신이 학생이었을 때와 비교해 당신 나라의 교육은 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: 'Time 유형. Past에 내 학창 시절(칠판·야자)을, Present에 초등학생 작은아들의 태블릿 수업·학원 일정(타인)을 넣어 대조를 선명하게. 학교 돌발 답변과 소재를 공유해요.',
    p: [
      ['MP', "Education in Korea has changed a lot in terms of technology, but honestly, the pressure on students hasn't changed much at all.", '한국 교육은 기술 면에서는 많이 변했지만, 솔직히 학생들이 받는 압박은 거의 그대로예요.'],
      ['Past', "When I was in school, everything was on a chalkboard and in thick paper textbooks. Teachers lectured, we copied notes, and that was it. Asking questions in class was almost seen as showing off. And in high school, we stayed at school until ten at night for self-study, so we barely saw daylight in winter.", '제가 학교 다닐 땐 모든 게 칠판과 두꺼운 종이 교과서였어요. 선생님이 강의하면 우리는 필기했고, 그게 다였죠. 수업 중에 질문하는 건 거의 잘난 척처럼 여겨졌어요. 고등학교 땐 밤 10시까지 학교에 남아 자습을 해서 겨울엔 햇빛을 거의 못 봤어요.'],
      ['Present', "Now, classrooms look completely different. My younger son, who's nine, uses a tablet in class, does group projects, and even makes presentation videos. Teachers encourage students to speak up and share their opinions. But at the same time, he goes to three different academies after school: English, math, and coding. When I asked him what he does for fun, he said, 'I don't really have time for fun.' That really hit me.", '지금은 교실이 완전히 달라요. 아홉 살인 작은아들은 수업 시간에 태블릿을 쓰고, 모둠 과제를 하고, 발표 영상까지 만들어요. 선생님들은 학생들이 적극적으로 말하고 의견을 나누도록 격려하고요. 그런데 동시에 아들은 방과 후에 영어, 수학, 코딩 학원 세 군데를 다녀요. 재미로 뭘 하냐고 물었더니 "놀 시간이 별로 없어"라고 하더라고요. 그 말이 정말 마음에 박혔어요.'],
      ['Conclusion', "So the tools are much better now, and classes are more creative. But I hope kids today can have a bit more free time than I did.", '그래서 도구는 훨씬 좋아졌고 수업도 더 창의적이에요. 그래도 요즘 아이들은 저보다 조금 더 자유로운 시간을 가졌으면 좋겠어요.']
    ],
    v: [['in terms of', '~면에서'], ['pressure', '압박, 부담'], ['chalkboard', '칠판'], ['lecture', '강의하다'], ['be seen as', '~로 여겨지다'], ['barely', '거의 ~않다'], ['group project', '모둠 과제'], ['speak up', '적극적으로 말하다'], ['academy', '학원'], ['that really hit me', '그 말이 마음에 박혔다']]
  }, {
    t: '비교', q: 'Compare how young people and older people in your country spend their free time. What are the differences?',
    qk: '당신 나라의 젊은 사람들과 나이 든 사람들이 여가를 보내는 방식을 비교해 주세요. 어떤 차이가 있나요?',
    tip: 'Non-Time 유형: General MP → A(젊은 층) → B(부모님 세대) → Conclusion. A와 B에 각각 구체적 인물(나·친구 / 부모님)을 넣고, 결론에서 공통점을 찾아주면 고급 답변.',
    p: [
      ['MP', "Young people and older people in Korea spend their free time in really different ways. I can see it just by comparing my weekends with my parents'.", '한국의 젊은 사람들과 나이 든 사람들은 여가를 정말 다르게 보내요. 제 주말과 부모님의 주말만 비교해 봐도 알 수 있어요.'],
      ['A', "People my age and younger tend to spend free time on screens or on experiences. We watch shows on Netflix, play online games, or go to trendy cafés that we found on Instagram. We also spend a lot on one-time experiences, like concerts, pop-up stores, or weekend trips. A lot of it is done alone or in small groups, and it's usually planned on our phones.", '제 또래나 더 젊은 사람들은 여가를 화면이나 경험에 쓰는 편이에요. 넷플릭스로 드라마를 보거나 온라인 게임을 하거나 인스타그램에서 찾은 트렌디한 카페에 가요. 콘서트, 팝업 스토어, 주말여행 같은 일회성 경험에도 돈을 많이 쓰고요. 대부분 혼자 또는 소수로 하고, 보통 휴대폰으로 계획해요.'],
      ['B', "My parents' generation is the opposite. Their free time is more about health and community. My dad goes hiking every Saturday with the same group of friends he's known for thirty years, and they always end with makgeolli and a pancake. My mom goes to a community center for a choir class, and she says the best part is chatting with the other moms afterwards. They don't really plan; they just show up.", '부모님 세대는 정반대예요. 그분들의 여가는 건강과 공동체 중심이에요. 아빠는 30년 지기 친구들과 매주 토요일 등산을 가시고, 항상 막걸리랑 전으로 마무리하세요. 엄마는 주민센터 합창 수업에 다니시는데, 제일 좋은 건 끝나고 다른 어머니들과 수다 떠는 거래요. 따로 계획하지 않고 그냥 가세요.'],
      ['Conclusion', "So the activities are different, but I think both generations are looking for the same thing: a break from stress. Lately, I've even started joining my dad's hiking group once a month, and his friends treat me like a celebrity.", '그래서 활동은 다르지만 두 세대 모두 같은 걸 찾는다고 생각해요. 스트레스에서 벗어나는 시간이요. 요즘은 저도 한 달에 한 번 아빠 등산 모임에 따라가는데, 아빠 친구분들이 저를 연예인처럼 대해주세요.']
    ],
    v: [['tend to', '~하는 경향이 있다'], ['trendy', '유행하는'], ['one-time experience', '일회성 경험'], ['pop-up store', '팝업 스토어'], ['generation', '세대'], ['community', '공동체'], ["someone he's known for thirty years", '30년 지기'], ['community center', '주민센터'], ['show up', '나타나다, 가다'], ['a break from', '~로부터의 휴식']]
  }, {
    t: '비교', q: 'Talk about how technology has changed a particular industry in your country, such as shopping or banking. What was it like before, and what is it like now?',
    qk: '기술이 당신 나라의 특정 산업(예: 쇼핑, 은행)을 어떻게 바꿨는지 말해주세요. 예전엔 어땠고 지금은 어떤가요?',
    tip: 'Time 유형. 산업 하나(유통)를 정해 Past(마트 계산원·현금) → Present(키오스크·무인점포·새벽배송). 키오스크 앞에서 당황하신 할머니(타인)로 그늘까지 언급하면 균형 잡힌 AL 답변.',
    p: [
      ['MP', "One industry that technology has completely changed in Korea is retail, basically the way we shop for everyday things.", '기술이 한국에서 완전히 바꿔놓은 산업 하나는 유통, 그러니까 생필품을 사는 방식이에요.'],
      ['Past', "When I was a kid, my mom went to the supermarket twice a week, and every checkout line had a cashier who scanned everything and counted change by hand. If you wanted ice cream at midnight, you were out of luck, because most stores closed early. And people paid with cash a lot more.", '어릴 땐 엄마가 일주일에 두 번 마트에 가셨는데, 계산대마다 직원이 물건을 하나하나 찍고 거스름돈을 손으로 세줬어요. 자정에 아이스크림이 먹고 싶으면 운이 없는 거였죠. 대부분 가게가 일찍 닫았거든요. 그리고 사람들이 현금을 훨씬 많이 썼어요.'],
      ['Present', "Now, I barely talk to a human when I shop. I order groceries on an app at night, and they arrive before I wake up. In my neighborhood, there are even unstaffed ice cream shops that are open twenty-four hours, where you just scan and pay with your phone. Restaurants and cafés use touch-screen kiosks too. But not everyone has kept up. Last month, I saw an elderly lady standing in front of a kiosk at a fast-food place, looking totally lost, and the people behind her were getting impatient. I helped her order, and she said she'd given up going out to eat because of those machines.", '지금은 쇼핑할 때 사람과 말할 일이 거의 없어요. 밤에 앱으로 장을 보면 제가 일어나기 전에 도착해요. 우리 동네엔 24시간 여는 무인 아이스크림 가게도 있는데, 휴대폰으로 찍고 결제하면 끝이에요. 식당이랑 카페도 터치스크린 키오스크를 써요. 그런데 모두가 따라온 건 아니에요. 지난달 패스트푸드점에서 어떤 할머니가 키오스크 앞에서 완전히 막막한 표정으로 서 계셨고, 뒷사람들은 짜증을 내기 시작했어요. 제가 주문을 도와드렸더니, 그 기계들 때문에 외식을 포기하셨다고 하더라고요.'],
      ['Conclusion', "So shopping is incredibly fast and convenient now, but I think companies should make sure older people aren't left behind.", '그래서 쇼핑은 엄청나게 빠르고 편리해졌지만, 기업들이 어르신들이 소외되지 않도록 신경 써야 한다고 생각해요.']
    ],
    v: [['retail', '유통, 소매업'], ['everyday things', '생필품'], ['checkout line', '계산대 줄'], ['cashier', '계산원'], ['out of luck', '운이 없는'], ['unstaffed', '무인의'], ['keep up', '(변화를) 따라가다'], ['look totally lost', '완전히 막막해 보이다'], ['impatient', '짜증 난, 조급한'], ['be left behind', '뒤처지다, 소외되다']]
  }, {
    t: '비교', q: 'How have hospitals and medical technology in your country changed compared to the past?',
    qk: '당신 나라의 병원과 의료 기술은 과거와 비교해 어떻게 변했나요?',
    tip: '비교 유형. Past(종이 번호표·종이 차트·X-ray 필름 봉투·흐릿한 초음파) → Present(디지털 예약·키오스크·스마트폰만 한 초음파·AI·3D 영상) → 단점(해킹 표적·어르신의 어려움). 의료기기 회사 직원이라는 내 입장이 근거가 돼요.',
    p: [
      ['MP', "Hospitals in Korea have changed a lot since I was a kid, and since I work for a medical device company, I get to see the changes from the inside too.", '한국의 병원은 제가 어릴 때와 비교해 정말 많이 변했어요. 의료기기 회사에 다니다 보니 그 변화를 안에서도 보게 돼요.'],
      ['Past', "When I was young, going to the hospital meant waiting for hours. You took a paper number, sat in a crowded hallway, and the doctor wrote everything on paper charts. If you moved to a different hospital, you had to carry your X-ray films in a huge envelope. And ultrasound machines were big and heavy, with blurry black-and-white images that only the doctor could understand.", '어릴 땐 병원에 가면 몇 시간씩 기다려야 했어요. 종이 번호표를 뽑고 북적이는 복도에 앉아 있으면, 의사 선생님이 모든 걸 종이 차트에 적었어요. 다른 병원으로 옮기면 X-ray 필름을 커다란 봉투에 들고 다녀야 했고요. 초음파 기기도 크고 무거웠고, 의사만 알아볼 수 있는 흐릿한 흑백 화면이었어요.'],
      ['Present', "Now, almost everything is digital. You book online, check in at a kiosk, and your records can be sent to another hospital in seconds. Ultrasound machines have become smaller and smarter. Some are as small as a smartphone, and AI helps doctors measure things automatically. When my wife was pregnant with our second son, we even got a 3D video of his face, and we still watch it on his birthday.", '지금은 거의 모든 게 디지털이에요. 온라인으로 예약하고, 키오스크로 접수하고, 진료 기록은 몇 초 만에 다른 병원으로 보낼 수 있어요. 초음파 기기도 작고 똑똑해졌어요. 스마트폰만 한 것도 있고, AI가 의사 대신 크기를 자동으로 재주기도 해요. 아내가 둘째를 가졌을 땐 아이 얼굴이 나온 3D 영상까지 받았는데, 지금도 아이 생일마다 같이 봐요.'],
      ['Conclusion', "Of course, there are downsides. Because everything is connected, hospitals have become targets for hackers, and a lot of older people find all the apps and kiosks confusing. My dad still asks me to book his appointments. But overall, care has become faster and more accurate, and I'm proud to be a small part of that change.", '물론 단점도 있어요. 모든 게 연결돼 있다 보니 병원이 해커들의 표적이 됐고, 어르신들은 앱이나 키오스크를 많이 어려워하세요. 아빠는 아직도 병원 예약을 저한테 부탁하세요. 그래도 전반적으로 진료는 더 빠르고 정확해졌고, 그 변화의 작은 일부라는 게 자랑스러워요.']
    ],
    v: [['from the inside', '안에서, 내부에서'], ['crowded', '붐비는'], ['paper chart', '종이 차트'], ['blurry', '흐릿한'], ['check in', '접수하다, 체크인하다'], ['kiosk', '키오스크'], ['in seconds', '몇 초 만에'], ['be pregnant with', '~을 임신하다'], ['measure', '재다, 측정하다'], ['target', '표적'], ['accurate', '정확한'], ['be proud to', '~해서 자랑스럽다']]
  }, {
    t: '비교', q: 'How have homes and the way people live in them changed in your country compared to the past?',
    qk: '당신 나라의 집과 사람들이 집에서 사는 방식은 과거와 비교해 어떻게 변했나요?',
    tip: 'Time 유형. Past(마당 있는 단독주택, 연탄, 3대가 한집) → Present(아파트 단지, 스마트홈, 1인 가구·재택근무 공간) → 결론(편리해졌지만 이웃과의 거리는 멀어짐). 할머니 집과 우리 집을 대비시키면 생생해요.',
    p: [
      ['MP', "Homes in Korea have changed so much that my grandparents probably wouldn't recognize the way we live now.", '한국의 집은 너무 많이 변해서, 할머니 할아버지가 보시면 지금 우리가 사는 방식을 못 알아보실 거예요.'],
      ['Past', "When I was little, my grandparents lived in a one-story house with a small yard in the middle. My uncle's family lived with them, so three generations shared one roof, and everyone slept on the floor on thick blankets. In winter, the house was heated with coal briquettes, and my grandmother had to change them in the middle of the night. Neighbors walked in and out without knocking, and kids played in the alleys until dinner.", '제가 어릴 때 조부모님은 가운데 작은 마당이 있는 단층집에 사셨어요. 큰아버지 가족이 함께 살아서 3대가 한 지붕 아래 살았고, 다들 두꺼운 이불을 깔고 바닥에서 잤어요. 겨울엔 연탄으로 난방을 해서 할머니가 한밤중에 연탄을 갈아야 하셨어요. 이웃들은 노크도 없이 드나들었고, 아이들은 저녁 먹을 때까지 골목에서 놀았어요.'],
      ['Present', "Now, most people live in big apartment complexes, like my family does. Everything is controlled by an app. I can turn on the heating on my way home and check who's at the door from my phone. Families are smaller, too. A third of homes in Korea are now single-person households, and since the pandemic, a lot of people have turned a spare room into a home office.", '지금은 우리 가족처럼 대부분 큰 아파트 단지에 살아요. 모든 걸 앱으로 조절해요. 퇴근길에 난방을 켜고, 누가 문 앞에 왔는지 휴대폰으로 확인할 수 있어요. 가족도 작아졌어요. 이제 한국 가구의 3분의 1이 1인 가구고, 팬데믹 이후로는 남는 방을 홈오피스로 바꾼 사람이 많아요.'],
      ['Conclusion', "Life at home is definitely more comfortable and convenient now. But I sometimes miss that old house, where you knew everyone on the street. In my building, I only know a couple of neighbors.", '집에서의 생활은 분명 더 편하고 편리해졌어요. 하지만 동네 사람들을 다 알던 그 옛날 집이 가끔 그리워요. 우리 아파트에선 아는 이웃이 두어 명뿐이에요.']
    ],
    v: [['recognize', '알아보다'], ['one-story', '단층의'], ['generation', '세대'], ['share one roof', '한 지붕 아래 살다'], ['coal briquette', '연탄'], ['alley', '골목'], ['apartment complex', '아파트 단지'], ['single-person household', '1인 가구'], ['spare room', '남는 방'], ['convenient', '편리한'], ['a couple of', '두어 개(명)의']]
  }, {
    t: '비교', q: "How have people's eating habits changed in your country compared to the past? What are the biggest differences?",
    qk: '당신 나라 사람들의 식습관은 과거와 비교해 어떻게 변했나요? 가장 큰 차이는 무엇인가요?',
    tip: 'Time 유형. Past(엄마가 차린 밥·국·반찬 여섯 가지, 다 같이 저녁) → Present(배달 앱, 혼밥, 밀키트, 건강식 트렌드) → 결론(우리 집 규칙: 일요일 저녁은 다 같이 요리). 숫자(반찬 여섯 가지, 배달 30분)를 넣어요.',
    p: [
      ['MP', "I'd say eating habits in Korea have changed in two big ways: we eat together less, and we cook less.", '한국의 식습관은 크게 두 가지로 변했다고 생각해요. 같이 덜 먹고, 요리도 덜 해요.'],
      ['Past', "When I was a kid, dinner at home was almost sacred. My mom cooked every night, and there was always rice, soup, and at least six side dishes on the table. The whole family waited until my dad got home, and nobody started eating before he picked up his spoon. Eating out was for special days, and fast food was a rare treat.", '어릴 때 집에서 먹는 저녁은 거의 신성했어요. 엄마는 매일 밤 요리하셨고, 식탁엔 늘 밥, 국, 반찬이 최소 여섯 가지 있었어요. 온 가족이 아빠가 퇴근하실 때까지 기다렸고, 아빠가 숟가락을 드시기 전엔 아무도 먹지 않았어요. 외식은 특별한 날에나 하는 거였고, 패스트푸드는 드문 간식이었어요.'],
      ['Present', "Now, you can get almost any food delivered in thirty minutes with an app, even at midnight. Eating alone has become totally normal, and there are restaurants with single seats facing the wall. Busy families like mine often use meal kits, where everything is already cut and measured. At the same time, people care much more about health, so salads and low-sugar snacks are everywhere.", '지금은 앱으로 거의 모든 음식을 30분 안에 배달받을 수 있어요. 자정에도요. 혼밥은 완전히 평범해졌고, 벽을 보는 1인석이 있는 식당도 있어요. 우리 집처럼 바쁜 가족은 재료가 다 손질되고 계량된 밀키트를 자주 써요. 동시에 사람들이 건강에 훨씬 신경을 써서 샐러드나 저당 간식이 어디에나 있어요.'],
      ['Conclusion', "Food is more convenient now, but I think we lost something at the table. So my family has one rule: Sunday dinner is cooked at home and eaten together, phones off.", '음식은 편리해졌지만 식탁에서 뭔가를 잃은 것 같아요. 그래서 우리 집엔 규칙이 하나 있어요. 일요일 저녁은 집에서 요리해서 휴대폰 끄고 다 같이 먹기.']
    ],
    v: [['eating habits', '식습관'], ['sacred', '신성한'], ['side dish', '반찬'], ['eat out', '외식하다'], ['a rare treat', '드문 별미'], ['get ~ delivered', '~을 배달시키다'], ['eating alone', '혼밥'], ['face', '~을 향하다'], ['meal kit', '밀키트'], ['care much more about', '~에 훨씬 더 신경 쓰다'], ['low-sugar', '저당의']]
  }, {
    t: '비교', q: 'How has the role of fathers in families changed in your country compared to the past?',
    qk: '당신 나라에서 가정 내 아버지의 역할은 과거와 비교해 어떻게 변했나요?',
    tip: 'Time 유형 + 개인 경험. Past(우리 아빠: 돈 버는 사람, 무뚝뚝, 운동회도 못 옴) → Present(나: 육아휴직·등원·숙제, 아빠 단톡방) → 결론(아빠에게 들은 한마디). 내 이야기라 감정을 실어 말하기 쉬워요.',
    p: [
      ['MP', "The role of fathers in Korea has changed a lot, and I can see it clearly just by comparing my dad and me.", '한국에서 아빠의 역할은 많이 변했는데, 우리 아빠와 저를 비교해 보기만 해도 확실히 보여요.'],
      ['Past', "When I was growing up, my dad's job was basically to earn money. He left before I woke up and came home after I went to sleep. He loved us, but he rarely said it. I don't think he ever came to my school sports day, and if I needed something, I always asked my mom. That was just how most dads were back then.", '제가 자랄 때 아빠의 역할은 기본적으로 돈을 버는 거였어요. 제가 깨기 전에 나가서 잠든 뒤에 들어오셨어요. 우리를 사랑하셨지만 그 말을 거의 안 하셨어요. 제 운동회엔 한 번도 오신 적이 없는 것 같고, 뭐가 필요하면 늘 엄마한테 말했어요. 그때는 대부분 아빠가 그랬어요.'],
      ['Present', "Now, dads are expected to be much more involved, and honestly, most of us want to be. I took three months of parental leave when my younger son was born, which would have been unthinkable in my dad's time. I drop the boys off at school twice a week, help with homework, and I'm even in a group chat with other dads from their soccer team. Companies are also more supportive than before.", '지금은 아빠들이 훨씬 더 참여하길 기대받고, 솔직히 대부분 그러고 싶어 해요. 저는 작은아들이 태어났을 때 육아휴직을 석 달 썼는데, 아빠 시대엔 상상도 못 할 일이었죠. 일주일에 두 번은 아이들을 학교에 데려다주고, 숙제를 도와주고, 축구팀 아빠들 단톡방에도 들어가 있어요. 회사도 예전보다 더 지원해 줘요.'],
      ['Conclusion', "It's tiring, but it's worth it. Last year, my dad watched me playing with my boys and said quietly, I wish I'd done that more. That one sentence told me how much things have changed.", '힘들지만 그만한 가치가 있어요. 작년에 아빠가 제가 아이들이랑 노는 걸 보시더니 조용히 나도 저렇게 더 해줄 걸 그랬다고 하셨어요. 그 한마디가 얼마나 많은 게 변했는지 말해줬어요.']
    ],
    v: [['role', '역할'], ['earn money', '돈을 벌다'], ['rarely', '거의 ~않다'], ['sports day', '운동회'], ['be expected to', '~할 것으로 기대되다'], ['involved', '참여하는'], ['parental leave', '육아휴직'], ['unthinkable', '상상도 할 수 없는'], ['drop ~ off', '~을 데려다주다'], ['supportive', '지원하는, 힘이 되는'], ['worth it', '그만한 가치가 있는']]
  }, {
    t: '비교', q: 'Compare working from home with working at the office. What are the advantages and disadvantages of each?',
    qk: '재택근무와 사무실 근무를 비교해 주세요. 각각의 장단점은 무엇인가요?',
    tip: 'Non-Time 유형(A/B). A 재택(출퇴근 없음, 집중, 아이들 하교 맞이 vs 경계 모호, 외로움) → B 사무실(즉석 회의, 동료, 보안 장비 vs 출퇴근 80분) → 결론(주 3일 출근 + 2일 재택, 큰 보고서는 재택 날에). 보안 업무 특성을 근거로 넣어요.',
    p: [
      ['MP', "Since the pandemic, I've done both a lot, and I think each one is good for different kinds of work.", '팬데믹 이후로 둘 다 많이 해봤는데, 각각 다른 종류의 일에 맞는다고 생각해요.'],
      ['A', "Working from home is great for focus. There's no commute, which saves me almost eighty minutes a day, and nobody interrupts me when I'm writing a long report. I can also be there when my boys come home from school, which means a lot to me. The downside is that work and home blur together. My laptop is always right there, so it's hard to switch off, and some days I don't talk to a single coworker.", '재택근무는 집중하기에 최고예요. 출퇴근이 없어서 하루에 80분 가까이 아낄 수 있고, 긴 보고서를 쓸 때 아무도 방해하지 않아요. 아이들이 학교에서 돌아올 때 집에 있을 수도 있는데, 저한텐 그게 큰 의미예요. 단점은 일과 집의 경계가 흐려진다는 거예요. 노트북이 늘 바로 옆에 있으니 일을 끄기 어렵고, 어떤 날은 동료랑 한마디도 안 해요.'],
      ['B', "Working at the office is better for teamwork. If there's a security incident, it's much faster to just turn around and talk than to set up a video call. Some of our security systems can only be accessed on-site, too. And I get to have lunch with my team, which honestly keeps me sane. But the commute is exhausting, and open offices can be noisy.", '사무실 근무는 팀워크에 더 좋아요. 보안 사고가 터지면 화상회의를 잡는 것보다 그냥 돌아서서 말하는 게 훨씬 빨라요. 일부 보안 시스템은 회사에서만 접속할 수 있기도 하고요. 그리고 팀원들이랑 점심을 먹을 수 있는데, 솔직히 그게 제 정신 건강을 지켜줘요. 하지만 출퇴근이 지치고, 개방형 사무실은 시끄러울 수 있어요.'],
      ['Conclusion', "So I think a mix is best. I'm at the office three days a week and work from home the other two, and I save the big reports for my home days. Deep work at home, teamwork at the office. It's the best of both worlds.", '그래서 섞는 게 제일 좋다고 생각해요. 일주일에 사흘은 출근하고 이틀은 재택을 하는데, 큰 보고서는 재택하는 날로 모아 둬요. 깊은 집중은 집에서, 팀워크는 사무실에서. 두 가지 장점을 다 누리는 거죠.']
    ],
    v: [['work from home', '재택근무하다'], ['interrupt', '방해하다'], ['mean a lot to', '~에게 큰 의미가 있다'], ['downside', '단점'], ['blur together', '경계가 흐려지다'], ['switch off', '일을 끄다, 쉬다'], ['incident', '사고, 사건'], ['on-site', '현장에서'], ['keep A sane', 'A가 정신을 유지하게 하다'], ['a mix', '혼합'], ['the best of both worlds', '두 가지 장점을 모두 누리는 것']]
  }, {
    t: '비교', q: 'How has the way people get news changed compared to the past? What are the differences?',
    qk: '사람들이 뉴스를 접하는 방식은 과거와 비교해 어떻게 변했나요? 차이점은 무엇인가요?',
    tip: 'Time 유형. Past(종이 신문 배달, 9시 뉴스, 모두 같은 뉴스) → Present(포털·유튜브·알고리즘, 각자 다른 뉴스, 가짜 뉴스) → 결론(내 원칙: 출처 두 곳 확인). 보안 담당자 시선으로 딥페이크를 한 줄 넣으면 좋아요.',
    p: [
      ['MP', "The way people get news has changed from everyone watching the same thing at the same time to everyone seeing something different on their own phone.", '사람들이 뉴스를 접하는 방식은, 모두가 같은 시간에 같은 걸 보던 데서 각자 자기 휴대폰으로 다른 걸 보는 쪽으로 바뀌었어요.'],
      ['Past', "When I was a kid, a newspaper landed on our doorstep every morning, and my dad read it from front to back with his coffee. At nine p.m., the whole family watched the evening news on TV. Everyone in the country saw more or less the same stories, so the next day, people at work or school talked about the same things.", '어릴 때는 매일 아침 신문이 현관 앞에 떨어졌고, 아빠는 커피를 마시며 처음부터 끝까지 읽으셨어요. 밤 9시엔 온 가족이 TV로 저녁 뉴스를 봤어요. 전 국민이 거의 같은 기사를 봤기 때문에, 다음 날 회사나 학교에서 다들 같은 얘기를 했어요.'],
      ['Present', "Now, most people get their news from portal sites, YouTube, or social media. It's faster, and it's free. But algorithms decide what you see, based on what you clicked before. So two people can live in completely different news worlds. And fake news spreads incredibly fast. At work, we even see deepfake videos of company executives being used in scams.", '지금은 대부분 포털 사이트, 유튜브, SNS에서 뉴스를 봐요. 더 빠르고 공짜예요. 그런데 예전에 뭘 클릭했는지에 따라 알고리즘이 볼 걸 정해요. 그래서 두 사람이 완전히 다른 뉴스 세상에 살 수도 있어요. 그리고 가짜 뉴스가 엄청 빨리 퍼져요. 회사에서는 임원 얼굴을 한 딥페이크 영상이 사기에 쓰이는 것까지 봐요.'],
      ['Conclusion', "So getting news is easier, but trusting it is harder. My personal rule is simple: before I believe or share anything big, I check at least two reliable sources.", '그래서 뉴스를 접하기는 쉬워졌지만 믿기는 어려워졌어요. 제 원칙은 간단해요. 큰 소식은 믿거나 공유하기 전에 믿을 만한 출처를 최소 두 곳은 확인해요.']
    ],
    v: [['land', '떨어지다, 도착하다'], ['doorstep', '현관 앞'], ['from front to back', '처음부터 끝까지'], ['portal site', '포털 사이트'], ['algorithm', '알고리즘'], ['based on', '~에 근거해서'], ['fake news', '가짜 뉴스'], ['spread', '퍼지다'], ['deepfake', '딥페이크'], ['scam', '사기'], ['reliable source', '믿을 만한 출처']]
  }]
},
{
  id: 'adv15', group: '어드밴스', icon: '📰', title: '15번 · 사회 이슈',
  desc: '사회적 이슈·우려 질문. 문제 제시 → 구체적 근거·예시(주변 사람 사례) → 대책·노력 → 내 의견 순서로. 숫자 하나만 넣어도 설득력이 확 올라가요.',
  items: [{
    t: '이슈', q: 'What are some issues that people in your country are concerned about regarding housing? Why are these issues important?',
    qk: '당신 나라 사람들이 주거와 관련해 우려하는 문제는 무엇인가요? 왜 중요한가요?',
    tip: '15번 이슈: 문제 제시 → 구체적 수치/예시 → 사회적 파급(원인-결과) → 개인 의견. 주변 사람 사례(동료)로 현실감을 더하세요.',
    p: [
      ['MP', "The biggest housing issue in Korea is definitely skyrocketing home prices, especially in Seoul.", '한국의 가장 큰 주거 문제는 단연 치솟는 집값이에요, 특히 서울이요.'],
      ['Body', "Over the past decade, apartment prices in Seoul have more than doubled. An average apartment now costs over a million dollars. That means young people can't buy a home with their salary alone. Even if you saved every single penny, it'd take over twenty years. One of my coworkers just gave up and said he'll rent for the rest of his life.", '지난 10년간 서울 아파트값은 두 배 넘게 올랐어요. 평균 아파트가 이제 10억이 넘어요. 그러니까 젊은 사람들은 월급만으로는 집을 살 수 없어요. 한 푼도 안 쓰고 모아도 20년 넘게 걸릴 거예요. 제 동료 한 명은 그냥 포기하고 평생 월세 살겠대요.'],
      ['Body', "This matters because it affects so many other things. Since housing is so expensive, many young couples are putting off getting married or having kids. That's one of the reasons Korea has the lowest birth rate in the world. On top of that, the gap between people who own homes and those who don't keeps getting wider.", '이게 중요한 이유는 다른 많은 것에 영향을 미치기 때문이에요. 집이 너무 비싸서 많은 젊은 커플이 결혼이나 출산을 미루고 있어요. 그게 한국 출산율이 세계 최저인 이유 중 하나예요. 게다가 집이 있는 사람과 없는 사람의 격차도 계속 벌어지고 있어요.'],
      ['Conclusion', "The government has tried supplying more public housing, but it hasn't made much of a difference yet. I really hope they come up with a better solution soon.", '정부가 공공주택을 더 공급하려고 했지만 아직 큰 변화는 없어요. 빨리 더 나은 해결책이 나오길 정말 바라요.']
    ],
    v: [['skyrocketing', '치솟는'], ['more than double', '두 배 넘게 오르다'], ['save every single penny', '한 푼도 안 쓰고 모으다'], ['give up', '포기하다'], ['put off', '미루다'], ['birth rate', '출산율'], ['the gap ~ keeps getting wider', '격차가 계속 벌어지다'], ["make much of a difference", '큰 변화를 가져오다'], ['come up with', '(해결책을) 내놓다']]
  }, {
    t: '이슈', q: 'What are some environmental issues that people in your country are concerned about? What is being done to solve them?',
    qk: '당신 나라 사람들이 우려하는 환경 문제는 무엇인가요? 해결을 위해 어떤 노력을 하고 있나요?',
    tip: '문제(플라스틱) → 원인(배달·택배) → 놀라운 사실(재활용률) → 대책(규제·제로웨이스트) → 의견. 친구 사례로 개인적 연결고리를.',
    p: [
      ['MP', "One of the biggest environmental issues in Korea right now is plastic waste, and honestly, it's gotten a lot worse in recent years.", '지금 한국의 가장 큰 환경 문제 중 하나는 플라스틱 쓰레기예요. 솔직히 최근 몇 년간 훨씬 심해졌어요.'],
      ['Body', "Since the pandemic, people have been ordering delivery food much more often, and every meal comes in several plastic containers. Plus, online shopping means tons of packaging. Even though Korea has a great recycling system, a lot of plastic can't actually be recycled because it's dirty or mixed with other materials. I was shocked when I read that only a fraction of it actually gets recycled.", '팬데믹 이후 사람들이 배달 음식을 훨씬 자주 시키는데, 한 끼마다 플라스틱 용기가 여러 개 따라와요. 게다가 온라인 쇼핑은 엄청난 포장재를 뜻하죠. 한국 재활용 시스템이 훌륭하긴 해도, 더럽거나 다른 재질과 섞여서 실제로는 재활용 안 되는 플라스틱이 많아요. 실제로 재활용되는 건 극히 일부라는 기사를 읽고 충격받았어요.'],
      ['Body', "There are some efforts to fix this, though. Cafés can't give out plastic cups to customers drinking inside anymore, and big supermarkets stopped providing plastic bags. Some delivery apps also let you choose 'no disposable utensils.' And a lot of young people are joining the zero-waste movement. My friend even brings her own containers when she gets takeout.", '그래도 해결하려는 노력들이 있어요. 카페는 매장 안에서 마시는 손님에게 더 이상 플라스틱 컵을 줄 수 없고, 대형마트는 비닐봉지 제공을 중단했어요. 일부 배달 앱은 "일회용 수저 안 받기"를 선택할 수 있게 해요. 그리고 많은 젊은이들이 제로웨이스트 운동에 참여하고 있어요. 제 친구는 포장할 때 자기 용기를 가져가기까지 해요.'],
      ['Conclusion', "I think these are good first steps, but we need stronger rules for companies too, since they produce most of the packaging. Personally, I've started bringing a tumbler everywhere.", '좋은 첫걸음이라고 생각하지만, 포장재 대부분을 만드는 건 기업이니까 기업에 대한 더 강한 규제도 필요해요. 개인적으로 저는 어디든 텀블러를 들고 다니기 시작했어요.']
    ],
    v: [['plastic waste', '플라스틱 쓰레기'], ['get (a lot) worse', '(훨씬) 나빠지다'], ['come in', '~에 담겨 오다'], ['packaging', '포장재'], ['be mixed with', '~와 섞이다'], ['a fraction of', '~의 극히 일부'], ['give out', '나눠주다'], ['disposable utensils', '일회용 수저'], ['zero-waste movement', '제로웨이스트 운동'], ['takeout', '포장 음식'], ['a good first step', '좋은 첫걸음']]
  }, {
    t: '이슈', q: 'What concerns do people have about social media, especially for young people? Why are people worried?',
    qk: '사람들은 소셜미디어, 특히 젊은 층의 사용에 대해 어떤 우려를 갖고 있나요? 왜 걱정하나요?',
    tip: '우려를 2~3개(비교·중독·사이버폭력)로 나눠 "Another big concern is"로 연결하세요. 동료 딸 사례(타인의 감정)가 결정적인 디테일.',
    p: [
      ['MP', "These days, a lot of people are worried that social media is hurting young people's mental health.", '요즘 많은 사람들이 소셜미디어가 젊은이들의 정신 건강을 해치고 있다고 걱정해요.'],
      ['Body', "On Instagram or TikTok, everyone posts only the best moments of their lives: fancy trips, perfect bodies, expensive restaurants. So young people constantly compare themselves to others and feel like their own lives aren't good enough. A coworker told me his teenage daughter once deleted a photo because it didn't get enough likes. That really broke my heart.", '인스타그램이나 틱톡엔 모두가 인생 최고의 순간만 올려요. 화려한 여행, 완벽한 몸매, 비싼 식당이요. 그래서 젊은이들은 끊임없이 남과 자신을 비교하고 자기 삶이 부족하다고 느껴요. 회사 동료 말로는 십대 딸이 "좋아요"가 충분히 안 달려서 사진을 지운 적이 있대요. 정말 마음이 너무 아팠어요.'],
      ['Body', "Another big concern is addiction. The apps are designed to keep you scrolling, so it's really easy to lose hours without realizing it. Teenagers who spend a lot of time on social media tend to sleep less and have trouble focusing. And then there's cyberbullying, which is especially harmful because it follows you home, twenty-four seven.", '또 다른 큰 우려는 중독이에요. 앱들이 계속 스크롤하게 만들어지도록 설계돼서, 모르는 사이에 몇 시간씩 날리기 정말 쉬워요. 소셜미디어에 시간을 많이 쓰는 십대들은 잠을 덜 자고 집중하기 어려워하는 경향이 있어요. 그리고 사이버 폭력도 있는데, 24시간 내내 집까지 따라오기 때문에 특히 해로워요.'],
      ['Conclusion', "Social media is a double-edged sword. Some countries are even talking about banning social media for kids under sixteen. I'm not sure a total ban is the answer, but I definitely think parents and schools need to teach kids how to use it in a healthy way.", '소셜미디어는 양날의 검이에요. 어떤 나라들은 16세 미만 아이들의 소셜미디어 사용을 금지하는 것까지 논의하고 있어요. 전면 금지가 답인지는 모르겠지만, 부모와 학교가 아이들에게 건강하게 사용하는 법을 가르쳐야 한다고 확신해요.']
    ],
    v: [['mental health', '정신 건강'], ['compare oneself to', '자신을 ~와 비교하다'], ['good enough', '충분히 괜찮은'], ['likes', '좋아요(수)'], ['break my heart', '마음을 아프게 하다'], ['addiction', '중독'], ['keep you scrolling', '계속 스크롤하게 만들다'], ['have trouble ~ing', '~하는 데 어려움을 겪다'], ['cyberbullying', '사이버 폭력'], ['twenty-four seven', '24시간 내내'], ['ban', '금지하다']]
  }, {
    t: '이슈', q: 'What are some issues related to travel or tourism in your country? How do they affect people?',
    qk: '당신 나라의 여행·관광과 관련된 문제는 무엇인가요? 사람들에게 어떤 영향을 주나요?',
    tip: '개념(오버투어리즘) 정의 → 사례 2개(북촌, 제주)를 다른 각도로 → 지역 주민 친구의 말(타인) → 균형 잡힌 의견. 사례가 구체적일수록 AL.',
    p: [
      ['MP', "One issue that's been in the news a lot lately is overtourism, which is when popular places get way too many visitors.", '최근 뉴스에 많이 나오는 문제 중 하나는 오버투어리즘이에요. 인기 있는 곳에 방문객이 지나치게 몰리는 현상이죠.'],
      ['Body', "A good example is Bukchon Hanok Village in Seoul. It's a traditional neighborhood where people actually live. But thousands of tourists come every day, taking pictures, talking loudly, and sometimes even peeking into people's houses. The residents got so fed up that a lot of them moved out. Now the city has set curfew hours, so tourists can't visit late at night or early in the morning.", '좋은 예가 서울 북촌 한옥마을이에요. 실제로 사람들이 사는 전통 동네예요. 그런데 매일 수천 명의 관광객이 와서 사진 찍고, 시끄럽게 떠들고, 가끔은 남의 집 안을 들여다보기도 해요. 주민들이 너무 지쳐서 많이들 이사를 나갔어요. 지금은 시에서 통행 제한 시간을 정해서, 늦은 밤이나 이른 아침엔 관광객이 방문할 수 없어요.'],
      ['Body', "Jeju Island has a different problem. So many tourists and new hotels have caused traffic jams, water shortages, and a lot of trash on the beaches. To make matters worse, housing prices went up, so it's harder for locals to live there. My friend from Jeju says her hometown doesn't feel like home anymore.", '제주도는 또 다른 문제가 있어요. 너무 많은 관광객과 새 호텔들 때문에 교통 체증, 물 부족, 해변 쓰레기 문제가 생겼어요. 설상가상으로 집값이 올라서 현지인들이 살기 더 힘들어졌어요. 제주 출신 친구는 고향이 더 이상 고향 같지 않다고 해요.'],
      ['Conclusion', "Tourism is obviously great for the economy, but I think we need to find a better balance so that local people don't suffer. As a tourist, I try to be respectful and visit less crowded places.", '관광은 분명 경제에 좋지만, 지역 주민들이 고통받지 않도록 더 나은 균형을 찾아야 한다고 생각해요. 저도 관광객으로서 예의를 지키고 덜 붐비는 곳을 찾아가려고 해요.']
    ],
    v: [['overtourism', '과잉 관광'], ['in the news', '뉴스에 나오는'], ['peek into', '~을 들여다보다'], ['residents', '주민'], ['fed up', '진절머리가 난'], ['move out', '이사 나가다'], ['curfew', '통행 제한(시간)'], ['water shortage', '물 부족'], ['locals', '현지인'], ['find a balance', '균형을 찾다'], ['suffer', '고통받다'], ['respectful', '예의를 지키는']]
  }, {
    t: '이슈', q: 'What concerns do people have about artificial intelligence and jobs? Why are people worried?',
    qk: 'AI와 일자리에 대해 사람들은 어떤 우려를 갖고 있나요? 왜 걱정하나요?',
    tip: '이슈 구조: 문제 제시 → 내 업계의 실제 변화(근거) → 주변 사람 사례(번역가 친구) → 다른 시각(새 일자리) → 의견. 직접 겪은 변화가 가장 강력한 근거예요.',
    p: [
      ['MP', "A lot of people are worried that AI is going to take their jobs, and to be fair, I see why, because I've watched it change my own job.", '많은 사람이 AI가 일자리를 빼앗을까 봐 걱정하는데, 그럴 만도 해요. 제 일이 바뀌는 걸 직접 봤거든요.'],
      ['Body', "In my security team, AI tools now read millions of log records, spot strange activity, and even write the first drafts of our reports in seconds. Tasks that used to take a junior employee a whole day now take ten minutes. Last year, our company hired fewer new graduates than usual, and a lot of people think that's not a coincidence.", '우리 보안팀에선 이제 AI 도구가 수백만 건의 로그를 읽고, 이상한 활동을 잡아내고, 보고서 초안까지 몇 초 만에 써요. 신입이 하루 종일 걸리던 일이 이제 10분이면 끝나요. 작년에 회사가 신입을 평소보다 적게 뽑았는데, 많은 사람들이 그게 우연이 아니라고 생각해요.'],
      ['Body', "It's even harder for some of my friends. One friend has been a freelance translator for eight years, and she says her work has dropped by half, because clients just use AI translation and pay her a little to check it. She told me, 'I used to be a translator. Now I'm a proofreader for a machine.' On the other hand, some people argue that AI will create new jobs that don't exist yet, just like the internet did.", '제 친구들 중엔 더 힘든 경우도 있어요. 8년째 프리랜서 번역가인 친구는 일이 절반으로 줄었대요. 고객들이 그냥 AI 번역을 쓰고, 그걸 검토하는 데만 돈을 조금 준대요. 그 친구가 "예전엔 번역가였는데, 이젠 기계의 교정자야"라고 하더라고요. 반면에 인터넷이 그랬듯 AI도 아직 존재하지 않는 새로운 일자리를 만들 거라고 주장하는 사람들도 있어요.'],
      ['Conclusion', "I think both are true. Some jobs will disappear, so the government and companies need to help people learn new skills. Personally, I'm trying to become the person who uses AI best, not the person AI replaces.", '둘 다 맞다고 생각해요. 사라지는 일자리도 있을 테니 정부와 기업이 사람들이 새 기술을 배우도록 도와야 해요. 개인적으로는 AI에 대체되는 사람이 아니라 AI를 가장 잘 쓰는 사람이 되려고 노력하고 있어요.']
    ],
    v: [['take ~ jobs', '~의 일자리를 빼앗다'], ['I see why', '이유를 알겠다'], ['log records', '로그 기록'], ['junior employee', '신입·하급 직원'], ['new graduates', '신규 졸업생'], ['not a coincidence', '우연이 아닌'], ['drop by half', '절반으로 줄다'], ['proofreader', '교정자'], ['argue that', '~라고 주장하다'], ['replace', '대체하다']]
  }, {
    t: '이슈', q: 'What are some issues related to education in your country, such as private education? Why are these issues important?',
    qk: '사교육 같은 당신 나라의 교육 관련 문제는 무엇인가요? 왜 중요한가요?',
    tip: '문제(사교육 과열) → 구체적 사례(우리 집 학원비·작은아들 일정) → 사회적 파급(가계 부담·출산율·격차) → 대책 → 의견. 원인-결과 연결이 15번의 핵심.',
    p: [
      ['MP', "One of the biggest education issues in Korea is private education. Almost every student goes to private academies after school, and it's become a huge burden for families.", '한국의 가장 큰 교육 문제 중 하나는 사교육이에요. 거의 모든 학생이 방과 후 학원에 다니고, 그게 가정에 엄청난 부담이 됐어요.'],
      ['Body', "My own family is a good example. Our younger son is only nine, but he goes to English, math, and coding academies, and we spend more on those classes than on our monthly groceries. When I told my wife we should cut back, she said, 'If everyone else is doing it, we can't be the only ones who don't.' That's the real problem. It's not about learning anymore; it's about not falling behind.", '우리 집이 좋은 예예요. 작은아들이 겨우 아홉 살인데 영어, 수학, 코딩 학원에 다니고, 그 학원비가 한 달 식비보다 더 들어요. 아내한테 좀 줄이자고 했더니 "다들 하는데 우리만 안 시킬 순 없잖아"라고 하더라고요. 그게 진짜 문제예요. 이젠 배움이 아니라 뒤처지지 않는 게 목적이 된 거죠.'],
      ['Body', "This matters because it affects so many things. Kids lose their childhood and get stressed from a really young age. Parents feel so much financial pressure that some young couples say it's one of the reasons they don't want to have kids. And families who can't afford expensive academies feel like their children are already behind, so the gap between rich and poor keeps growing.", '이게 중요한 이유는 너무 많은 것에 영향을 주기 때문이에요. 아이들은 어린 시절을 잃고 아주 어릴 때부터 스트레스를 받아요. 부모들은 경제적 압박이 너무 커서, 일부 젊은 부부들은 그게 아이를 낳고 싶지 않은 이유 중 하나라고 말해요. 그리고 비싼 학원을 보낼 수 없는 가정은 아이가 벌써 뒤처졌다고 느껴서 빈부 격차가 계속 커져요.'],
      ['Conclusion', "The government has tried things like free after-school programs and online lectures, but competition for top universities is still the root cause. I think until that changes, private education won't really go away.", '정부는 무료 방과후 프로그램이나 온라인 강의 같은 걸 시도해 왔지만, 근본 원인은 여전히 명문대 입시 경쟁이에요. 그게 바뀌기 전까지 사교육은 사라지지 않을 거라고 생각해요.']
    ],
    v: [['private education', '사교육'], ['burden', '부담'], ['monthly groceries', '한 달 식비'], ['fall behind', '뒤처지다'], ["lose one's childhood", '어린 시절을 잃다'], ['financial pressure', '경제적 압박'], ["can't afford", '감당할 수 없다'], ['the gap between rich and poor', '빈부 격차'], ['root cause', '근본 원인'], ['go away', '사라지다']]
  }, {
    t: '이슈', q: 'What are some issues people in your country are concerned about regarding electric cars or new transportation technology?',
    qk: '전기차나 새로운 교통 기술과 관련해 당신 나라 사람들이 우려하는 문제는 무엇인가요?',
    tip: '장점을 짧게 인정 → 우려 2가지(충전 인프라, 화재 불안) → 주변 사례(전기차 산 동료) → 대책 → 균형 잡힌 의견. 자동차 돌발과 연결돼요.',
    p: [
      ['MP', "Electric cars are getting really popular in Korea, but people still have a few big concerns, mainly about charging and safety.", '한국에서 전기차가 정말 인기를 끌고 있지만, 사람들에겐 아직 몇 가지 큰 우려가 있어요. 주로 충전과 안전이요.'],
      ['Body', "The first issue is charging. Most Koreans live in apartments, and many older buildings only have a few chargers for hundreds of residents. My coworker bought an electric car last year, and she says finding an empty charger at night is like a war. Sometimes she has to wake up at six just to move her car. There have also been arguments between neighbors about people who leave their cars plugged in all day.", '첫 번째 문제는 충전이에요. 한국 사람 대부분이 아파트에 사는데, 오래된 단지 중엔 주민 수백 명에 충전기가 몇 대뿐인 곳이 많아요. 작년에 전기차를 산 동료는 밤에 빈 충전기를 찾는 게 전쟁 같대요. 가끔은 차를 옮기려고 새벽 여섯 시에 일어나야 한대요. 하루 종일 충전기에 꽂아두는 사람들 때문에 이웃끼리 다툼도 있었고요.'],
      ['Body', "The second concern is fire. A couple of years ago, an electric car caught fire in an underground parking lot of an apartment complex, and it damaged dozens of other cars. It was all over the news, and afterwards, some apartments even tried to ban electric cars from their underground parking lots. Battery fires are hard to put out, so people got really scared, even though experts say they're not more common than fires in regular cars.", '두 번째 우려는 화재예요. 몇 년 전에 한 아파트 지하주차장에서 전기차에 불이 나서 다른 차 수십 대가 피해를 입었어요. 뉴스에 대대적으로 나왔고, 그 후 일부 아파트는 지하주차장에 전기차 출입을 금지하려고까지 했어요. 배터리 화재는 끄기가 어려워서 사람들이 정말 겁을 먹었죠. 전문가들은 일반 차보다 화재가 더 잦은 건 아니라고 하는데도요.'],
      ['Conclusion', "I think electric cars are definitely the future, but the infrastructure and safety rules need to catch up. Until then, I can understand why people hesitate.", '전기차가 분명 미래라고 생각하지만, 인프라와 안전 규정이 따라와야 해요. 그때까지는 사람들이 망설이는 것도 이해가 돼요.']
    ],
    v: [['charging', '충전'], ['charger', '충전기'], ['resident', '주민'], ['like a war', '전쟁 같은'], ['plugged in', '(전원에) 꽂혀 있는'], ['catch fire', '불이 붙다'], ['underground parking lot', '지하주차장'], ['put out', '(불을) 끄다'], ['infrastructure', '기반 시설'], ['catch up', '따라잡다'], ['hesitate', '망설이다']]
  }, {
    t: '이슈', q: 'Many people are worried about their personal information being leaked or hacked. What concerns do people have, and what should be done about it?',
    qk: '많은 사람이 개인정보가 유출되거나 해킹될까 봐 걱정합니다. 어떤 우려가 있고, 어떻게 해야 할까요?',
    tip: '이슈 구조: 문제 제시(보안 담당자의 시선) → 근거 1(대형 유출 + 보이스피싱, 엄마 사례) → 근거 2(병원 의료 기록, 내 업무) → 해결책(기업 책임 + 개인 습관) → 개인적 실천. 내 직업이 곧 근거라 가장 자연스럽게 말할 수 있는 이슈예요.',
    p: [
      ['MP', "These days, almost everyone in Korea is worried about personal information leaks, and as someone who works in cybersecurity, I think they have good reason to be.", '요즘 한국에선 거의 모두가 개인정보 유출을 걱정하는데, 사이버보안 일을 하는 사람으로서 그럴 만한 이유가 충분하다고 생각해요.'],
      ['Body', "In the past few years, there have been huge data breaches at big Korean companies, like telecom companies and online shopping sites. Millions of people had their names, phone numbers, and addresses exposed. The scary part is what happens next. Criminals use that information for phishing. My mom has been targeted twice. A couple of years ago, a text pretending to be me almost got her, and last year, a man who knew her full name and address called, saying he was from the prosecutor's office. It's basically voice phishing with a script made from our own data.", '최근 몇 년 사이 통신사나 온라인 쇼핑몰 같은 대기업에서 대규모 개인정보 유출이 있었어요. 수백만 명의 이름, 전화번호, 주소가 드러났죠. 무서운 건 그다음이에요. 범죄자들이 그 정보로 피싱을 하거든요. 저희 엄마도 두 번이나 당할 뻔했어요. 2년쯤 전엔 저인 척한 문자에 속을 뻔하셨고, 작년엔 엄마 이름이랑 주소를 다 아는 남자가 검찰청이라며 전화했어요. 결국 우리 정보로 대본을 짠 보이스피싱인 셈이에요.'],
      ['Body', "Another big concern is hospitals. Medical records are actually worth more than credit card numbers on the black market, because you can cancel a card, but you can never change your medical history. That's exactly what my team worries about every day, since our ultrasound machines are connected to hospital networks.", '또 하나 큰 걱정은 병원이에요. 암시장에선 의료 기록이 신용카드 번호보다 더 비싸게 팔려요. 카드는 정지하면 되지만 병력은 절대 바꿀 수 없으니까요. 저희 초음파 기기가 병원 네트워크에 연결돼 있어서, 그게 바로 우리 팀이 매일 걱정하는 부분이에요.'],
      ['Conclusion', "I think the solution has two sides. Companies need to take security seriously and face real penalties when they leak data, not just say sorry. But people also need basic habits, like using different passwords and never clicking links in strange texts. Personally, I gave my parents one simple rule: if anyone asks for money on the phone, hang up and call me first.", '해결책엔 두 가지 면이 있다고 생각해요. 기업은 보안을 진지하게 여기고, 정보가 유출되면 사과만 할 게 아니라 실질적인 처벌을 받아야 해요. 하지만 개인도 비밀번호를 다르게 쓰고 이상한 문자의 링크는 절대 누르지 않는 기본 습관이 필요해요. 저는 부모님께 규칙을 딱 하나 드렸어요. 전화로 누가 돈 얘기를 하면 끊고 저한테 먼저 전화하시라고요.']
    ],
    v: [['personal information', '개인정보'], ['leak', '유출(되다)'], ['data breach', '정보 유출 사고'], ['telecom company', '통신사'], ['expose', '노출하다, 드러내다'], ['voice phishing', '보이스피싱'], ["prosecutor's office", '검찰청'], ['medical record', '의료 기록'], ['black market', '암시장'], ['take ~ seriously', '~을 진지하게 여기다'], ['penalty', '처벌, 벌금'], ['hang up', '전화를 끊다']]
  }, {
    t: '이슈', q: 'Korea has one of the lowest birth rates in the world. Why do you think young people are having fewer children, and what should be done?',
    qk: '한국은 세계에서 출산율이 가장 낮은 나라 중 하나입니다. 젊은 사람들이 왜 아이를 적게 낳는다고 생각하고, 어떻게 해야 할까요?',
    tip: '이슈 구조: 문제 제시(숫자: 출산율 1명 미만) → 원인 1(집값·교육비) → 원인 2(일과 육아 병행, 동생 부부 사례) → 해결책(제도 + 문화) → 개인 의견(아들 둘 아빠로서). 주변 사람 사례가 설득력을 높여요.',
    p: [
      ['MP', "Korea's birth rate is now less than one child per woman, and as a dad of two, I think about this issue a lot.", '한국의 출산율은 이제 여성 1명당 1명도 안 되는데, 아이 둘 아빠로서 이 문제를 많이 생각해요.'],
      ['Body', "The first reason is money. Housing in Seoul is incredibly expensive, and raising a child here costs a fortune, especially because of private academies. Most parents spend hundreds of thousands of won a month per child just on after-school classes. Many young couples look at those numbers and decide they simply can't afford it.", '첫째 이유는 돈이에요. 서울 집값은 엄청 비싸고, 여기서 아이를 키우는 데는 특히 학원 때문에 큰돈이 들어요. 대부분 부모가 방과 후 수업에만 아이 한 명당 한 달에 수십만 원을 써요. 많은 젊은 부부가 그 숫자를 보고 감당할 수 없다고 결정해요.'],
      ['Body', "The second reason is time. Long working hours make it really hard to raise kids, and many women still worry that having a baby will hurt their careers. My younger brother and his wife have been married for four years, and they both work late every night. They told me they'd love to have kids, but they can't imagine how they'd manage it.", '둘째 이유는 시간이에요. 긴 근무 시간 때문에 아이를 키우기가 정말 어렵고, 많은 여성이 아직도 아이를 낳으면 경력에 해가 될까 걱정해요. 제 남동생 부부는 결혼한 지 4년 됐는데 둘 다 매일 밤늦게까지 일해요. 아이를 정말 갖고 싶지만 어떻게 감당할지 상상이 안 된다고 하더라고요.'],
      ['Conclusion', "The government has spent a lot of money on cash support, but I don't think money alone will fix it. It all comes down to time. Companies need to let both parents leave on time and take parental leave without fear. Having two boys is exhausting, but it's the best thing in my life, and I wish more people felt they could choose it.", '정부가 현금 지원에 많은 돈을 썼지만, 돈만으로는 해결되지 않을 것 같아요. 결국 시간 문제예요. 회사가 엄마 아빠 모두 제시간에 퇴근하고 눈치 보지 않고 육아휴직을 쓰게 해줘야 해요. 아들 둘 키우는 게 정말 힘들지만 제 인생 최고의 일이고, 더 많은 사람이 그걸 선택할 수 있다고 느꼈으면 좋겠어요.']
    ],
    v: [['birth rate', '출산율'], ['raise a child', '아이를 키우다'], ['cost a fortune', '큰돈이 들다'], ['private academy', '학원'], ["can't afford", '감당할 여유가 없다'], ['working hours', '근무 시간'], ["hurt one's career", '경력에 해가 되다'], ['manage', '감당하다, 해내다'], ['cash support', '현금 지원'], ['leave on time', '제시간에 퇴근하다'], ['parental leave', '육아휴직']]
  }, {
    t: '이슈', q: 'Korea is becoming an aging society. What problems does this cause, and how are people dealing with them?',
    qk: '한국은 고령화 사회가 되어가고 있습니다. 이것이 어떤 문제를 일으키고, 사람들은 어떻게 대처하고 있나요?',
    tip: '이슈 구조: 문제 제시(65세 이상 20% 돌파) → 문제 1(연금·일하는 인구 감소) → 문제 2(외로움·디지털 소외, 부모님 사례) → 대처(정부·기업·가족) → 개인 실천(키오스크 연습). 15번 개인정보 답변의 보이스피싱 이야기와 연결할 수 있어요.',
    p: [
      ['MP', "Korea is aging faster than almost any other country. More than one in five people is now over sixty-five, and I can already feel the effects in my own family.", '한국은 거의 어느 나라보다 빠르게 늙어가고 있어요. 이제 다섯 명 중 한 명 이상이 65세가 넘었고, 저도 우리 가족 안에서 이미 그 영향을 느껴요.'],
      ['Body', "The biggest worry is money. There are fewer young workers paying into the national pension, and more retirees depending on it. A lot of people my age are worried that the pension will run out before we retire. That's why many older people keep working well into their seventies, often in low-paying jobs like parking attendants or delivery.", '가장 큰 걱정은 돈이에요. 국민연금을 내는 젊은 노동자는 줄고, 연금에 기대는 은퇴자는 늘어나요. 제 또래들은 우리가 은퇴하기 전에 연금이 바닥날까 봐 많이 걱정해요. 그래서 많은 어르신이 주차 관리나 배달 같은 저임금 일로 70대까지 계속 일하세요.'],
      ['Body', "The other problem is loneliness and the digital gap. Everything has moved to apps and kiosks, and older people get left behind. My parents are pretty healthy, but my mom once stood at a café kiosk for five minutes and finally left without ordering. Older people living alone are also the main targets of phone scams.", '또 하나는 외로움과 디지털 격차예요. 모든 게 앱과 키오스크로 옮겨가면서 어르신들이 뒤처져요. 우리 부모님은 꽤 건강하신 편인데, 엄마가 한번은 카페 키오스크 앞에서 5분을 서 계시다가 결국 주문을 못 하고 나오셨어요. 혼자 사시는 어르신들은 전화 사기의 주요 표적이기도 해요.'],
      ['Conclusion', "Some things are improving. Community centers offer free smartphone classes, and some kiosks now have a simple mode with big buttons. But families matter too. Every Sunday, my sons practice ordering on apps with their grandparents. The boys think they're the teachers, and to be fair, they are.", '나아지는 것도 있어요. 주민센터에서 무료 스마트폰 교실을 열고, 일부 키오스크엔 큰 버튼이 있는 쉬운 모드가 생겼어요. 그래도 가족의 역할도 중요해요. 매주 일요일 아들들이 할머니 할아버지랑 앱으로 주문하는 연습을 해요. 아이들은 자기들이 선생님이라고 생각하는데, 사실 틀린 말도 아니에요.']
    ],
    v: [['age', '늙다, 고령화되다'], ['effect', '영향'], ['national pension', '국민연금'], ['retiree', '은퇴자'], ['depend on', '~에 의존하다'], ['run out', '바닥나다'], ['well into', '~까지 한참'], ['digital gap', '디지털 격차'], ['get left behind', '뒤처지다'], ['community center', '주민센터'], ['matter', '중요하다']]
  }, {
    t: '이슈', q: 'Many people in your country work long hours. What concerns do people have about work-life balance, and what is being done about it?',
    qk: '당신 나라의 많은 사람이 오래 일합니다. 일과 삶의 균형에 대해 어떤 우려가 있고, 어떤 노력이 이뤄지고 있나요?',
    tip: '이슈 구조: 문제 제시(OECD 최장 근무 수준, 워라밸) → 근거 1(번아웃·건강, 팀원 사례) → 근거 2(퇴근 후 단톡방 업무) → 변화(주 52시간, 유연근무, 퇴근 후 연락 금지 논의) → 개인 의견. 보안 일의 새벽 호출을 솔직하게 넣어요.',
    p: [
      ['MP', "Koreans still work some of the longest hours among developed countries, so work-life balance, or wolabal as we call it, has become a really hot topic.", '한국인은 아직도 선진국 중에서 가장 오래 일하는 편이라, 일과 삶의 균형, 우리가 워라밸이라고 부르는 게 정말 뜨거운 주제가 됐어요.'],
      ['Body', "The biggest concern is burnout. People work late, eat dinner at their desks, and then answer messages at home. Last year, one of my teammates, a brilliant engineer in his thirties, had to take two months off because of stress and insomnia. He said he hadn't had a full weekend off in almost a year.", '가장 큰 걱정은 번아웃이에요. 늦게까지 일하고, 책상에서 저녁을 먹고, 집에 가서도 메시지에 답해요. 작년에 30대인 정말 뛰어난 엔지니어 팀원 한 명이 스트레스와 불면증 때문에 두 달을 쉬어야 했어요. 거의 1년 동안 주말을 온전히 쉰 적이 없었대요.'],
      ['Body', "Smartphones made it worse. Work chats never stop, so even when you're home, you're not really off. I'm guilty of this too. In security, if something happens at two a.m., my phone rings, and I have to answer. My wife jokes that my phone is the third child in our family.", '스마트폰이 상황을 더 나쁘게 만들었어요. 업무 단톡방이 쉬지 않아서 집에 있어도 진짜 쉬는 게 아니에요. 저도 할 말이 없어요. 보안 일은 새벽 2시에 무슨 일이 생기면 전화가 오고 받아야 하거든요. 아내는 제 휴대폰이 우리 집 셋째라고 농담해요.'],
      ['Conclusion', "Things are slowly getting better. There's now a fifty-two-hour weekly limit, flexible working hours are common, and some companies block work messages after seven p.m. My team now takes turns being on call, so the rest of us can actually rest. The bottom line is, rest has to be planned, not just hoped for.", '상황은 조금씩 나아지고 있어요. 이제 주 52시간 상한이 있고, 유연근무도 흔해졌고, 어떤 회사는 저녁 7시 이후 업무 메시지를 막아요. 우리 팀도 이제 돌아가며 비상 대기를 해서 나머지는 진짜 쉴 수 있어요. 결론은요, 휴식은 바라는 게 아니라 계획하는 거예요.']
    ],
    v: [['developed country', '선진국'], ['work-life balance', '일과 삶의 균형'], ['burnout', '번아웃, 극도의 피로'], ['take ~ off', '~ 동안 쉬다'], ['insomnia', '불면증'], ['be guilty of', '~의 잘못이 있다'], ['limit', '상한, 제한'], ['flexible working hours', '유연근무'], ['take turns', '번갈아 하다'], ['on call', '비상 대기 중인'], ['hope for', '~을 바라다']]
  }, {
    t: '이슈', q: "What are some concerns people in your country have about air pollution or fine dust? How does it affect people's daily lives?",
    qk: '당신 나라 사람들이 대기오염이나 미세먼지에 대해 어떤 걱정을 하나요? 사람들의 일상에 어떤 영향을 주나요?',
    tip: '이슈 구조: 문제 제시(봄철 미세먼지, 회색 하늘) → 일상 영향(마스크, 앱 확인, 야외활동 취소, 아이들 체육 실내로) → 건강 걱정(작은아들 기침) → 대책(공기청정기, 석탄 발전 감축, 차량 2부제) → 의견.',
    p: [
      ['MP', "One of the biggest concerns in Korea, especially in spring, is fine dust. On bad days, the sky over Seoul turns gray, and you can't even see the mountains.", '한국에서 특히 봄에 가장 큰 걱정 중 하나는 미세먼지예요. 심한 날엔 서울 하늘이 회색으로 변해서 산도 안 보여요.'],
      ['Body', "It really changes daily life. Every morning, I check an air quality app before checking the weather. If it's red, the boys wear masks to school, their PE classes move indoors, and our weekend plans at the park get canceled. Fine dust is tiny enough to get deep into your lungs, and my younger son starts coughing on those days. It's scary as a parent.", '미세먼지는 일상을 정말 바꿔놓아요. 매일 아침 날씨보다 공기질 앱을 먼저 확인해요. 빨간색이면 아이들은 마스크를 쓰고 학교에 가고, 체육 수업은 실내로 옮겨지고, 주말 공원 계획은 취소돼요. 미세먼지는 폐 깊숙이 들어갈 만큼 작은데, 작은아들은 그런 날이면 기침을 시작해요. 부모로서 무서워요.'],
      ['Body', "People argue a lot about the causes. Part of it comes from coal power plants and diesel cars in Korea, and part of it blows over from other countries in spring. Because it isn't only a local problem, many people feel helpless about it.", '원인에 대해선 논쟁이 많아요. 일부는 한국의 석탄 발전소와 경유차에서 나오고, 일부는 봄에 다른 나라에서 날아와요. 우리만의 문제가 아니다 보니 많은 사람이 무력감을 느껴요.'],
      ['Conclusion', "Things are improving slowly. The government has closed some old coal plants and limits old diesel cars on bad days, and the number of very bad days has dropped. But I think it needs cooperation between countries. Until then, the air purifier in our boys' room runs all spring.", '상황은 천천히 나아지고 있어요. 정부가 오래된 석탄 발전소 일부를 폐쇄하고, 심한 날엔 노후 경유차 운행을 제한해서 매우 나쁜 날이 줄었어요. 하지만 나라 간 협력이 필요하다고 생각해요. 그때까지 우리 아이들 방 공기청정기는 봄 내내 돌아가요.']
    ],
    v: [['fine dust', '미세먼지'], ['air quality', '공기질'], ['PE class', '체육 수업'], ['indoors', '실내로'], ['lungs', '폐'], ['cough', '기침하다'], ['argue a lot about', '~에 대해 논쟁이 많다'], ['power plant', '발전소'], ['blow over', '날아오다'], ['helpless', '무력한'], ['cooperation', '협력'], ['air purifier', '공기청정기']]
  }, {
    t: '이슈', q: 'Fake news and false information spread quickly online these days. What concerns do people have about this, and what can be done?',
    qk: '요즘 가짜 뉴스와 허위 정보가 온라인에서 빠르게 퍼집니다. 사람들은 어떤 걱정을 하고, 무엇을 할 수 있을까요?',
    tip: '이슈 구조: 문제 제시(가짜 뉴스·딥페이크) → 근거 1(가족 단톡방의 가짜 건강 정보, 아빠 사례) → 근거 2(딥페이크 목소리 사기, 보안 업무) → 해결책(플랫폼 책임 + 미디어 교육 + 가족 암호) → 의견. 14번 뉴스 답변과 소재를 공유해요.',
    p: [
      ['MP', "Fake news has become a huge concern, and with AI, it's getting harder and harder to tell what's real. As a security person, this is something I deal with at work and at home.", '가짜 뉴스는 큰 걱정거리가 됐고, AI 때문에 뭐가 진짜인지 구별하기가 점점 어려워지고 있어요. 보안 일을 하는 사람으로서 회사에서도 집에서도 다루는 문제예요.'],
      ['Body', "A lot of false information spreads through family group chats. My dad once forwarded a message saying that drinking hot water every hour would prevent a virus. It came with a fake logo from a famous hospital. He believed it because his friend sent it, and he'd already shared it with twenty people before I could stop him.", '많은 허위 정보가 가족 단톡방으로 퍼져요. 아빠가 한번은 매시간 뜨거운 물을 마시면 바이러스를 막을 수 있다는 메시지를 전달하신 적이 있어요. 유명 병원 가짜 로고까지 붙어 있었어요. 친구가 보내서 믿으셨고, 제가 말리기도 전에 이미 스무 명한테 공유하셨어요.'],
      ['Body', "Deepfakes are even more dangerous. Criminals can now copy someone's voice from a short video. At work, we've seen cases where a fake voice of an executive called an employee and asked for an urgent money transfer. If it can fool trained employees, it can definitely fool my parents.", '딥페이크는 훨씬 더 위험해요. 이제 범죄자들은 짧은 영상만으로 누군가의 목소리를 복제할 수 있어요. 회사에서도 임원의 가짜 목소리로 직원에게 전화해서 급한 송금을 요구한 사례를 봤어요. 교육받은 직원도 속는다면 우리 부모님은 당연히 속으실 수 있죠.'],
      ['Conclusion', "I think platforms need to label AI-made content clearly, and schools should teach kids how to check sources. But there's also something simple every family can do. We made a family password. If anyone calls asking for money, even if it sounds exactly like me, they have to say the password first.", '플랫폼은 AI로 만든 콘텐츠에 확실히 표시를 해야 하고, 학교는 아이들에게 출처 확인하는 법을 가르쳐야 한다고 생각해요. 하지만 모든 가족이 할 수 있는 간단한 방법도 있어요. 우리는 가족 암호를 만들었어요. 누가 돈 얘기로 전화하면, 목소리가 저와 똑같더라도 먼저 암호를 말해야 해요.']
    ],
    v: [["tell what's real", '무엇이 진짜인지 구별하다'], ['false information', '허위 정보'], ['forward', '전달하다'], ['prevent', '예방하다, 막다'], ['before I could', '내가 ~하기도 전에'], ['criminal', '범죄자'], ['urgent', '긴급한'], ['money transfer', '송금'], ['fool', '속이다'], ['label', '표시하다'], ['check sources', '출처를 확인하다']]
  }]
}];

window.TIPS = {
  layout: [
    ['1', '자기소개', '채점 비중 낮음. 40~60초 워밍업'],
    ['2–4', '서베이 콤보', '묘사 → 루틴/과거경험 → 과거경험'],
    ['5–7', '서베이/돌발 콤보', '6-6은 과거경험·비교 비중이 높음'],
    ['8–10', '서베이/돌발 콤보', '묘사도 과거→현재 비교로 확장'],
    ['11', 'RP 질문하기', '상황 설명 + 질문 3개, 대답에 반응하기'],
    ['12', 'RP 문제 해결', '상황 설명 + 대안1(거절) + 대안2(수락)'],
    ['13', 'RP 관련 경험', 'Problem 과거경험: MP → Body → Conclusion'],
    ['14', '비교/변화', 'Time: 과거 vs 현재 / Non-Time: A vs B'],
    ['15', '사회적 이슈', '우려·이슈 + 근거 + 예시 + 의견']
  ],
  rules: [
    ['6-6을 고르는 이유', '6-6에서는 묘사·습관 같은 중급 질문보다 과거경험·비교 같은 고급 질문이 더 많이 나와요. 고급 질문에 잘 답할 기회가 많을수록 AL 가능성이 올라가요.'],
    ['MP(첫 문장)가 점수를 좌우', '첫 문장은 포괄적인 말("I like my phone") 대신 구체적인 토픽("I like the camera")으로. 과거경험이면 두 번째 문장에서 바로 "언제"를 말하세요. 첫 30초에 답변의 인상이 결정돼요.'],
    ['과거경험 질문 5가지 유형', '① 첫 경험 ② 최근 경험 ③ 특별한/기억에 남는 경험 ④ 어린 시절 경험 ⑤ 문제 경험(RP13). 주제마다 이 다섯 가지 중 2~3개를 미리 떠올려 두세요.'],
    ['사실 + 감정 + 다른 사람의 감정', '사실만 말하면 IM, 감정까지 넣으면 IH, 다른 사람의 반응·감정까지 넣으면 AL 수준의 디테일이 돼요. 예: "아들이 너무 미안해서 용돈으로 케이스를 사줬어요."'],
    ['모든 답변에 대조 보여주기', '묘사든 경험이든 "좋은 점만" 말하지 말고 반대 측면을 한 번 꺾어 주세요. 예: 카메라는 최고인데 폰 자체는 무겁고 별로 / 그 순간엔 아들이 미웠지만 일부러 그런 건 아니라는 걸 앎.'],
    ['묘사 질문 = 비교 전략', '묘사도 MP → 과거 → 현재 → 결론 구조로 풀면 과거·현재 시제를 모두 보여줄 수 있어 고급 답변이 돼요.'],
    ['속도와 어휘 운용', 'MP는 쉬운 단어로 천천히, Body에서 원래 속도로 관용구·고급 어휘를 쓰세요. f/p, r/l 발음 구분에 신경 쓰고, 답변 후 잠깐 멈춰 다음 질문을 준비하세요.']
  ],
  structures: [
    ['과거경험 · RP13', 'MP → Body → Conclusion'],
    ['묘사 · 비교 · 14번(Time)', 'MP → Past → Present → Conclusion'],
    ['14번(Non-Time)', 'General MP → A → B → Conclusion'],
    ['RP11 질문하기', 'Opening → Q1 → Q2 → Q3 → Wrap-up'],
    ['RP12 문제 해결', 'Opening → Suggestion 1 (NO) → Suggestion 2 (YES) → Wrap-up']
  ],
  phrases: [
    ['시간 벌기', ["Oh, that's a good question.", 'Let me think for a sec...', 'Hmm, how should I put this?', "Oh, that's a tough one."]],
    ['자연스러운 필러', ['You know,', 'I mean,', 'Honestly, / To be honest,', 'Like,', "And you know what?", 'If you get my drift.']],
    ['대조·전환', ["But I've got to say,", 'On the other hand,', 'That said,', "But these days, it's a whole different story.", 'Moving on to ~,']],
    ['과거 회상', ['Back when I was ~,', 'Back in the day,', "I'll never forget the time when ~", 'This was, like, two weeks ago.']],
    ['감정 표현', ['My heart just sank.', 'I was over the moon.', 'It really hit me hard.', 'I burst out laughing.', 'I was so touched.']],
    ['마무리', ["So yeah, that's pretty much it.", 'Looking back, ~', 'It is what it is.', 'Lesson learned.', 'Overall, ~']]
  ]
};

// 내 설정 요약: 모든 답변이 이 설정을 공유함. 시험장에서 답변끼리 말이 엇갈리지 않게 한 화면에 모아 둠
window.PERSONA = [
  ['👤 나', [
    ['이름', '김환준 (Hwanjun Kim)', "My name is Hwanjun Kim."],
    ['나이', '40대 초반', "I'm in my early forties."],
    ['직장', '삼성메디슨 (초음파 기기 제조사) 서울 사무실', "I work for Samsung Medison. We make ultrasound machines."],
    ['업무', '사이버보안 담당, 경력 15년', "I'm in charge of cybersecurity. I've been working in security for over fifteen years."],
    ['출퇴근', '지하철, 집에서 회사까지 40분, 환승 한 번', "It takes about forty minutes, door to door."]
  ]],
  ['👨‍👩‍👦‍👦 가족', [
    ['아내', '서윤 (Seoyun)', "My wife, Seoyun"],
    ['아들', '큰아들 11살 (5학년), 작은아들 9살', "I have two boys. They're eleven and nine."],
    ['부모님', '20분 거리 마당 있는 주택, 아빠 차를 빌려 씀 (내 차 없음)', "I don't own a car, so I borrow my dad's."],
    ['남동생', '결혼 4년 차, 아이 없음 · 누나는 없음', "My younger brother is married, but they don't have kids yet."],
    ['사촌', '태호 형 (음악을 알려준 사촌)', "My older cousin, Taeho, got me into music."],
    ['반려견', '뭉치, 흰색 수컷 포메라니안 8살, 보호소 입양, 부모님 댁에 삶', "My parents' dog, Mungchi, is an eight-year-old Pomeranian."]
  ]],
  ['🏠 집·동네', [
    ['집', '강동구 아파트 12층, 방 3개, 남향 거실 창', "I live in a three-bedroom apartment on the 12th floor."],
    ['이사', '3년 전 이사 옴 (장마 첫날)', "We moved in about three years ago."],
    ['동네', '한강까지 걸어서 10분, 광나루 한강공원, 집 근처 개울(조깅)', "It's about ten minutes' walk from the Han River."],
    ['단골', '모퉁이 빵집(소금빵), 국숫집, 역 근처 전통시장, 집 근처 공공도서관', "Almost everything my family needs is within walking distance."],
    ['이웃', '옆집 혼자 사시는 할머니 (선풍기·문 잠김 때 도와주심)', "The elderly lady next door is like a grandmother to my boys."]
  ]],
  ['💼 회사 사람들', [
    ['팀', '보안팀 약 10명, 키카드로 잠긴 별도 방', "There are about ten people on my team."],
    ['팀장', 'Daniel, 50대, 가장 침착한 사람', "My team leader, Daniel, is the calmest person I know."],
    ['막내', '지우, 악성코드 분석, 아이스 아메리카노 하루 4잔', "Our youngest member, Jiwoo, is addicted to coffee."],
    ['동료', '민수, 50대, 매일 아침 수영하는 건강왕', "My coworker Minsu is the healthiest person I know."]
  ]],
  ['🧑‍🤝‍🧑 친구', [
    ['절친', '민지 (대학 1학년 통계 수업에서 만남, 2년 전 결혼식에서 축가)', "My closest friend, Minji, and I met in college."],
    ['대학 친구들', '금요일 밤 온라인 게임(롤), 한 달에 한 번 가평 캠핑', "Every Friday night, we play an online game together."],
    ['어릴 적 친구', '유나 (초등학교 단짝, 호주로 이민, 인스타로 재회)', "I found my best friend from elementary school on Instagram."]
  ]],
  ['🎯 취향·단골 장소', [
    ['영화', '스릴러, 반전 있는 영화', "I'm really into thrillers."],
    ['음악', 'R&B, 인디', "I'm mostly into R&B and indie music."],
    ['책', '논픽션, 유발 하라리', "My favorite writer is Yuval Noah Harari."],
    ['야구', 'LG 트윈스 팬 (1994년 아빠와 잠실 첫 직관)', "I've supported the LG Twins since I was a kid."],
    ['카페', '회사 근처 골목 Slow Morning', "My favorite café is a tiny coffee shop near my office."],
    ['운동', '회사 건물 지하 24시 헬스장, 집 근처 구민체육센터 수영, 개울가 조깅', "I go to a 24-hour gym right below my office building."],
    ['특기 요리', '김치볶음밥 (엄마에게 배움)', "My specialty is kimchi fried rice."]
  ]],
  ['✈️ 자주 나오는 장소', [
    ['국내', '강릉(단골 여행지), 경주(어릴 때 길 잃음), 전주(최근 가족 여행), 을왕리(해변), 가평(캠핑)', "Whenever I want a short getaway, I go to Gangneung."],
    ['해외', '교토(가족), 바르셀로나(소매치기), 방콕(첫 해외여행), 뒤셀도르프(출장)', "One country that really left an impression on me is Japan."],
    ['산', '북한산(단골), 아차산(아들들 첫 등산), 한라산(민지와)', "The mountain I go to the most is Bukhansan."]
  ]]
];

// 스토리 재활용 지도: 에피소드 하나를 여러 질문에 돌려 쓰면 외울 이야기 수가 줄어듦
// home: 그 이야기가 들어 있는 답변 ID, also: 같은 이야기를 쓴 다른 답변, fit: [주제 ID, 이렇게 쓰면 되는 질문]
window.STORIES = [
  { icon: '❄️', title: '폭설 속 아들 생일 귀환', line: "I almost missed my younger son's birthday because of a snowstorm in Germany.",
    home: 'biztrip-3', also: [], fit: [['weather', '날씨 때문에 겪은 일'], ['overseas', '해외여행 중 문제'], ['appoint', '약속에 늦을 뻔한 경험'], ['friends', '가족과의 기억에 남는 일']] },
  { icon: '💻', title: '지하철에 두고 내린 노트북', line: "I left my laptop on the subway, and it turned into a stressful but heartwarming day.",
    home: 'transport-1', also: ['transport-3'], fit: [['rp-bank', '13번: 중요한 물건을 잃어버린 경험'], ['tech', '기기 때문에 곤란했던 일'], ['work', '회사에서 기억에 남는 일']] },
  { icon: '🫧', title: '세탁기 홍수', line: "My washing machine flooded my bathroom last winter.",
    home: 'home-2', also: [], fit: [['rp-repair', '13번: 산 물건에 문제가 생긴 경험'], ['chores', '집안일하다 생긴 일'], ['neighbor', '이웃과 있었던 일(아랫집 누수)']] },
  { icon: '👔', title: '분홍색이 된 흰 셔츠', line: "I turned all my white work shirts pink right before a big presentation.",
    home: 'chores-2', also: [], fit: [['fashion', '옷 때문에 생긴 실수'], ['work', '중요한 발표 날 있었던 일'], ['shopping', '급하게 물건을 산 경험']] },
  { icon: '🎣', title: '회사를 속일 뻔한 피싱 메일', line: "A fake email almost tricked half our company.",
    home: 'industry-2', also: [], fit: [['work', '회사에서 기억에 남는 일'], ['internet', '인터넷 관련 기억에 남는 일'], ['adv15', '15번: 개인정보·해킹 이슈의 근거']] },
  { icon: '📞', title: '엄마가 당할 뻔한 문자 사기', line: "My mom got a text that looked like it came from me.",
    home: 'bank-2', also: ['adv15-7'], fit: [['tech', '휴대폰 관련 문제'], ['internet', '인터넷의 위험'], ['adv15', '15번: 고령화·가짜 뉴스 이슈의 근거']] },
  { icon: '🐶', title: '하루 동안 사라진 뭉치', line: "Mungchi went missing for almost a whole day.",
    home: 'pet-2', also: [], fit: [['town', '동네에서 기억에 남는 일'], ['neighbor', '이웃이 도와준 일'], ['sns', 'SNS 덕분에 생긴 일']] },
  { icon: '🔩', title: '밤새 조립한 가구', line: "It took four hours, and I had six screws left over.",
    home: 'home-4', also: [], fit: [['furniture', '가구를 산 경험'], ['shopping', '온라인 쇼핑 경험'], ['chores', '집안일 관련 경험']] },
  { icon: '🚗', title: '아빠 차를 긁고 숨기려다 들킴', line: "I scratched my dad's car and tried to hide it from him.",
    home: 'car-2', also: ['car-3', 'rp-friend-2'], fit: [['rp-friend', '13번: 빌린 물건을 망가뜨린 경험'], ['rp-car', '13번: 운전 중 문제'], ['friends', '가족과의 웃긴 일']] },
  { icon: '🏃', title: '첫 10km 대회와 가족 응원 팻말', line: "My sons held up a sign that said, GO DAD, YOU ARE NOT OLD.",
    home: 'jog-4', also: [], fit: [['health', '건강을 위해 한 일'], ['gym', '운동하다 생긴 기억에 남는 일'], ['freetime', '주말에 한 일']] },
  { icon: '🔙', title: '욕심내다 삐끗한 허리', line: "I hurt my back because of my ego at the gym.",
    home: 'gym-4', also: ['rp-gym-2'], fit: [['health', '최근 병원에 간 일'], ['rp-gym', '13번: 운동하다 다친 경험'], ['yoga', '다른 운동과 비교']] },
  { icon: '🪁', title: '나무에 걸린 연과 낚시 할아버지', line: "An old man pulled the kite down with his fishing rod.",
    home: 'park-4', also: [], fit: [['town', '동네에서 있었던 일'], ['weather', '바람 부는 날의 기억'], ['neighbor', '낯선 사람이 도와준 일']] },
  { icon: '⛺', title: '장마로 취소된 캠핑, 거실 캠핑', line: "We set up our real tent in the middle of the living room.",
    home: 'staycation-4', also: [], fit: [['camp', '캠핑 관련 기억에 남는 일'], ['weather', '비 때문에 계획이 바뀐 일'], ['roleplay', '13번: 계획이 취소된 경험']] },
  { icon: '🔑', title: '문 잠김과 옆집 할머니', line: "I locked myself out, and the lady next door rescued me.",
    home: 'neighbor-2', also: ['rp-home-2'], fit: [['home', '집에서 생긴 문제'], ['town', '동네 사람들'], ['rp-home', '13번: 이사 때 겪은 문제']] },
  { icon: '🥘', title: '전주 비빔밥과 고추장 다섯 숟가락', line: "My younger son put in about five spoonfuls of red pepper paste.",
    home: 'domestic-4', also: [], fit: [['food', '한국 음식 소개·기억에 남는 음식'], ['restaurant', '기억에 남는 식사'], ['holiday', '가족과 보낸 휴일']] }
];
