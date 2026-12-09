// Diese Datei enthält alle Inhalte der Seite. Zum Aktualisieren wird nur sie ersetzt. 
window.DATA = {
  stand: "09.12.2026",
  titel: "Regierung Siegmund – Sachsen-Anhalt",
  intro: "Faktenstand zur Wahl von Ulrich Siegmund (AfD) zum Ministerpräsidenten am 8. Dezember 2026, zum Kabinett und zu Erlassen und Maßnahmen der Landesregierung. Alle Einträge sind mit Quellen belegt.",

  wahl: {
    ergebnis: [
      { label: "1. Wahlgang", text: "Siegmund 41 · Zieschang (CDU) 26 · von Angern (Linke) 10 · 6 Enthaltungen. Nötig waren 42 Stimmen." },
      { label: "2. Wahlgang", text: "Siegmund 44 Stimmen, damit gewählt. Die AfD hat 39 von 83 Sitzen." }
    ],
    hinweis: "Die Wahl war geheim. Woher die zusätzlichen Stimmen kamen, ist nicht bekannt.",
    quelle: { titel: "Landtag Sachsen-Anhalt", url: "https://www.landtag.sachsen-anhalt.de/artikel/ulrich-siegmund-afd-ist-ministerpraesident" }
  },

  kabinett: [
    { name: "Ulrich Siegmund", amt: "Ministerpräsident", partei: "AfD", info: "Seit 2021 im Landtag, AfD-Fraktionschef." },
    { name: "Laurens Nothdurft (45)", amt: "Staatsminister, Chef der Staatskanzlei, Bundes- und Europaangelegenheiten", partei: "laut Quellen uneinheitlich", info: "Volljurist, Master im Europarecht, seit 2011 Rechtsanwalt, Erfahrung als Bürgermeister und Justiziar. Kontroverse: früheres Engagement in der 2009 verbotenen Heimattreuen Deutschen Jugend, Verteidigung des Magazins Compact vor Gericht." },
    { name: "Matthias Büttner (43)", amt: "Inneres und Heimat", partei: "AfD", info: "Informationselektroniker, seit 2016 im Landtag, Vorsitzender des Innenausschusses. Kontroverse: Drohung 2020 mit einem Mob mit Mistgabeln und Fackeln." },
    { name: "Martin Reichardt (57)", amt: "Bildung, Kultur und Wissenschaft", partei: "AfD", info: "Diplom-Pädagoge, früherer Bundeswehroffizier, Bundestagsabgeordneter, AfD-Landesvorsitzender. Kontroverse: Hitlergruß-Vorwurf zu einem Foto von 2020, den er zurückweist." },
    { name: "Peter Kurth (66)", amt: "Finanzen und Wirtschaft", partei: "AfD (CDU 1977–2023)", info: "Jurist, 1999–2001 Berliner Finanzsenator. Kontroverse: 2024 Berichte über Kontakte in rechtsextreme Kreise." },
    { name: "Gordon Köhler (39)", amt: "Familie, Gesundheit und Soziales", partei: "AfD", info: "Verwaltungsfachwirt, Vorsitzender des Gesundheitsausschusses." },
    { name: "Dr. Bennet Brämer (39)", amt: "Justiz", partei: "AfD", info: "Promovierter Jurist, Master im öffentlichen Recht, Fraktionsjurist (Brandenburg), Erfahrung in Untersuchungsausschüssen." },
    { name: "Michael Beleites (62)", amt: "Landwirtschaft und Umwelt", partei: "AfD", info: "Präparator, DDR-Umweltbewegung, 1989/90 an der Stasi-Auflösung beteiligt, später sächsischer Stasi-Unterlagenbeauftragter." },
    { name: "René Meiß (47)", amt: "Landesentwicklung, Energie und Digitales", partei: "AfD", info: "Früher Unternehmer (Immobilien, Mobilfunk), AfD-Kreisvorsitzender Mansfeld-Südharz." }
  ],
  kabinettQuellen: [
    { titel: "Landtag: Vereidigung der Minister", url: "https://www.landtag.sachsen-anhalt.de/artikel/ulrich-siegmund-afd-ist-ministerpraesident" },
    { titel: "Radio SAW: Siegmund und seine Minister", url: "https://www.radiosaw.de/artikel/sachsen-anhalt-das-sind-siegmund-und-seine-minister" },
    { titel: "web.de: Siegmunds Kabinett", url: "https://web.de/magazine/politik/inland/siegmund-kabinett-maenner-43027414" }
  ],

  // status: "erlass" = tatsächlich erlassen/umgesetzt, "angekündigt", "braucht-landtag", "ereignis"
  eintraege: [
    { datum: "2026-12-08", status: "ereignis", titel: "Siegmund zum Ministerpräsidenten gewählt, Kabinett vereidigt", text: "Im zweiten Wahlgang mit 44 Stimmen. Die Minister wurden am selben Tag ernannt und vereidigt.", quelle: { titel: "Landtag Sachsen-Anhalt", url: "https://www.landtag.sachsen-anhalt.de/artikel/ulrich-siegmund-afd-ist-ministerpraesident" } },
    { datum: "2026-12-05", status: "ereignis", titel: "Sepp Müller neuer CDU-Landesvorsitzender", text: "Sven Schulze war nach der Wahlniederlage nicht wieder angetreten.", quelle: { titel: "ZDFheute", url: "https://www.zdfheute.de/politik/deutschland/sepp-mueller-cdu-vorsitz-sachsen-anhalt-100.html" } },
    { datum: "2026-12-08", status: "angekündigt", titel: "Kündigung der Rundfunk-/Medienstaatsverträge", text: "Im 100-Tage-Programm der AfD die erste Maßnahme, Siegmund will sie noch in diesem Jahr kündigen. Staatsverträge sind an den Landtag gebunden, eine Mehrheit ist offen. Bis zum 09.12.2026 habe ich keine Umsetzung gefunden.", quelle: { titel: "Jüdische Allgemeine", url: "https://www.juedische-allgemeine.de/politik/was-die-rechtsextremistische-afd-in-sachsen-anhalt-aendern-will/" } },
    { datum: "2026-09-06", status: "ereignis", titel: "Landtagswahl", text: "AfD 43,8 Prozent, CDU 17,2 Prozent. Sitze: AfD 39, CDU 15, SPD 8, Grüne 8, Linke 8, BSW 5.", quelle: { titel: "ZDFheute", url: "https://www.zdfheute.de/politik/deutschland/landtagswahl-sachsen-anhalt-wahlergebnisse-cdu-afd-schulze-siegmund-100.html" } }
  ],

  befugnisse: {
    ohneLandtag: [
      "Minister ernennen, Ressorts zuschneiden, Ministerien abschaffen (Richtlinienkompetenz)",
      "Politische Beamte in den einstweiligen Ruhestand versetzen (unter 20 Personen)",
      "Schulerlasse und Verordnungen, etwa Flaggen oder Lehrpläne",
      "Weisungen an Polizei und Staatsanwaltschaften, Aufsicht über den Verfassungsschutz",
      "Vergabekriterien für Kultur- und Demokratieförderung, Auftrag der Landeszentrale für politische Bildung",
      "Begnadigungen"
    ],
    mitLandtag: [
      "Haushalt",
      "Gesetze, etwa Schulpflicht",
      "Kündigung von Staatsverträgen (Zustimmungsgesetze)",
      "Wahl von Verfassungsrichtern",
      "Asyl-, Grenz- und Abschieberecht liegen bei Bund und EU"
    ],
    quellen: [
      { titel: "Merkur/Yahoo: Wie Siegmund per Dekret regieren könnte", url: "https://de.nachrichten.yahoo.com/keine-m%C3%B6glichkeit-widersetzen-siegmund-sachsen-214303423.html" },
      { titel: "beck-aktuell: Siegmunds Versprechen und Kompetenzen", url: "https://www.beck-aktuell.de/heute-im-recht/rechtsgeschehen/afd-sachsen-anhalt-versprechen-siegmund-wahlen-finanzen-kompetenzen-2026-12-03" }
    ]
  },

  amtlicheQuellen: [
    { titel: "Landesportal Sachsen-Anhalt", url: "https://www.sachsen-anhalt.de", text: "Ministerialblatt (MBl. LSA, Erlasse und Richtlinien), Gesetz- und Verordnungsblatt, Pressemitteilungen. Die Blätter findest du über die Suche im Landesportal." },
    { titel: "Landtag Sachsen-Anhalt", url: "https://www.landtag.sachsen-anhalt.de", text: "Drucksachen, Kleine und Große Anfragen, Plenar- und Ausschusssitzungen." },
    { titel: "FragDenStaat", url: "https://fragdenstaat.de", text: "Anfragen nach dem Informationszugangsgesetz an Ministerien." },
    { titel: "MDR Sachsen-Anhalt", url: "https://www.mdr.de/nachrichten/sachsen-anhalt/", text: "Regionale Berichterstattung." },
    { titel: "Volksstimme", url: "https://www.volksstimme.de", text: "Regionale Berichterstattung aus Magdeburg." },
    { titel: "Verfassungsblog", url: "https://verfassungsblog.de", text: "Rechtliche Einordnung." }
  ]
};
