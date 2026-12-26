# 💅 Salon Bukurie

### 📲 Rezervo thonj, prerje flokësh ose qerpikë nga telefoni. Pa telefonata, pa pritje të panevojshme.

Ky projekt është një aplikacion mobil për **Android**, i ndërtuar me React Native dhe Expo, për një sallon bukurie në Skenderaj që ofron **thonj, prerje flokësh dhe qerpikë**. Klienti zgjedh shërbimin, specialisten, datën dhe orën, ndërsa pronarët e sallonit i shohin terminet, klientët dhe të ardhurat në një vend.

🎯 **Qëllimi:** një aplikacion i vërtetë me potencial për publikim në Google Play Store.

---

## 💡 Problemi që zgjidhim

Shumë salone bukurie i menaxhojnë terminet me telefonata, mesazhe ose fletore. Klientët nuk dinë cilat orë janë të lira, dhe pronarët humbasin kohë duke i organizuar terminet me dorë.

Aplikacioni e zgjidh këtë duke mundësuar:

- 📱 Rezervimin e termineve direkt nga telefoni.
- 👩‍🎨 Zgjedhjen e specialistes sipas shërbimit.
- 🚫 Asnjë rezervim të dyfishtë për të njëjtën orë dhe specialiste.
- 🗓️ Menaxhimin e thjeshtë të termineve dhe të ardhurave për pronarët.

## ✨ Funksionalitetet

### 👤 Për klientin

- 🔐 **Krijimi i llogarisë dhe hyrja** me email dhe fjalëkalim (me konfirmim të email-it).
- 🏠 **Kryefaqja** me fotot e sallonit, radhën reale (sa termine janë në pritje sot), shërbimet, punët e fundit dhe vendndodhjen në hartë.
- 👩‍🎨 **Zgjedhja e specialistes:** për thonj klienti zgjedh Ertën ose Alisën, ndërsa për prerje flokësh dhe qerpikë shërben vetëm Shpresa.
- 💇 **Shërbimet dhe çmimet e vërteta** të specialistes së zgjedhur: klienti sheh vetëm shërbimet dhe çmimet e saj (Thonj, Prerje flokësh, Qerpikë dhe vetulla).
- 📅 **Kalendar mujor:** klienti zgjedh çdo datë (deri 60 ditë përpara) dhe orën.
- 🚫 **Orët e zëna** për specialisten e zgjedhur nuk mund të zgjidhen, edhe nëse dy klientë rezervojnë njëkohësisht.
- 💵 **Pagesa bëhet vetëm cash** në sallon.
- 📋 **Terminet e mia** me mundësi anulimi.
- 🔔 **Kujtesë** 1 orë para terminit (njoftim në telefon).
- 🕘 **Historiku i vizitave** me numrin e vizitave dhe shumën e shpenzuar.
- ⭐ **Karta e besnikërisë** që numëron vizitat.
- 🖼️ **Galeria** me punë të sallonit, me filtra sipas kategorisë.
- 👤 **Ndrysho profilin:** emri, telefoni dhe fjalëkalimi.
- 🗑️ **Fshij llogarinë** direkt nga aplikacioni (llogaria, profili dhe terminet fshihen).

### 🛠️ Për pronarin (admin)

- 📋 Skeda **Pronari** shfaqet vetëm për adminët (Erta, Alisa dhe Shpresa).
- 👀 **Secila specialiste sheh vetëm terminet e veta**, me email-in e klientit, shërbimin dhe çmimin. Alisa nuk i sheh terminet e Ertës, dhe anasjelltas.
- 📊 **Statistika sipas muajve:** numri i klientëve, i termineve dhe të ardhurat për çdo muaj.
- 🔔 Kur një klient rezervon, admini merr njoftim brenda aplikacionit në kohë reale (Supabase Realtime).
- 🗑️ Admini mund t'i anulojë terminet.
- ✅ **Radha e sotme:** për çdo specialiste sa termine janë në pritje, dhe butoni ✓ **Përfundoi** kur termini mbaron. Radha që shohin klientët vjen nga ky status.
- 🖼️ **Menaxhimi i galerisë:** admini shton foto nga telefoni, dhe heq foto (edhe ato shembull) pa e ndryshuar kodin.

## 🔐 Siguria dhe rolet

- Hyrja bëhet me **Supabase Auth**, me konfirmim të email-it.
- Çdo përdorues sheh vetëm terminet e veta. Kjo garantohet nga **Row Level Security (RLS)** në bazën e të dhënave, jo vetëm nga aplikacioni.
- Roli ruhet në tabelën `profilet`: `klient` ose `admin`. Adminit i caktohet edhe specialistja, dhe rregullat e bazës (RLS) e lejojnë të shohë, fshijë ose përfundojë vetëm terminet e saj. Çdo llogari e re është **klient**. Admini caktohet vetëm me dorë nga Supabase. Klienti mund të ndryshojë vetëm emrin dhe telefonin e tij, kurrë rolin.
- Orët e zëna merren nga një funksion i sigurt (`oret_e_zena`) që nuk tregon kujt i përkasin, dhe një rregull i unikalitetit në bazë e pengon rezervimin e dyfishtë.
- Vetëm adminët mund të ngarkojnë ose të fshijnë foto te galeria (rregulla në tabelë dhe në Storage).
- Aplikacioni përdor vetëm çelësin publik (`publishable` / `anon`). Çelësi sekret (`service_role`) **nuk** vihet kurrë në aplikacion, në `.env` ose në GitHub.
- Përdoruesi mund ta fshijë vetë llogarinë dhe të dhënat e tij (funksion i sigurt në bazë, i pamundur për llogaritë admin).
- Skedari `.env` nuk ngarkohet në GitHub (e mbron `.gitignore`).

## 🛠️ Teknologjitë e përdorura

| Teknologjia | Përdorimi |
|---|---|
| ⚛️ React Native | Zhvillimi i aplikacionit mobil |
| 🚀 Expo SDK 58 | Zhvillimi dhe testimi i aplikacionit |
| 📘 TypeScript | Kod me tipe të përcaktuara |
| 🧭 Expo Router | Navigimi ndërmjet ekraneve |
| 🗄️ Supabase (Postgres) | Baza e të dhënave dhe rregullat RLS |
| 🔑 Supabase Auth | Llogaritë dhe hyrja |
| ⚡ Supabase Realtime | Njoftimi live për adminin |
| 📦 Supabase Storage | Ruajtja e fotove të galerisë |
| 🔔 expo-notifications | Kujtesat para terminit |
| 🖼️ expo-image, expo-image-picker | Shfaqja dhe zgjedhja e fotove |
| 🎨 `@expo/vector-icons` | Ikonat e ndërfaqes |

## 📂 Struktura e projektit

```text
app/
├── _layout.tsx             # navigimi kryesor dhe mbrojtja sipas hyrjes
├── login.tsx               # hyrja dhe krijimi i llogarisë
├── specialisti.tsx         # zgjedhja e specialistes (hapi i parë)
├── sherbimet.tsx           # shërbimet dhe çmimet e specialistes së zgjedhur
├── orari.tsx               # kalendari, ora dhe konfirmimi i rezervimit
├── galeria.tsx             # galeria e punëve (admini shton/heq foto)
├── historiku.tsx           # historiku i vizitave
├── redakto-profilin.tsx    # ndryshimi i emrit, telefonit dhe fjalëkalimit
└── (tabs)/
    ├── _layout.tsx         # menuja poshtë (Pronari vetëm për adminët)
    ├── index.tsx           # kryefaqja
    ├── terminet.tsx        # terminet e mia
    ├── profili.tsx         # profili dhe karta e besnikërisë
    └── pronari.tsx         # pamja e pronarit: statistika dhe termine

components/
├── KthehuButon.tsx         # butoni "mbrapa"
├── Mjegulla.tsx            # hija mbi foto për tekstin
└── ShiriPoshte.tsx         # shiriti poshtë me butonin kryesor

constants/
├── ngjyrat.ts              # paleta e ngjyrave
└── shkronjat.ts            # shkronjat e titujve

data/
├── fotot.ts                # lidhja me fotot
└── salloni.ts              # emri, adresa, shërbimet, çmimet sipas specialistes

lib/
├── supabase.ts             # lidhja me Supabase
├── rezervo.ts              # ruajtja e rezervimit
├── roli.ts                 # leximi i rolit (klient ose admin)
├── kujtesa.ts              # kujtesat para terminit
├── radha.ts                # radha reale nga terminet e sotme
└── galeria.ts              # fotot e galerisë nga Supabase

utils/data.ts               # funksione ndihmëse për datat
docs/privatesia.html        # politika e privatësisë
assets/images/salloni/      # fotot shembull të sallonit
```

📌 **Ku ndryshohen gjërat e zakonshme:**

- Emri, adresa, harta, çmimet, shërbimet dhe specialistet: `data/salloni.ts`
- Fotot e galerisë: direkt nga aplikacioni (si admin)
- Ngjyrat: `constants/ngjyrat.ts`
- Emri i aplikacionit në telefon: `app.json` (fusha `name`)

## 🖼️ Fotot

Fotot shembull janë marrë nga interneti, **vetëm për testim**. Para publikimit admini i heq nga aplikacioni dhe shton fotot e vërteta të sallonit.

## 📑 Dokumentet e projektit

- 👥 [EKIPI.md](EKIPI.md): anëtarët e ekipit dhe përdoruesi i parë.
- 💬 [BISEDAT.md](BISEDAT.md): bisedat e vërteta me klientë të sallonit.
- 🗺️ [HARTA.md](HARTA.md): rrjedha e aplikacionit dhe kufijtë e versionit fillestar.
- 🎤 [PITCH.md](PITCH.md): prezantimi njëminutësh i projektit.
- 🔒 [Politika e privatësisë](https://agnesahoti.github.io/projekti-im/privatesia.html): çfarë të dhënash ruhen dhe si fshihen.

## 💰 Modeli i biznesit

Abonim mujor për sallon (rreth 15 € në muaj). Paguan sallon, klienti e përdor falas. Pagesa e shërbimeve bëhet cash në sallon, ndaj komisioni nuk është i mundshëm.

## 🛣️ Plani i zhvillimit

| Faza | Përshkrimi |
|---|---|
| ✅ 1 | Prototipi me të dhëna shembull |
| ✅ 2 | Integrimi me Supabase (baza e të dhënave) |
| ✅ 3 | Llogaritë, hyrja dhe siguria me RLS |
| ✅ 4 | Aplikacioni për sallon bukurie, rolet klient/admin, njoftimi live |
| ✅ 5 | Orët e zëna sipas specialistes (pa rezervim të dyfishtë) |
| ✅ 6 | Kujtesa para terminit, kalendar, profili, statistika dhe galeria e menaxhuar nga admini |
| ✅ 7 | Çmimet e vërteta sipas specialistes, Radha live, politika e privatësisë, fshirja e llogarisë, secila specialiste sheh vetëm terminet e veta |
| 🔜 8 | Ndërtimi i APK-së, njoftime push për adminët dhe hyrja me Google |
| 🔜 9 | Fotot e vërteta, ikona dhe emri përfundimtar |
| 🎯 10 | Publikimi në Google Play Store |

