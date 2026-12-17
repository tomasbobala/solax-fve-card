<div align="center">

<img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/icon.png" alt="FVE Card" width="128">

# FVE Card

**Animovaná karta toku energie pre Home Assistant – SolaX, Huawei, Fronius, GoodWe, Deye, SolarEdge, Sunways …**

<sub>predtým *SolaX FVE Card* – typ karty ostáva `custom:solax-fve-card`, v dashboardoch netreba nič meniť</sub>

FV stringy · menič · batéria s ovládaním SOC · sieť a tarifa · záťaže · wallbox a elektromobil

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz)
[![GitHub release](https://img.shields.io/github/v/release/tomasbobala/solax-fve-card?style=for-the-badge&color=f5a623)](https://github.com/tomasbobala/solax-fve-card/releases)
[![Licencia: MIT](https://img.shields.io/github/license/tomasbobala/solax-fve-card?style=for-the-badge&color=4caf7d)](LICENSE)
[![Validate](https://img.shields.io/github/actions/workflow/status/tomasbobala/solax-fve-card/validate.yml?style=for-the-badge&label=validate)](https://github.com/tomasbobala/solax-fve-card/actions)

[English](README.md) · **Slovensky**

[![Otvoriť tento repozitár v HACS vo vašom Home Assistant.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=tomasbobala&repository=solax-fve-card&category=plugin)

<img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-animated-sk.gif" alt="FVE Card – animovaný tok energie" width="430">

<sub>Živý záznam karty: šípky sa pohybujú podľa výkonu, každá záťaž má vlastnú farebnú šípku od domu.</sub>

</div>

---

## Obsah

- [Funkcie](#funkcie)
- [Požiadavky](#požiadavky)
- [Inštalácia](#inštalácia)
- [Rýchly štart](#rýchly-štart)
- [Nastavenia](#nastavenia)
- [Príklady](#príklady)
- [Obrázky](#obrázky)
- [Riešenie problémov](#riešenie-problémov)
- [Vývoj](#vývoj)
- [Licencia](#licencia)

## Funkcie

| | |
|---|---|
| 🌞 **Solar** | Dva alebo **tri** FV stringy s výkonom, napätím, prúdom a podielom, ich súčet a dnešná výroba. V noci sa stringy zbalia do jedného riadku. |
| 🔆 **Menič** | Nakreslený menič (alebo vlastná fotka), režim, AC výkon, teplota a bodka stavu Modbus komunikácie. |
| 🔋 **Batéria** | Segmentová ikona, SOC, smer nabíjania/vybíjania, V/A/°C, denné kWh, odhad výdrže, **rysky MIN/MAX SOC** a posuvníky na ich zmenu. **Viac batérií** sa dá spojiť a zobraziť ako jedna. |
| 🗼 **Sieť** | Import/export s farbou podľa smeru, denný nákup/predaj a voliteľný odznak nízkej/vysokej tarify (NT/VT). |
| 🏠 **Dom a záťaže** | Veľký uzol domu s celkovou spotrebou a ľubovoľný počet záťaží (bojler, auto, kúrenie, klíma …) ako čiarové ikony, ktoré sa rozsvietia, keď berú prúd. Rozloženie **v jednom rade, vo viacerých radoch alebo ako dlaždice**; dlaždica **Ostatné** ukáže nemeranú spotrebu. Klíma prepína ❄️ / 🔥 podľa režimu. |
| 🚗 **Wallbox a auto** | Pruh nabíjacieho výkonu, stav, tlačidlá **GREEN · ECO · FAST · STOP / START**, posuvník prúdu, batéria auta s cieľom, dojazd, zostávajúci čas a limit nabíjania. Voliteľný **druhý wallbox** s vlastným panelom. |
| ✨ **Animácia** | Putujúce pulzujúce šípky po každom toku – rýchlosť podľa výkonu. Pri dlaždiciach má každá záťaž vlastnú farebnú šípku, ktorá ide od domu. |
| 🌍 **Jazyky** | Angličtina, slovenčina a čeština, automaticky podľa Home Assistant (alebo nastavené pre kartu). |
| 🛠️ **Vizuálny editor** | Všetko sa nastavuje v UI – YAML netreba. Entity integrácie `solax_modbus` sa nájdu automaticky. |
| 🌤️ **Predpoveď** | Forecast.Solar / Solcast: vyrobené oproti predpovedi, zajtrajšok, koľko zostáva, krivka so skutočnou výrobou. |
| 📈 **Priebeh dňa** | Výroba, predpoveď, spotreba domu a SOC batérie za dnešok alebo včerajšok, krúžky **sebestačnosti** a **vlastnej spotreby**. |
| ⚡ **Zaťaženie fáz** | Prúd každej fázy oproti hlavnému ističu, varovanie a odznak pri stožiari, keď je fáza blízko limitu. |
| ⚠️ **Staré dáta** | Odznak, pruh a zošednutý diagram, keď menič prestane posielať údaje. |
| 🗂️ **Sekcie** | Každá sekcia sa dá zbaliť; prehliadač si to zapamätá, predvolené stavy sa nastavia v editore. |
| 🧱 **Rozloženie** | Na mobile jeden stĺpec, na PC **2 alebo 3 stĺpce** – automaticky podľa šírky alebo pevne. |
| ℹ️ **Info** | Tlačidlo **?** v pravom hornom rohu ukáže verziu karty – hneď vidíš, či máš načítanú najnovšiu. |
| 🔌 **Značky a ďalšie** | Predvoľby entít pre SolaX, Huawei, Fronius, GoodWe, Deye/Sunsynk, SolarEdge, Sunways; viac meničov; akcie pri ťuknutí; odznak akumulácie zo Smart Heating. |
| 📦 **Bez závislostí** | Jeden čistý JavaScript súbor, žiadny build, žiadne externé požiadavky. |

## Požiadavky

- Home Assistant **2023.9** alebo novší
- Odporúčané: integrácia [SolaX Modbus](https://github.com/wills106/homeassistant-solax-modbus) (`solax_modbus`).
  Iné značky majú predvoľby (pozri [Iné značky meničov](#iné-značky-meničov)) a funguje aj akýkoľvek iný zdroj – entity len vyberiete v editore.
- Voliteľné: [Forecast.Solar](https://www.home-assistant.io/integrations/forecast_solar/) alebo [Solcast](https://github.com/BJReplay/ha-solcast-solar) pre predpoveď, [Smart Heating](https://github.com/tomasbobala/smart_heating) pre odznak akumulácie.

## Inštalácia

### HACS (odporúčané)

1. Kliknite na tlačidlo – otvorí HACS vo vašom Home Assistant s vyplneným repozitárom:

   [![Otvoriť v HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=tomasbobala&repository=solax-fve-card&category=plugin)

   Alebo ručne: **HACS → ⋮ → Custom repositories**, URL `https://github.com/tomasbobala/solax-fve-card`, typ **Dashboard**.
2. Vyhľadajte **FVE Card** (predtým *SolaX FVE Card*) a kliknite na **Download**.
3. Obnovte prehliadač (v mobile aplikáciu zavrite a znova otvorte).

HACS zaregistruje resource automaticky.

### Ručne

1. Stiahnite `solax-fve-card.js` z [posledného vydania](https://github.com/tomasbobala/solax-fve-card/releases/latest).
2. Skopírujte ho do `<config>/www/solax-fve-card.js`.
3. **Nastavenia → Dashboardy → ⋮ → Zdroje (Resources) → Pridať zdroj**
   - URL: `/local/solax-fve-card.js?v=1.3.0`
   - Typ: **JavaScript modul**
4. Obnovte prehliadač. Po každej aktualizácii zvýšte číslo `?v=`, aby prehliadač načítal nový súbor.

## Rýchly štart

1. Otvorte dashboard → **Upraviť** → **Pridať kartu** → vyhľadajte **FVE Card**.
2. Karta sama doplní nájdené entity `solax_modbus`. Prejdite sekcie editora a upravte, čo treba.
3. V sekcii **Záťaže** pridajte bojler, kúrenie, klímu …

Minimálny YAML:

```yaml
type: custom:solax-fve-card
language: sk
entities:
  solar_power: sensor.solax_pv_power_total
  battery_power: sensor.solax_battery_power_charge
  battery_soc: sensor.solax_battery_capacity
  grid_power: sensor.solax_measured_power
  total_power: sensor.solax_house_load
```

## Nastavenia

Všetky voľby sú nepovinné, pokiaľ nie je uvedené inak, a všetky sa dajú nastaviť aj vo vizuálnom editore.

### Všeobecné

| Voľba | Typ | Predvolené | Popis |
|---|---|---|---|
| `type` | text | **povinné** | `custom:solax-fve-card` |
| `language` | text | `auto` | `auto` (podľa Home Assistant), `en`, `sk` alebo `cs` |
| `title` | text | `Energia domu` | Nadpis karty |
| `title_icon` | text | `⚡` | Emoji pred nadpisom, prázdne = bez ikony |
| `links` | zoznam | tlačidlo Energie | Tlačidlá v hlavičke – pozri [Tlačidlá](#tlačidlá) |
| `power_unit` | text | `W` | `W`, `kW` alebo `auto` |
| `decimals` | číslo | `2` | Desatinné miesta pre kW |
| `animation_speed` | text | `normal` | `slow`, `normal`, `fast` |
| `colors` | mapa | – | Pozri [Farby](#farby) |
| `show` | mapa | – | Pozri [Čo zobraziť](#čo-zobraziť) |
| `brand` | text | zistí sa | `solax`, `huawei`, `fronius`, `goodwe`, `deye`, `solaredge`, `sunways`, `generic` – pozri [Iné značky meničov](#iné-značky-meničov) |
| `collapsed` | mapa | – | Zbalené sekcie – pozri [Sekcie karty](#sekcie-karty) |
| `stale_minutes` | číslo | `10` | Upozornenie na staré dáta po toľkých minútach |
| `phase_limit_a` | číslo | `25` | Istič na fázu (A) – pozri [Zaťaženie fáz](#zaťaženie-fáz) |
| `phase_warn_pct` | číslo | `80` | Varovanie od tohto % ističa |
| `tap_actions` | mapa | – | Pozri [Ťuknutie na prvky](#ťuknutie-na-prvky) |
| `inverters`, `inverter_label` | zoznam, text | – | Pozri [Viac meničov](#viac-meničov) |

### Entity

Zadávajú sa pod `entities:`. Výkon v kW sa prepočíta automaticky.

| Kľúč | Popis | Typická entita `solax_modbus` |
|---|---|---|
| `pv1_power`, `pv2_power` | Výkon stringu | `sensor.solax_pv_power_1`, `_2` |
| `pv1_voltage`, `pv2_voltage` | Napätie stringu | `sensor.solax_pv_voltage_1`, `_2` |
| `pv1_current`, `pv2_current` | Prúd stringu | `sensor.solax_pv_current_1`, `_2` |
| `pv3_power`, `pv3_voltage`, `pv3_current` | Tretí string (voliteľné) – pozri [Tretí string](#tretí-string) | `sensor.solax_pv_power_3` … |
| `solar_power` | Celkový FV výkon | `sensor.solax_pv_power_total` |
| `solar_today` | Vyrobené dnes (kWh) | `sensor.solax_today_s_solar_energy` |
| `inverter_status` | Režim meniča | `sensor.solax_run_mode` |
| `inverter_power` | AC výkon meniča | `sensor.solax_inverter_power` |
| `inverter_temp` | Teplota meniča | `sensor.solax_inverter_temperature` |
| `inverter_comm_health`, `inverter_comm_rate` | Stav / úspešnosť komunikácie | – |
| `inverter_voltage_l1…l3`, `inverter_current_l1…l3` | Hodnoty po fázach | `sensor.solax_inverter_voltage_l1` … |
| `grid_power` | Výkon siete, **+ import / − export** | `sensor.solax_measured_power` |
| `grid_power_l1…l3`, `grid_voltage_l1…l3` | Hodnoty po fázach | `sensor.solax_measured_power_l1` … |
| `grid_import_today`, `grid_export_today` | Denný nákup / predaj | `sensor.solax_today_s_import_energy` … |
| `tariff_low` | ON = nízka tarifa (odznak NT/VT) | ľubovoľný `switch` / `binary_sensor` |
| `tariff_enabled` | Bodka vedľa odznaku | ľubovoľný `input_boolean` |
| `battery_power` | Výkon batérie, **+ nabíja / − vybíja** | `sensor.solax_battery_power_charge` |
| `battery_soc` | Stav nabitia (%) | `sensor.solax_battery_capacity` |
| `battery_voltage`, `battery_current`, `battery_temp` | Detaily batérie | `sensor.solax_battery_voltage_charge` … |
| `battery_charge_today`, `battery_discharge_today` | Denná energia | `sensor.solax_battery_input_energy_today` … |
| `battery_capacity` | Kapacita z BMS (Wh) pre odhad výdrže | `sensor.solax_bms_battery_capacity` |
| `battery_min_soc` | MIN SOC `number` (ryska + posuvník) | `number.solax_selfuse_discharge_min_soc` |
| `battery_max_soc` | MAX SOC `number` (ryska + posuvník) | `number.solax_battery_charge_upper_soc` |
| `total_power`, `total_today` | Spotreba domu / dnes | `sensor.solax_house_load` |
| `wallbox_power` | Nabíjací výkon | `sensor.solax_wallbox_charge_power_total` |
| `wallbox_status` | Stav nabíjačky | `sensor.solax_wallbox_run_mode` |
| `wallbox_mode` | Režim nabíjania (`select`) | `select.solax_wallbox_charge_mode` |
| `wallbox_stop` | Entita na zastavenie (`select`, `switch`, `button`) | auto: `select.<prefix>_control_command` |
| `wallbox_current` | Nabíjací prúd (`number`) | `number.solax_wallbox_charge_current` |
| `wallbox_added`, `wallbox_today`, `wallbox_temp` | Energia relácie / dňa, teplota | – |
| `wallbox_comm_health`, `wallbox_comm_rate` | Stav komunikácie | – |
| `car_soc`, `car_target_soc`, `car_range`, `car_time_remaining` | Batéria auta z integrácie auta | – |
| `car_limit` | Limit nabíjania auta (`number`, posuvník) | – |
| `car_plug`, `car_state` | Pripojená nabíjačka / stav nabíjania | – |
| `wb2_…` | Každý kľúč wallboxu / auta vyššie s predponou `wb2_` – druhý wallbox | – |

### Rozloženie a popisy

| Voľba | Typ | Predvolené | Popis |
|---|---|---|---|
| `pv1_label`, `pv2_label`, `pv3_label` | text | `String 1`, `String 2`, `String 3` | Názvy stringov; panel ukáže začiatočné písmená (*Východ/Západ* → `V/Z`) |
| `home_label`, `home_icon` | text | `Dom`, `🏠` | Uzol domu |
| `home_mode` | text | `total` | `total` = celá spotreba, `remainder` = mínus záťaže pod ním |
| `loads_layout` | text | `row` | `row` = jeden rad (pôvodné), `rows` = krúžky vo viacerých radoch, `tiles` = dlaždice v mriežke |
| `card_columns` | text | `auto` | Rozloženie karty: `auto` = na mobile 1 stĺpec, od ~760 px 2, od ~1150 px 3; `1`, `2`, `3` = pevne (pri príliš úzkej karte prejde na menej stĺpcov: 2 potrebujú 600 px, 3 potrebujú 1000 px) |
| `loads_per_row` | číslo | `3` | Záťaží v rade pre `rows` a `tiles` |
| `other_label`, `other_icon`, `other_color` | text | `Ostatné`, `🔌`, `#9aa0a8` | Dlaždica OSTATNÉ (dom mínus merané záťaže) |
| `inverter_image` | text | – | Vlastný obrázok meniča, napr. `/local/menic.png` |
| `inverter_power_label` | text | `výstup` | Text pred výkonom meniča, prázdne = bez textu |
| `wallbox_image` | text | – | Vlastný obrázok wallboxu |
| `wallbox_max_power` | číslo | `11000` | Plný rozsah pruhu nabíjania (W) |
| `wallbox_label` | text | `Wallbox` | Názov panelu wallboxu |
| `wallbox2` | áno/nie | `false` | Druhý wallbox – pozri [Druhý wallbox](#druhý-wallbox) |
| `wallbox2_label`, `wallbox2_image`, `wallbox2_max_power` | | `Wallbox 2`, –, `11000` | To isté pre druhý wallbox |
| `invert_battery`, `invert_grid` | text | `auto` | `auto`, `yes`, `no` – otočí znamienko, ak má senzor opačnú konvenciu |
| `battery_capacity_kwh` | číslo | z BMS | Kapacita pre odhad výdrže |
| `battery_runtime_target` | číslo | MIN SOC | Cieľové % pre odhad výdrže |
| `battery_segments` | číslo | `3` | Počet segmentov ikony batérie |
| `battery_label` | text | `1` | Názov batérie 1, keď je batérií viac |
| `batteries` | zoznam | – | Ďalšie batérie zobrazené ako jedna – pozri [Viac batérií](#viac-batérií) |

### Záťaže

```yaml
loads:
  - label: Bojler
    icon: 🚿            # emoji sa nakreslí ako čiarová ikona
    color: "#e0a020"
    entity: sensor.bojler_vykon
    today: sensor.bojler_dnes
  - label: Kúrenie
    icon: ♨️
    entity: sensor.kurenie_obyvacka_vykon
    extra_entities: sensor.kurenie_spalna_vykon, sensor.kurenie_kupelna_vykon
  - label: Klíma
    icon: 🌡️
    entity: sensor.klima_vykon
    icon_entity: climate.obyvacka    # ❄️ pri chladení, 🔥 pri kúrení
```

| Kľúč | Popis |
|---|---|
| `label`, `icon`, `color` | Názov, emoji a farba |
| `art` | Vynútená kresba: `home`, `boiler`, `car`, `heating`, `heat`, `cool`, `thermo`, `bolt`, `plug` |
| `entity` | Entita výkonu |
| `extra_entities` | Ďalšie entity výkonu na sčítanie, oddelené čiarkou |
| `today`, `today_extra` | Denná energia / ďalšie na sčítanie |
| `icon_entity` | `climate` entita – ikona podľa `hvac_action` / režimu |
| `smart_heating` | Senzory stavu zón Smart Heating, oddelené čiarkou – pozri [Smart Heating](#smart-heating) |

Emoji → kresba: 🏠 🏡 → dom, 🚿 🛁 → bojler, ♨️ → kúrenie, 🔥 → oheň, ❄️ → chladenie, 🌡️ → teplomer, 🚗 🚙 → auto, 🔌 ⚡ → blesk.

### Tretí string

Tretí FV string sa ukáže sám, len čo je vyplnené `pv3_power` (ak ho menič má, karta si `sensor.…_pv_power_3`
nájde sama). Bez neho ostáva solárna časť presne ako doteraz.

- Tri panely vedľa seba, každý s výkonom, podielom na celku, napätím a prúdom.
- Stringy sú zľava doprava v poradí 1 · 2 · 3 – String 2 je v strede a jeho čiara ide rovno do spojovacieho bodu.
- Pri dvoch stringoch nechaj *String 3 – výkon* prázdne a karta ukáže len dva panely. Ak je entita vyplnená, ale v Home Assistante neexistuje, karta ju tiež ignoruje.
- Súčet výkonu a dnešná výroba sa presunú do jedného oválneho štítku nad spojovacím bodom
  (napr. `10 980 W · 41.6 kWh dnes`), lebo miesto medzi panelmi je obsadené.
- V noci sa všetky tri stringy zbalia do jedného riadku ako doteraz.

```yaml
pv1_label: Juh
pv2_label: Západ
pv3_label: Garáž
entities:
  pv3_power: sensor.solax_pv_power_3
  pv3_voltage: sensor.solax_pv_voltage_3     # voliteľné
  pv3_current: sensor.solax_pv_current_3     # voliteľné
```

### Viac batérií

Batéria 1 používa entity `battery_*` vyššie. Každá ďalšia batéria patrí do `batteries:` a karta ich všetky
zobrazí ako **jednu batériu**:

| Hodnota | Ako sa spája |
|---|---|
| Výkon, prúd, nabité / vybité dnes, kapacita z BMS | sčíta sa |
| Stav nabitia (SOC) | váži sa kapacitou (väčšia batéria má väčšiu váhu); bez kapacity obyčajný priemer |
| Napätie | priemer |
| Teplota | najvyššia |
| Odhad výdrže | počíta so súčtom všetkých kapacít |
| MIN / MAX SOC | z batérie 1 (nastavuje ich menič) |

Ikona batérie dostane odznak **×N** a v detailoch je stav každej batérie zvlášť (napr. `A 72% · B 64%`).
Batéria bez `battery_power` sa ignoruje.

```yaml
battery_label: A               # názov batérie 1 v riadku s jednotlivými batériami
battery_capacity_kwh: 11.5     # kapacita batérie 1 (alebo jej BMS senzor battery_capacity vo Wh)
batteries:
  - label: B
    capacity_kwh: 10           # alebo battery_capacity: sensor.… (Wh)
    battery_power: sensor.battery_b_power          # + nabíja / − vybíja
    battery_soc: sensor.battery_b_soc
    battery_voltage: sensor.battery_b_voltage
    battery_current: sensor.battery_b_current
    battery_temp: sensor.battery_b_temperature
    battery_charge_today: sensor.battery_b_charged_today
    battery_discharge_today: sensor.battery_b_discharged_today
```

Okrem `battery_power` je všetko voliteľné. V editore: **Batéria → Ďalšie batérie → + Pridať batériu**.

### Druhý wallbox

Predvolene vypnutý – s jedným wallboxom karta vyzerá presne ako doteraz. Zapína sa `wallbox2: true`
(editor: **Wallbox → Druhý wallbox**) a objaví sa sekcia **Wallbox 2** s rovnakými poľami ako prvý.
Karta potom ukáže druhý panel wallboxu s vlastným názvom, režimami, STOP / START a posuvníkom prúdu.

Entity druhého wallboxu majú rovnaké kľúče ako prvý, len s predponou `wb2_`:

```yaml
wallbox_label: Garáž             # názov prvého panelu (predvolene „Wallbox“)
wallbox2: true
wallbox2_label: Dvor             # názov druhého panelu (predvolene „Wallbox 2“)
wallbox2_max_power: 11000
entities:
  wb2_wallbox_power: sensor.wallbox_2_charge_power_total
  wb2_wallbox_status: sensor.wallbox_2_run_mode
  wb2_wallbox_mode: select.wallbox_2_charge_mode
  wb2_wallbox_current: number.wallbox_2_charge_current
  # wb2_wallbox_stop, wb2_car_soc, wb2_car_range, … – voliteľné, ako pri prvom wallboxe
```

Entitu STOP si karta nájde sama podľa názvov entít druhého wallboxu, rovnako ako pri prvom.
Ak chceš vidieť druhé auto medzi záťažami (s vlastnou šípkou), pridaj ho ako záťaž s `entity: sensor.wallbox_2_charge_power_total`.

### Predpoveď výroby

Nainštaluj **Forecast.Solar** (súčasť Home Assistant, zadarmo) alebo **Solcast**. Nová karta si senzory nájde sama; pri existujúcej ich vyplň v editore v sekcii *Predpoveď výroby*.

```yaml
entities:
  forecast_today: sensor.energy_production_today              # Forecast.Solar
  forecast_remaining: sensor.energy_production_today_remaining
  forecast_tomorrow: sensor.energy_production_tomorrow
  forecast_power_now: sensor.power_production_now             # voliteľné
```

Pruh pod hlavičkou ukáže *vyrobené z ~predpovede kWh dnes*, predpoveď na zajtra, koľko ešte zostáva, výkon teraz oproti predpovedi a očakávanú špičku. Krivka (prerušovaná = predpoveď, plná = skutočná výroba) sa berie z atribútu Solcast `detailedForecast` alebo – pri Forecast.Solar – z predpovede v Energy dashboarde (pridaj predpoveď k solárnym panelom v **Nastavenia → Dashboardy → Energie**). Bez krivky sa ukáže jednoduchý pruh.

### Sekcie karty

Predpoveď, tok energie, zaťaženie fáz, wallbox, nastavenie batérie, detaily fáz, dnešok a priebeh dňa sa dajú zbaliť. Ťukni na hlavičku sekcie – pri diagrame toku energie na názov karty (ostane viditeľný úzky riadok s hlavnými hodnotami).

Čo zbalíš ťuknutím, si zapamätá **daný prehliadač** (každé zariadenie zvlášť). Do konfigurácie dashboardu sa nič nezapisuje, preto stránka pri rozbalení ani zbalení neposkočí. Predvolené stavy pre všetky zariadenia nastavíš v editore v sekcii *Sekcie karty* (`collapsed:`):

```yaml
collapsed:
  diagram: false
  phase_load: true
  chart: true
```

Kľúče: `diagram`, `forecast`, `phase_load`, `wallbox`, `wallbox2`, `battery_settings`, `phase_details`, `today`, `chart`. Nastavenie batérie a detaily fáz sú na začiatku zbalené.

### Rozloženie na viac stĺpcov

Na širokej obrazovke vie karta rozložiť obsah do stĺpcov. Nastavuje sa v editore v sekcii *Čo zobraziť → Rozloženie karty* alebo cez `card_columns`:

| Hodnota | Správanie |
|---|---|
| `auto` (predvolené) | na mobile 1 stĺpec, od cca 760 px 2 stĺpce, od cca 1150 px 3 stĺpce |
| `1` | vždy jeden stĺpec (ako pred verziou 1.3.0) |
| `2` | vľavo predpoveď, tok energie a záťaže; vpravo zaťaženie fáz, wallbox, batéria, dnešok a priebeh dňa |
| `3` | ako `2`, ale dnešok a priebeh dňa majú vlastný tretí stĺpec |

Pevná voľba prejde na menej stĺpcov, keď je karta príliš úzka (2 stĺpce potrebujú 600 px, 3 stĺpce 1000 px), takže na mobile sa karta nerozbije. V zobrazení *Sekcie* zaberá karta celú šírku sekcie – ak chceš viac stĺpcov, rozšír sekciu (napr. na 2–4 stĺpce dashboardu).

```yaml
card_columns: auto
```

### Upozornenie na staré dáta

Keď sa žiadna z výkonových entít (FV, menič, sieť, batéria, dom) nezmenila `stale_minutes` minút (predvolene **10**), v hlavičke sa objaví **⚠ 12 min**, pod ňou pruh s časom poslednej zmeny a diagram zošedne a zastaví animáciu. Ak sú všetky nedostupné, pruh to napíše. Pomôže pri výpadku Modbus spojenia, keď by karta inak ukazovala posledné hodnoty.

### Sebestačnosť a priebeh dňa

Sekcia **Dnes** ukáže dva krúžky: *sebestačnosť* = 1 − odber zo siete / spotreba domu, *vlastná spotreba* = 1 − export / výroba (z denných entít). Pod nimi sú denné súčty (`show.energy_today`).

**Priebeh dňa** kreslí výrobu, predpoveď, spotrebu domu a SOC batérie za dnešok alebo včerajšok z recordera (5‑minútové štatistiky, inak história). Ťuknutím alebo prejdením myšou po grafe uvidíš hodnoty v danom čase.

### Zaťaženie fáz

S výkonom siete po fázach (`grid_power_l1` – `l3`) karta ukáže prúd každej fázy oproti hlavnému ističu aj smer (↓ odber, ↑ dodávka). Od `phase_warn_pct` (predvolene 80 %) je pruh oranžový (pri 100 % červený), pribudne riadok s varovaním a stožiar dostane odznak **⚠ L2 22.6 A**.

```yaml
phase_limit_a: 25     # istič na fázu
phase_warn_pct: 80
```

Prúd = |výkon| / napätie fázy (`grid_voltage_l1` – `l3`, inak 230 V).

### Smart Heating

Ak používaš integráciu [Smart Heating](https://github.com/tomasbobala/smart_heating) (verzia 0.23 alebo novšia), záťaž môže ukázať, keď zóna ukladá prebytok FVE do tepla. Pridaj k záťaži senzory stavu zón:

```yaml
loads:
  - label: Kúrenie
    icon: ♨️
    entity: sensor.heating_power
    smart_heating: sensor.smart_heating_obyvacka_stav, sensor.smart_heating_kupelna_stav
```

Kým zóna akumuluje, dlaždica dostane odznak ☀ a text **☀ akum. 23→25°** (cieľ → maximum), pri viacerých zónach **☀ 2 zóny**. Bez tejto integrácie pole nechaj prázdne.

### Iné značky meničov

`brand:` určuje sadu entít pre tlačidlo **🔍 Vyhľadať entity** v editore a pre novú kartu (zistí sa automaticky): `solax`, `huawei` (Huawei Solar), `fronius`, `goodwe`, `deye` (Deye / Sunsynk cez Solarman), `solaredge` (SolarEdge Modbus Multi), `sunways` (Sunways cez SolaX Modbus), `generic`. Tlačidlo vyplní len prázdne polia a nastaví aj znamienka, ktoré značka potrebuje (napr. `invert_grid` pri Huawei). Predvoľby sú „najlepší odhad“ – výsledok skontroluj a jednotlivé entity uprav, ak ich tvoja integrácia volá inak.

**Sunways** (integrácia SolaX Modbus, typ meniča Sunways): predvoľba vyplní solár, oba stringy, menič, elektromer (spolu aj po fázach), napätia siete a batériu a zapne `invert_battery` aj `invert_grid`. Nájde anglické názvy entít aj bežné slovenské premenovania (`celkovy_vykon_fv_vstupu`, `bateria_soc` …). Príklad (prefix `solax` je predvolený názov zariadenia v SolaX Modbus):

```yaml
type: custom:solax-fve-card
brand: sunways
invert_battery: true
invert_grid: true
entities:
  solar_power: sensor.solax_pv_input_total_power
  solar_today: sensor.solax_total_pv_generation_today
  pv1_power: sensor.solax_pv1_input_power
  pv2_power: sensor.solax_pv2_input_power
  inverter_power: sensor.solax_ac_power
  inverter_status: sensor.solax_inverter_running_status
  grid_power: sensor.solax_total_power_on_meter
  grid_power_l1: sensor.solax_phase_a_power_on_meter
  grid_power_l2: sensor.solax_phase_b_power_on_meter
  grid_power_l3: sensor.solax_phase_c_power_on_meter
  battery_power: sensor.solax_battery_power
  battery_soc: sensor.solax_battery_soc
  battery_temp: sensor.solax_bms_pack_temperature
```

Sunways posiela energiu z elektromera len ako celkové počítadlá od inštalácie (*Total Grid Injection / Purchasing Energy on Meter*). Do polí *Zo siete dnes* / *Do siete dnes* preto patria denné senzory – vytvoríš ich pomocníkom **Merač spotreby** (Utility Meter) s cyklom *denne*.

### Ťuknutie na prvky

Každá časť diagramu predvolene otvorí *viac info*. Pre každý uzol sa to dá zmeniť – `solar`, `battery`, `inverter`, `grid`, `home`, `loads`:

```yaml
tap_actions:
  battery:
    action: navigate
    navigation_path: /energy
  grid:
    action: url
    url_path: https://www.solaxcloud.com
  home:
    action: perform-action
    perform_action: script.prehlad_spotreby
  loads:
    action: none
```

Akcie: `more-info` (voliteľne `entity`), `navigate`, `url`, `perform-action` (`perform_action`, voliteľne `data`, `target`), `toggle` (`entity`), `none`.

### Viac meničov

```yaml
inverter_label: Dom
inverters:
  - label: Garáž
    inverter_power: sensor.solax_2_inverter_power
    solar_power: sensor.solax_2_pv_power_total
    solar_today: sensor.solax_2_today_s_solar_energy
```

Výkon a výroba ďalších meničov sa pripočítajú do solárnej časti a k meniču. Menič dostane odznak **×2** a riadok s výkonom každého meniča. Stringy ďalších meničov sa nekreslia zvlášť.

### Tlačidlá

```yaml
links:
  - label: Energie
    icon: ⚡
    path: /energy
  - label: Solar
    icon: 🔆
    color: "#f5a623"
    path: /lovelace/solar
  - label: SolaX Cloud
    icon: ☁️
    path: https://www.solaxcloud.com
```

`links: []` tlačidlá skryje. Celé adresy `https://` sa otvoria v novej karte.

### Čo zobraziť

Pod `show:` (`true` / `false`).

| Kľúč | Predvolené | Popis |
|---|---|---|
| `pv_split` | `true` | Samostatné zobrazenie stringov (2 alebo 3 panely namiesto jedného) |
| `pv_details` | `true` | Napätie / prúd / podiel % |
| `solar_sum` | `true` | Súčet stringov (Σ) |
| `night_compact` | `true` | Zbaliť stringy, keď nič nevyrába |
| `battery` | `true` | Uzol batérie |
| `battery_details` | `true` | V / A / °C / denné kWh |
| `battery_settings` | `true` | Posuvníky MIN / MAX SOC |
| `battery_runtime` | `true` | Odhad výdrže |
| `grid` | `true` | Uzol siete |
| `grid_details` | `true` | Denný nákup / predaj |
| `tariff` | `true` | Odznak tarify |
| `loads` | `true` | Záťaže |
| `dim_idle_loads` | `true` | Stlmiť záťaže, ktoré nič neberú |
| `loads_other` | `true` | Dlaždica OSTATNÉ – nemeraná spotreba (dom mínus záťaže), keď je zadaná aspoň jedna záťaž |
| `wallbox_panel` | `true` | Panel wallboxu |
| `wallbox_settings` | `true` | Nabíjací prúd / limit auta |
| `wallbox_stop` | `true` | Tlačidlo STOP pri režimoch (po zastavení sa zmení na START) |
| `wallbox_session` | `false` | Energia aktuálnej relácie |
| `car` | `true` | Batéria auta |
| `diagnostics` | `true` | Bodka komunikácie |
| `phase_details` | `true` | Tabuľka fáz |
| `energy_today` | `false` | Spodný riadok denných súčtov |
| `translate_sk` | `true` | Prekladať stavy zariadení do jazyka karty |
| `animation` | `true` | Animované toky |
| `forecast` | `true` | Pruh predpovede výroby (keď sú zadané entity predpovede) |
| `self_sufficiency` | `true` | Krúžky sebestačnosti / vlastnej spotreby |
| `day_chart` | `true` | Graf priebehu dňa |
| `phase_load` | `true` | Zaťaženie fáz (potrebuje výkon siete po fázach) |
| `stale_warning` | `true` | Upozornenie na staré dáta |

### Farby

Kľúče pod `colors:`: `solar`, `solar_today`, `hub`, `battery_charge`, `battery_discharge`, `grid_import`, `grid_export`, `home`, `wallbox`.

## Príklady

Kompletný príklad je v [`examples/card.yaml`](examples/card.yaml).

## Obrázky

<p align="center"><img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/hero.png" alt="FVE Card – deň a noc" width="860"></p>

| Deň | Noc | Detaily |
|---|---|---|
| <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-day-sk.png" width="280"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-night-en.png" width="280"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-details-en.png" width="280"> |

| Svetlá téma | Angličtina | Vizuálny editor |
|---|---|---|
| <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-day-light.png" width="280"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-day-en.png" width="280"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/editor-en.png" width="280"> |

| Dlaždice záťaží + Ostatné | Dve batérie + druhý wallbox | Tri stringy |
|---|---|---|
| <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-tiles-en.png" width="280"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-multi-en.png" width="280"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-3strings-en.png" width="280"> |

| Predpoveď, priebeh dňa, 2 meniče, Smart Heating | Zbalené sekcie | Varovanie fázy | Staré dáta |
|---|---|---|---|
| <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-v110-en.png" width="210"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-sections-en.png" width="210"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-phase-en.png" width="210"> | <img src="https://raw.githubusercontent.com/tomasbobala/solax-fve-card/main/docs/images/card-stale-en.png" width="210"> |

## Riešenie problémov

<details>
<summary><b>Karta nie je v zozname kariet / „Custom element doesn't exist“</b></summary>

Skontrolujte, či zdroj existuje (**Nastavenia → Dashboardy → Zdroje**) a je typu *JavaScript modul*. Potom úplne obnovte prehliadač (Ctrl + F5); v telefóne vymažte cache aplikácie.
</details>

<details>
<summary><b>Šípky batérie alebo siete idú opačne</b></summary>

Senzor používa opačné znamienko. Nastavte **Otočiť znamienko výkonu batérie / siete** na *Áno* (`invert_battery: yes`, `invert_grid: yes`).
</details>

<details>
<summary><b>Chýba tlačidlo STOP</b></summary>

Karta hľadá `<prefix>_control_command` vedľa entity režimu nabíjania. Ak vaša nabíjačka používa inú entitu, zadajte ju ako `entities.wallbox_stop` (`select` s možnosťou *Stop*, `switch` alebo `button`).
</details>

<details>
<summary><b>Po aktualizácii karta vyzerá po starom</b></summary>

Ťuknite na **?** v pravom hornom rohu karty – ukáže, ktorá verzia je naozaj načítaná. Ak je stará, prehliadač drží súbor v cache:

- V **Nastavenia → Dashboardy → ⋮ → Zdroje** zmeňte číslo na konci adresy karty, napr. `…/solax-fve-card.js?v=1.3.0` (pri ručnej inštalácii vždy po aktualizácii). Položka *Zdroje* sa zobrazí v **Rozšírenom režime** profilu.
- Potom úplne obnovte stránku (Ctrl/Cmd + Shift + R). V aplikácii na telefóne: **Companion App → Debugging → Reset frontend cache**.
</details>

## Vývoj

```bash
git clone https://github.com/tomasbobala/solax-fve-card.git
cd solax-fve-card
npm install
npm test              # testy (node:test + jsdom)
npx serve .           # potom otvorte http://localhost:3000/demo/?lang=sk&view=day,night
```

Celá karta je jeden súbor: [`dist/solax-fve-card.js`](dist/solax-fve-card.js). Demo stránka berie parametre `lang=en|sk`, `view=day,night,details,editor` a `theme=light`.


## Prispievanie

Nahlásenia chýb aj pull requesty sú vítané – pozri [CONTRIBUTING.md](CONTRIBUTING.md). Obzvlášť potešia preklady do ďalších jazykov: stačí pridať blok do `I18N` a `STATE_TEXT` v súbore karty.

## Licencia

[MIT](LICENSE) © 2026 Tomáš Bobaľa

---

<sub>SolaX je ochranná známka spoločnosti SolaX Power Network Technology (Zhejiang) Co., Ltd. Tento projekt je nezávislá komunitná karta a so spoločnosťou SolaX Power nie je nijako spojený.</sub>
