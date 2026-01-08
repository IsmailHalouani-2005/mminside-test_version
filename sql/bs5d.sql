-- 0. SÉLECTION DE LA BASE (La correction est ici)
CREATE DATABASE IF NOT EXISTS `bs5d`;
USE `bs5d`;

-- 1. On désactive les sécurités
SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";

-- 2. NETTOYAGE
DROP TABLE IF EXISTS `validate`;
DROP TABLE IF EXISTS `Progression`;
DROP TABLE IF EXISTS `Dialogue`;
DROP TABLE IF EXISTS `EtapeLvl`;
DROP TABLE IF EXISTS `EquipeJoueurs`;
DROP TABLE IF EXISTS `Equipe`;
DROP TABLE IF EXISTS `Joueur`;
DROP TABLE IF EXISTS `Jeu`;

-- 3. CRÉATION DES TABLES

CREATE TABLE `Jeu` (
                       `id` int(11) NOT NULL AUTO_INCREMENT,
                       `nom` varchar(255) NOT NULL,
                       PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `Joueur` (
                          `id` int(11) NOT NULL AUTO_INCREMENT,
                          `nom` varchar(255) NOT NULL,
                          PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `Equipe` (
                          `id` int(11) NOT NULL AUTO_INCREMENT,
                          `nom` varchar(255) NOT NULL,
                          `gamemaster` varchar(255) DEFAULT NULL,
                          PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `EquipeJoueurs` (
                                 `id_e` int(11) NOT NULL,
                                 `id_j` int(11) NOT NULL,
                                 `ordre` int(11) DEFAULT 0,
                                 PRIMARY KEY (`id_e`, `id_j`),
                                 KEY `idx_joueur` (`id_j`),
                                 CONSTRAINT `fk_ej_equipe` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`) ON DELETE CASCADE,
                                 CONSTRAINT `fk_ej_joueur` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `EtapeLvl` (
                            `id` int(11) NOT NULL AUTO_INCREMENT,
                            `id_jeu` int(11) NOT NULL,
                            `nom` varchar(255) DEFAULT NULL,
                            `nbr_lvl` int(11) DEFAULT 1,
                            `nbr_step` int(11) DEFAULT 1,
                            PRIMARY KEY (`id`),
                            KEY `idx_jeu_etape` (`id_jeu`),
                            CONSTRAINT `fk_etape_jeu` FOREIGN KEY (`id_jeu`) REFERENCES `Jeu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `Dialogue` (
                            `id` int(11) NOT NULL AUTO_INCREMENT,
                            `id_jeu` int(11) NOT NULL,
                            `step` int(11) NOT NULL,
                            `txt` text NOT NULL,
                            PRIMARY KEY (`id`),
                            KEY `idx_jeu_dialogue` (`id_jeu`),
                            CONSTRAINT `fk_dialogue_jeu` FOREIGN KEY (`id_jeu`) REFERENCES `Jeu` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `Progression` (
                               `id` int(11) NOT NULL AUTO_INCREMENT,
                               `id_e` int(11) NOT NULL,
                               `id_j` int(11) NOT NULL,
                               `id_lvl` int(11) NOT NULL,
                               PRIMARY KEY (`id`),
                               UNIQUE KEY `unique_progression` (`id_e`, `id_j`),
                               CONSTRAINT `fk_prog_equipe` FOREIGN KEY (`id_e`) REFERENCES `Equipe` (`id`) ON DELETE CASCADE,
                               CONSTRAINT `fk_prog_joueur` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`) ON DELETE CASCADE,
                               CONSTRAINT `fk_prog_lvl` FOREIGN KEY (`id_lvl`) REFERENCES `EtapeLvl` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `validate` (
                            `id` int(11) NOT NULL AUTO_INCREMENT,
                            `id_j` int(11) NOT NULL,
                            `id_etape` int(11) NOT NULL,
                            `score` int(11) DEFAULT 0,
                            `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
                            PRIMARY KEY (`id`),
                            CONSTRAINT `fk_val_joueur` FOREIGN KEY (`id_j`) REFERENCES `Joueur` (`id`) ON DELETE CASCADE,
                            CONSTRAINT `fk_val_etape` FOREIGN KEY (`id_etape`) REFERENCES `EtapeLvl` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. INSERTION DES DONNÉES

INSERT INTO `Jeu` (`id`, `nom`) VALUES (1, 'Escape Game MMI');

INSERT INTO `EtapeLvl` (`id`, `id_jeu`, `nom`, `nbr_lvl`, `nbr_step`) VALUES
                                                                          (1, 1, 'Le Labo', 1, 3),
                                                                          (2, 1, 'La Salle Serveur', 2, 5);

INSERT INTO `Dialogue` (`id_jeu`, `step`, `txt`) VALUES
                                                     (1, 1, 'Bienvenue dans le laboratoire. Trouvez la clé.'),
                                                     (1, 2, 'Attention au laser !');

INSERT INTO `Equipe` (`id`, `nom`, `gamemaster`) VALUES (1, 'Les Devs', 'Mr. Robot');
INSERT INTO `Joueur` (`id`, `nom`) VALUES (1, 'Neo');
INSERT INTO `EquipeJoueurs` (`id_e`, `id_j`, `ordre`) VALUES (1, 1, 1);

-- 5. On réactive les sécurités
SET FOREIGN_KEY_CHECKS = 1;