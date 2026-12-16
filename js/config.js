// Einzige Datei, die sich zwischen „Rezept-App Familie“ (offen für jeden Haushalt)
// und „Rezept-App“ (Familie Fuhrmann, voreingestellt) unterscheidet.
// Alle anderen Dateien sind in beiden Repos identisch (siehe tools/sync.sh).
export const CONFIG = {
  app: 'rezept-app-familie', // Kennung im Backup
  name: 'Rezept-App Familie',
  db: 'rezeptapp-familie', // IndexedDB-Name (beide Apps liegen auf derselben Domain)
  cache: 'rezeptapp-familie-', // Präfix für den Offline-Speicher des Service Workers
  backupFile: 'RezeptApp-Familie-Backup',
  preset: null, // keine Voreinstellung → Einrichtungsassistent
};
