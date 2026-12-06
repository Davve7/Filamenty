# Moje smlouvy – prototyp PWA pro iPhone (verze 21)

## Obsah
- `index.html` – aplikace
- `manifest.webmanifest` – nastavení instalace na plochu
- `sw.js` – offline cache (cache verze v21, network-first)
- `icon-192.png` – ikona

## Soubory ke smlouvě (v9)
- Při vytváření nebo úpravě smlouvy lze vybrat více PDF/fotografií najednou.
- Každý soubor se šifruje samostatně a ukládá lokálně. Limit jednoho souboru je 25 MB.
- Při úpravě smlouvy lze každý uložený soubor otevřít nebo odebrat; odebrání se trvale uloží až po stisknutí „Uložit smlouvu“.
- Stávající smlouvy s jedním dokumentem jsou nadále čitelné; při uložení se převedou do nového seznamu příloh.

## Změny ve verzi 21
- Nová ikona aplikace (smlouva s podpisem a zlatou fajfkou) pro plochu iPhonu, Windows i záložku prohlížeče.
- Na iPhonu se ikona na ploše nezmění sama – viz postup „Výměna ikony na iPhonu“ níže.

## Výměna ikony na iPhonu (data nepřijdou nazmar)
iOS si ikonu uloží při přidání na plochu. Každá ikona aplikace na ploše má navíc vlastní úložiště – smazáním ikony se smažou i data v ní.
1. Ve stávající aplikaci vytvoř zálohu a ulož ji do Souborů.
2. V Safari otevři adresu aplikace → Sdílet → Přidat na plochu. Vznikne nová ikona (zatím prázdná aplikace).
3. Otevři novou ikonu → „Mám zálohu z jiného zařízení – obnovit“ → vyber zálohu, zadej šifrovací heslo → odemkni PINem.
4. Zkontroluj smlouvy a dokumenty. Teprve potom starou ikonu „S“ smaž.

## Změny ve verzi 20 – kompatibilita iPhone 15 Pro a Windows 11
- iPhone: po delším pobytu na pozadí iOS někdy ukončí spojení s databází – aplikace ho teď sama obnoví a operaci zopakuje (dřív chyba při odemčení/uložení).
- iPhone: částku lze zadat s desetinnou čárkou z české klávesnice (např. 1 500,50).
- iPhone 15 Pro: šetrnější zmenšení velkých fotek (24–48 Mpx) a správná orientace; náhradní postup pro starší verze Safari.
- iPhone: u dokumentu tlačítko „Sdílet / uložit“ (náhled, Uložit do Souborů, Tisk) jako spolehlivá alternativa k „Otevřít“.
- iPhone na šířku: obsah se nedostane pod Dynamic Island, kompaktnější hlavička a lišta.
- Windows: prohlížeč, který neumí uložit šifrovací klíč (např. některé verze Firefoxu), aplikaci nerozbije – jen při každém spuštění chce šifrovací heslo.
- Windows: Esc nebo klik mimo okno zavře panel dokumentů / úpravu platby.
- Rozmazané pozadí tlačítka Zamknout i ve starším Safari; výška oken podle skutečné výšky displeje.

## Podporované prostředí
- iPhone: iOS 16.4 a novější (iPhone 15 Pro: iOS 17 a novější), Safari nebo aplikace na ploše.
- Windows 11: aktuální Edge, Chrome nebo Firefox. Instalace jako aplikace: Edge/Chrome → ikona „Nainstalovat“ v adresním řádku.
- Pozor: Safari na ploše a Safari v prohlížeči mají každé svoje data; totéž platí pro jednotlivé prohlížeče ve Windows. Přenos mezi nimi: záloha → „Sloučit se zálohou“.

## Změny ve verzi 19
- OPRAVA: zálohu nešlo na iPhonu vybrat k obnově (soubor byl šedý). iOS nezná příponu .smlouvy, proto se záloha nově ukládá jako .json a výběr souboru nemá omezení typu – vybrat jdou i starší zálohy .smlouvy.
- Výběr souboru, který není záloha, ukáže srozumitelnou hlášku.

## Změny ve verzi 18
- OPRAVA: „Vytvořit šifrovanou zálohu“ rovnou otevře nabídku uložení/sdílení (dřív se jen nenápadně připravila a čekala na druhé klepnutí). Tlačítko během přípravy ukazuje „Připravuji zálohu…“.
- Pokud iPhone sdílení hned nepovolí nebo nabídku zavřeš, objeví se zvýrazněný rámeček s tlačítkem „Uložit zálohu“.

## Změny ve verzi 17 – opravy po nezávislé revizi
- OPRAVA (ztráta dokumentů): uložení rozpracované úpravy smlouvy už nepřepíše dokumenty ani splatnost změněné mezitím jinde – ukládají se jen pole, která uživatel opravdu změnil. Přepnutí záložky nemaže rozepsanou smlouvu.
- OPRAVA (ztráta dokumentů): sloučení záloh už neodstraní dokumenty smlouvy, kterou jedno zařízení smazalo a druhé později upravilo. Platby z druhého zařízení se při sloučení promítnou do splatnosti.
- OPRAVA: splatnost 31. se už neposouvá na 28. (31. 1. → 28. 2. → 31. 3.).
- OPRAVA: přihlašovací obrazovka jde na malém displeji i na šířku posouvat.
- Bezpečnost: SVG, HTML a jiné neznámé typy souborů se jen stáhnou, neotevřou se v kontextu aplikace.
- Bezpečnost: záloha (formát v3) obsahuje údaje PINu jen zašifrované. Starší zálohy jdou dál obnovit, ale obsahují PIN v otevřené podobě – po přechodu je smaž.
- Obnova zálohy zapisuje nastavení a data najednou (nemůže skončit napůl).
- Špatné šifrovací heslo už nezanechá chybný klíč v paměti.
- Zastaralá připravená záloha se zruší (viz verze 18).
- Otevření v druhém okně nebo panelu zamkne to první (změny se nepřepisují).
- .ics: správné escapování a zalamování řádků. Manifest má ikony (instalace v Chrome/Edge).
- Service worker: při pomalé síti (nad 4 s) nebo chybě serveru použije uloženou verzi; funguje offline.
- Splatnost nastavená ručně na už zaplacené datum se posune na další.

## Změny ve verzi 16 – používání na více zařízeních
- Úvodní obrazovka nového zařízení: „Mám zálohu z jiného zařízení – obnovit“ (bez dočasného PINu/hesla). Po obnově se odemyká PINem ze zálohy.
- Aplikace sleduje čas změn. Obnova zálohy, která je starší než data v zařízení, zobrazí varování.
- „Sloučit se zálohou“: spojí data z jiného zařízení. U smlouvy/platby upravené na obou místech vyhraje novější verze, dokumenty a platby se spojí, smazané položky se smažou i tady. PIN a heslo zařízení zůstávají; zálohu s jiným heslem lze sloučit (soubory se přešifrují).
- Rozložení pro počítač (od 900 px): boční menu, smlouvy ve dvou (od 1400 px ve třech) sloupcích, okna uprostřed.
- Doporučený postup: změny na zařízení A → záloha → na zařízení B „Sloučit se zálohou“. Nejlépe funguje, když obě zařízení mají verzi 16 (starší data nemají časy změn – při shodě vyhrává verze v zařízení, které slučuje).

## Změny ve verzi 15
- OPRAVA: smazání platby vždy přepočítá stav smlouvy podle zbývajících plateb (i u plateb zapsaných ve starších verzích). Potvrzovací okno řekne, co se změní.
- Změna splatnosti nebo frekvence ve formuláři přepočítá stav úhrady.
- Při odemčení se opraví smlouvy, které ukazují „Uhrazeno“, ale nemají žádnou platbu.

## Změny ve verzi 14
- OPRAVA: po označení platby smlouva ukazuje „Uhrazeno“ a „Další splatnost“ (dřív hned „Čeká na úhradu“).
- OPRAVA: platbu nelze omylem zaznamenat vícekrát. U pravidelné platby je druhé klepnutí výslovná „platba předem“ za další splatnost (posune ji); jednorázovou nelze zaplatit dvakrát.
- Statistika „Platby do 30 dní“, data plateb česky (22. 11. 2026).

## Změny ve verzi 13
- Automatický zámek po nečinnosti (30 s – 10 min nebo nikdy, výchozí 2 min) i po návratu z pozadí. Během výběru fotek/souborů se 5 minut nezamyká.
- PIN se ukládá s náhodnou solí přes PBKDF2 (210 000 iterací). Starý PIN se převede při prvním odemčení. Po 5 špatných pokusech se zadávání blokuje (30 s, pak delší, max. 15 min).
- Připomenutí ověření zálohy, pokud nebyla ověřena déle než 35 dní.
- Tlačítko „Rychle přidat z fotky nebo PDF“: vybereš soubory a otevře se formulář s nimi. Povinný je jen název.
- Historie ceny: změna částky se zapíše s datem, karta ukazuje např. „1 200 → 1 500 Kč (+25 %)“.
- Platby v historii lze upravit (datum, částka) i smazat; při smazání aplikace nabídne vrácení splatnosti smlouvy.
- Kontrola údajů při ukládání (VS/SS, číslo účtu, data, výpovědní lhůta bez platnosti, duplicita, nulová částka) – upozorní, ale dovolí uložit.
- Nový vzhled: spodní lišta s ikonami, ikony kategorií, barevný pruh stavu u smlouvy, tmavý režim podle systému.
- Poznámka: 4místný PIN zůstává hlavně zámkem obrazovky; skutečnou ochranou dat je šifrovací heslo.

## Změny ve verzi 12
- Panel „Vyžaduje akci“ na přehledu: platby po splatnosti / do 7 dnů, termín výpovědi, konec platnosti.
- Nová pole smlouvy: stav (aktivní / čeká na výpověď / ukončená), automatické prodloužení, výpovědní lhůta (dny/měsíce), kontakt. Z platnosti a lhůty se spočítá „Vypovědět do“.
- Filtr podle stavu a kategorie. Ukončené smlouvy se nezapočítávají do statistik.
- Záložka Platby: přehled pravidelných výdajů za měsíc a rok podle kategorií.
- Export do kalendáře (.ics) u smlouvy i pro všechny smlouvy: platby (12 měsíčních / 4 čtvrtletní / 3 roční výskyty), termín výpovědi, konec platnosti, každý s upozorněním v Kalendáři iPhonu. Soubor .ics není šifrovaný.
- Zálohy: připomenutí po 30 dnech, shrnutí po vytvoření, tlačítko „Ověřit zálohu“ (heslo + dešifrování všech souborů bez změny dat), obnova vždy nejdřív ověří heslo a ukáže obsah; po obnově stačí PIN.
- Upozornění: bez serveru nelze zaručit notifikace při zavřené aplikaci – to řeší Kalendář.

## Změny ve verzi 11
- OPRAVA ukládání smlouvy s dokumenty: každý soubor je samostatný šifrovaný binární záznam v IndexedDB (dřív byly všechny soubory vnořené v jednom JSONu jako dvojité base64 a při každém uložení se přepisovaly celé – na iPhonu to vedlo k vyčerpání paměti / tiché chybě).
- Při chybě se smlouva i soubory vrátí do původního stavu, nezůstanou osiřelé soubory.
- Výběr souborů se přidává k předchozímu (iOS jinak výběr přepíše); každý čekající soubor lze před uložením zrušit.
- Nový panel „Dokumenty (n)“ u každé smlouvy: přidání více souborů, otevření a smazání po jednom, ukládá se okamžitě.
- Smazání smlouvy smaže i její soubory. Velké fotky se zmenší (max 2400 px, JPEG 85 %).
- Staré přílohy se při prvním odemčení automaticky převedou do nového formátu.
- Záloha formát v2 (obsahuje přílohy; starší zálohy v1 lze stále obnovit). Na iPhonu se nabídne sdílení/uložení do Souborů.
- Ochrana proti přepsání dat prázdným stavem, když se aplikace během ukládání uzamkne (pagehide).
- Opraveno porovnání data splatnosti (UTC vs. místní čas).

## Odemykání a zabezpečení
- Při prvním nastavení se vytvoří PIN a samostatné šifrovací heslo.
- Po úspěšném přihlášení aplikace uloží neexportovatelný AES-GCM CryptoKey do IndexedDB, pokud to prohlížeč podporuje. Díky tomu může po opětovném otevření na stejném webu nabídnout odemknutí PINem bez opětovného zadávání šifrovacího hesla.
- Pokud klíč v místním úložišti chybí nebo jej prohlížeč neumí uchovat, je nutné šifrovací heslo znovu zadat. Obnova zálohy vždy vyžaduje šifrovací heslo.
- Soubor zálohy obsahuje šifrovaná data a ověřovací údaje, nikoli uložený místní CryptoKey.

**Bezpečnostní kompromis:** PIN v této webové aplikaci zamyká rozhraní; nešifruje místní CryptoKey. Kdo dokáže spustit škodlivý kód pod stejnou webovou adresou nebo získá přístup k profilu prohlížeče, může potenciálně přistupovat k datům. Nejde o auditovanou aplikaci ani náhradu nativní aplikace s chráněným úložištěm operačního systému. Do této verze nevkládej citlivé smlouvy, dokud nebude provedena nezávislá bezpečnostní kontrola.

## Nasazení
1. Rozbal ZIP. Obsah složky `smlouvy_iphone_pwa` nahraj jako nový deploy do svého existujícího projektu Netlify. Nepoužívej jiný název webu/originu, pokud chceš zachovat stávající místní data.
2. Po nasazení otevři adresu webu v Safari a stránku obnov. Service worker má novou cache `smlouvy-pwa-v21`, která odstraní předchozí cache. Pokud se stále načítá stará verze, úplně zavři Safari/PWA, znovu ji otevři a obnov stránku.
3. Pokud stará konfigurace ještě neobsahuje místní klíč, první přihlášení po aktualizaci může stále požadovat PIN i šifrovací heslo. Po úspěšném přihlášení se klíč uloží; následné odemknutí může používat samotný PIN.
4. Otestuj přidání smlouvy, uzamčení/odemknutí a vytvoření i obnovení zálohy.

## Známá omezení
- Prototyp není bezpečnostně auditovaný.
- Upozornění na splatnost nejsou implementována.
- Ukládání CryptoKey do IndexedDB závisí na chování konkrétního prohlížeče a může být ztraceno po vymazání dat webu.
- Zálohu bezpečně ulož mimo aplikaci a pravidelně testuj její obnovu.
