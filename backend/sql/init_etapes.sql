-- Initialisation des étapes dans la BDD (Table EtapeLvl)
-- A correspondre avec mminside/config/game_steps.ts

-- On suppose qu'il y a au moins un jeu créé (ID 1)
INSERT INTO `Jeu` (`id`, `nom`) VALUES (1, 'Escape Game MMI') ON DUPLICATE KEY UPDATE id=id;

-- Insertion des étapes (Mise à jour avec le narratif)
INSERT INTO `EtapeLvl` (`id`, `id_jeu`, `nom`, `num_lvl`, `num_step`) VALUES
(1, 1, '01_RebusSecretariat', 1, 1),
(2, 1, '02_Geoguesseur', 1, 2),
(3, 1, '03_TestsDeNolan_MMIExplorer', 1, 3),
(4, 1, '04_TestsDeNolan_Photo', 1, 3),
(5, 1, '05_DevinePoids', 1, 1),
(6, 1, '06_Hacking_JacquotsBots', 1, 3),
(7, 1, '07_PireDateLestideau', 1, 3),
(8, 1, 'FIN', 1, 1)
ON DUPLICATE KEY UPDATE nom=VALUES(nom);
