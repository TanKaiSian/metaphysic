# Metaphysics Services — Skill Reference

This project implements three Chinese divination systems plus supporting utilities, all in `node/services/`.

---

## Services Overview

### `utils.js`
General helpers shared across services.

- **`getDate(date)`** — Converts a solar-lunar date object to lunar info + 天干地支 hour mapping. Uses a fixed reference date (2023-04-06/08) to compute the 60-jiazi hour position with hidden stems. Depends on `solarlunar` and `moment`.
- **`getObjectKey(obj, value)`** — Reverse key lookup in an object.
- **`env`** — Exposes `process.env`.

---

### `calendar-service.js` — 24 Solar Terms (节气)
Astronomical calculation of the 24 jieqi for any year.

- **`getSolarTermList(req, searchYear)`** — Returns all 24 solar terms with exact datetime. Uses `astronomy-engine` to find when the sun reaches each 15° longitude interval. Applies historical timezone corrections for pre-1982 dates (China shifted timezones).
- **`getSolarTerm(key, year)`** — Fetch a single term by name key.

Solar terms supported: `minor_cold`, `start_of_spring`, `rain_water`, `awakening_of_insect`, `vernal_equinox`, `clear_and_bright`, `grain_rain`, `start_of_summer`, `grain_full`, `grain_in_ear`, `summer_solstice`, `minor_heat`, `major_heat`, `start_of_autumn`, `limit_of_heat`, `white_dew`, `autumnal_equinox`, `cold_dew`, `frost_descent`, `start_of_winter`, `minor_snow`, `major_snow`.

---

### `bazi-service.js` — Ba Zi / Four Pillars (八字)
Core destiny analysis. Generates a complete four-pillar chart and interprets five-element balance.

**Main entry point:**
```js
getChart(year, month, day, hour, name, gender, doubleZi, followCountry, timezone)
```

**Supporting functions:**
| Function | Description |
|---|---|
| `getYear(year)` | Year pillar stem/branch |
| `getMonth(year, actualYear, month, dobStr)` | Month pillar via 60-month cycle based on year stem |
| `getDayHour(result, dobStr, doubleZi, hour)` | Day pillar (60-jiazi cycle) + hour pillar (12 two-hour periods) |
| `getOtherInfo(result)` | Nobility stars, peach blossom, sky horse, solitary, loneliness, tai yuan |
| `getLuck(result, gender, year, month, dobStr, tzDiff)` | 10-year luck cycles (大运), forward for yang-male/yin-female, backward otherwise |
| `getQuality(result)` | Five-element balance and production/counter relationships |
| `getTenProfile(result, dayStemElement)` | Map 十神 (ten gods) from day stem |
| `getBasicScore(result)` | Element point tally from stems + hidden stems |
| `filterFlavourable(result)` | Determine favorable elements from balance rules |
| `arrangeElement(result)` | Order elements by relationship type |
| `getBaziLib()` | Return static library of 10 stems, 6 relations, 10 gods with descriptions |
| `getBaziPost(slug)` | Fetch content/articles for a specific stem or god |

**Domain constants:**
- **10 Heavenly Stems (天干):** `geng xin ren gui jia yi bing ding wus ji` (5 elements × yin/yang)
- **12 Earthly Branches (地支):** `zi chou yin mao chen si wub wei shen you xu hai`
- **5 Elements:** wood, fire, earth, metal, water — with production (生) and counter (克) cycles
- **60 Jiazi:** all stem×branch combinations
- **10 Gods (十神):** self, resources, companion, wealth, output, indirect resources, indirect wealth, 7-kills, direct officer, etc.
- **Hidden Stems:** each branch contains 1–3 hidden stems contributing element weight
- **Self Strong/Weak:** determines which elements are favorable for balance

---

### `yijing-service.js` — Yi Jing / I Ching (易经)
Hexagram lookup and verification.

- **`verify(searchValue)`** — Given a number string, computes:
  - **Main Gua (主卦):** upper and lower trigrams from digit sums mod 8
  - **Mutual Gua (互卦):** middle 4 lines of the 6-line structure
  - **Transformed Gua (之卦):** result after flipping the yao-move line
  - **Yao-move (动爻):** changing line position (1–6; 0 maps to 6)
  - Element relations between host and guest hexagrams
- **`search(body)`** — Reverse search: given top/bottom gua, yao-move, and number constraints, returns all numbers that produce that configuration.

**Domain constants:**
- **8 Trigrams (八卦):** `kun(earth) qian(metal) dui(metal) li(fire) zhen(wood) xun(wood) kan(water) gen(earth)`
- **64 Hexagrams:** all combinations of two trigrams
- **Host/Guest (主客):** determined by yao-move position (top 3 lines = host, bottom 3 = guest)
- **Element relations:** `same_good`, `counter_in_bad`, `produce_in_good`, `counter_out_good`, `produce_out_bad`
- **Luoshu flow:** 9-position grid order `[4,9,2,3,5,7,8,1,6]`
- **Digit rule:** 0 is treated as 8; sum all digits, then mod 8 for gua, mod 6 for yao-move

---

### `qimen-service.js` — Qimen Dunjia (奇门遁甲)
Most complex service. Generates a full strategic Qimen chart for divination and feng shui.

**Main entry point:**
```js
getChart(year, month, day, hour, name, gender, timezone, isDestiny)
```

**Supporting functions:**
| Function | Description |
|---|---|
| `getQimenChart(result, actualYear, dobStr)` | Core Qimen grid: Yuan type, earth plate, heaven plate, doors, stars, deities, constellation |
| `getDestiny(result)` | Life analysis: Destiny / Relationship / Health / Career / Wealth / Knowledge / Soul positions |
| `getFormation(result)` | Identify auspicious/challenging formations (局) from heaven stem + earth stem + door + deity combos |

**Domain concepts:**
- **Yuan Types (三元):** Upper / Middle / Lower — different base configurations per solar term cycle
- **Earth Plate (地盤):** seasonal base grid derived from solar term
- **Heaven Plate (天盤):** shifted from earth plate based on hour stem
- **Eight Doors (八門):** delusion, scenery, death, fear, open, rest, life, harm
- **Nine Stars (九星):** assistant, hero, grain, destructor, bird, pillar, ambassador, grass, heart
- **Deities (天神):** chief, snake, moon, harmony, hook, phoenix, earth, heaven — assigned forward or reverse
- **Nine Palace Grid (九宫):** positions 1–9, center=5 omitted from layout
- **28 Lunar Mansions (Day Constellation):** tracked using reference date 1994-11-24
- **Formations:** Cloud/Dragon/Earthly/Heavenly Destruction, Fire & Fortune In Close, Golden Door Rotation, Jade Meeting White Tiger Destruction

---

## Cross-Service Dependencies

```
calendar-service  ←── bazi-service
calendar-service  ←── qimen-service
utils             ←── bazi-service
utils             ←── qimen-service
```

`bazi-service` and `qimen-service` share identical constant definitions for stems, branches, 60-jiazi, elements, and element relationships.

---

## Key Algorithms

| Algorithm | Location | Notes |
|---|---|---|
| Solar term exact datetime | `calendar-service.js` | `astronomy-engine` sun longitude search, pre-1982 timezone correction |
| Day pillar 60-jiazi | `bazi-service.getDayHour` | Count days from fixed reference, mod 60 |
| Hour pillar stem | `bazi-service.getDayHour` | Day stem × hour branch → 60-jiazi lookup |
| 10-year luck direction | `bazi-service.getLuck` | Yang+male or yin+female → forward; else backward |
| Hexagram from number | `yijing-service.verify` | Digit sum mod 8 = gua, mod 6 = yao-move |
| Qimen earth plate | `qimen-service.getQimenChart` | Solar term + Yuan type → base configuration lookup |
| Qimen heaven plate | `qimen-service.getQimenChart` | Shift from earth plate by hour stem offset |
| Day constellation | `qimen-service.getQimenChart` | Days since 1994-11-24, mod 28 |
