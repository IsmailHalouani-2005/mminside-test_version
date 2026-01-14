-- Adminer 4.8.1 MySQL 11.4.9-MariaDB-deb12 dump

SET NAMES utf8;
SET time_zone = '+00:00';
SET FOREIGN_KEY_CHECKS = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';

SET NAMES utf8mb4;

-- --------------------------------------------------------
-- 1. Tables de base (sans dépendances)
-- --------------------------------------------------------

DROP TABLE IF EXISTS `Jeu`;
CREATE TABLE `Jeu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Jeu` (`id`, `nom`) VALUES
(1,	'Escape Game MMI');

DROP TABLE IF EXISTS `Joueur`;
CREATE TABLE `Joueur` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Joueur` (`id`, `nom`) VALUES
(1,	'Neo'), (2,	'debug'), (3,	'Moi'), (4,	'Max'), (5,	'Max'), (6,	'DebugPlayer'), (7,	'DebugPlayer'), (8,	'DebugPlayer'), (9,	'FinalBot'), (10,	'Max'), (11,	'Max'), (12,	'Ismail'), (13,	'Maxence'), (14,	'Ismail'), (15,	'qefef'), (16,	'Maxence'), (17,	'iiii'), (18,	'DebugPersist'), (19,	'PersistFixed'), (20,	'FinalTest'), (21,	'ojhukgy'), (22,	'zddzdz'), (23,	'kjj'), (24,	'ncbxfbx'), (25,	'azerty'), (26,	'ddd'), (27,	'alex'), (28,	'TOMATE'), (29,	'kjh'), (30,	'Alex'), (31,	'aze'), (32,	'aze'), (33,	'aze'), (34,	'aze'), (35,	'FinalVerify'), (36,	'Isma'), (37,	'ddd'), (38,	'Isma'), (39,	'sss'), (40,	''), (41,	'Meow :3'), (42,	'aze'), (43,	'alex'), (44,	'Tom'), (45,	'qsd'), (46,	'Bzzb'), (47,	'momo'), (48,	'isma'), (49,	'az'), (50,	'Te'), (51,	'Alex'), (52,	'Nab'), (53,	'Alex'), (54,	'Xx'), (55,	'Mayssa la Queen'), (56,	'1223'), (57,	'Cloé'), (58,	'Cha'), (59,	'La chinoise là'), (60,	'marinette'), (61,	'Alexis'), (62,	'Dede'), (63,	'Rico'), (64,	'Oui'), (65,	'lise'), (66,	'evan '), (67,	'Cec'), (68,	'Momo'), (69,	'Lucie'), (70,	'Mairo le légendaire, l\'aventurier sans son aventurière, la patte brisée, la patte brisée'), (71,	'Fortnite'), (72,	'Nathan'), (73,	'Rico'), (74,	'Cha'), (75,	'DwarfSpyrit'), (76,	'Dede'), (77,	'marinette'), (78,	'Rico'), (79,	'Alexis'), (80,	'Mairo le légendaire, l\'aventurier sans son aventurière, la patte brisée, la patte brisée'), (81,	'balou'), (82,	'Momo'), (83,	'lise'), (84,	'Cec '), (85,	'sf');

-- --------------------------------------------------------
-- 2. Tables de second niveau (dépendent de Jeu/Joueur)
-- --------------------------------------------------------

DROP TABLE IF EXISTS `Equipe`;
CREATE TABLE `Equipe` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  `gamemaster` int(11) DEFAULT NULL,
  `code` varchar(4) NOT NULL,
  `gameStart` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `gamemaster` (`gamemaster`),
  CONSTRAINT `Equipe_ibfk_1` FOREIGN KEY (`gamemaster`) REFERENCES `Joueur` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Equipe` (`id`, `nom`, `gamemaster`, `code`, `gameStart`) VALUES
(2,	'Dragon team',	1,	'0J04',	NULL), (3,	'debug',	2,	'XGUB',	NULL), (4,	'Moi',	3,	'YX5J',	NULL), (5,	'Max',	4,	'IOMU',	NULL), (6,	'Max',	5,	'040F',	NULL), (7,	'DebugPlayer',	6,	'VGDY',	NULL), (8,	'DebugPlayer',	7,	'RDJ2',	NULL), (9,	'DebugPlayer',	8,	'7419',	NULL), (10,	'FinalBot',	9,	'S3Z6',	NULL), (11,	'Max',	10,	'N92J',	NULL), (12,	'Max',	11,	'9BUC',	NULL), (13,	'Maxence',	13,	'XQMY',	NULL), (14,	'Maxence',	16,	'5ILO',	NULL), (15,	'iiii',	17,	'260D',	NULL), (16,	'DebugPersist',	18,	'Y7AJ',	NULL), (17,	'PersistFixed',	19,	'C7GH',	NULL), (18,	'FinalTest',	20,	'UA93',	NULL), (19,	'ojhukgy',	21,	'AY2H',	NULL), (20,	'zddzdz',	22,	'G58B',	NULL), (21,	'kjj',	23,	'MRKT',	NULL), (22,	'ncbxfbx',	24,	'YBWH',	NULL), (23,	'azerty',	25,	'NIUJ',	NULL), (24,	'ddd',	26,	'W1YR',	NULL), (25,	'alex',	27,	'KXUR',	NULL), (26,	'TOMATE',	28,	'F1XP',	NULL), (27,	'kjh',	29,	'RGI5',	NULL), (28,	'aze',	31,	'XH2I',	NULL), (29,	'aze',	32,	'0Q9S',	NULL), (30,	'aze',	33,	'178G',	NULL), (31,	'aze',	34,	'KER8',	NULL), (32,	'FinalVerify',	35,	'VC0C',	NULL), (33,	'ddd',	37,	'09QB',	NULL), (34,	'aze',	42,	'GJE4',	NULL), (35,	'alex',	43,	'R16X',	NULL), (36,	'qsd',	45,	'0U7L',	NULL), (37,	'Bzzb',	46,	'Z1XA',	NULL), (38,	'momo',	47,	'5AK8',	NULL), (39,	'isma',	48,	'XNF0',	NULL), (40,	'az',	49,	'DCSV',	NULL), (41,	'Te',	50,	'GOXE',	NULL), (42,	'Nab',	52,	'Y5F4',	NULL), (43,	'Alex',	53,	'PFUT',	NULL), (44,	'Xx',	54,	'VZCN',	NULL), (45,	'Mayssa la Queen',	55,	'6D93',	NULL), (46,	'1223',	56,	'1TZU',	NULL), (47,	'Cha',	58,	'6BI4',	NULL), (48,	'Rico',	63,	'G2G4',	NULL), (49,	'Oui',	64,	'0701',	NULL), (50,	'lise',	65,	'VUA7',	NULL), (51,	'Cha',	74,	'GB36',	NULL), (52,	'Rico',	78,	'534M',	NULL), (53,	'lise',	83,	'GW7E',	NULL), (54,	'sf',	85,	'8J3G',	NULL);

DROP TABLE IF EXISTS `Dialogue`;
CREATE TABLE `Dialogue` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_jeu` int(11) NOT NULL,
  `step` int(11) NOT NULL,
  `txt` text NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_jeu_dialogue` (`id_jeu`),
  CONSTRAINT `fk_dialogue_jeu` FOREIGN KEY (`id_jeu`) REFERENCES `Jeu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `Dialogue` (`id`, `id_jeu`, `step`, `txt`) VALUES
(1,	1,	1,	'Bienvenue dans le laboratoire. Trouvez la clé.'),
(2,	1,	2,	'Attention au laser !');

DROP TABLE IF EXISTS `EtapeLvl`;
CREATE TABLE `EtapeLvl` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_jeu` int(11) NOT NULL,
  `nom` varchar(255) DEFAULT NULL,
  `num_lvl` int(11) DEFAULT 1,
  `num_step` int(11) DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `idx_jeu_etape` (`id_jeu`),
  CONSTRAINT `EtapeLvl_ibfk_1` FOREIGN KEY (`id_jeu`) REFERENCES `Jeu` (`id`),
  CONSTRAINT `fk_etape_jeu` FOREIGN KEY (`id_jeu`) REFERENCES `Jeu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `EtapeLvl` (`id`, `id_jeu`, `nom`, `num_lvl`, `num_step`) VALUES
(1,	1,	'Le Labo',	1,	3), (2,	1,	'La Salle Serveur',	2,	5), (3,	1,	'MMi Explorer',	1,	1);

-- --------------------------------------------------------
-- 3. Tables de troisième niveau (dépendent des précédentes)
-- --------------------------------------------------------

DROP TABLE IF EXISTS `EquipeJoueurs`;
CREATE TABLE `EquipeJoueurs` (
  `id_e` int(11) NOT NULL,
  `id_j` int(11) NOT NULL,
  `ordre` int(11) NOT NULL,
  PRIMARY KEY (`id_e`,`id_j`),
  UNIQUE KEY `unique_team_order` (`id_e`,`ordre`),
  KEY `idx_joueur` (`id_j`),
  CONSTRAINT `EquipeJoueurs_ibfk_1` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`),
  CONSTRAINT `EquipeJoueurs_ibfk_2` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`),
  CONSTRAINT `fk_ej_equipe` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ej_joueur` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `EquipeJoueurs` (`id_e`, `id_j`, `ordre`) VALUES
(2,	40,	1), (3,	2,	1), (10,	9,	1), (11,	10,	1), (12,	11,	1), (12,	12,	2), (13,	13,	1), (13,	14,	2), (13,	15,	3), (14,	16,	1), (15,	17,	1), (16,	18,	1), (17,	19,	1), (18,	20,	1), (19,	21,	1), (20,	22,	1), (21,	23,	1), (22,	24,	1), (23,	25,	1), (24,	26,	1), (25,	27,	1), (26,	28,	1), (27,	29,	1), (27,	30,	2), (28,	31,	1), (29,	32,	1), (30,	33,	1), (31,	34,	1), (32,	35,	1), (32,	36,	2), (32,	41,	3), (33,	37,	1), (33,	38,	2), (33,	39,	3), (34,	42,	1), (35,	43,	1), (35,	44,	2), (36,	45,	1), (37,	46,	1), (38,	47,	1), (39,	48,	1), (40,	49,	1), (40,	51,	2), (41,	50,	1), (42,	52,	1), (43,	53,	1), (44,	54,	1), (45,	55,	1), (45,	57,	2), (45,	59,	3), (45,	75,	4), (46,	56,	1), (47,	58,	1), (47,	60,	2), (47,	61,	3), (47,	62,	4), (48,	63,	1), (48,	66,	2), (48,	68,	3), (48,	70,	4), (48,	73,	5), (49,	64,	1), (49,	69,	2), (49,	71,	3), (49,	72,	4), (50,	65,	1), (50,	67,	2), (51,	74,	1), (51,	76,	2), (51,	77,	3), (51,	79,	4), (52,	78,	1), (52,	80,	2), (52,	81,	3), (52,	82,	4), (53,	83,	1), (53,	84,	2), (54,	85,	1);

DROP TABLE IF EXISTS `Progression`;
CREATE TABLE `Progression` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_e` int(11) NOT NULL,
  `id_j` int(11) NOT NULL,
  `id_lvl` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_progression` (`id_e`,`id_j`),
  KEY `fk_prog_joueur` (`id_j`),
  KEY `fk_prog_lvl` (`id_lvl`),
  CONSTRAINT `fk_prog_equipe` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_prog_joueur` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_prog_lvl` FOREIGN KEY (`id_lvl`) REFERENCES `EtapeLvl` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `TeamProgression`;
CREATE TABLE `TeamProgression` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_e` int(11) NOT NULL,
  `id_lvl` int(11) NOT NULL,
  `current_step` varchar(255) DEFAULT '01_RebusSecretariat',
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_team_progression` (`id_e`),
  KEY `fk_tp_lvl` (`id_lvl`),
  CONSTRAINT `fk_tp_equipe` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tp_lvl` FOREIGN KEY (`id_lvl`) REFERENCES `EtapeLvl` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `TeamProgression` (`id`, `id_e`, `id_lvl`, `current_step`) VALUES
(1,	6,	1,	'01_RebusSecretariat'), (2,	11,	1,	'01_RebusSecretariat'), (3,	12,	1,	'01_RebusSecretariat'), (4,	13,	1,	'01_RebusSecretariat'), (5,	14,	1,	'01_RebusSecretariat'), (6,	15,	1,	'01_RebusSecretariat'), (7,	16,	1,	'01_RebusSecretariat'), (8,	17,	1,	'01_RebusSecretariat'), (9,	18,	1,	'FIN'), (10,	19,	1,	'01_RebusSecretariat'), (11,	20,	1,	'03_TestsDeNolan_Intro'), (12,	21,	1,	'02_Geoguesseur'), (13,	22,	1,	'FIN'), (14,	23,	1,	'03_TestsDeNolan_Poids'), (15,	24,	1,	'03_TestsDeNolan_Poids'), (16,	25,	1,	'06_DevinPoids'), (17,	26,	1,	'01_RebusSecretariat'), (18,	27,	1,	'FIN'), (19,	28,	1,	'FIN'), (20,	29,	1,	'FIN'), (21,	30,	1,	'02_Geoguesseur'), (22,	31,	1,	'FIN'), (23,	33,	1,	'FIN'), (24,	32,	1,	'FIN'), (25,	36,	1,	'FIN'), (26,	37,	1,	'06_DevinPoids'), (27,	38,	1,	'FIN'), (28,	39,	1,	'FIN'), (29,	40,	1,	'FIN'), (30,	41,	1,	'06_DevinPoids'), (31,	42,	1,	'FIN'), (32,	43,	1,	'FIN'), (33,	44,	1,	'04_Hacking_JacquotsBots'), (34,	47,	1,	'01_RebusSecretariat'), (35,	45,	1,	'FIN'), (36,	49,	1,	'FIN'), (37,	51,	1,	'FIN'), (38,	52,	1,	'FIN'), (39,	53,	1,	'FIN'), (40,	54,	1,	'01_RebusSecretariat');

DROP TABLE IF EXISTS `validate`;
CREATE TABLE `validate` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_j` int(11) NOT NULL,
  `id_lvl` int(11) NOT NULL,
  `step` int(11) NOT NULL,
  `score` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_val_joueur` (`id_j`),
  KEY `level` (`id_lvl`),
  CONSTRAINT `fk_val_joueur` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`) ON DELETE CASCADE,
  CONSTRAINT `validate_ibfk_1` FOREIGN KEY (`id_lvl`) REFERENCES `EtapeLvl` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
