# Europe Emergency Watch

Pannello iniziale per catalogare webcam e visualizzare future segnalazioni automatiche.

## Pubblicazione su GitHub Pages
1. Copiare il contenuto di questa cartella nella root del repository `europe-emergency-watch`.
2. Fare commit e push.
3. Su GitHub aprire **Settings → Pages**.
4. Selezionare **Deploy from a branch**, branch `main`, cartella `/ (root)`.
5. Salvare e attendere la pubblicazione.

## Stato attuale
Questa versione è solo l'interfaccia. Non acquisisce né analizza flussi video e non genera segnalazioni reali.

## Catalogo webcam
Aggiungere in `data/cameras.json` solo metadati di fonti la cui consultazione e il cui uso sono autorizzati. Esempio:

```json
{
  "cameras": [
    {
      "name": "Nome webcam",
      "location": "Località",
      "country": "Italia",
      "status": "pending",
      "source": "Nome del fornitore"
    }
  ]
}
```

Valori ammessi per `status`: `pending`, `authorized`.

Non inserire stream URL, credenziali o chiavi API in repository pubblici.
