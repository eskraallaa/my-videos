import json, math, random, struct, subprocess, wave, os
os.makedirs('public', exist_ok=True)
M, F = 'ar-MA-JamalNeural', 'ar-MA-MounaNeural'
lines = [
    (F, '+10%', '+0Hz', 'هادا وايت. كيلعب فري فاير حتى كينسى راسو.'),
    (F, '+15%', '+5Hz', 'ولكن الصاعقة ضربات ليه التيليفون!'),
    (M, '+18%', '+15Hz', 'أويلي! وليت أرنب كحل!'),
    (M, '+5%', '-20Hz', 'هاد الحومة ديالي أنا!'),
    (M, '+20%', '+10Hz', 'آجي! آجي نوريك!'),
]
durations = []
for i, (voice, rate, pitch, text) in enumerate(lines):
    out = f'public/v{i}.mp3'
    subprocess.run(['edge-tts', '--voice', voice, f'--rate={rate}', f'--pitch={pitch}', '--volume=+30%', '--text', text, '--write-media', out], check=True)
    d = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out])
    durations.append(float(d))
json.dump(durations, open('src/durations.json', 'w'))

SR = 22050
random.seed(1)
def save(name, samples):
    with wave.open(f'public/{name}.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s)) * 32000)) for s in samples))
boom = [(math.sin(2*math.pi*(90-50*i/SR)*i/SR)*0.8 + random.uniform(-.4, .4)) * math.exp(-4*i/SR) for i in range(SR)]
save('boom', boom)
save('stretch', [math.sin(2*math.pi*(200+500*i/SR)*i/SR + 3*math.sin(2*math.pi*18*i/SR))*0.5*(1-i/SR) for i in range(SR)])
music = []
beat = SR*60//140
bass = [110, 110, 131, 98]
for i in range(SR*45):
    b = i // beat; t = (i % beat)/SR
    kick = math.sin(2*math.pi*(60+80*math.exp(-30*t))*t)*math.exp(-12*t)
    f = bass[(b//4) % 4]
    tone = (1 if math.sin(2*math.pi*f*i/SR) > 0 else -1)*0.18*math.exp(-5*t)
    music.append(kick*0.6 + tone)
save('music', music)
