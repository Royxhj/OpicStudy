# 쉐도잉용: 답변 문단(texts.json의 p:1)을 다시 녹음하면서 문장 경계 시간을 받아 sent.js에 저장
# 녹음은 매번 조금씩 달라서, 시간이 정확히 맞도록 mp3도 새 녹음으로 덮어씀. sent.js에 이미 있는 문단은 건너뜀
# 사용: python tools/tts-sent.py tools/texts.json audio sent.js
import asyncio, json, os, re, sys
import edge_tts
VOICE = 'en-US-AndrewNeural'
texts, out, store = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2], sys.argv[3]
paras = [x for x in texts if x.get('p')]
old = {}
if os.path.exists(store):
    m = re.search(r'=\s*(\{.*\});?\s*$', open(store, encoding='utf-8').read(), re.S)
    if m: old = json.loads(m.group(1))
res = {x['h']: old[x['h']] for x in paras if x['h'] in old}
sem = asyncio.Semaphore(8)
fail = 0

def cuts_of(text, bounds):
    # 두 번째 문장부터 [시작 시간(초), 글자 위치]
    cuts, pos = [], 0
    for i, (off, s) in enumerate(bounds):
        at = text.find(s.strip(), pos)
        if at < 0: continue
        if i > 0 and at > 0: cuts.append([round(off, 2), at])
        pos = at + len(s.strip())
    return cuts

async def one(x):
    global fail
    async with sem:
        for attempt in range(4):
            try:
                audio, bounds = b'', []
                async for c in edge_tts.Communicate(x['text'], VOICE, boundary='SentenceBoundary').stream():
                    if c['type'] == 'audio': audio += c['data']
                    elif c['type'] == 'SentenceBoundary': bounds.append((c['offset'] / 1e7, c['text']))
                if not audio: raise Exception('no audio')
                f = os.path.join(out, x['h'] + '.mp3')
                open(f + '.tmp', 'wb').write(audio); os.replace(f + '.tmp', f)
                res[x['h']] = cuts_of(x['text'], bounds)
                if len(res) % 100 == 0: print('done', len(res), flush=True)
                return
            except Exception as e:
                await asyncio.sleep(2 + attempt * 3)
        fail += 1; print('FAIL', x['h'], x['text'][:50], flush=True)

async def main():
    await asyncio.gather(*(one(x) for x in paras if x['h'] not in res))
    body = json.dumps(dict(sorted(res.items())), separators=(',', ':'))
    open(store, 'w', encoding='utf-8').write('/* 쉐도잉용 문장 경계: 문단 해시 → [[문장 시작 초, 글자 위치], ...] (tools/tts-sent.py가 만듦) */\nwindow.SENT = ' + body + ';\n')
    print('finished', len(res), 'of', len(paras), 'fail', fail)
asyncio.run(main())
