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
  id: 'recycle', group: '돌발', icon: '♻️', title: '재활용',
  desc: '돌발 단골. 재활용 방식 묘사 → 재활용하다 겪은 문제(과거경험)로 자주 콤보 출제. RP13으로도 나와요.',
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
    t: '과거경험', q: "Describe a specific time when you had trouble with recycling. Maybe you moved to a new place and didn't know the rules, or put things in the wrong bins. Tell me what happened from beginning to end.",
    qk: '재활용 때문에 곤란했던 때를 구체적으로 말해주세요. 이사 가서 규칙을 몰랐거나 잘못된 통에 넣었을 수도 있어요. 처음부터 끝까지 말해주세요.',
    tip: 'Problem 유형. MP에 "언제 + 무슨 일 + 감정(창피)"을 한 번에. 경비원·이웃의 반응(타인)으로 장면을 생생하게.',
    p: [
      ['MP', "When I first moved into my current apartment about three years ago, I got a warning from the management office for messing up the recycling. Honestly, I was so embarrassed.", '3년 전쯤 지금 아파트에 처음 이사 왔을 때, 재활용을 엉망으로 해서 관리사무소에서 경고를 받았어요. 솔직히 너무 창피했어요.'],
      ['Body', "Back at my parents' place, my mom always took care of the recycling, so I never really learned the rules. On my first weekend, I threw everything into one big bag: plastic bottles with the labels still on, greasy pizza boxes, even styrofoam with food stuck to it. I thought, well, it's all recyclable, right?", '부모님 집에 살 땐 엄마가 늘 재활용을 맡아서 해서, 저는 규칙을 제대로 배운 적이 없었어요. 첫 주말에 전부 큰 봉투 하나에 넣었어요. 라벨 붙은 페트병, 기름 묻은 피자 상자, 음식 붙은 스티로폼까지요. 다 재활용되는 거 아닌가 했죠.'],
      ['Body', "A couple of days later, there was a note taped to my door, with a photo of my bag! The security guard had tracked it down through a delivery label I forgot to remove. My neighbor across the hall saw the note and gave me this look, like, 'Oh, so you're the one.' I wanted to disappear.", '며칠 뒤 제 문에 쪽지가 붙어 있었는데, 제 봉투 사진까지 있었어요! 경비 아저씨가 제가 깜빡하고 안 뗀 택배 송장으로 찾아내신 거예요. 앞집 이웃이 그 쪽지를 보더니 "아, 당신이었군요" 하는 눈빛으로 쳐다봤어요. 사라지고 싶었어요.'],
      ['Conclusion', "So I apologized to the guard, and he actually walked me through the rules step by step. Now I'm kind of a recycling expert. I even peel the labels off every bottle.", '그래서 경비 아저씨께 사과했는데, 오히려 규칙을 하나하나 설명해 주셨어요. 이제 저는 거의 재활용 전문가예요. 페트병 라벨도 하나하나 다 떼요.']
    ],
    v: [['get a warning', '경고를 받다'], ['management office', '관리사무소'], ['mess up', '엉망으로 만들다'], ['take care of', '맡아서 하다'], ['greasy', '기름 묻은'], ['stuck to', '~에 들러붙은'], ['track down', '추적해서 찾아내다'], ['give me a look', '(의미심장하게) 쳐다보다'], ['walk me through', '차근차근 설명해 주다'], ['peel off', '벗겨내다']]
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
      ['MP', "The most memorable one was a heavy snowstorm in Seoul about two winters ago. It snowed so much that my usual forty-minute commute took three hours.", '가장 기억에 남는 건 2년 전 겨울 서울에 내린 폭설이에요. 눈이 너무 많이 와서 평소 40분 걸리던 출근길이 세 시간 걸렸어요.'],
      ['Body', "That morning, I looked out the window, and everything was white. It was beautiful, but I had an important meeting, so I couldn't work from home. The buses were barely moving, and the subway was so packed that I had to let four trains pass before I could squeeze in.", '그날 아침 창밖을 보니 온통 하얬어요. 예뻤지만 중요한 회의가 있어서 재택근무를 할 수 없었어요. 버스는 거의 움직이지 않았고, 지하철은 너무 꽉 차서 네 대를 보내고 나서야 겨우 비집고 탔어요.'],
      ['Body', "When I finally made it to the office, almost half my team was missing. My manager, who's usually super strict about being on time, just laughed and said, 'Congratulations, you survived.' And then we ended up canceling the meeting anyway, because the client couldn't make it.", '마침내 회사에 도착하니 팀원 절반 가까이가 없었어요. 평소 시간 엄수에 엄청 깐깐한 팀장님이 그냥 웃으면서 "축하해요, 살아남았네요"라고 하셨어요. 그리고 결국 클라이언트가 못 와서 회의는 취소됐어요.'],
      ['Conclusion', "So all that struggle was for nothing! But walking home that evening through the quiet, snowy streets was actually kind of magical. It's a day I'll never forget.", '그러니까 그 고생이 다 헛수고였던 거예요! 그래도 그날 저녁 조용한 눈길을 걸어서 집에 가는 건 정말 낭만적이었어요. 절대 못 잊을 하루예요.']
    ],
    v: [['snowstorm', '폭설, 눈보라'], ['commute', '통근'], ['barely moving', '거의 움직이지 않는'], ['let ~ pass', '~을 보내다(먼저 가게 하다)'], ['squeeze in', '비집고 들어가다'], ['make it to', '~에 도착하다'], ['strict about', '~에 깐깐한'], ["couldn't make it", '올 수 없었다'], ['for nothing', '헛되이'], ['magical', '마법 같은, 낭만적인']]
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
      ['MP', "What I like most about my phone is the camera. Honestly, it's way better than the camera my dad spent a fortune on ten years ago.", '제 폰에서 제일 좋은 건 카메라예요. 솔직히 10년 전에 아빠가 거금을 들여 산 카메라보다 훨씬 좋아요.'],
      ['Body', "It takes really sharp photos even at night, and the zoom is incredible. Last month at a concert, I was sitting in the back row, but I could still get clear shots of the singer's face. My friend next to me kept asking me to send her my pictures, because hers were all blurry.", '밤에도 사진이 정말 선명하게 나오고, 줌이 대단해요. 지난달 콘서트에서 맨 뒷줄에 앉았는데도 가수 얼굴을 선명하게 찍을 수 있었어요. 옆에 있던 친구는 자기 사진이 다 흐릿하다고 계속 제 사진 보내달라고 했어요.'],
      ['Body', "To be honest, though, the phone itself isn't that great. It's pretty heavy, it gets hot when I play games, and the battery barely lasts a day. I always have to carry a portable charger, which is kind of annoying.", '그런데 솔직히 폰 자체는 그렇게 좋진 않아요. 꽤 무겁고, 게임하면 뜨거워지고, 배터리는 하루도 겨우 가요. 항상 보조배터리를 들고 다녀야 해서 좀 귀찮아요.'],
      ['Conclusion', "So overall, it's not a perfect phone, but because of the camera, I don't think I'll switch anytime soon.", '그래서 전체적으로 완벽한 폰은 아니지만, 카메라 때문에 당분간 바꿀 생각은 없어요.']
    ],
    v: [['spend a fortune on', '~에 거금을 쓰다'], ['sharp', '선명한'], ['back row', '맨 뒷줄'], ['get a shot', '사진을 찍다'], ['blurry', '흐릿한'], ['the phone itself', '폰 자체'], ['barely lasts a day', '하루도 겨우 가다'], ['portable charger', '보조배터리'], ['switch', '바꾸다'], ['anytime soon', '당분간']]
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
      ['MP', "Public transportation in Seoul is honestly one of the things I'm most proud of. It's fast, cheap, and super convenient.", '서울 대중교통은 솔직히 제가 가장 자랑스러워하는 것 중 하나예요. 빠르고, 싸고, 정말 편리해요.'],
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
      ['Body', "I was super tired after working late, and I dozed off on the train. When I heard my stop announced, I jumped up and ran out. It wasn't until I got to the office that I realized my laptop bag was still on the shelf above the seat. My heart sank, because all my work files were on it.", '야근 후라 엄청 피곤해서 지하철에서 졸았어요. 제 역 안내 방송을 듣고 벌떡 일어나 뛰어 내렸어요. 회사에 도착해서야 노트북 가방이 좌석 위 선반에 그대로 있다는 걸 깨달았어요. 업무 파일이 전부 거기 있어서 가슴이 철렁했어요.'],
      ['Body', "I immediately called the subway lost-and-found center. The woman on the phone was really calm and told me to wait. About an hour later, she called back and said a passenger had turned it in at the last station. When I went to pick it up, the guy at the counter joked, 'This happens like fifty times a day. Don't worry.'", '바로 지하철 유실물센터에 전화했어요. 전화 받은 분이 정말 침착하게 기다려 보라고 했어요. 한 시간쯤 뒤에 다시 전화가 와서 어떤 승객이 종점에서 맡겼다고 했어요. 찾으러 갔더니 창구 직원이 "이런 일 하루에 오십 번은 있어요, 걱정 마세요"라고 농담했어요.'],
      ['Conclusion', "I was so relieved. In a lot of countries, I'd probably never see it again, so it made me really grateful for how honest people are here.", '정말 안도했어요. 많은 나라에선 아마 다시는 못 찾았을 텐데, 여기 사람들이 얼마나 정직한지 새삼 감사했어요.']
    ],
    v: [['heartwarming', '훈훈한, 마음 따뜻한'], ['doze off', '깜빡 졸다'], ['jump up', '벌떡 일어나다'], ["it wasn't until ~ that", '~하고 나서야 비로소'], ['my heart sank', '가슴이 철렁했다'], ['lost-and-found', '유실물 보관소'], ['turn in', '(습득물을) 맡기다, 제출하다'], ['pick up', '찾아가다'], ['relieved', '안도한'], ['grateful', '감사하는']]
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
      ['MP', "Honestly, I almost never go to a bank in person these days, but when I do, I go to a small branch right across from my office.", '솔직히 요즘은 은행에 직접 가는 일이 거의 없는데, 가게 되면 회사 바로 맞은편 작은 지점에 가요.'],
      ['Body', "Most banks in Korea look pretty similar. When you walk in, there's a ticket machine by the entrance. You take a number and wait on a sofa until it's called. There are several counters for different services, like opening an account, getting a loan, or exchanging currency. And outside, there are ATMs that are open almost 24 hours.", '한국 은행들은 대부분 비슷하게 생겼어요. 들어가면 입구 옆에 번호표 기계가 있어요. 번호표를 뽑고 호출될 때까지 소파에서 기다려요. 계좌 개설, 대출, 환전처럼 업무별로 창구가 여러 개 있어요. 그리고 밖에는 거의 24시간 이용 가능한 ATM이 있어요.'],
      ['Body', "The thing is, banks close at four in the afternoon, which is kind of a pain for office workers like me. My coworkers always complain that they have to sneak out during lunch just to get something done.", '문제는 은행이 오후 4시에 문을 닫는다는 거예요. 저 같은 직장인한텐 좀 골치 아파요. 동료들은 볼일 하나 보려고 점심시간에 몰래 빠져나가야 한다고 늘 불평해요.'],
      ['Conclusion', "That's why I do pretty much everything on my banking app now. I only go to the branch when I absolutely have to, like when I need to sign some documents.", '그래서 이제는 거의 모든 걸 은행 앱으로 해요. 서류에 서명해야 할 때처럼 꼭 필요할 때만 지점에 가요.']
    ],
    v: [['in person', '직접'], ['branch', '지점'], ['across from', '~의 맞은편에'], ['take a number', '번호표를 뽑다'], ['counter', '창구'], ['open an account', '계좌를 개설하다'], ['exchange currency', '환전하다'], ['a pain', '골칫거리, 귀찮은 일'], ['sneak out', '몰래 빠져나가다'], ['absolutely have to', '꼭 해야만 하다']]
  }, {
    t: '비교', q: 'How has banking changed over the years? Compare how people used banks in the past with how they use them now.',
    qk: '은행 이용 방식은 수년간 어떻게 변했나요? 과거와 현재를 비교해 주세요.',
    tip: 'Past(엄마와의 기억) → Present(지문 송금) 대조 + 할머니 사례로 "변화의 그림자"까지 짚으면 15번 이슈형 답변으로도 확장 가능해요.',
    p: [
      ['MP', "The biggest change is that the bank has basically moved into our phones.", '가장 큰 변화는 은행이 사실상 휴대폰 안으로 들어왔다는 거예요.'],
      ['Past', "When I was a kid, I remember going to the bank with my mom and waiting for almost an hour. She'd fill out paper slips, hand them to the teller, and get her bankbook updated. Even sending money to a relative meant going to the bank in person. She still keeps a pile of old bankbooks in a drawer.", '어릴 때 엄마랑 은행에 가서 거의 한 시간씩 기다렸던 기억이 나요. 엄마가 종이 전표를 작성해서 창구 직원에게 건네고, 통장 정리를 했어요. 친척에게 돈을 보내는 것도 직접 은행에 가야 했어요. 엄마는 아직도 서랍에 옛날 통장을 한 무더기 보관하세요.'],
      ['Present', "Now, I can send money in literally two seconds with my fingerprint. I opened my last savings account on the app without talking to a single person. Because of that, a lot of branches are closing down. The downside is that older people, like my grandma, find it really hard to keep up. She has to take a bus to a branch much farther away now.", '지금은 지문으로 말 그대로 2초 만에 송금할 수 있어요. 마지막 적금 계좌는 아무와도 말 한마디 안 하고 앱으로 만들었어요. 그 때문에 많은 지점이 문을 닫고 있어요. 단점은 우리 할머니 같은 어르신들이 따라가기 정말 힘들어하신다는 거예요. 이제 훨씬 먼 지점까지 버스를 타고 가셔야 해요.'],
      ['Conclusion', "So banking has gotten way more convenient for most people, but I think banks should do more to help people who aren't good with technology.", '그래서 대부분의 사람에겐 은행 이용이 훨씬 편리해졌지만, 기술에 익숙하지 않은 분들을 은행이 더 도와야 한다고 생각해요.']
    ],
    v: [['fill out', '(서류를) 작성하다'], ['slip', '전표'], ['teller', '은행 창구 직원'], ['bankbook', '통장'], ['relative', '친척'], ['savings account', '적금(저축) 계좌'], ['close down', '폐점하다'], ['keep up', '따라가다'], ["aren't good with technology", '기술에 익숙하지 않다']]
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
      ['MP', "My most memorable hotel experience was in Busan last summer, when the hotel gave me a free upgrade because they'd messed up my booking.", '가장 기억에 남는 호텔 경험은 작년 여름 부산에서였는데, 호텔이 예약을 잘못 처리해서 무료 업그레이드를 해줬어요.'],
      ['Body', "I'd booked a standard room for my mom's birthday trip. But when we checked in, the receptionist said they'd overbooked, and there were no standard rooms left. I was so annoyed, because it was already late and my mom was exhausted. I was ready to argue.", '엄마 생신 여행으로 스탠다드룸을 예약했었어요. 그런데 체크인할 때 직원이 오버부킹이 돼서 스탠다드룸이 하나도 없다고 했어요. 이미 늦었고 엄마는 지쳐 계셔서 정말 짜증 났어요. 따질 준비가 돼 있었죠.'],
      ['Body', "But before I could say anything, the manager came out, apologized, and upgraded us to a suite with an ocean view, for free! When we opened the door, my mom literally gasped. There was a huge balcony facing Haeundae Beach, and she kept taking pictures and sending them to all her friends.", '그런데 제가 뭐라 하기도 전에 매니저가 나와서 사과하더니 바다 전망 스위트룸으로 무료 업그레이드를 해줬어요! 문을 열었을 때 엄마가 말 그대로 숨을 헉 들이쉬셨어요. 해운대가 보이는 큰 발코니가 있었고, 엄마는 계속 사진 찍어서 친구분들께 보내셨어요.'],
      ['Conclusion', "So what started as a terrible night turned into the highlight of the trip. My mom still talks about it, and now she thinks I'm a travel genius.", '그래서 최악으로 시작한 밤이 여행의 하이라이트가 됐어요. 엄마는 아직도 그 얘기를 하시고, 이제 제가 여행 천재인 줄 아세요.']
    ],
    v: [['free upgrade', '무료 업그레이드'], ['mess up', '망치다, 실수하다'], ['booking', '예약'], ['check in', '체크인하다'], ['overbook', '초과 예약을 받다'], ['ready to argue', '따질 준비가 된'], ['gasp', '헉 하고 숨을 들이쉬다'], ['facing', '~을 마주한, ~가 보이는'], ['turn into', '~로 바뀌다'], ['highlight', '가장 좋았던 부분']]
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
      ['Body', "On Seollal, kids bow deeply to their elders and get money in return. That was my favorite part as a kid. These days, though, it's the opposite. I'm the one handing out money to my nephews, and my wallet hates it.", '설날엔 아이들이 어른들께 세배를 하고 그 대가로 세뱃돈을 받아요. 어릴 땐 그게 제일 좋았어요. 그런데 요즘은 반대예요. 제가 조카들한테 돈을 나눠주는 입장이라 지갑이 싫어해요.'],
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
      ['Body', "It's a three-seater, so it's big enough for me to lie down completely. The cushions are super soft, and it reclines, so I can put my feet up when I watch TV. Honestly, I take more naps on that sofa than in my actual bed.", '3인용이라 완전히 누울 수 있을 만큼 커요. 쿠션이 엄청 푹신하고 리클라이너 기능이 있어서 TV 볼 때 다리를 올려놓을 수 있어요. 솔직히 진짜 침대보다 그 소파에서 낮잠을 더 많이 자요.'],
      ['Body', "But it wasn't all good from the start. It was way more expensive than I'd planned, almost two thousand dollars, and my mom thought I'd lost my mind. Also, since it's fabric, it stains easily. I spilled coffee on it in the first week and almost cried.", '그런데 처음부터 좋기만 했던 건 아니에요. 계획보다 훨씬 비싸서 거의 250만 원이었는데, 엄마는 제가 정신이 나간 줄 아셨어요. 그리고 패브릭이라 얼룩이 잘 생겨요. 첫 주에 커피를 쏟아서 거의 울 뻔했어요.'],
      ['Conclusion', "Even so, it was worth every penny. When my friends come over, they all fight over who gets to sit on it.", '그래도 한 푼도 아깝지 않았어요. 친구들이 놀러 오면 서로 거기 앉겠다고 싸워요.']
    ],
    v: [['piece of furniture', '가구 한 점'], ['fabric', '패브릭, 천'], ['basically live on it', '사실상 거기서 살다'], ['three-seater', '3인용 소파'], ['put my feet up', '다리를 올리고 쉬다'], ['take a nap', '낮잠 자다'], ["lose one's mind", '정신이 나가다'], ['stain', '얼룩지다'], ['spill', '쏟다'], ['worth every penny', '한 푼도 아깝지 않은'], ['fight over', '~을 두고 다투다']]
  }, {
    t: '과거경험', q: 'Tell me about the last time you bought a new piece of furniture. What did you buy, and how did it go?',
    qk: '마지막으로 새 가구를 샀던 때에 대해 말해주세요. 무엇을 샀고 어떻게 됐나요?',
    tip: 'Recent + Problem 유형. 자신감("How hard can it be?") → 실패 → 이웃의 도움이라는 흐름이 대조와 타인을 동시에 보여줘요.',
    p: [
      ['MP', "Last year, I bought a desk online for my home office, and putting it together turned into a total disaster.", '작년에 홈오피스용 책상을 온라인으로 샀는데, 조립하다가 완전 대참사가 났어요.'],
      ['Body', "I found a nice wooden desk on sale, and the reviews said it was easy to assemble. When it arrived, though, there were like a hundred pieces and a manual with no words, just tiny pictures. I thought, 'How hard can it be?'", '괜찮은 원목 책상을 할인가에 찾았는데, 후기에선 조립이 쉽다고 했어요. 그런데 도착하니 부품이 백 개쯤 되고, 설명서엔 글은 없고 작은 그림만 있었어요. "이게 어려워 봤자지" 했죠.'],
      ['Body', "Two hours later, I realized I'd attached the drawers upside down. I had to take everything apart and start over. My neighbor heard all the banging and came over to check if I was okay. Thank goodness, he turned out to be really good at this kind of stuff, and he helped me finish it in thirty minutes.", '두 시간 뒤 서랍을 거꾸로 달았다는 걸 알았어요. 전부 다시 분해하고 처음부터 해야 했어요. 이웃이 쾅쾅거리는 소리를 듣고 괜찮은지 보러 왔어요. 다행히 그분이 이런 걸 정말 잘하셔서 30분 만에 같이 끝냈어요.'],
      ['Conclusion', "Now the desk looks great, and my neighbor and I have become pretty close. But next time, I'm definitely paying extra for assembly.", '지금 책상은 아주 멋지고, 그 이웃이랑도 꽤 친해졌어요. 하지만 다음엔 무조건 돈 더 내고 조립 서비스 받을 거예요.']
    ],
    v: [['put together', '조립하다'], ['on sale', '할인 중인'], ['assemble', '조립하다'], ['manual', '설명서'], ['How hard can it be?', '어려워 봤자지'], ['upside down', '거꾸로'], ['take apart', '분해하다'], ['start over', '처음부터 다시 하다'], ['turn out to be', '알고 보니 ~이다'], ['pay extra', '추가 요금을 내다']]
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
      ['MP', "Hiking and camping are probably the most popular outdoor activities in Korea, and lately I've been getting into camping myself.", '등산과 캠핑이 아마 한국에서 가장 인기 있는 야외 활동일 거예요. 저도 요즘 캠핑에 빠지고 있어요.'],
      ['Body', "Hiking has always been huge here, especially among older people. My parents go hiking almost every Sunday, and they always bring makgeolli, a rice wine, to drink at the top. Younger people used to think hiking was boring, but recently it's become trendy, and you see lots of people in their twenties posting summit photos on Instagram.", '등산은 원래 특히 나이 드신 분들 사이에서 엄청 인기였어요. 부모님은 거의 매주 일요일 등산을 가시고, 정상에서 마시려고 늘 막걸리를 챙기세요. 젊은 사람들은 예전엔 등산이 지루하다고 생각했는데, 최근엔 유행이 돼서 20대들이 인스타그램에 정상 인증샷을 많이 올려요.'],
      ['Body', "Camping, on the other hand, really took off during the pandemic. My friends and I go about once a month. We usually pitch a tent by a river, grill some meat, and sit around a campfire until late. The hardest part is actually booking a campsite, because they're fully booked weeks in advance.", '반면 캠핑은 팬데믹 기간에 확 떴어요. 저는 친구들이랑 한 달에 한 번쯤 가요. 보통 강가에 텐트를 치고, 고기를 굽고, 늦게까지 모닥불에 둘러앉아요. 제일 어려운 건 사실 캠핑장 예약이에요. 몇 주 전에 다 차버리거든요.'],
      ['Conclusion', "So whether it's hiking or camping, people here really love spending time in nature.", '그래서 등산이든 캠핑이든, 여기 사람들은 자연에서 시간 보내는 걸 정말 좋아해요.']
    ],
    v: [['get into', '~에 빠지다'], ['huge', '엄청 인기 있는'], ['summit', '정상'], ['trendy', '유행하는'], ['take off', '갑자기 인기를 얻다'], ['pitch a tent', '텐트를 치다'], ['sit around a campfire', '모닥불에 둘러앉다'], ['fully booked', '예약이 꽉 찬'], ['in advance', '미리'], ['whether A or B', 'A든 B든']]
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
      ['Body', "I'd been waiting for that coat for two weeks, so I was so excited when the package arrived. But when I opened it, it was bright pink instead of navy, and I couldn't even zip it up. I actually laughed at first, but then I got really frustrated, because I had a trip coming up and needed it.", '2주 동안 기다린 코트라 택배가 왔을 때 엄청 설렜어요. 그런데 열어보니 남색이 아니라 형광 분홍이었고, 지퍼도 안 잠겼어요. 처음엔 웃음이 났는데, 곧 여행이 있어서 꼭 필요했던 터라 정말 답답해졌어요.'],
      ['Body', "I contacted customer service through the chat, and at first, they said I'd have to pay for return shipping. I explained that it was their mistake and sent them photos. They checked and finally agreed to send the right coat for free, by express delivery.", '채팅으로 고객센터에 연락했더니 처음엔 반품 배송비를 제가 내야 한다고 했어요. 그쪽 실수라고 설명하고 사진을 보냈어요. 확인하더니 결국 맞는 코트를 무료로, 빠른 배송으로 보내주겠다고 했어요.'],
      ['Conclusion', "It arrived just one day before my trip. Lesson learned: always check the seller's reviews before ordering clothes online.", '여행 바로 전날 도착했어요. 교훈: 온라인으로 옷 살 땐 항상 판매자 후기부터 확인할 것.']
    ],
    v: [['show up', '나타나다, 도착하다'], ['two sizes too small', '두 치수나 작은'], ['package', '택배, 소포'], ['zip up', '지퍼를 잠그다'], ['frustrated', '답답한, 짜증 난'], ['coming up', '다가오는'], ['customer service', '고객센터'], ['return shipping', '반품 배송'], ['agree to', '~하기로 동의하다'], ['express delivery', '빠른 배송']]
  }]
},
{
  id: 'health', group: '돌발', icon: '🩺', title: '건강·병원',
  desc: '건강한 사람 묘사, 건강을 위해 하는 일, 병원에 갔던 경험이 자주 나와요.',
  items: [{
    t: '묘사', q: 'Describe someone you know who is very healthy. What does that person do to stay healthy?',
    qk: '아는 사람 중 아주 건강한 사람을 묘사해 주세요. 그 사람은 건강을 위해 무엇을 하나요?',
    tip: '그 사람(50대) vs 나와 동료들(20살 어린데 더 약함)의 대조가 재미 포인트. "처음엔 유난이라 생각했는데"로 감정 변화도.',
    p: [
      ['MP', "The healthiest person I know is my coworker Minsu. He's in his fifties, but he has more energy than anyone in our office.", '제가 아는 가장 건강한 사람은 회사 동료 민수 씨예요. 50대인데 사무실에서 누구보다 에너지가 넘쳐요.'],
      ['Body', "Every morning, he wakes up at 5:30 and swims for an hour before work. And he never takes the elevator. Our office is on the ninth floor, and he always takes the stairs. Meanwhile, the rest of us get out of breath just walking to the café.", '매일 아침 5시 반에 일어나서 출근 전에 한 시간 수영을 해요. 그리고 엘리베이터를 절대 안 타요. 사무실이 9층인데 항상 계단으로 다녀요. 그동안 나머지 우리는 카페까지 걸어가는 것만으로도 숨이 차요.'],
      ['Body', "He's also super careful about what he eats. He brings a homemade lunch box with brown rice and vegetables, and he doesn't drink at all, even at company dinners. Honestly, at first I thought he was a bit extreme. But then I saw his checkup results, and they were better than mine. And I'm twenty years younger!", '먹는 것도 엄청 신경 써요. 현미밥이랑 채소로 직접 싼 도시락을 가져오고, 회식 때도 술을 전혀 안 마셔요. 솔직히 처음엔 좀 유난이라고 생각했어요. 그런데 건강검진 결과를 봤더니 저보다 좋더라고요. 저는 스무 살이나 어린데요!'],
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
      ['MP', "My favorite restaurant is a small Korean barbecue place near my apartment. It's been around for over twenty years, and it's always packed.", '제가 제일 좋아하는 식당은 집 근처 작은 고깃집이에요. 20년 넘게 영업했고 항상 사람이 꽉 차 있어요.'],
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
      ['Present', "Now, lots of people, especially single people like me, eat out or order delivery almost every day. There are restaurants for every taste, from Vietnamese to Mexican, and with delivery apps, you can get almost anything delivered in thirty minutes. The flip side is that prices have gone up a lot. A simple lunch is like ten dollars now, so my coworkers and I complain about 'lunchflation' all the time.", '지금은 많은 사람들, 특히 저 같은 1인 가구는 거의 매일 외식하거나 배달을 시켜요. 베트남 음식부터 멕시코 음식까지 모든 취향의 식당이 있고, 배달 앱으로 거의 뭐든 30분 만에 받을 수 있어요. 반면 가격이 많이 올랐어요. 간단한 점심도 이제 만 원 정도라서, 동료들이랑 늘 "런치플레이션"이라고 불평해요.'],
      ['Conclusion', "So eating out is way more convenient and diverse now, but I've been trying to cook at home more to save money.", '그래서 외식은 훨씬 편리하고 다양해졌지만, 저는 돈을 아끼려고 집에서 더 많이 해 먹으려 하고 있어요.']
    ],
    v: [['eat out', '외식하다'], ['special occasion', '특별한 날'], ['a huge treat', '엄청난 별식(즐거움)'], ['home-cooked', '집에서 만든'], ['order delivery', '배달시키다'], ['for every taste', '모든 취향에 맞는'], ['get ~ delivered', '~을 배달받다'], ['the flip side', '반면, 이면'], ['go up', '오르다'], ['diverse', '다양한']]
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
