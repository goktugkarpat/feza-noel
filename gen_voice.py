#!/usr/bin/env python3
"""Feza ve Noel Baba – Noel Baba'nın sözlerini kaydeder → ses/baba.js (mp3, base64; file:// altında da çalışır).

Ses bilgisayarda çalışan açık modelle (openbmb/VoxCPM2, Apache-2.0) üretilir; hiçbir metin internete gitmez. Örnek ses ses/.noel_ornek.flac
gerçek kimseye ait değildir: modele "yaşlı, sıcak, tok sesli masalcı dede" tarifiyle ürettirildi.
Her söz birkaç kez üretilir, Whisper geri yazar, harfi harfine tutmayan elenir; en doğal olan alınır.
Çalıştır:  python gen_voice.py [--liste | --yalniz=gel,uc | --denetle]
Modeller: DINO_SES ortam değişkeni, yoksa <kullanıcı>/dino-atolye/ses_tts. Denemeler: PIRIL_SES, yoksa <kullanıcı>/noel-atolye/ses/ham"""
import base64, json, os, re, subprocess, sys
sys.dont_write_bytecode = True
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass

SOZ = {
    "merhaba": "Ho ho ho! Merhaba Feza!",
    "gel": "Gel bakalım, kızağıma atla!",
    "dagit": "Bu gece çocukların hediyelerini birlikte dağıtacağız.",
    "sira": "Kızağı da sen süreceksin!",
    "uc": "Parmağını yukarı kaydır, kızak havalansın!",
    "dokun": "Hediye düğmesi çıkınca, hemen bas!",
    "isabet1": "Tam isabet! Aferin Feza!",
    "isabet2": "Ne güzel attın!",
    "isabet3": "Bak, nasıl da sevindi!",
    "yetis1": "Merak etme, bunu ben yetiştirdim!",
    "yetis2": "Bu hediye de benden olsun!",
    "kar1": "Hoppala! Her yer kar oldu!",
    "hizli1": "Tutun Feza, hızlanıyoruz!",
    "isabet4": "Harika bir atış!",
    "can": "Dinle bak, çanlar çalıyor!",
    "sokak2": "Kurabiye Pazarı'na geldik! Mis gibi kokuyor!",
    "balkon": "Bak, kulede de bekleyen çocuklar var!",
    "zipla": "Vay canına, nasıl da zıpladık!",
    "sokak3": "Burası Buzlu İskele! Sıkı tutun, buzda kayacağız!",
    "kayan": "Çocuklar buzda kayıyor! Haydi, onlara da hediye atalım!",
    "gezi1": "Haydi, çanları birlikte çalalım!",
    "gezi2": "Bak, kurabiye yağıyor!",
    "gezi3": "Göldeki balinaya bak! Bize su fışkırtıyor!",
    "eve": "Bütün sokaklar bitti! Haydi, senin evine gidelim!",
    "bitti": "Bütün hediyeleri dağıttık Feza!",
    "senin": "Bu son hediye de senin!",
    "yil": "Mutlu yıllar, Feza!",
    # Feza'nın arkadaşları (src/surus.js ARKADAS): _1 yaklaşırken, _2 hediyesini alınca
    "efe_1": "Bak, bu senin arkadaşın Efe!",
    "efe_2": "Efe çok sevindi!",
    "deniz_1": "Bak, arkadaşın Deniz Ali bekliyor!",
    "deniz_2": "Deniz Ali hediyesine bayıldı!",
    "zeynep_1": "Bak bak, arkadaşın Zeynep Ada el sallıyor!",
    "zeynep_2": "Zeynep Ada çok mutlu oldu!",
    "yaz_1": "Arkadaşın Yaz da burada!",
    "yaz_2": "Yaz hediyesini çok beğendi!",
    "ozgur_1": "Bak, arkadaşın Özgür seni bekliyor!",
    "ozgur_2": "Özgür sevinçten zıplıyor!",
    "mercan_1": "Bak, kulede arkadaşın Mercan var!",
    "mercan_2": "Mercan'ın yüzü güldü!",
    "gun_1": "Arkadaşın Gün buzda kayıyor!",
    "gun_2": "Gün hediyesini çok sevdi!",
    "ruya_1": "Kulede arkadaşın Rüya bekliyor!",
    "ruya_2": "Bak, Rüya nasıl da sevindi!",
}
OKUNUS = [(r"\bFeza\b", "Fezâ"), (r"\bAferin\b", "Âferin")]   # uzatma işareti olmazsa model "Feyza" okuyor, "Aferin"i ikinci heceden vurguluyor
ROOT = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(ROOT, "ses"); PAKET = os.path.join(OUT, "baba.js")
EV = os.path.expanduser("~"); ATOLYE = os.environ.get("DINO_SES") or os.path.join(EV, "dino-atolye", "ses_tts")
HAM = os.environ.get("PIRIL_SES") or os.path.join(EV, "noel-atolye", "ses", "ham")
ORNEK = os.path.join(OUT, ".noel_ornek.flac")
ORNEK_METIN = "Merhaba! Bu gece kar yağıyor, yıldızlar parlıyor. Hadi bakalım, kızağıma atla, çocuklara hediyelerini birlikte götürelim!"
HEDEF = 138.0   # tok dede sesi (Hz)
DENEME, YETER, ESIK, COKIYI, LUFS = 14, 3, 3.5, 4.0, -17.0


def okunus(t):
    for a, b in OKUNUS: t = re.sub(a, b, t)
    return t
def harfler(s):
    s = re.sub(r"\b[1-3]\b", lambda m: ("bir", "iki", "üç")[int(m[0]) - 1], s)   # Whisper sayıyı rakamla yazabilir
    s = s.replace("I", "ı").replace("İ", "i").lower().replace("â", "a").replace("î", "i").replace("haydi", "hadi")
    return re.sub(r"[^a-zçğıöşü]", "", s)
def tutar(t, k): a, b = harfler(t), harfler(SOZ[k]); return a == b or k == "merhaba" and a.startswith("ho") and re.sub("^(ho)+", "", a) == re.sub("^(ho)+", "", b)
def oku():
    try: s = open(PAKET, encoding="utf-8").read(); return json.loads(s[s.index("{", s.index("assign")):s.rindex("}") + 1])
    except Exception: return {}
def yaz(P):
    with open(PAKET + ".yeni", "w", encoding="utf-8", newline="\n") as f:
        f.write("/* gen_voice.py yazar; elle değiştirme. b mp3 (base64), dur süre (sn), m metin. */\nwindow.NoelSesBank=window.NoelSesBank||{};\nObject.assign(window.NoelSesBank,{\n")
        f.write(",\n".join(f'"{k}": ' + json.dumps(P[k], ensure_ascii=False) for k in SOZ if k in P)); f.write("\n});\n")
    os.replace(PAKET + ".yeni", PAKET)
def ff():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()
def kes(x, sr, esik=-42, bas=0.04, son=0.12):
    import numpy as np
    n = int(sr * 0.01); e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2) + 1e-12) for i in range(0, len(x) - n, n)])
    s = np.where(20 * np.log10(e / (e.max() + 1e-9) + 1e-9) > esik)[0]
    return x[max(0, int((s[0] * 0.01 - bas) * sr)):min(len(x), int(((s[-1] + 1) * 0.01 + son) * sr))].copy()
def olc_lufs(x, sr):
    import numpy as np, pyloudnorm as pyln
    return float(pyln.Meter(sr, block_size=0.4).integrated_loudness(np.pad(x, int(sr * 0.25))))
def duzey(x, sr):
    import numpy as np
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    x = x - x.mean(); lim, n = 10 ** (-1.5 / 20), int(sr * 0.005) | 1
    for _ in range(4):
        x = x * 10 ** ((LUFS - olc_lufs(x, sr)) / 20); x = x * uniform_filter1d(minimum_filter1d(np.minimum(1, lim / np.maximum(np.abs(x), 1e-9)), 2 * n + 1), n)
    a, b = int(sr * 0.008), int(sr * 0.05); x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b); return x
def mp3(wav, k):
    import librosa, soundfile as sf
    x, sr = librosa.load(wav, sr=48000, mono=True); x = duzey(kes(x, sr), sr); ara, h = os.path.join(HAM, k + ".ara.wav"), os.path.join(HAM, k + ".mp3")
    sf.write(ara, x, sr); subprocess.run([ff(), "-y", "-loglevel", "error", "-i", ara, "-ar", "24000", "-ac", "1", "-b:a", "48k", h], check=True)
    return {"b": base64.b64encode(open(h, "rb").read()).decode(), "dur": round(len(x) / sr, 3), "m": SOZ[k]}


class Kulak:
    """geri yazma + doğallık + perde"""
    def __init__(s):
        os.environ["TORCH_FORCE_WEIGHTS_ONLY_LOAD"] = "1"
        import torch, distillmos
        from transformers import WhisperForConditionalGeneration, WhisperProcessor
        y = os.path.join(ATOLYE, "m", "whisper")
        if not any(f.endswith(".safetensors") for f in os.listdir(y)): y += "_turbo"   # büyük modelin ağırlığı yoksa large-v3-turbo
        s.pr = WhisperProcessor.from_pretrained(y)
        s.wh = WhisperForConditionalGeneration.from_pretrained(y, dtype=torch.float16, use_safetensors=True).to("cuda").eval(); s.mos = distillmos.ConvTransformerSQAModel().eval().cuda(); s.torch = torch
    def dinle(s, x, metin):
        """x: 16 kHz; döner: (yazılan, mos, hız, perde, puan)"""
        import librosa, numpy as np
        T = s.torch
        with T.no_grad():
            f = s.pr(x, sampling_rate=16000, return_tensors="pt").input_features.to("cuda", T.float16)
            t = s.pr.batch_decode(s.wh.generate(f, language="tr", task="transcribe", max_new_tokens=100), skip_special_tokens=True)[0].strip(); d = float(s.mos(T.tensor(x, dtype=T.float32)[None].cuda())[0])
        hiz = len(re.findall("[aeıioöuü]", harfler(metin))) / max(0.2, len(x) / 16000 - 0.16)
        f0 = librosa.pyin(x.astype(np.float64), fmin=60, fmax=350, sr=16000)[0]; f0 = float(np.nanmedian(f0)) if np.isfinite(f0).any() else 110.0
        return t, d, hiz, f0, d - 0.9 * max(0, hiz - 5.4) - 0.3 * max(0, abs(12 * np.log2(f0 / HEDEF)) - 2)


def kaydet(L):
    import librosa, soundfile as sf, torch
    from voxcpm import VoxCPM
    os.makedirs(HAM, exist_ok=True); ornek = os.path.join(HAM, "ornek.wav"); x, sr = sf.read(ORNEK); sf.write(ornek, x, sr)
    o = Kulak(); m = VoxCPM.from_pretrained(os.path.join(ATOLYE, "m", "voxcpm2"), load_denoiser=False, optimize=False); kotu = []
    for k in L:
        R = []
        for i in range(DENEME):
            wav = os.path.join(HAM, f"{k}-{i:02d}.wav"); torch.manual_seed(2000 + 37 * i + len(k))
            w = m.generate(text=okunus(SOZ[k]), cfg_value=(2.0, 1.7, 2.3)[i % 3], inference_timesteps=(10, 14)[i % 2], reference_wav_path=ornek, prompt_wav_path=ornek, prompt_text=ORNEK_METIN)
            sf.write(wav, w, m.tts_model.sample_rate); x, sr = librosa.load(wav, sr=16000); t, d, hiz, f0, p = o.dinle(kes(x, sr), SOZ[k]); R.append((tutar(t, k), p, wav, t))
            print(f"   {k}-{i:02d} {'+' if R[-1][0] else '-'} puan {p:.2f} mos {d:.2f} hız {hiz:.1f} perde {f0:.0f}  {t}", flush=True)
            iyi = [r[1] for r in R if r[0]]
            if iyi and (max(iyi) > COKIYI or sum(p > ESIK for p in iyi) >= YETER or len(iyi) >= 5 and max(iyi) > 3.4): break
        R.sort(key=lambda r: (r[0], r[1]), reverse=True)
        if R[0][0]: P = oku(); P[k] = mp3(R[0][2], k); yaz(P); print("TAMAM", k, os.path.basename(R[0][2]), P[k]["dur"], flush=True)
        else: kotu.append(k); print("TUTMADI", k, flush=True)
    return kotu
def denetle():
    import librosa, numpy as np
    P = oku(); o = Kulak(); tam = 0
    for k, q in P.items():
        h = os.path.join(HAM, "_d.mp3"); open(h, "wb").write(base64.b64decode(q["b"])); x, sr = librosa.load(h, sr=None); t, d, hiz, f0, p = o.dinle(librosa.resample(x, orig_sr=sr, target_sr=16000), SOZ[k]); ok = tutar(t, k); tam += ok
        a = np.abs(x); s = np.where(a > 0.01)[0]
        print(f"{'OK  ' if ok else 'FARK'} {k:14} {len(x) / sr:.2f} sn  {olc_lufs(x, sr):6.1f} LUFS  tepe {20 * np.log10(a.max()):5.1f} dB  baş {s[0] / sr * 1000:3.0f} ms son {(len(x) - s[-1]) / sr * 1000:3.0f} ms  mos {d:.2f} hız {hiz:.1f} perde {f0:.0f}  {t}", flush=True)
    print(f"{tam}/{len(P)} harfi harfine; eksik: {[k for k in SOZ if k not in P]}")


if __name__ == "__main__":
    A = sys.argv[1:]; P = oku(); L = [k for k in SOZ if P.get(k, {}).get("m") != SOZ[k]]
    if "--liste" in A:
        for k, v in SOZ.items(): print("YENİ" if k in L else "    ", f"{k:14} {v}")
        sys.exit()
    if not os.environ.get("PIRIL_ORTAM"):   # kendi ortamı varsa onu, yoksa hazır ComfyUI Python'u + ek/ klasörünü kullanır
        aday = [os.path.join(ATOLYE, "ortam", "Scripts", "python.exe"), os.path.join(ATOLYE, "ortam", "bin", "python"),
                os.path.join(os.path.dirname(ATOLYE), "araclar", "comfy", "ComfyUI_windows_portable", "python_embeded", "python.exe")]
        py = next((p for p in aday if os.path.exists(p)), sys.executable)
        sys.exit(subprocess.run([py, "-B", os.path.abspath(__file__), *A], env={**os.environ, "PIRIL_ORTAM": "1", "PYTHONUTF8": "1", "HF_HUB_OFFLINE": "1", "TRANSFORMERS_OFFLINE": "1",
                                "HF_HUB_DISABLE_TELEMETRY": "1", "NUMBA_CACHE_DIR": os.path.join(HAM, "nb")}).returncode)
    ek = os.path.join(ATOLYE, "ek")
    if "python_embeded" in sys.executable and os.path.isdir(ek): sys.path.insert(0, ek)
    if "--denetle" in A: denetle(); sys.exit()
    for a in A:
        if a.startswith("--yalniz="): L = [k for k in a[9:].split(",") if k in SOZ]
    if "--paketle" in A: L = []
    k = kaydet(L) if L else []; yaz(oku())
    print("DİKKAT, doğru okunmadı, kaydedilmedi:" if k else "tamam", *k)
