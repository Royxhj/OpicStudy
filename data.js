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
      ['MP', "Oh, sure. So, I'm Jihoon, and I'm in my early thirties. I've been working in marketing at an IT company in Seoul for about five years now.", '아, 네. 저는 지훈이고 30대 초반이에요. 서울의 IT 회사에서 마케팅 일을 한 지 5년 정도 됐어요.'],
      ['Body', "To be honest, my job can get pretty hectic, especially at the end of each quarter. My coworkers always joke that I live on coffee during those weeks. But I find it really rewarding, so I don't mind that much.", '솔직히 제 일은 꽤 정신없을 때가 있어요, 특히 분기 말마다요. 동료들은 그 기간에 제가 커피로 연명한다고 놀려요. 그래도 보람이 커서 크게 개의치 않아요.'],
      ['Body', "Personality-wise, I'd say I'm pretty outgoing. I love meeting new people. But at the same time, I really value my alone time. I live by myself, so after work I usually unwind by listening to music or going for a jog by the river.", '성격으로 보면 꽤 외향적인 편이에요. 새로운 사람 만나는 걸 좋아하죠. 그런데 동시에 혼자만의 시간도 정말 소중하게 생각해요. 혼자 살아서 퇴근 후엔 보통 음악을 듣거나 강변에서 조깅하며 긴장을 풀어요.'],
      ['Conclusion', "And on weekends, I'm a total movie buff. So yeah, that's pretty much me in a nutshell.", '그리고 주말엔 완전 영화광이에요. 네, 간단히 말하면 그게 저예요.']
    ],
    v: [['in my early thirties', '30대 초반인'], ['hectic', '정신없이 바쁜'], ['live on coffee', '커피로 버티다(연명하다)'], ['rewarding', '보람 있는'], ['personality-wise', '성격 면에서 (명사+wise = ~면에서)'], ['value my alone time', '혼자만의 시간을 소중히 여기다'], ['unwind', '긴장을 풀다, 쉬다'], ['movie buff', '영화광'], ['in a nutshell', '간단히 말해서']]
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
      ['MP', "So I live in a two-room apartment on the 12th floor, and honestly, the best part is the living room window. It faces south, so I get tons of sunlight all day.", '저는 12층에 있는 방 두 개짜리 아파트에 살아요. 솔직히 제일 좋은 건 거실 창문이에요. 남향이라 하루 종일 햇빛이 엄청 들어와요.'],
      ['Past', "But I've got to say, it didn't always look this nice. When I first moved in, the place was kind of empty and gloomy. I barely had any furniture, and my friend who came over said it looked like a hotel room nobody stayed in.", '그런데 처음부터 이렇게 괜찮았던 건 아니에요. 처음 이사 왔을 때는 좀 휑하고 우중충했어요. 가구도 거의 없어서, 놀러 온 친구가 아무도 안 묵는 호텔방 같다고 했을 정도예요.'],
      ['Present', "These days, though, it's totally different. I've got a comfy gray sofa, a TV mounted on the wall, and a compact open kitchen. And I turned the smaller room into a home office slash workout room, which is my favorite spot now.", '그런데 요즘은 완전히 달라요. 편한 회색 소파, 벽걸이 TV, 아담한 오픈 키친이 있어요. 그리고 작은 방은 홈오피스 겸 운동방으로 바꿨는데, 지금 제일 좋아하는 공간이에요.'],
      ['Conclusion', "It's not huge, but it's just the right size for me. It's kind of my little sanctuary after a long day.", '크진 않지만 저한테 딱 맞는 크기예요. 긴 하루 끝의 작은 안식처 같은 곳이죠.']
    ],
    v: [['face south', '남향이다'], ['tons of', '엄청 많은'], ["I've got to say", '솔직히 말하자면 (= I gotta say)'], ['gloomy', '우중충한, 어두운'], ['barely', '거의 ~않다'], ['come over', '(집에) 놀러 오다'], ['mounted on the wall', '벽에 설치된'], ['compact', '아담한, 작고 알찬'], ['A slash B', 'A 겸 B'], ['sanctuary', '안식처']]
  }, {
    t: '루틴', q: 'What do you usually do at home? Tell me about your routine at home on weekdays and on weekends.',
    qk: '집에서 주로 무엇을 하나요? 평일과 주말의 집에서의 루틴을 말해주세요.',
    tip: '루틴은 평일 vs 주말 대조가 기본 뼈대. 시간 순서 표현(first, then, after that)으로 흐름을 보여주세요.',
    p: [
      ['MP', "Well, my routine at home is like night and day on weekdays and weekends.", '음, 제 집에서의 루틴은 평일과 주말이 정말 극과 극이에요.'],
      ['A', "On weekdays, I'm always in a rush in the morning. I grab a quick coffee and get ready in like twenty minutes. When I get home, I'm exhausted, so I just heat up something simple, take a hot shower, and kick back on the sofa. I usually binge-watch a show before I call it a day.", '평일 아침엔 늘 바빠요. 커피 한 잔 대충 마시고 20분 만에 준비해요. 집에 오면 녹초라서 간단한 걸 데워 먹고, 뜨거운 샤워를 하고 소파에 늘어져요. 보통 잠들기 전에 드라마를 몰아봐요.'],
      ['B', "Weekends are a whole different story, though. I sleep in until ten and make myself a proper brunch. Then I catch up on household chores, like doing the laundry and vacuuming. And in the evening, I sometimes have a couple of friends over for drinks.", '하지만 주말은 완전히 다른 얘기예요. 10시까지 늦잠 자고 제대로 된 브런치를 만들어 먹어요. 그다음 빨래나 청소기 돌리기 같은 밀린 집안일을 해요. 그리고 저녁엔 가끔 친구 몇 명을 불러서 한잔해요.'],
      ['Conclusion', "So basically, weekdays are about surviving, and weekends are about recharging.", '그러니까 평일은 버티는 날이고, 주말은 재충전하는 날이에요.']
    ],
    v: [['like night and day', '극과 극인, 완전히 다른'], ['in a rush', '서둘러, 바쁜'], ['kick back', '편히 쉬다'], ['binge-watch', '몰아서 보다'], ['call it a day', '하루를 마무리하다'], ['a whole different story', '완전히 다른 이야기'], ['sleep in', '늦잠 자다'], ['catch up on', '밀린 것을 하다'], ['household chores', '집안일'], ['have friends over', '친구를 집에 초대하다']]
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
      ['MP', "The biggest change is that my apartment has become a workspace, not just a place to sleep. And honestly, I'm really happy about it.", '가장 큰 변화는 제 집이 그냥 잠자는 곳이 아니라 일하는 공간이 됐다는 거예요. 솔직히 정말 만족해요.'],
      ['Past', "Back when I moved in three years ago, the wallpaper was this old yellowish color, and the kitchen cabinets were kind of falling apart. I only came home to sleep, so I didn't really care.", '3년 전 이사 왔을 땐 벽지가 누런 옛날 색이었고 주방 수납장은 좀 망가져 가고 있었어요. 잠만 자러 집에 왔으니까 별로 신경 안 썼죠.'],
      ['Present', "But then my company started letting us work from home twice a week, so I gave the place a makeover. I repainted the walls white, replaced the lights with warm LEDs, and set up a proper desk in the second room. My mom visited last month and said she couldn't believe it was the same apartment.", '그런데 회사에서 주 2회 재택근무를 허용하면서 집을 싹 꾸몄어요. 벽을 흰색으로 다시 칠하고, 조명을 따뜻한 LED로 바꾸고, 두 번째 방에 제대로 된 책상을 들였어요. 지난달 엄마가 오셔서 같은 집이라고 믿기지 않는다고 하셨어요.'],
      ['Conclusion', "It cost me a fair amount of money, but it was totally worth it. Now I actually look forward to coming home.", '돈이 꽤 들었지만 충분히 그럴 가치가 있었어요. 이제는 집에 오는 게 기다려져요.']
    ],
    v: [['back when', '~했던 그때'], ['fall apart', '망가지다, 허물어지다'], ['work from home', '재택근무하다'], ['give ~ a makeover', '~을 새단장하다'], ['replace A with B', 'A를 B로 교체하다'], ['set up', '설치하다, 마련하다'], ['a fair amount of', '꽤 많은'], ['totally worth it', '완전히 그럴 가치가 있는'], ['look forward to ~ing', '~을 고대하다']]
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
      ['Body', "I love that feeling when the movie keeps me on the edge of my seat for two hours. My girlfriend, on the other hand, can't stand them. She always covers her eyes and asks me what happened, which kind of ruins the mood, but it's also pretty cute.", '두 시간 내내 손에 땀을 쥐게 하는 그 느낌이 너무 좋아요. 반면에 여자친구는 스릴러를 못 견뎌해요. 항상 눈을 가리고 무슨 일 있었냐고 물어보는데, 분위기가 좀 깨지긴 해도 귀엽기도 해요.'],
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
      ['Conclusion', "And afterward, we always go for a drink and talk about the movie. Sometimes we get into a heated debate about the ending. Honestly, that part is just as fun as the movie itself.", '그리고 끝나면 항상 한잔하면서 영화 얘기를 해요. 가끔 결말 때문에 열띤 논쟁을 벌이기도 해요. 솔직히 그 시간이 영화만큼 재밌어요.']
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
      ['MP', "The park I go to the most is Yeouido Han River Park. It's only a ten-minute walk from my place, so I'm there almost every weekend.", '가장 자주 가는 공원은 여의도 한강공원이에요. 집에서 걸어서 10분이라 거의 매주 주말에 가요.'],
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
      ['MP', "My favorite café is this tiny coffee shop tucked away in an alley near my office. It's called Slow Morning, and I've been going there for about two years.", '제가 제일 좋아하는 카페는 회사 근처 골목에 숨어 있는 작은 커피숍이에요. 이름이 슬로우 모닝인데, 2년째 다니고 있어요.'],
      ['Body', "From the outside, it doesn't look like much. But once you step inside, it's super cozy. It's got wooden floors, warm lighting, and plants hanging from the ceiling. There are only about eight tables, so it never gets too noisy, and they play soft jazz that really sets the mood.", '밖에서 보면 별거 없어 보여요. 그런데 안에 들어가면 정말 아늑해요. 나무 바닥, 따뜻한 조명, 천장에 매달린 식물들이 있어요. 테이블이 여덟 개 정도라 절대 시끄럽지 않고, 잔잔한 재즈가 분위기를 살려줘요.'],
      ['Body', "But the main reason I love it is the coffee. The owner roasts the beans himself, and his hand-drip coffee is out of this world. And he remembers my usual order, so I feel like a regular at a neighborhood spot.", '하지만 제일 좋아하는 이유는 커피예요. 사장님이 직접 원두를 볶는데 핸드드립이 정말 끝내줘요. 그리고 제 단골 메뉴를 기억하셔서 동네 단골이 된 기분이에요.'],
      ['Conclusion', "I usually go there on weekend mornings with a book. It's the perfect place to recharge.", '주로 주말 아침에 책 한 권 들고 가요. 재충전하기 완벽한 곳이에요.']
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
      ['Body', "My all-time favorite singer is IU. She writes a lot of her own lyrics, and they're so relatable. She sings about growing up, loneliness, and love in a really honest way. My sister actually thinks her songs are too sad, but to me, that's exactly what makes them comforting.", '제 인생 가수는 아이유예요. 가사를 직접 많이 쓰는데 정말 공감돼요. 성장, 외로움, 사랑에 대해 정말 솔직하게 노래하거든요. 사실 언니(누나)는 노래가 너무 슬프다고 하는데, 저한테는 바로 그 점이 위로가 돼요.'],
      ['Conclusion', "I've been a fan since high school, so her music is kind of the soundtrack of my life.", '고등학교 때부터 팬이라서 그녀의 음악은 제 인생의 사운드트랙 같아요.']
    ],
    v: [['depending on my mood', '기분에 따라'], ['melt away', '(스트레스 등이) 녹아 없어지다'], ['raw', '날것의, 꾸밈없는'], ['mainstream', '주류의'], ['all-time favorite', '인생 최애'], ['relatable', '공감되는'], ['comforting', '위로가 되는'], ['soundtrack of my life', '내 인생의 배경음악']]
  }, {
    t: '루틴', q: 'When and where do you usually listen to music? What device do you use?',
    qk: '주로 언제, 어디서 음악을 듣나요? 어떤 기기를 사용하나요?',
    tip: '아침→출근→업무→밤 시간 순서 + 상황별로 다른 음악(대조). 기기명은 구체적으로.',
    p: [
      ['MP', "Honestly, I listen to music pretty much all day. It's a huge part of my routine.", '솔직히 저는 거의 하루 종일 음악을 들어요. 일상의 큰 부분이에요.'],
      ['Body', "In the morning, I put on some upbeat music while I'm getting ready. It really gets me in a good mood. Then on my way to work, I always have my wireless earbuds in. My commute is about forty minutes by subway, and music makes the ride go by a lot faster. I've got a bunch of playlists for different moods, like Morning Boost and Rainy Day.", '아침엔 준비하면서 신나는 음악을 틀어요. 기분이 정말 좋아지거든요. 출근길엔 항상 무선 이어폰을 껴요. 지하철로 40분 정도 걸리는데 음악 덕분에 훨씬 빨리 가요. 기분별 플레이리스트가 여러 개 있는데, Morning Boost, Rainy Day 같은 거요.'],
      ['Body', "At work, it's a different story. I listen to calm instrumental music because lyrics distract me. It helps me tune out the office noise. And at night, I connect my phone to a Bluetooth speaker and play some chill R&B before bed.", '회사에선 얘기가 달라요. 가사가 있으면 집중이 안 돼서 잔잔한 연주곡을 들어요. 사무실 소음을 차단하는 데 도움이 돼요. 그리고 밤엔 휴대폰을 블루투스 스피커에 연결해서 자기 전에 잔잔한 R&B를 틀어요.'],
      ['Conclusion', "So yeah, I can't imagine a day without music. It's like my constant companion.", '네, 음악 없는 하루는 상상할 수 없어요. 늘 함께하는 친구 같아요.']
    ],
    v: [['put on', '(음악을) 틀다'], ['upbeat', '신나는, 경쾌한'], ['get me in a good mood', '기분 좋게 만들다'], ['commute', '통근(길)'], ['go by faster', '(시간이) 빨리 가다'], ['a bunch of', '여러 개의'], ['distract', '주의를 산만하게 하다'], ['tune out', '무시하다, 차단하다'], ['constant companion', '늘 함께하는 친구']]
  }, {
    t: '과거경험', q: 'How did you first get interested in music? Was there a person or event that got you interested? Tell me in detail.',
    qk: '처음 어떻게 음악에 관심을 갖게 되었나요? 계기가 된 사람이나 사건이 있었나요? 자세히 말해주세요.',
    tip: 'First experience 유형. MP 첫 문장 = 토픽(계기 인물) + 언제. 타인(언니)의 감정과 나의 감정을 함께 넣었어요.',
    p: [
      ['MP', "When I was in middle school, my older sister got me into music. She was the one.", '중학생 때 언니(누나)가 저를 음악에 빠지게 했어요. 그 사람이 계기였죠.'],
      ['Body', "Back then, we shared a room, and she used to play CDs all the time. At first, it honestly drove me crazy because I just wanted to sleep. But after a while, I caught myself humming along to her songs. That's how I discovered a lot of artists I still love today.", '그때 방을 같이 썼는데 언니가 맨날 CD를 틀었어요. 처음엔 자고 싶어서 솔직히 미칠 것 같았어요. 그런데 얼마 지나니까 제가 그 노래들을 흥얼거리고 있더라고요. 그렇게 지금도 좋아하는 아티스트들을 많이 알게 됐어요.'],
      ['Body', "Then for my fifteenth birthday, she gave me her old MP3 player full of her favorite songs. She said, 'Now you can stop stealing my music.' I was so touched. I carried that thing everywhere.", '그러다 열다섯 살 생일에 언니가 자기 최애곡으로 꽉 찬 오래된 MP3를 줬어요. "이제 내 음악 훔쳐 듣지 마"라고 하면서요. 정말 감동받았어요. 그걸 어디든 들고 다녔죠.'],
      ['Conclusion', "So I really owe my love of music to her. Whenever I hear those old songs, it takes me right back to that little room.", '그래서 제가 음악을 사랑하게 된 건 정말 언니 덕분이에요. 그 옛날 노래들을 들으면 그 작은 방으로 바로 돌아가는 기분이에요.']
    ],
    v: [['get ~ into', '~를 ...에 빠지게 하다'], ['used to', '~하곤 했다'], ['drive me crazy', '미치게 하다'], ['catch myself ~ing', '나도 모르게 ~하고 있다'], ['hum along', '따라 흥얼거리다'], ['touched', '감동받은'], ['owe A to B', 'A는 B 덕분이다'], ['take me right back to', '~로 바로 돌아가게 하다']]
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
      ['MP', "I usually jog three or four times a week, in the evening after work, along the stream near my apartment.", '저는 주 3~4회, 퇴근 후 저녁에 아파트 근처 하천을 따라 조깅해요.'],
      ['Body', "Mornings just don't work for me because I'm too sleepy, so I go around 8 p.m. The track is flat, and there are streetlights all the way, so it's safe even at night. I normally run about five kilometers, which takes around thirty minutes. Before I start, I always stretch to avoid getting injured.", '아침엔 너무 졸려서 안 맞고, 저녁 8시쯤 나가요. 트랙이 평평하고 가로등이 쭉 있어서 밤에도 안전해요. 보통 5km 정도 뛰는데 30분쯤 걸려요. 시작 전엔 다치지 않도록 항상 스트레칭을 해요.'],
      ['Body', "On weekdays, I run alone because I like to clear my mind. But on weekends, I join a running crew. Running with other people totally changes things. Everyone pushes each other, so I end up running way faster than usual.", '평일엔 생각 정리를 하고 싶어서 혼자 뛰어요. 하지만 주말엔 러닝크루에 참여해요. 다른 사람들과 뛰면 완전히 달라요. 서로 자극을 주니까 평소보다 훨씬 빨리 뛰게 돼요.'],
      ['Conclusion', "After a good run, I feel so refreshed, and I sleep like a baby.", '제대로 뛰고 나면 정말 상쾌하고, 아기처럼 푹 자요.']
    ],
    v: [["doesn't work for me", '나한테 안 맞다'], ['all the way', '쭉, 내내'], ['avoid getting injured', '부상을 피하다'], ['clear my mind', '생각을 정리하다'], ['running crew', '러닝 모임'], ['push each other', '서로 자극을 주다'], ['way faster than usual', '평소보다 훨씬 빠르게'], ['refreshed', '상쾌한'], ['sleep like a baby', '푹 자다']]
  }, {
    t: '과거경험', q: 'When did you first get into jogging? Was there someone or something that got you interested? Tell me in detail.',
    qk: '처음 조깅에 관심을 갖게 된 건 언제인가요? 계기가 된 사람이나 일이 있었나요? 자세히 말해주세요.',
    tip: 'First experience 유형. 첫 문장에 바로 "언제 + 계기". 건강검진 결과(사실) + 충격(감정) + 의사·친구의 반응(타인).',
    p: [
      ['MP', "I got into jogging about two years ago, right after a pretty shocking health checkup.", '2년 전쯤, 꽤 충격적인 건강검진 직후에 조깅을 시작했어요.'],
      ['Body', "Back then, I was working crazy hours and eating junk food every night. I didn't think much of it until my checkup results came back. My blood pressure and cholesterol were way too high for my age. The doctor looked at me and said, 'You're thirty, but your body is fifty.' That really hit me hard.", '그땐 야근을 미친 듯이 하고 매일 밤 정크푸드를 먹었어요. 검진 결과가 나오기 전까진 별생각 없었죠. 혈압이랑 콜레스테롤이 나이에 비해 너무 높았어요. 의사가 저를 보더니 "서른인데 몸은 쉰이네요"라고 했어요. 정말 충격이 컸어요.'],
      ['Body', "So I asked a friend who's a marathon runner for advice. She told me to start small, just jogging for ten minutes a day. The first week was brutal. I was out of breath after five minutes. But little by little, I could run longer, and I started to actually enjoy it.", '그래서 마라톤 하는 친구한테 조언을 구했어요. 하루 10분 조깅부터 작게 시작하라고 하더라고요. 첫 주는 정말 힘들었어요. 5분 만에 숨이 찼어요. 그런데 조금씩 더 오래 뛸 수 있게 됐고, 진짜로 즐기게 됐어요.'],
      ['Conclusion', "Last month, my results were totally normal. My doctor was impressed, and honestly, so was I.", '지난달 결과는 완전히 정상이었어요. 의사도 놀라워했고, 솔직히 저도 그랬어요.']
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
      ['Body', "Gangneung is also famous for its coffee street, a whole street lined with cafés right by the beach. You can sip on great coffee while looking out at the waves. And you have to try chodang sundubu, a soft tofu dish made with seawater. It's mild but super tasty. My dad, who hates tofu, actually asked for seconds.", '강릉은 커피 거리로도 유명한데, 해변 바로 옆에 카페가 줄지어 있는 거리예요. 파도를 보면서 맛있는 커피를 마실 수 있어요. 그리고 초당순두부는 꼭 드셔야 해요. 바닷물로 만든 부드러운 두부 요리인데, 순하지만 정말 맛있어요. 두부 싫어하는 아빠도 한 그릇 더 달라고 하셨어요.'],
      ['Conclusion', "So Gangneung has everything I want: nature, great food, and a laid-back vibe. I always come back fully recharged.", '그래서 강릉엔 제가 원하는 게 다 있어요. 자연, 맛있는 음식, 여유로운 분위기요. 갔다 오면 늘 완전히 재충전돼요.']
    ],
    v: [['getaway', '짧은 휴가, 여행'], ['coastal city', '해안 도시'], ['crystal clear', '수정처럼 맑은'], ['breathtaking', '숨 막히게 아름다운'], ['lined with', '~이 줄지어 있는'], ['sip on', '홀짝이다'], ['look out at', '~을 내다보다'], ['mild', '순한'], ['ask for seconds', '한 그릇 더 달라고 하다'], ['laid-back', '느긋한, 여유로운']]
  }, {
    t: '과거경험', q: 'Tell me about a trip you took in your country when you were a child. Where did you go, and what happened?',
    qk: '어린 시절 국내에서 갔던 여행에 대해 말해주세요. 어디에 갔고 무슨 일이 있었나요?',
    tip: 'Childhood 유형. 어린 나의 감정 vs 지금 돌아본 감정(대조), 부모님의 반응을 함께 넣으세요.',
    p: [
      ['MP', "When I was about eight, my family went on a summer trip to Gyeongju, and that's the trip where I got lost for the first time.", '여덟 살쯤에 가족이랑 경주로 여름 여행을 갔는데, 그게 제가 처음으로 길을 잃은 여행이에요.'],
      ['Body', "Gyeongju is an ancient city full of temples and royal tombs. Honestly, as a kid, I thought it was boring. I just wanted to go to a water park. So at Bulguksa Temple, while my parents were taking pictures, I wandered off to chase a dragonfly.", '경주는 절과 왕릉이 가득한 오래된 도시예요. 솔직히 어렸을 땐 지루하다고 생각했어요. 그냥 워터파크에 가고 싶었거든요. 그래서 불국사에서 부모님이 사진 찍는 동안 잠자리를 쫓아 혼자 돌아다녔어요.'],
      ['Body', "When I looked up, my parents were gone. I was terrified and started crying. Luckily, a monk found me and took me to the information center, and they made an announcement. My mom came running, and she was crying even harder than I was. My dad pretended to be calm, but his hands were shaking.", '고개를 들어보니 부모님이 사라졌어요. 너무 무서워서 울기 시작했어요. 다행히 스님 한 분이 저를 발견해서 안내소에 데려다주셨고, 안내 방송을 했어요. 엄마가 뛰어오셨는데 저보다 더 울고 계셨어요. 아빠는 침착한 척했지만 손이 떨리고 있었어요.'],
      ['Conclusion', "Back then, it was the scariest day of my life. But now, it's a story my family laughs about every holiday.", '그때는 인생에서 가장 무서운 날이었어요. 하지만 지금은 명절마다 가족들이 웃으며 하는 이야기가 됐어요.']
    ],
    v: [['get lost', '길을 잃다'], ['ancient', '고대의, 아주 오래된'], ['royal tomb', '왕릉'], ['wander off', '(무리에서) 혼자 떨어져 돌아다니다'], ['terrified', '겁에 질린'], ['make an announcement', '안내 방송을 하다'], ['come running', '달려오다'], ['pretend to', '~하는 척하다'], ['laugh about', '~을 웃으며 이야기하다']]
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
      ['Body', "Kyoto used to be the capital of Japan, so it's full of old temples, shrines, and wooden houses. Walking down the old streets felt like traveling back in time. The most famous spot is Fushimi Inari Shrine, with thousands of bright orange gates lined up along a mountain path. We went at 7 a.m. to beat the crowds, and my brother complained the whole way, but even he admitted it was worth it.", '교토는 예전에 일본의 수도였어서 오래된 절, 신사, 목조 주택이 가득해요. 옛 거리를 걷는 게 시간 여행 같았어요. 가장 유명한 곳은 후시미 이나리 신사인데, 산길을 따라 주황색 문 수천 개가 줄지어 있어요. 사람들 피하려고 아침 7시에 갔는데, 남동생이 내내 투덜댔지만 결국 그럴 만했다고 인정했어요.'],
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
      ['Conclusion', "It was a terrible experience, but it taught me a big lesson: never keep all your valuables in one place.", '끔찍한 경험이었지만 큰 교훈을 얻었어요. 귀중품을 절대 한곳에 다 두지 말 것.']
    ],
    v: [['get pickpocketed', '소매치기를 당하다'], ['packed', '꽉 찬'], ['head to', '~로 향하다'], ['reach for', '~을 찾으려고 손을 뻗다'], ['my heart sank', '가슴이 철렁했다'], ['calm down', '진정하다'], ['block my cards', '카드를 정지하다'], ['file a report', '신고하다'], ['insurance claim', '보험 청구'], ['valuables', '귀중품']]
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
      ['MP', "Honestly, staying home during my vacation is one of my favorite things. My job is stressful, so I just want to recharge without any plans.", '솔직히 휴가 때 집에 있는 걸 정말 좋아해요. 일이 스트레스가 많아서 아무 계획 없이 재충전하고 싶거든요.'],
      ['Body', "For the first couple of days, I do absolutely nothing. I sleep in, order delivery food, and binge-watch dramas. It sounds lazy, I know, but it's exactly what I need.", '처음 이틀 정도는 정말 아무것도 안 해요. 늦잠 자고, 배달 음식 시키고, 드라마를 몰아봐요. 게을러 보이는 거 알지만, 딱 제가 필요한 거예요.'],
      ['Body', "After that, I get to the things I've been putting off. I clean out my closet or try a new recipe from YouTube. Last time I made pasta from scratch, and it actually turned out pretty good. I also visit my parents' place for dinner. My mom always cooks way too much, so I come back with tons of side dishes.", '그 후엔 미뤄뒀던 일들을 해요. 옷장을 정리하거나 유튜브에서 본 새 레시피를 따라 해요. 지난번엔 파스타를 처음부터 직접 만들었는데 꽤 잘 됐어요. 그리고 부모님 댁에 가서 저녁을 먹어요. 엄마는 늘 음식을 너무 많이 하셔서 반찬을 잔뜩 싸 와요.'],
      ['Conclusion', "So by the end of the vacation, I feel totally refreshed and ready to go back to work. Well, almost ready.", '그래서 휴가가 끝날 때쯤엔 완전히 상쾌해져서 복귀할 준비가 돼요. 음, 거의요.']
    ],
    v: [['recharge', '재충전하다'], ['order delivery food', '배달 음식을 시키다'], ['get to', '(미뤄둔 일에) 착수하다'], ['put off', '미루다'], ['clean out', '싹 정리하다'], ['from scratch', '처음부터 직접'], ['turn out', '(결과가) ~로 되다'], ['side dishes', '반찬'], ['refreshed', '상쾌한, 기운을 되찾은']]
  }, {
    t: '과거경험', q: 'Tell me about a memorable vacation you spent at home. What did you do, and why was it special?',
    qk: '집에서 보낸 기억에 남는 휴가에 대해 말해주세요. 무엇을 했고 왜 특별했나요?',
    tip: '"화려한 해외여행 vs 소박한 집 휴가" 대조로 결론에 메시지를 주세요. 조카의 행동처럼 웃긴 디테일 하나가 기억에 남아요.',
    p: [
      ['MP', "The most memorable one was last Chuseok, which is a big Korean holiday, kind of like Thanksgiving. My whole family spent it at my parents' place in Seoul.", '가장 기억에 남는 건 작년 추석이에요. 추수감사절 같은 한국의 큰 명절이죠. 온 가족이 서울 부모님 댁에서 보냈어요.'],
      ['Body', "Usually, we all go to my grandparents' house in the countryside. But that year, they were feeling under the weather, so everyone came to Seoul instead. And since I live nearby, I ended up helping out a lot.", '보통은 다 같이 시골 조부모님 댁에 가요. 그런데 그해엔 할머니 할아버지 컨디션이 안 좋으셔서 대신 다들 서울로 왔어요. 제가 근처에 살아서 결국 많이 돕게 됐죠.'],
      ['Body', "We spent the whole morning making songpyeon, which are half-moon-shaped rice cakes. My five-year-old nephew made these really weird-looking ones, and he was so proud of them that we all burst out laughing. In the evening, we sat around the table, ate way too much, and played Korean card games until midnight.", '아침 내내 반달 모양 떡인 송편을 빚었어요. 다섯 살 조카가 정말 이상하게 생긴 걸 만들었는데, 너무 자랑스러워해서 다 같이 빵 터졌어요. 저녁엔 상에 둘러앉아 과식하고 자정까지 화투를 쳤어요.'],
      ['Conclusion', "It wasn't fancy like a trip abroad, but I hadn't had that much quality time with my family in years. It reminded me that the simplest moments are often the most meaningful.", '해외여행처럼 화려하진 않았지만, 몇 년 만에 가족과 그렇게 진짜 의미 있는 시간을 보냈어요. 가장 소박한 순간이 가장 의미 있다는 걸 다시 깨달았어요.']
    ],
    v: [['under the weather', '몸이 좀 안 좋은'], ['nearby', '근처에'], ['help out', '거들다'], ['half-moon-shaped', '반달 모양의'], ['burst out laughing', '빵 터지다'], ['sit around the table', '상에 둘러앉다'], ['quality time', '(소중한 사람과의) 의미 있는 시간'], ['remind me that', '~을 다시 깨닫게 하다'], ['meaningful', '의미 있는']]
  }]
},
{
  id: 'roleplay', group: '롤플레이', icon: '🎭', title: '롤플레이 (11~13번)',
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
    v: [["if you don't mind", '괜찮으시다면'], ["I'm wondering if", '~인지 궁금하다'], ['tickets left', '남은 표'], ['next to each other', '나란히'], ["I'll take those", '그걸로 할게요'], ['early booking', '조기 예매'], ['how long does it last', '얼마나 걸리나요(지속되나요)'], ['catch the last subway', '막차를 타다'], ['go ahead and', '(망설임 없이) ~하다'], ['Have a good one', '좋은 하루 보내세요']]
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
      ['MP', "Yes, actually. Last summer, a typhoon completely ruined a camping trip my friends and I had planned for months.", '네, 사실 있어요. 작년 여름, 친구들이랑 몇 달 동안 계획한 캠핑을 태풍이 완전히 망쳐버렸어요.'],
      ['Body', "We'd booked a campsite in Gapyeong, bought new gear, and even made a detailed meal plan. But two days before the trip, the forecast said a huge typhoon was heading our way. At first, we were in denial and kept hoping it would change direction. It didn't.", '가평에 캠핑장을 예약하고, 새 장비도 사고, 식단까지 세세하게 짰어요. 그런데 출발 이틀 전에 큰 태풍이 오고 있다는 예보가 나왔어요. 처음엔 현실을 부정하면서 진로가 바뀌길 계속 바랐어요. 안 바뀌더라고요.'],
      ['Body', "So we had to cancel, and on top of that, we only got half our money back. My friend who'd organized everything was so upset that he didn't talk in the group chat for a whole day. But then someone suggested 'indoor camping' at my place. We set up a tent in my living room, grilled meat on the balcony, and watched movies all night. It was actually a blast.", '그래서 취소해야 했고, 게다가 돈도 절반밖에 못 돌려받았어요. 모든 걸 준비한 친구는 너무 속상해서 하루 종일 단톡방에서 말이 없었어요. 그런데 누군가 우리 집에서 "실내 캠핑"을 하자고 했어요. 거실에 텐트 치고, 베란다에서 고기 굽고, 밤새 영화를 봤어요. 진짜 재밌었어요.'],
      ['Conclusion', "Looking back, it taught me that even when plans fall through, you can still make the best of it.", '돌이켜보면 계획이 틀어져도 최선을 다해 즐길 수 있다는 걸 배웠어요.']
    ],
    v: [['ruin', '망치다'], ['gear', '장비'], ['head our way', '우리 쪽으로 오다'], ['be in denial', '현실을 부정하다'], ['on top of that', '게다가'], ['get money back', '환불받다'], ['group chat', '단톡방'], ['a blast', '아주 신나는 일'], ['fall through', '(계획이) 무산되다'], ['make the best of it', '최대한 잘 활용하다']]
  }, {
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
  }]
},
{
  id: 'unexpected', group: '돌발', icon: '⚡', title: '돌발 주제',
  desc: '서베이에서 선택하지 않은 주제. 재활용·날씨·기술·교통·은행 등이 자주 등장. 템플릿 구조로 즉흥 대응 연습.',
  items: [{
    t: '묘사', q: 'Tell me about recycling in your country. What kinds of things do people recycle, and how do they do it?',
    qk: '당신 나라의 재활용에 대해 말해주세요. 사람들은 무엇을 어떻게 재활용하나요?',
    tip: '규칙 설명(사실) + 번거로움(감정) + 이웃 할머니(타인)로 3단 구성. "the more ~, the more ~" 같은 비교급 구문이 고급 문법 포인트.',
    p: [
      ['MP', "Recycling is a really big deal in Korea. Honestly, we're super strict about it compared to a lot of other countries.", '한국에서 재활용은 정말 중요한 일이에요. 솔직히 다른 많은 나라에 비해 굉장히 엄격해요.'],
      ['Body', "Basically, people have to sort their trash into categories like paper, plastic, glass, cans, and vinyl. Food waste goes into special bins. And for regular trash, you have to buy official garbage bags. The more trash you throw away, the more you pay, so people try to recycle as much as they can.", '기본적으로 종이, 플라스틱, 유리, 캔, 비닐 같은 종류별로 쓰레기를 분류해야 해요. 음식물 쓰레기는 전용 통에 버려요. 그리고 일반 쓰레기는 공식 종량제 봉투를 사야 해요. 많이 버릴수록 돈을 더 내니까 최대한 재활용하려고 해요.'],
      ['Body', "In my apartment complex, we can only take out recyclables on Wednesdays and Sundays. To be honest, it can be a hassle, especially washing out food containers. But there's this elderly lady in my building who checks everyone's bags, and trust me, you don't want to get caught by her.", '저희 아파트 단지에선 수요일과 일요일에만 재활용품을 내놓을 수 있어요. 솔직히 번거로울 때도 있어요, 특히 음식 용기 씻는 거요. 그런데 저희 동에 모든 사람의 봉투를 확인하시는 할머니가 계신데, 진짜 그분한테 걸리면 안 돼요.'],
      ['Conclusion', "So yeah, it takes some effort, but I think it's worth it for the environment.", '네, 노력이 좀 들지만 환경을 위해선 그럴 가치가 있다고 생각해요.']
    ],
    v: [['a big deal', '중요한 일'], ['strict', '엄격한'], ['sort into', '~로 분류하다'], ['food waste', '음식물 쓰레기'], ['the more ~, the more ~', '~할수록 더 ~하다'], ['take out', '(쓰레기를) 내놓다'], ['recyclables', '재활용품'], ['a hassle', '번거로운 일'], ['get caught', '걸리다'], ['worth it', '그럴 가치가 있는']]
  }, {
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
    t: '과거경험', q: 'Tell me about a time when you had trouble using your phone. What was the problem, and how did you deal with it?',
    qk: '휴대폰을 사용하다가 문제가 생겼던 때에 대해 말해주세요. 무엇이 문제였고 어떻게 대처했나요?',
    tip: '기술/휴대폰 돌발의 Problem 유형. 사실 + 감정 + 타인의 감정(동생이 미안해함) 3종 세트를 모두 넣은 예시예요.',
    p: [
      ['MP', "My phone suddenly stopped turning on about a year ago, and it happened right before an important meeting.", '1년 전쯤 휴대폰이 갑자기 안 켜졌는데, 하필 중요한 회의 직전이었어요.'],
      ['Body', "The night before, my little brother had borrowed it to play a game, and he accidentally knocked it into his cup of water. He didn't tell me because he thought it would be fine. The next morning, the screen was completely black. I was so annoyed, because all my presentation notes and my bank app were on it.", '전날 밤에 남동생이 게임하려고 빌려 갔는데 실수로 물컵에 빠뜨렸어요. 괜찮을 줄 알고 말을 안 했대요. 다음 날 아침 화면이 완전히 까맸어요. 발표 자료랑 은행 앱이 다 거기 있어서 정말 짜증 났어요.'],
      ['Body', "Luckily, I had backed up my notes to the cloud, so I borrowed a coworker's laptop and got through the meeting. Right after, I took the phone to a service center. The repair guy said the motherboard was fried and that it would cost almost as much as a new phone.", '다행히 자료는 클라우드에 백업해 둬서 동료 노트북을 빌려 회의를 넘겼어요. 끝나자마자 서비스센터에 가져갔어요. 수리 기사님이 메인보드가 나갔다며 새 폰 가격만큼 든다고 했어요.'],
      ['Conclusion', "So I ended up buying a new one. My brother felt so bad that he paid for my phone case. Now I back up everything, and he's banned from my phone.", '결국 새로 샀어요. 동생이 너무 미안해서 폰 케이스를 사줬어요. 이제 저는 모든 걸 백업하고, 동생은 제 폰 출입 금지예요.']
    ],
    v: [['stop turning on', '안 켜지다'], ['accidentally', '실수로'], ['knock ~ into', '~을 쳐서 ...에 빠뜨리다'], ['annoyed', '짜증 난'], ['back up', '백업하다'], ['get through', '(힘든 일을) 넘기다'], ['fried', '(전자기기가) 타버린, 망가진'], ['feel bad', '미안해하다'], ['be banned from', '~이 금지되다']]
  }, {
    t: '묘사', q: 'Tell me about public transportation in your country. What kinds of transportation do people use, and what do you usually take?',
    qk: '당신 나라의 대중교통에 대해 말해주세요. 사람들은 어떤 교통수단을 이용하고, 당신은 주로 무엇을 타나요?',
    tip: '장점 나열 후 "단점은 출퇴근 시간"으로 대조를 꼭 넣으세요. 외국인 친구의 반응(타인)이 설득력을 높여줘요.',
    p: [
      ['MP', "Public transportation in Seoul is honestly one of the things I'm most proud of. It's fast, cheap, and super convenient.", '서울 대중교통은 솔직히 제가 가장 자랑스러워하는 것 중 하나예요. 빠르고, 싸고, 정말 편리해요.'],
      ['Body', "There are buses, taxis, the KTX for long distances, and of course, the subway, which is the most popular. There are over twenty lines, so you can get pretty much anywhere. You use one transportation card for everything, and you get free transfers between buses and the subway. My American friend who visited last year couldn't believe how clean and on time everything was.", '버스, 택시, 장거리용 KTX, 그리고 물론 가장 인기 있는 지하철이 있어요. 노선이 20개가 넘어서 거의 어디든 갈 수 있어요. 교통카드 하나로 다 되고 버스와 지하철 간 무료 환승도 돼요. 작년에 놀러 온 미국인 친구는 모든 게 깨끗하고 정시에 와서 믿기 어려워했어요.'],
      ['Body', "I take the subway to work every day. It takes about forty minutes, and I usually listen to podcasts. The only downside is rush hour. The trains get so packed that you can barely move, and by the time I get to the office, I'm already tired.", '저는 매일 지하철로 출근해요. 40분 정도 걸리고 보통 팟캐스트를 들어요. 유일한 단점은 출퇴근 시간이에요. 열차가 너무 꽉 차서 거의 움직일 수 없고, 회사에 도착할 때쯤이면 이미 지쳐 있어요.'],
      ['Conclusion', "But overall, it's affordable and reliable, so I don't even feel the need to own a car.", '그래도 전체적으로 저렴하고 믿을 만해서 차를 살 필요조차 못 느껴요.']
    ],
    v: [["I'm most proud of", '내가 가장 자랑스러워하는'], ['long distances', '장거리'], ['get pretty much anywhere', '거의 어디든 가다'], ['free transfer', '무료 환승'], ['on time', '정시에'], ['the only downside', '유일한 단점'], ['rush hour', '출퇴근 시간'], ['barely move', '거의 움직이지 못하다'], ['affordable', '저렴한'], ['reliable', '믿을 만한']]
  }]
},
{
  id: 'advanced', group: '어드밴스', icon: '🧠', title: '어드밴스 (14~15번)',
  desc: '14번: 과거-현재 비교 (Time) 또는 A vs B 비교 (Non-Time). 15번: 사회적 이슈·우려. 의견 + 근거 + 예시 + 결론.',
  items: [{
    t: '이슈', q: 'What kinds of concerns do people have about internet use? How have these concerns changed over time?',
    qk: '인터넷 사용에 대해 사람들은 어떤 우려를 갖고 있나요? 이런 우려는 시간이 지나며 어떻게 변했나요?',
    tip: '14번 Time 구조: General MP → Past(개인 경험) → Present(변화 + 예시) → Conclusion. 개인 에피소드를 넣으면 추상적 이슈도 생생해져요.',
    p: [
      ['MP', "It goes without saying that the internet is part of our lives now. I can't even imagine a single day without it. But of course, there are some concerns that come with it, especially about security and privacy.", '인터넷이 이제 우리 삶의 일부라는 건 말할 필요도 없죠. 인터넷 없는 하루는 상상도 못 해요. 하지만 당연히 따라오는 우려들도 있어요, 특히 보안과 개인정보요.'],
      ['Past', "About ten years ago, security was pretty weak. I actually learned that the hard way. I clicked on a link in a text message that looked like it was from a delivery company, and a few days later, someone tried to log into my email from another country. I was so shocked, and my dad, who works in IT, lectured me for an hour.", '10년 전쯤엔 보안이 꽤 약했어요. 사실 저도 호되게 겪었어요. 택배 회사에서 온 것 같은 문자 링크를 눌렀는데, 며칠 뒤 누군가 해외에서 제 이메일에 로그인하려고 했어요. 너무 충격이었고, IT 일을 하시는 아빠한테 한 시간 동안 잔소리를 들었어요.'],
      ['Present', "These days, security has gotten a lot better. We have things like fingerprint login and two-factor verification, so it's much harder to get hacked. But now, the bigger concern is privacy. Apps collect so much personal data, like where we go and what we buy, and we don't really know how it's being used.", '요즘은 보안이 훨씬 좋아졌어요. 지문 로그인이나 2단계 인증 같은 게 있어서 해킹당하기가 훨씬 어려워요. 하지만 이제 더 큰 우려는 개인정보예요. 앱들이 우리가 어디 가고 뭘 사는지 같은 개인 데이터를 엄청 수집하는데, 그게 어떻게 쓰이는지 잘 모르잖아요.'],
      ['Conclusion', "So I'd say the concern has shifted from getting hacked to being watched. I'm much more careful now, but I think companies need to be more transparent.", '그래서 우려가 "해킹당하는 것"에서 "감시당하는 것"으로 옮겨갔다고 봐요. 저도 훨씬 조심하지만 기업들이 더 투명해져야 한다고 생각해요.']
    ],
    v: [['it goes without saying that', '~은 말할 필요도 없다'], ['come with', '~에 따르다, 수반되다'], ['learn the hard way', '호되게 겪고 배우다'], ['lecture', '잔소리하다, 훈계하다'], ['two-factor verification', '2단계 인증'], ['get hacked', '해킹당하다'], ['personal data', '개인 정보'], ['shift from A to B', 'A에서 B로 옮겨가다'], ['transparent', '투명한']]
  }, {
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
    ['사실 + 감정 + 다른 사람의 감정', '사실만 말하면 IM, 감정까지 넣으면 IH, 다른 사람의 반응·감정까지 넣으면 AL 수준의 디테일이 돼요. 예: "동생이 너무 미안해서 케이스를 사줬어요."'],
    ['모든 답변에 대조 보여주기', '묘사든 경험이든 "좋은 점만" 말하지 말고 반대 측면을 한 번 꺾어 주세요. 예: 카메라는 최고인데 폰 자체는 무겁고 별로 / 그 순간엔 동생이 미웠지만 일부러 그런 건 아니라는 걸 앎.'],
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
