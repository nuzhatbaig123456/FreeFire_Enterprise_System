-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: freefire_enterprise
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `activity_logs`
--

DROP TABLE IF EXISTS `activity_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `activity_logs` (
  `log_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `branch_id` int DEFAULT NULL,
  `action` varchar(100) NOT NULL,
  `description` text,
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`),
  KEY `user_id` (`user_id`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `activity_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `activity_logs_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`branch_id`)
) ENGINE=InnoDB AUTO_INCREMENT=118 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity_logs`
--

LOCK TABLES `activity_logs` WRITE;
/*!40000 ALTER TABLE `activity_logs` DISABLE KEYS */;
INSERT INTO `activity_logs` VALUES (1,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 14:07:48'),(2,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 14:09:23'),(3,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-11 14:09:56'),(4,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 14:10:12'),(5,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-11 14:10:36'),(6,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 14:11:03'),(7,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 14:13:56'),(8,2,1,'LOGIN','User logged in successfully','::1','2026-12-11 14:21:15'),(9,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 14:21:33'),(10,1,NULL,'BACKUP_CREATED','Manual backup created: backup_manual_1797002038084.json','::1','2026-12-11 15:13:58'),(11,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:28:07'),(12,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:31:46'),(13,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:31:56'),(14,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:35:56'),(15,1,NULL,'BACKUP_CREATED','Manual backup created: backup_manual_1797003362521.json','::1','2026-12-11 15:36:02'),(16,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:39:09'),(17,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:44:56'),(18,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:45:45'),(19,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:47:31'),(20,1,NULL,'BACKUP_CREATED','Manual backup created: backup_manual_1797004120649.json','::1','2026-12-11 15:48:40'),(21,1,NULL,'BACKUP_RESTORED','Backup restored: backup_manual_1797004120649.json','::1','2026-12-11 15:48:43'),(22,2,1,'LOGIN','User logged in successfully','::1','2026-12-11 15:50:25'),(23,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:50:35'),(24,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-11 15:51:10'),(25,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-14 15:01:07'),(26,1,NULL,'LOGOUT','User logged out successfully','::1','2026-12-14 15:02:50'),(27,2,1,'LOGIN','User logged in successfully','::1','2026-12-14 15:02:55'),(28,2,1,'LOGOUT','User logged out successfully','::1','2026-12-14 15:03:30'),(29,3,1,'LOGIN','User logged in successfully','::1','2026-12-14 15:04:05'),(30,3,1,'LOGOUT','User logged out successfully','::1','2026-12-14 15:07:59'),(31,2,1,'LOGIN','User logged in successfully','::ffff:127.0.0.1','2026-12-14 15:08:10'),(32,2,1,'LOGOUT','User logged out successfully','::1','2026-12-14 15:09:16'),(33,2,1,'LOGIN','User logged in successfully','::1','2026-12-14 15:09:19'),(34,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-14 15:09:31'),(35,1,NULL,'LOGOUT','User logged out successfully','::1','2026-12-14 15:16:27'),(36,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-14 15:16:34'),(37,2,1,'LOGIN','User logged in successfully','::1','2026-12-14 15:16:40'),(38,2,1,'LOGOUT','User logged out successfully','::1','2026-12-14 15:19:37'),(39,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:19:43'),(40,NULL,NULL,'FAILED_LOGIN','Failed login attempt for email: ghgh@test.com','::1','2026-12-14 15:21:35'),(41,NULL,NULL,'FAILED_LOGIN','Failed login attempt for email: ghgh@test.com','::1','2026-12-14 15:21:37'),(42,2,1,'LOGIN','User logged in successfully','::1','2026-12-14 15:22:18'),(43,1,NULL,'LOGIN','User logged in successfully','::1','2026-12-14 15:22:31'),(44,2,1,'LOGIN','User logged in successfully','::1','2026-12-14 15:28:50'),(45,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:30'),(46,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:31'),(47,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:32'),(48,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:33'),(49,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:33'),(50,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:34'),(51,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:34'),(52,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:35'),(53,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:35'),(54,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:35'),(55,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:37'),(56,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:37'),(57,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:38'),(58,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:39'),(59,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:39'),(60,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:40'),(61,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:40'),(62,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:40'),(63,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:40'),(64,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:41'),(65,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:41'),(66,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:41'),(67,2,1,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:42'),(68,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:54'),(69,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:55'),(70,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:56'),(71,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:56'),(72,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:57'),(73,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:57'),(74,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:57'),(75,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:57'),(76,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:57'),(77,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:58'),(78,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:58'),(79,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:58'),(80,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:58'),(81,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:59'),(82,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:36:59'),(83,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:37:00'),(84,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:37:00'),(85,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:37:01'),(86,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:37:01'),(87,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:53'),(88,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:54'),(89,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:54'),(90,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:54'),(91,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:55'),(92,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:55'),(93,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:55'),(94,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:56'),(95,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:56'),(96,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:56'),(97,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:56'),(98,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:56'),(99,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:57'),(100,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:57'),(101,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:57'),(102,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:57'),(103,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:57'),(104,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:57'),(105,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:58'),(106,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:58'),(107,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:58'),(108,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:58'),(109,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:58'),(110,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:59'),(111,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 15:59:59'),(112,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 16:00:00'),(113,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 16:00:01'),(114,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 16:00:02'),(115,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 16:00:02'),(116,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 16:00:02'),(117,1,NULL,'FAILED_LOGIN','Incorrect password','::1','2026-12-14 16:00:03');
/*!40000 ALTER TABLE `activity_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `backups`
--

DROP TABLE IF EXISTS `backups`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `backups` (
  `backup_id` int NOT NULL AUTO_INCREMENT,
  `created_by` int DEFAULT NULL,
  `backup_file` varchar(255) NOT NULL,
  `backup_type` varchar(30) NOT NULL,
  `status` varchar(30) DEFAULT 'completed',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`backup_id`),
  KEY `created_by` (`created_by`),
  CONSTRAINT `backups_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `backups`
--

LOCK TABLES `backups` WRITE;
/*!40000 ALTER TABLE `backups` DISABLE KEYS */;
INSERT INTO `backups` VALUES (1,1,'backup_manual_1797002038084.json','manual','completed','2026-12-11 15:13:58'),(2,NULL,'backup_automatic_1797003120036.json','automatic','completed','2026-12-11 15:32:00'),(3,NULL,'backup_automatic_1797003180039.json','automatic','completed','2026-12-11 15:33:00'),(4,NULL,'backup_automatic_1797003240023.json','automatic','completed','2026-12-11 15:34:00'),(5,1,'backup_manual_1797003362521.json','manual','completed','2026-12-11 15:36:02'),(6,1,'backup_pre_restore_1797003939829.json','pre_restore','completed','2026-12-11 15:45:39'),(7,1,'backup_pre_restore_1797003951724.json','pre_restore','completed','2026-12-11 15:45:51'),(8,1,'backup_manual_1797004120649.json','manual','completed','2026-12-11 15:48:40'),(9,1,'backup_pre_restore_1797004123832.json','pre_restore','completed','2026-12-11 15:48:43');
/*!40000 ALTER TABLE `backups` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `branches`
--

DROP TABLE IF EXISTS `branches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `branches` (
  `branch_id` int NOT NULL AUTO_INCREMENT,
  `branch_name` varchar(100) NOT NULL,
  `branch_code` varchar(20) NOT NULL,
  `city` varchar(100) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`branch_id`),
  UNIQUE KEY `branch_code` (`branch_code`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `branches`
--

LOCK TABLES `branches` WRITE;
/*!40000 ALTER TABLE `branches` DISABLE KEYS */;
INSERT INTO `branches` VALUES (1,'Islamabad Gaming Arena','ISB01','Islamabad','Blue Area','active','2026-12-10 10:01:40'),(2,'Lahore Gaming Arena','LHR01','Lahore','Gulberg','active','2026-12-10 10:01:40'),(3,'Karachi Gaming Arena','KHI01','Karachi','Clifton','active','2026-12-10 10:01:40'),(4,'Peshawar Gaming Arena','PES01','Peshawar','Hayatabad','active','2026-12-10 11:04:47');
/*!40000 ALTER TABLE `branches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `matches`
--

DROP TABLE IF EXISTS `matches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `matches` (
  `match_id` int NOT NULL AUTO_INCREMENT,
  `branch_id` int NOT NULL,
  `tournament_id` int NOT NULL,
  `team1_id` int NOT NULL,
  `team2_id` int NOT NULL,
  `match_date` datetime NOT NULL,
  `team1_score` int DEFAULT '0',
  `team2_score` int DEFAULT '0',
  `winner_team_id` int DEFAULT NULL,
  `status` enum('scheduled','ongoing','completed') DEFAULT 'scheduled',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`match_id`),
  KEY `branch_id` (`branch_id`),
  KEY `tournament_id` (`tournament_id`),
  KEY `team1_id` (`team1_id`),
  KEY `team2_id` (`team2_id`),
  KEY `winner_team_id` (`winner_team_id`),
  CONSTRAINT `matches_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`branch_id`),
  CONSTRAINT `matches_ibfk_2` FOREIGN KEY (`tournament_id`) REFERENCES `tournaments` (`tournament_id`),
  CONSTRAINT `matches_ibfk_3` FOREIGN KEY (`team1_id`) REFERENCES `teams` (`team_id`),
  CONSTRAINT `matches_ibfk_4` FOREIGN KEY (`team2_id`) REFERENCES `teams` (`team_id`),
  CONSTRAINT `matches_ibfk_5` FOREIGN KEY (`winner_team_id`) REFERENCES `teams` (`team_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `matches`
--

LOCK TABLES `matches` WRITE;
/*!40000 ALTER TABLE `matches` DISABLE KEYS */;
INSERT INTO `matches` VALUES (1,1,1,2,1,'2026-12-16 13:56:00',0,0,NULL,'scheduled','2026-12-11 08:56:13');
/*!40000 ALTER TABLE `matches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `teams`
--

DROP TABLE IF EXISTS `teams`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `teams` (
  `team_id` int NOT NULL AUTO_INCREMENT,
  `branch_id` int NOT NULL,
  `tournament_id` int DEFAULT NULL,
  `team_name` varchar(100) NOT NULL,
  `captain_name` varchar(100) NOT NULL,
  `contact_email` varchar(150) DEFAULT NULL,
  `registration_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  PRIMARY KEY (`team_id`),
  KEY `branch_id` (`branch_id`),
  KEY `tournament_id` (`tournament_id`),
  CONSTRAINT `teams_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`branch_id`),
  CONSTRAINT `teams_ibfk_2` FOREIGN KEY (`tournament_id`) REFERENCES `tournaments` (`tournament_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teams`
--

LOCK TABLES `teams` WRITE;
/*!40000 ALTER TABLE `teams` DISABLE KEYS */;
INSERT INTO `teams` VALUES (1,1,1,'Shadow hunters','Abid Jameel','abid123@gmail.com','2026-12-11 08:50:13','pending'),(2,1,1,'night warriors','Nuzhat baig','nuzhat123@gmail.com','2026-12-11 08:54:55','pending'),(3,1,1,'fighters','shumail','shumail123@gmail.com','2026-12-11 08:55:27','pending');
/*!40000 ALTER TABLE `teams` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tournaments`
--

DROP TABLE IF EXISTS `tournaments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tournaments` (
  `tournament_id` int NOT NULL AUTO_INCREMENT,
  `branch_id` int NOT NULL,
  `tournament_name` varchar(150) NOT NULL,
  `game_name` varchar(100) DEFAULT 'Free Fire',
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `entry_fee` decimal(10,2) DEFAULT '0.00',
  `prize_pool` decimal(10,2) DEFAULT '0.00',
  `status` enum('upcoming','ongoing','completed','cancelled') DEFAULT 'upcoming',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`tournament_id`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `tournaments_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`branch_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tournaments`
--

LOCK TABLES `tournaments` WRITE;
/*!40000 ALTER TABLE `tournaments` DISABLE KEYS */;
INSERT INTO `tournaments` VALUES (1,1,'Free Fire Championship 2026','Free Fire','2026-12-14','2026-12-19',500.00,10000.00,'upcoming','2026-12-11 08:44:14'),(2,2,'Lahore Test Tournament','Free Fire','2026-12-21','2026-12-22',500.00,5000.00,'upcoming','2026-12-14 15:15:47'),(3,2,'Lahore Test Tournament','Free Fire','2026-12-21','2026-12-22',500.00,5000.00,'upcoming','2026-12-14 15:15:57');
/*!40000 ALTER TABLE `tournaments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `branch_id` int DEFAULT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('super_admin','branch_admin','user') NOT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`),
  KEY `branch_id` (`branch_id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`branch_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,NULL,'Super Admin','admin@freefire.com','$2b$10$Phj5UN9cDnnDyY2yvvSuJ.rfmjN/cpPK0AwBW3JOt3nJKuznJZqXe','super_admin','active','2026-12-10 10:45:07'),(2,1,'Nuzhat Baig','nuzhat123@gmail.com','$2b$10$kStIa64ZC5jv6d7oit/Xm.jIWPkRqcO5urEI42.hgdZiwFAw7sl5S','branch_admin','active','2026-12-10 11:12:28'),(3,1,'Abid Jameel','abid123@gmail.com','$2b$10$T6PlxuZEQK.Ykv4kIrwFl.xpTqBBOsRgYcV9uCmL69QorRO9Be9AS','user','active','2026-12-10 11:23:51'),(4,1,'shumail arshad','shumail123@gmail.com','$2b$10$6HP.wqcr/Y0aYMW0M3rhfOIN/ffEHiLdO7UrVMRQaDz0u23mVrx9u','user','active','2026-12-10 11:24:17'),(5,1,'meow','meow123@gmail.com','$2b$10$ANpbi1x/mNT.qknGgofAQeOT1Ph/1zrQTtV.e/aKQc3W3z/eJW7pq','user','active','2026-12-10 11:27:16');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-14 21:39:46
