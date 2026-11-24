# 空气小提琴 · Air Violin

Gesture-driven virtual violin for **phone** and **smart hardware** (watch / ring / cane). Not a pure webpage product — Capacitor Android APK is the mobile deliverable; single-file HTML is the playable core.

定弦 **G–D–A–E**。左手（戒指）选弦与把位，右手（手杖）运弓；触屏拖动右侧弓轨亦可拉奏。

---

## 怎么玩 / How to play

### 手机 · Phone
1. Open `index.html` in a mobile browser, or install the debug APK.
2. Tap **开始演奏** (Start).
3. Tap **启用动作传感器** on iOS (or the 💍/🦯 chips) to allow motion.
4. **拖动右侧弓轨** 上下运弓；按住「按住运弓」可持续发声。
5. **四弦按钮** G/D/A/E · **把位** 空弦到 +12 半音。
6. **拨弦 Pizz** · **颤音 Vibrato** 开关。

### 智能硬件 · Smart hardware
| Device | Sensor | Action |
|--------|--------|--------|
| **Smart ring** 💍 | `DeviceOrientation` | 左右倾 > 5° → 换弦；上下倾 > 5° → 换把；甩动 > 20° → 颤音开关。节流 ~8 帧。 |
| **Smart cane** 🦯 | `DeviceMotion` | 挥动 > 3 → 运弓（速度→力度）；加速度尖峰 > 8 → 拨弦。节流 ~6 帧。 |
| **Watch** | CSS | `@media (max-width: 280px), (max-height: 300px)` 紧凑布局。 |

### 键盘 · Keyboard (desktop)
| Keys | Action |
|------|--------|
| `←` `→` | 上一 / 下一弦 |
| `↑` `↓` | 上一 / 下一把位 |
| `1`–`4` | 直选 G D A E |
| `5`–`8` | 直选前四个把位 |
| `Space` | 按住运弓 |
| `P` | 拨弦 |
| `V` | 颤音开关 |

---

## 项目结构 / Layout

```
air-violin/
  index.html                 # playable core
  www/index.html             # Capacitor web root
  android/                   # Capacitor Android (com.skat.airviolin)
  protocol/air-violin.json   # 手势与定弦协议
  package.json
  capacitor.config.json
  build.sh                   # sync + assembleDebug
  scripts/build-web.js
  test/tuning.test.js
  README.md
```

---

## 构建 APK / Build APK

```bash
cd /Users/skat/Projects/active/air-violin
npm install
cp index.html www/index.html
node scripts/build-web.js
npx cap add android          # first time only
npx cap sync android
cd android && ./gradlew assembleDebug
```

Or:

```bash
chmod +x build.sh && ./build.sh
```

APK output:

`android/app/build/outputs/apk/debug/app-debug.apk`

**Requirements:** JDK 17, Android SDK (`ANDROID_HOME`, typically `~/Library/Android/sdk`).  
After HTML edits, always re-copy to `www/index.html` and `android/app/src/main/assets/public/index.html` before rebuilding.

---

## 传感器提示 / Sensor tips

- iOS Safari requires a **user gesture** before `DeviceOrientationEvent.requestPermission()` / `DeviceMotionEvent.requestPermission()`.
- Android Chrome usually exposes orientation/motion without a permission prompt (HTTPS or local Capacitor WebView).
- Ring & cane share the phone’s IMU when testing; on real wearables, map the same thresholds in your bridge layer.

---

## App id

- Application ID: `com.skat.airviolin`
- App name: 空气小提琴 / Air Violin
