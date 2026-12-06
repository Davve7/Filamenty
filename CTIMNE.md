# Filamenty

## Nahrání na GitHub
1. Vytvoř nový repozitář `Filamenty` (Public).
2. Add file → Upload files: nahraj index.html, manifest.json, sw.js, ikona-180.png, ikona-512.png.
3. Settings → Pages → Deploy from a branch → main, /(root) → Save.
4. Po chvíli běží na https://TVOJE-JMENO.github.io/Filamenty/

## Synchronizace
V aplikaci dole "Synchronizace": stejné údaje jako ve Sledování elektřiny. Zadej na PC i v mobilu.
Data se ukládají do users/<tvoje uid>/filamenty a filamentyFoto.

## Pokud Firebase odmítne přístup
Ve Firebase Console → Realtime Database → Rules musí mít uživatel přístup ke své větvi.
Nepřepisuj celá pravidla, jen v nich zkontroluj tuto část:

    "users": { "$uid": {
      ".read": "auth != null && auth.uid === $uid",
      ".write": "auth != null && auth.uid === $uid"
    } }
