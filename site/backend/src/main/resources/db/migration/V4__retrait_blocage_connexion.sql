-- Le blocage temporaire après plusieurs échecs de connexion est abandonné.
ALTER TABLE utilisateur DROP COLUMN echecs_connexion;
ALTER TABLE utilisateur DROP COLUMN bloque_jusqua;
