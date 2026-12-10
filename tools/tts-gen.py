# texts.json의 문장을 edge-tts 남성 신경망 음성으로 mp3로 만듦. 이미 있는 파일은 건너뜀
import asyncio, json, os, sys
import edge_tts
VOICE = 'en-US-AndrewNeural'
texts, out = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2]
limit = int(sys.argv[3]) if len(sys.argv) > 3 else len(texts)
os.makedirs(out, exist_ok=True)
sem = asyncio.Semaphore(8)
done = fail = 0
async def one(x):
    global done, fail
    f = os.path.join(out, x['h'] + '.mp3')
    if os.path.exists(f) and os.path.getsize(f) > 0: done += 1; return
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(x['text'], VOICE).save(f + '.tmp')
                os.replace(f + '.tmp', f); done += 1
                if done % 200 == 0: print('done', done, flush=True)
                return
            except Exception as e:
                await asyncio.sleep(2 + attempt * 3)
        fail += 1; print('FAIL', x['h'], x['text'][:50], flush=True)
async def main():
    await asyncio.gather(*(one(x) for x in texts[:limit]))
    print('finished done', done, 'fail', fail)
asyncio.run(main())
