-- Adminer 4.8.1 MySQL 11.4.9-MariaDB-deb12 dump

SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';

SET NAMES utf8mb4;

DROP TABLE IF EXISTS `Dialogue`;
CREATE TABLE `Dialogue` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_jeu` int(11) NOT NULL,
  `step` int(11) NOT NULL,
  `txt` text NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_jeu_dialogue` (`id_jeu`),
  CONSTRAINT `fk_dialogue_jeu` FOREIGN KEY (`id_jeu`) REFERENCES `Jeu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

INSERT INTO `Equipe` (`id`, `nom`, `gamemaster`, `code`, `gameStart`) VALUES
(2,	'Dragon team',	1,	'',	NULL),
(3,	'debug',	2,	'XGUB',	NULL),
(4,	'Moi',	3,	'YX5J',	NULL),
(5,	'Max',	4,	'IOMU',	NULL),
(6,	'Max',	5,	'040F',	NULL),
(7,	'DebugPlayer',	6,	'VGDY',	NULL),
(8,	'DebugPlayer',	7,	'RDJ2',	NULL),
(9,	'DebugPlayer',	8,	'7419',	NULL),
(10,	'FinalBot',	9,	'S3Z6',	NULL),
(11,	'Max',	10,	'N92J',	NULL),
(12,	'Max',	11,	'9BUC',	NULL),
(13,	'Maxence',	13,	'XQMY',	NULL),
(14,	'Maxence',	16,	'5ILO',	NULL),
(15,	'iiii',	17,	'260D',	NULL),
(16,	'DebugPersist',	18,	'Y7AJ',	NULL),
(17,	'PersistFixed',	19,	'C7GH',	NULL),
(18,	'FinalTest',	20,	'UA93',	NULL),
(19,	'ojhukgy',	21,	'AY2H',	NULL),
(20,	'zddzdz',	22,	'G58B',	NULL),
(21,	'kjj',	23,	'MRKT',	NULL),
(22,	'ncbxfbx',	24,	'YBWH',	NULL),
(23,	'azerty',	25,	'NIUJ',	NULL),
(24,	'ddd',	26,	'W1YR',	NULL),
(25,	'alex',	27,	'KXUR',	NULL),
(26,	'TOMATE',	28,	'F1XP',	NULL),
(27,	'kjh',	29,	'RGI5',	NULL),
(28,	'aze',	31,	'XH2I',	NULL),
(29,	'aze',	32,	'0Q9S',	NULL),
(30,	'aze',	33,	'178G',	NULL),
(31,	'aze',	34,	'KER8',	NULL),
(32,	'FinalVerify',	35,	'VC0C',	NULL),
(33,	'ddd',	37,	'09QB',	NULL),
(34,	'aze',	42,	'GJE4',	NULL),
(35,	'alex',	43,	'R16X',	NULL),
(36,	'qsd',	45,	'0U7L',	NULL),
(37,	'Bzzb',	46,	'Z1XA',	NULL),
(38,	'momo',	47,	'5AK8',	NULL),
(39,	'isma',	48,	'XNF0',	NULL),
(40,	'az',	49,	'DCSV',	NULL),
(41,	'Te',	50,	'GOXE',	NULL),
(42,	'Nab',	52,	'Y5F4',	NULL),
(43,	'Alex',	53,	'PFUT',	NULL),
(44,	'Xx',	54,	'VZCN',	NULL),
(45,	'Mayssa la Queen',	55,	'6D93',	NULL),
(46,	'1223',	56,	'1TZU',	NULL),
(47,	'Cha',	58,	'6BI4',	NULL),
(48,	'Rico',	63,	'G2G4',	NULL),
(49,	'Oui',	64,	'0701',	NULL),
(50,	'lise',	65,	'VUA7',	NULL),
(51,	'Cha',	74,	'GB36',	NULL),
(52,	'Rico',	78,	'534M',	NULL),
(53,	'lise',	83,	'GW7E',	NULL),
(54,	'sf',	85,	'8J3G',	NULL),
(55,	'qsd',	86,	'OVIO',	NULL),
(56,	'sss',	87,	'3Z00',	NULL),
(57,	'ssss',	88,	'13JH',	NULL),
(58,	'sss',	89,	'0INJ',	NULL),
(59,	'dddd',	90,	'EH11',	NULL),
(60,	'dddd',	91,	'3Z99',	NULL),
(61,	'iuuyg',	92,	'3SOB',	NULL),
(62,	'xxx',	93,	'7YZB',	NULL),
(63,	'az',	94,	'A50H',	NULL),
(64,	'sd',	95,	'8X5Z',	NULL),
(65,	'sdsdsd',	96,	'XDOC',	NULL),
(66,	'az',	97,	'HPF3',	NULL),
(67,	'sdv',	98,	'K56F',	NULL),
(68,	'dddd',	99,	'WLA8',	NULL),
(69,	'mlkbbv',	100,	'AFKR',	NULL),
(70,	'MAAAAAAAAAAAAAAAAA',	102,	'13GS',	NULL),
(71,	'azszzz',	103,	'CLXR',	NULL),
(72,	'MAMAMAMAMMAMA',	104,	'9ABD',	NULL),
(73,	'azerty',	105,	'6XAB',	NULL),
(74,	'Isma',	106,	'IO25',	NULL),
(75,	'TestSesion',	107,	'UK8Z',	NULL),
(76,	'j\'aime BIEN ',	108,	'2YX2',	NULL),
(77,	'Groupe',	109,	'A5HR',	NULL),
(78,	'aze',	110,	'Y1D8',	NULL),
(79,	'r',	111,	'Z7ZN',	NULL),
(80,	'z',	112,	'UVVL',	NULL),
(81,	'zz',	113,	'ZMLY',	NULL),
(82,	'a',	114,	'3ATD',	NULL),
(83,	'x',	115,	'2ATH',	NULL),
(84,	'f',	116,	'LFJ4',	NULL),
(85,	'zaz',	117,	'2E3P',	NULL),
(86,	'f',	118,	'UDT6',	NULL),
(87,	'D',	119,	'GSLA',	NULL),
(88,	'Padaria',	120,	'XYK5',	NULL),
(89,	's',	121,	'AN47',	NULL),
(90,	'e',	122,	'EO6Z',	NULL),
(91,	'z',	123,	'IYFG',	NULL),
(92,	's',	124,	'F2H1',	NULL),
(93,	'Isma',	125,	'86X4',	NULL),
(94,	'Loool',	126,	'FPUZ',	NULL),
(95,	'ismaTEST',	127,	'5PKO',	NULL),
(96,	'128',	128,	'3NVV',	NULL),
(97,	'129',	129,	'XKQE',	NULL),
(98,	'130',	130,	'0CYG',	NULL);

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


DROP TABLE IF EXISTS `Jeu`;
CREATE TABLE `Jeu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


DROP TABLE IF EXISTS `Joueur`;
CREATE TABLE `Joueur` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- 2026-01-15 15:23:32
