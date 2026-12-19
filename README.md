# 💅 Salon Bukurie

### 📲 Rezervo thonj, prerje flokësh ose qerpikë nga telefoni. Pa telefonata, pa pritje të panevojshme.

Ky projekt është një aplikacion mobil për **Android**, i ndërtuar me React Native dhe Expo, për një sallon bukurie që ofron **thonj, prerje flokësh dhe qerpikë**. Klienti zgjedh shërbimin, specialisten, ditën dhe orën, dhe pronarët e sallonit i shohin terminet e të gjithë klientëve në një ekran të vetëm.

🎯 **Qëllimi:** një aplikacion i vërtetë me potencial për publikim në Google Play Store.


---

## 💡 Problemi që zgjidhim

Shumë salone bukurie i menaxhojnë terminet me telefonata, mesazhe ose fletore. Klientët nuk dinë cilat orë janë të lira, dhe pronarët humbasin kohë duke i organizuar terminet me dorë.

Aplikacioni e zgjidh këtë duke mundësuar:

- 📱 Rezervimin e termineve direkt nga telefoni.
- 👩‍🎨 Zgjedhjen e specialistes sipas shërbimit.
- ⏳ Shfaqjen e radhës në sallon.
- 🗓️ Menaxhimin e thjeshtë të termineve për pronarët.

## ✨ Funksionalitetet

### 👤 Për klientin

- 🔐 **Krijimi i llogarisë dhe hyrja** me email dhe fjalëkalim.
- 🏠 **Kryefaqja** me fotot e sallonit, radhën aktuale, tri shërbimet kryesore dhe punët e fundit.
- 💇 **Shërbimet** të ndara në Thonj, Prerje flokësh dhe Qerpikë, me kohëzgjatje dhe çmim.
- 👩‍🎨 **Zgjedhja e specialistes:** për thonj klienti zgjedh Ertën ose Alisën, ndërsa për prerje flokësh dhe qerpikë shërben vetëm Shpresa.
- 🕐 **Dita dhe ora:** orët e zëna nuk mund të zgjidhen.
- 📅 **Terminet e mia** me mundësi anulimi.
- 🕘 **Historiku i vizitave** me numrin e vizitave dhe shumën e shpenzuar.
- 🖼️ **Galeria** me punë të sallonit, me filtra sipas kategorisë.
- 🏷️ **Ofertat e muajit.**
- ⭐ **Karta e besnikërisë** që numëron vizitat.

### 🛠️ Për pronarin (admin)

- 📋 Skeda **Pronari** shfaqet vetëm për adminët.
- 👀 Shihen terminet e të gjithë klientëve, me email-in e klientit, shërbimin, specialisten dhe çmimin.
- 🔔 Kur një klient rezervon, admini merr njoftim brenda aplikacionit në kohë reale (Supabase Realtime).
- 🗑️ Admini mund t'i anulojë terminet.

## 🔐 Siguria dhe rolet

- Hyrja bëhet me **Supabase Auth**.
- Çdo përdorues sheh vetëm terminet e veta. Kjo garantohet nga **Row Level Security (RLS)** në bazën e të dhënave, jo vetëm nga aplikacioni.
- Roli ruhet në tabelën `profilet`: `klient` ose `admin`. Çdo llogari e re është **klient**. Admini caktohet vetëm me dorë nga Supabase, dhe asnjë përdorues nuk e ndryshon rolin nga aplikacioni.
- Aplikacioni përdor vetëm çelësin publik (`publishable` / `anon`). Çelësi sekret (`service_role`) **nuk** vihet kurrë në aplikacion, në `.env` ose në GitHub.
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
| 🖼️ expo-image | Shfaqja e fotove |
| 🎨 `@expo/vector-icons` | Ikonat e ndërfaqes |

## 📂 Struktura e projektit

```text
app/
├── _layout.tsx          # navigimi kryesor dhe mbrojtja sipas hyrjes
├── login.tsx            # hyrja dhe krijimi i llogarisë
├── sherbimet.tsx        # zgjedhja e shërbimit
├── specialisti.tsx      # zgjedhja e specialistes
├── orari.tsx            # dita, ora dhe konfirmimi i rezervimit
├── galeria.tsx          # galeria e punëve
├── ofertat.tsx          # ofertat e muajit
├── historiku.tsx        # historiku i vizitave
└── (tabs)/
    ├── _layout.tsx      # menuja poshtë (Pronari vetëm për adminët)
    ├── index.tsx        # kryefaqja
    ├── terminet.tsx     # terminet e mia
    ├── profili.tsx      # profili dhe karta e besnikërisë
    └── pronari.tsx      # pamja e pronarit (admin)

components/
├── KthehuButon.tsx      # butoni "mbrapa"
├── Mjegulla.tsx         # hija mbi foto për tekstin
└── ShiriPoshte.tsx      # shiriti poshtë me butonin kryesor

constants/
├── ngjyrat.ts           # paleta e ngjyrave
└── shkronjat.ts         # shkronjat e titujve

data/
├── fotot.ts             # lidhja me fotot
└── salloni.ts           # shërbimet, çmimet, specialistet, ofertat

lib/
├── supabase.ts          # lidhja me Supabase
├── rezervo.ts           # ruajtja e rezervimit
└── roli.ts              # leximi i rolit (klient ose admin)

utils/data.ts            # funksione ndihmëse për datat
assets/images/salloni/   # fotot e sallonit
```

📌 **Ku ndryshohen gjërat e zakonshme:**

- Emri i sallonit, çmimet, shërbimet, specialistet dhe ofertat: `data/salloni.ts`
- Fotot: `assets/images/salloni/` (me të njëjtat emra) ose `data/fotot.ts`
- Ngjyrat: `constants/ngjyrat.ts`
- Emri i aplikacionit në telefon: `app.json` (fusha `name`)

## 📑 Dokumentet e projektit

- 👥 [EKIPI.md](EKIPI.md): anëtarët e ekipit dhe përdoruesi i parë.
- 💬 [BISEDAT.md](BISEDAT.md): bisedat me persona që përballen me problemin.
- 🗺️ [HARTA.md](HARTA.md): rrjedha e aplikacionit dhe kufijtë e versionit fillestar.
- 🎤 [PITCH.md](PITCH.md): prezantimi njëminutësh i projektit.

## 🛣️ Plani i zhvillimit

| Faza | Përshkrimi |
|---|---|
| ✅ 1 | Prototipi me të dhëna shembull |
| ✅ 2 | Integrimi me Supabase (baza e të dhënave) |
| ✅ 3 | Llogaritë, hyrja dhe siguria me RLS |
| ✅ 4 | Aplikacioni për sallon bukurie, rolet klient/admin, njoftimi live |
| 🔜 5 | Orët e zëna sipas specialistes (pa rezervim të dyfishtë) |
| 🔜 6 | Njoftime push dhe kujtesa para terminit |
| 🔜 7 | Fotot e vërteta, emri përfundimtar dhe ikona |
| 🎯 8 | Ndërtimi i APK-së dhe publikimi në Google Play Store |

## 📸 Pamje nga aplikacioni

Pamjet e reja të ekranit do të shtohen këtu.