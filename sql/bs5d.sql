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

INSERT INTO `Dialogue` (`id`, `id_jeu`, `step`, `txt`) VALUES
(1,	1,	1,	'Bienvenue dans le laboratoire. Trouvez la clé.'),
(2,	1,	2,	'Attention au laser !');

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
(13,	'Maxence',	13,	'XQMY',	NULL);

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

INSERT INTO `EquipeJoueurs` (`id_e`, `id_j`, `ordre`) VALUES
(3,	2,	1),
(10,	9,	1),
(11,	10,	1),
(12,	11,	1),
(12,	12,	2),
(13,	13,	1),
(13,	14,	2),
(13,	15,	3);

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

INSERT INTO `EtapeLvl` (`id`, `id_jeu`, `nom`, `num_lvl`, `num_step`) VALUES
(1,	1,	'Le Labo',	1,	3),
(2,	1,	'La Salle Serveur',	2,	5),
(3,	1,	'MMi Explorer',	1,	1);

DROP TABLE IF EXISTS `Jeu`;
CREATE TABLE `Jeu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

INSERT INTO `Jeu` (`id`, `nom`) VALUES
(1,	'Escape Game MMI');

DROP TABLE IF EXISTS `Joueur`;
CREATE TABLE `Joueur` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

INSERT INTO `Joueur` (`id`, `nom`) VALUES
(1,	'Neo'),
(2,	'debug'),
(3,	'Moi'),
(4,	'Max'),
(5,	'Max'),
(6,	'DebugPlayer'),
(7,	'DebugPlayer'),
(8,	'DebugPlayer'),
(9,	'FinalBot'),
(10,	'Max'),
(11,	'Max'),
(12,	'Ismail'),
(13,	'Maxence'),
(14,	'Ismail'),
(15,	'qefef');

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
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_team_progression` (`id_e`),
  KEY `fk_tp_lvl` (`id_lvl`),
  CONSTRAINT `fk_tp_equipe` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tp_lvl` FOREIGN KEY (`id_lvl`) REFERENCES `EtapeLvl` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

INSERT INTO `TeamProgression` (`id`, `id_e`, `id_lvl`) VALUES
(1,	6,	1),
(2,	11,	1),
(3,	12,	1),
(4,	13,	1);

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


-- 2026-01-13 10:39:17
