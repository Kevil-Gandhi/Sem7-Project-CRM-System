mysqldump: [Warning] Using a password on the command line interface can be insecure.
-- MySQL dump 10.13  Distrib 8.4.7, for Linux (x86_64)
--
-- Host: localhost    Database: CrmSystem
-- ------------------------------------------------------
-- Server version	8.4.7-0ubuntu0.25.04.1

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
-- Current Database: `CrmSystem`
--

/*!40000 DROP DATABASE IF EXISTS `CrmSystem`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `CrmSystem` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `CrmSystem`;

--
-- Table structure for table `ActionPlans`
--

DROP TABLE IF EXISTS `ActionPlans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ActionPlans` (
  `ActionId` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ClientId` int NOT NULL,
  `AssignedToUserId` int NOT NULL,
  `DueDate` datetime(6) NOT NULL,
  `Priority` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CreatedByUserId` int NOT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`ActionId`),
  KEY `IX_ActionPlans_AssignedToUserId` (`AssignedToUserId`),
  KEY `IX_ActionPlans_ClientId` (`ClientId`),
  KEY `IX_ActionPlans_CreatedByUserId` (`CreatedByUserId`),
  CONSTRAINT `FK_ActionPlans_Clients_ClientId` FOREIGN KEY (`ClientId`) REFERENCES `Clients` (`ClientId`) ON DELETE CASCADE,
  CONSTRAINT `FK_ActionPlans_Users_AssignedToUserId` FOREIGN KEY (`AssignedToUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT,
  CONSTRAINT `FK_ActionPlans_Users_CreatedByUserId` FOREIGN KEY (`CreatedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ActionPlans`
--

LOCK TABLES `ActionPlans` WRITE;
/*!40000 ALTER TABLE `ActionPlans` DISABLE KEYS */;
INSERT INTO `ActionPlans` VALUES (1,'Cloud Infrastructure Setup','Set up AWS infrastructure for client migration',5,1,'2025-12-08 17:00:00.000000','High','In Progress',1,0,'2025-09-28 12:40:47.000000',NULL),(2,'Investment Portfolio Analysis','Analyze current portfolio and suggest improvements',6,1,'2025-12-01 12:00:00.000000','Medium','Pending',1,0,'2025-09-28 12:40:47.000000',NULL),(3,'Ad Campaign Optimization','Optimize Google Ads for better ROI',7,1,'2025-11-15 15:00:00.000000','Low','Completed',1,0,'2025-09-28 12:40:47.000000',NULL),(4,'Security Audit Report','Complete comprehensive security assessment',8,1,'2025-12-15 16:00:00.000000','High','On Hold',1,0,'2025-09-28 12:40:47.000000',NULL),(5,'Business License Renewal','Help Rajesh renew his business license and permits',9,1,'2025-12-10 00:00:00.000000','Medium','In Progress',1,0,'2025-09-28 12:54:01.000000','2025-10-14 16:36:05.689960'),(6,'Website Development','Create professional website for Priya Patel business',10,1,'2025-12-15 12:00:00.000000','Medium','Pending',1,0,'2025-09-28 12:54:01.000000',NULL),(7,'Investment Documentation','Prepare investment documents for Amit Singh',11,1,'2025-12-01 00:00:00.000000','High','In Progress',1,0,'2025-09-28 12:54:01.000000','2025-09-28 10:00:06.115072'),(8,'Tax Filing Preparation','Prepare annual tax filing for Sunita Gupta',12,1,'2025-12-20 16:00:00.000000','Medium','Pending',1,1,'2025-09-28 12:54:01.000000',NULL),(9,'dfghdfh','jhmghjk',13,8,'2025-10-01 00:00:00.000000','Medium','In Progress',1,1,'2025-09-28 08:58:59.174509',NULL),(10,'sdfh','cvnvb',12,1,'2025-09-24 00:00:00.000000','Medium','Pending',1,1,'2025-09-28 09:23:01.971253',NULL),(11,'sdfh','cvnvb',12,1,'2025-09-24 00:00:00.000000','Medium','Pending',1,1,'2025-09-28 09:23:04.388070',NULL),(12,'jhfg','fjfgjgh',13,2,'2025-10-08 00:00:00.000000','Low','Pending',1,1,'2025-09-28 09:39:37.598837',NULL),(13,'vxcb','sdgsddf',11,1,'2025-09-29 00:00:00.000000','Low','Pending',1,1,'2025-09-28 09:59:52.297863',NULL),(14,'vxcb','sdgsddf',8,1,'2025-09-29 00:00:00.000000','Medium','Pending',1,0,'2025-09-28 09:59:53.809166','2025-10-14 15:38:15.065802'),(15,'vxcb','sdgsddf',11,1,'2025-09-29 00:00:00.000000','Low','Pending',1,1,'2025-09-28 09:59:54.152820',NULL),(16,'vxcb','sdgsddf',11,1,'2025-09-29 00:00:00.000000','Low','Pending',1,1,'2025-09-28 09:59:54.353955',NULL),(17,'vxcb','sdgsddf',11,1,'2025-09-29 00:00:00.000000','Low','Pending',1,1,'2025-09-28 09:59:54.514577',NULL),(18,'xcg','xcvbxcb sdg df',8,5,'2025-10-03 00:00:00.000000','Low','Completed',1,0,'2025-09-28 10:00:47.805769','2025-09-28 10:07:36.092335'),(19,'changed','ad',8,15,'2025-10-10 00:00:00.000000','Medium','Completed',1,0,'2025-09-28 10:07:59.127222','2025-11-25 12:32:48.530215'),(20,'dasg','Desc',13,10,'2025-10-31 00:00:00.000000','Medium','Pending',1,1,'2025-10-14 15:37:49.651988',NULL),(21,'dasg','Desc',13,10,'2025-10-31 00:00:00.000000','Medium','Pending',1,1,'2025-10-14 15:37:50.671964',NULL),(22,'ryreuit','sdgdfg',14,13,'2025-10-30 00:00:00.000000','Medium','Pending',1,1,'2025-10-15 05:27:23.513296',NULL),(23,'ryreuit','sdgdfg',14,13,'2025-10-30 00:00:00.000000','Medium','Pending',1,1,'2025-10-15 05:27:27.892007',NULL),(24,'ryreuit','sdgdfg',14,13,'2025-10-30 00:00:00.000000','Medium','Pending',1,1,'2025-10-15 05:27:34.385101',NULL),(25,'jfgj','h',24,10,'2025-03-01 00:00:00.000000','Medium','In Progress',1,1,'2025-10-15 05:45:59.497584',NULL),(26,'Test','Note for test action plan',24,11,'2025-10-29 00:00:00.000000','Medium','Pending',1,1,'2025-10-20 10:09:17.144584',NULL),(27,'Test ','asdf',25,1,'2025-12-30 00:00:00.000000','Medium','Pending',1,1,'2025-11-24 17:21:34.513070',NULL),(28,'Test 1','dgvd 1',25,15,'2025-12-02 00:00:00.000000','Low','In Progress',1,1,'2025-11-24 17:22:32.224239','2025-11-24 17:23:09.852083'),(29,'rtu','tyityi',12,9,'2025-11-18 00:00:00.000000','Low','In Progress',1,1,'2025-11-25 12:06:54.876216',NULL),(30,'Test Action Plan','Test description',5,1,'2025-12-01 00:00:00.000000','Medium','Pending',1,1,'2025-11-25 12:09:41.991124',NULL),(31,'xcgdf','jhrtj',10,13,'2025-11-27 00:00:00.000000','Low','Pending',1,1,'2025-11-25 12:11:22.936903',NULL),(32,'xcgdf','jhrtj',10,13,'2025-11-27 00:00:00.000000','Low','Pending',1,1,'2025-11-25 12:11:29.677612',NULL),(33,'Test Action Plan Debug','Test description',5,1,'2025-12-01 00:00:00.000000','Medium','Pending',1,1,'2025-11-25 12:15:00.340527',NULL),(34,'Test Action Plan Fixed','Test description',5,1,'2025-12-01 00:00:00.000000','Medium','Pending',1,1,'2025-11-25 12:15:49.734255',NULL),(35,'Test Action Plan No Reminder','Test description',5,1,'2025-12-01 00:00:00.000000','Medium','Pending',1,1,'2025-11-25 12:16:10.080530',NULL),(36,'Test Action Plan Simple','Test description',5,1,'2025-12-01 00:00:00.000000','Medium','Pending',1,1,'2025-11-25 12:16:30.616347',NULL),(37,'Test Action Plan Restart','Test description',5,1,'2025-12-01 00:00:00.000000','Medium','Pending',1,1,'2025-11-25 12:16:54.250252',NULL),(38,'dfyh  y','guk uy',26,16,'2025-12-06 00:00:00.000000','Medium','In Progress',1,1,'2025-11-25 12:28:48.415067','2025-11-25 12:29:12.897435'),(39,'sdfgdg','sds',40,15,'2025-10-12 00:00:00.000000','Low','In Progress',1,1,'2025-11-27 10:04:03.506458','2025-11-27 10:04:15.099115'),(40,'Test  dfgf','ty fg dfgh dfg',70,13,'2025-12-17 00:00:00.000000','High','In Progress',1,1,'2025-11-27 13:39:36.170556','2025-11-27 13:39:59.082081'),(41,'Test final 2','Test  2',71,16,'2025-12-15 00:00:00.000000','Medium','In Progress',1,1,'2025-11-27 17:12:38.789232','2025-11-27 17:12:59.105718');
/*!40000 ALTER TABLE `ActionPlans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Cities`
--

DROP TABLE IF EXISTS `Cities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Cities` (
  `CityId` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) NOT NULL,
  `StateId` int NOT NULL,
  PRIMARY KEY (`CityId`),
  KEY `StateId` (`StateId`),
  CONSTRAINT `Cities_ibfk_1` FOREIGN KEY (`StateId`) REFERENCES `States` (`StateId`)
) ENGINE=InnoDB AUTO_INCREMENT=171 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Cities`
--

LOCK TABLES `Cities` WRITE;
/*!40000 ALTER TABLE `Cities` DISABLE KEYS */;
INSERT INTO `Cities` VALUES (1,'Ahmedabad',1),(2,'Surat',1),(3,'Vadodara',1),(4,'Rajkot',1),(5,'Gandhinagar',1),(6,'Mumbai',2),(7,'Pune',2),(8,'Nagpur',2),(9,'Nashik',2),(10,'Aurangabad',2),(11,'Mumbai',2),(12,'Pune',2),(13,'Nagpur',2),(14,'Nashik',2),(15,'Aurangabad',2),(16,'Solapur',2),(17,'Kolhapur',2),(18,'Sangli',2),(19,'Thane',2),(20,'Navi Mumbai',2),(21,'Bangalore',3),(22,'Mysore',3),(23,'Hubli',3),(24,'Mangalore',3),(25,'Belgaum',3),(26,'Gulbarga',3),(27,'Davangere',3),(28,'Bellary',3),(29,'Bijapur',3),(30,'Shimoga',3),(31,'Chennai',4),(32,'Coimbatore',4),(33,'Madurai',4),(34,'Tiruchirappalli',4),(35,'Salem',4),(36,'Tirunelveli',4),(37,'Erode',4),(38,'Vellore',4),(39,'Thoothukudi',4),(40,'Dindigul',4),(41,'New Delhi',5),(42,'Delhi',5),(43,'Gurgaon',5),(44,'Noida',5),(45,'Faridabad',5),(46,'Kolkata',6),(47,'Howrah',6),(48,'Durgapur',6),(49,'Asansol',6),(50,'Siliguri',6),(51,'Los Angeles',21),(52,'San Francisco',21),(53,'San Diego',21),(54,'San Jose',21),(55,'Sacramento',21),(56,'Oakland',21),(57,'Fresno',21),(58,'Long Beach',21),(59,'Santa Ana',21),(60,'Anaheim',21),(61,'Houston',22),(62,'Dallas',22),(63,'San Antonio',22),(64,'Austin',22),(65,'Fort Worth',22),(66,'El Paso',22),(67,'Arlington',22),(68,'Corpus Christi',22),(69,'Plano',22),(70,'Lubbock',22),(71,'New York City',24),(72,'Buffalo',24),(73,'Rochester',24),(74,'Yonkers',24),(75,'Syracuse',24),(76,'Albany',24),(77,'New Rochelle',24),(78,'Mount Vernon',24),(79,'Schenectady',24),(80,'Utica',24),(81,'London',36),(82,'Birmingham',36),(83,'Manchester',36),(84,'Liverpool',36),(85,'Leeds',36),(86,'Sheffield',36),(87,'Bristol',36),(88,'Newcastle',36),(89,'Nottingham',36),(90,'Leicester',36),(91,'Edinburgh',37),(92,'Glasgow',37),(93,'Aberdeen',37),(94,'Dundee',37),(95,'Stirling',37),(96,'Toronto',40),(97,'Ottawa',40),(98,'Hamilton',40),(99,'London',40),(100,'Windsor',40),(101,'Kitchener',40),(102,'Mississauga',40),(103,'Brampton',40),(104,'Markham',40),(105,'Vaughan',40),(106,'Sydney',46),(107,'Newcastle',46),(108,'Wollongong',46),(109,'Central Coast',46),(110,'Maitland',46),(111,'Melbourne',47),(112,'Geelong',47),(113,'Ballarat',47),(114,'Bendigo',47),(115,'Shepparton',47),(116,'Munich',51),(117,'Nuremberg',51),(118,'Augsburg',51),(119,'Würzburg',51),(120,'Regensburg',51),(121,'Dubai City',56),(122,'Deira',56),(123,'Bur Dubai',56),(124,'Jumeirah',56),(125,'Downtown Dubai',56),(126,'Abu Dhabi City',57),(127,'Al Ain',57),(128,'Ruwais',57),(129,'Madinat Zayed',57),(130,'Liwa',57),(131,'Jaipur',7),(132,'Jodhpur',7),(133,'Udaipur',7),(134,'Kota',7),(135,'Ajmer',7),(136,'Lucknow',8),(137,'Kanpur',8),(138,'Agra',8),(139,'Varanasi',8),(140,'Meerut',8),(141,'Allahabad',8),(142,'Bareilly',8),(143,'Aligarh',8),(144,'Moradabad',8),(145,'Ghaziabad',8),(146,'Chandigarh',12),(147,'Ludhiana',12),(148,'Amritsar',12),(149,'Jalandhar',12),(150,'Patiala',12),(151,'Faridabad',13),(152,'Gurgaon',13),(153,'Panipat',13),(154,'Ambala',13),(155,'Yamunanagar',13),(156,'Thiruvananthapuram',16),(157,'Kochi',16),(158,'Kozhikode',16),(159,'Thrissur',16),(160,'Kollam',16),(161,'Visakhapatnam',14),(162,'Vijayawada',14),(163,'Guntur',14),(164,'Nellore',14),(165,'Kurnool',14),(166,'Hyderabad',15),(167,'Warangal',15),(168,'Nizamabad',15),(169,'Karimnagar',15),(170,'Ramagundam',15);
/*!40000 ALTER TABLE `Cities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ClientTypes`
--

DROP TABLE IF EXISTS `ClientTypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ClientTypes` (
  `ClientTypeId` int NOT NULL AUTO_INCREMENT,
  `TypeName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`ClientTypeId`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ClientTypes`
--

LOCK TABLES `ClientTypes` WRITE;
/*!40000 ALTER TABLE `ClientTypes` DISABLE KEYS */;
INSERT INTO `ClientTypes` VALUES (1,'New','New client'),(2,'Existing','Existing client'),(3,'Associate','Associate client');
/*!40000 ALTER TABLE `ClientTypes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Clients`
--

DROP TABLE IF EXISTS `Clients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Clients` (
  `ClientId` int NOT NULL AUTO_INCREMENT,
  `FirstName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MiddleName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `LastName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Phone` varchar(20) NOT NULL,
  `AddressLine1` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `AddressLine2` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `City` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `State` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Country` varchar(100) DEFAULT NULL,
  `PostalCode` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `DateOfBirth` datetime(6) DEFAULT NULL,
  `Occupation` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ClientTypeId` int NOT NULL,
  `IsAssociate` tinyint(1) NOT NULL,
  `AssociateType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `AssociationTag` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ReferrerName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Relation` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `CreatedByUserId` int NOT NULL,
  `IsActive` tinyint(1) NOT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`ClientId`),
  KEY `IX_Clients_ClientTypeId` (`ClientTypeId`),
  KEY `IX_Clients_CreatedByUserId` (`CreatedByUserId`),
  CONSTRAINT `FK_Clients_ClientTypes_ClientTypeId` FOREIGN KEY (`ClientTypeId`) REFERENCES `ClientTypes` (`ClientTypeId`) ON DELETE CASCADE,
  CONSTRAINT `FK_Clients_Users_CreatedByUserId` FOREIGN KEY (`CreatedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=72 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Clients`
--

LOCK TABLES `Clients` WRITE;
/*!40000 ALTER TABLE `Clients` DISABLE KEYS */;
INSERT INTO `Clients` VALUES (2,'Robert',NULL,'Garcia','robert.garcia@gmail.com','555-0202','789 Sunset Blvd',NULL,'Los Angeles','CA',NULL,'90028',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-09-28 12:40:14.000000',NULL),(3,'Test',NULL,'Update','test@example.com','N/A',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-09-28 12:40:14.000000','2025-11-27 09:27:00.416778'),(4,'Updated',NULL,'User','updated@example.com','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-09-28 12:40:14.000000','2025-11-27 12:42:05.225315'),(5,'Amazon',NULL,'Web Services','aws@amazon.com','555-0201','410 Terry Ave N',NULL,'Seattle','WA',NULL,'98109',NULL,NULL,2,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:40:24.000000',NULL),(6,'Robert',NULL,'Garcia','robert.garcia@email.com','555-0202','789 Sunset Blvd',NULL,'Los Angeles','CA',NULL,'90028',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:40:24.000000',NULL),(7,'Google',NULL,'Enterprise','enterprise@google.com','555-0203','1600 Amphitheatre Pkwy',NULL,'Mountain View','CA',NULL,'94043',NULL,NULL,2,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:40:24.000000',NULL),(8,'Health Dept',NULL,'IT Division','it@health.gov','555-0204','200 Independence Ave SW',NULL,'Washington','DC',NULL,'20201',NULL,NULL,3,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:40:24.000000',NULL),(9,'Rajesh',NULL,'Sharma','rajesh.sharma@gmail.com','+91-9876543210','123 MG Road',NULL,'Mumbai','Maharashtra',NULL,'400001',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:53:42.000000',NULL),(10,'Priya',NULL,'Patel','priya.patel@yahoo.com','+91-9876543211','456 Brigade Road',NULL,'Bangalore','Karnataka',NULL,'560001',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:53:42.000000',NULL),(11,'Amit',NULL,'Singh','amit.singh@hotmail.com','+91-9876543212','789 Connaught Place',NULL,'New Delhi','Delhi',NULL,'110001',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:53:42.000000',NULL),(12,'Sunita',NULL,'Gupta','sunita.gupta@gmail.com','+91-9876543213','321 Park Street',NULL,'Kolkata','West Bengal',NULL,'700001',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 12:53:42.000000',NULL),(13,'Kevil','Manishkumar','Gandhi','kevil@gmail.com','9988563204','Manibaug Soc.,','26,','Surat','Gujarat',NULL,'395004',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 08:29:40.260804',NULL),(14,'Summet','Nagendrabhai','Patel','summet@gmail.com','9985632014','Manibaug Soc.,','26,','Surat','Gujarat',NULL,'395004',NULL,NULL,2,0,NULL,NULL,NULL,NULL,1,1,0,'2025-09-28 08:49:33.280995',NULL),(15,'Test','Test','Test','test@email.com','9999999999','Address ','123','Surat','Gujarat',NULL,'395003',NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-10-14 14:44:07.640345',NULL),(20,'segt','et','etet','kartik@gmail.com','N/A','','','Rajkot','Gujarat','India','451201',NULL,'',2,0,'',NULL,NULL,NULL,1,1,1,'2025-10-14 15:59:35.787636',NULL),(21,'Test',NULL,'Client','test.client@example.com','555-TEST',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-10-14 17:08:15.547777',NULL),(22,'Updated',NULL,'Client','updated.client@example.com','555-UPDATED',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-10-14 17:08:20.612936','2025-10-14 17:08:26.331374'),(23,'fh','gjfgj','fjgfgj','agsd@gmal.com','7485964152','','','Surat','Gujarat','India','7485620',NULL,'',1,0,'',NULL,NULL,NULL,1,1,1,'2025-10-15 03:32:10.428139',NULL),(24,'sdgsdg','','Gandhi','sfs@gmail.com','8596526341','Manibaug Soc.,','26,','Vadodara','Gujarat','India','395004',NULL,'',1,0,'',NULL,NULL,NULL,1,1,1,'2025-10-15 05:28:15.963625',NULL),(25,'Test 1','Client 1','24/11 1','test1231@gmail.com','96853276101','51,sdgsdfgh sd g 1','dsgd ddfh 1','Surat','Gujarat','India','395001',NULL,'',2,0,'',NULL,NULL,NULL,1,1,1,'2025-11-24 16:35:14.713758','2025-11-24 17:04:13.196972'),(26,'rth','dfh','dfh','summet@gmail.com','9988563204','dfh','dfh','Dindigul','Tamil Nadu','India','545465',NULL,'',1,1,'',NULL,NULL,NULL,1,1,1,'2025-11-25 12:13:17.142797',NULL),(27,'Test',NULL,'Birthday Client','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,'1990-11-25 00:00:00.000000',NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-25 20:26:24.000000','2025-11-27 09:40:50.300711'),(28,'Test',NULL,'Client','','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-11-25 15:07:52.447295',NULL),(29,'Test2',NULL,'Client2','test@example.com','N/A',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-25 15:07:57.462774','2025-11-27 09:40:31.723390'),(30,'Final',NULL,'Test','','9999999999',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-11-25 17:35:11.029379',NULL),(31,'Test',NULL,'Employee Client','test@employee.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-11-27 07:27:56.144974',NULL),(32,'Test',NULL,'Manager Client','test.manager@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:20:54.311360','2025-11-27 09:35:03.585362'),(33,'Test',NULL,'Neha Client','test.neha@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:26:48.489722','2025-11-27 09:32:46.577902'),(34,'Admin Created',NULL,'New Client','admin.new@example.com','8888888888',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:41:18.912232','2025-11-27 09:41:18.956283'),(35,'Admin Test',NULL,'Restored Client','admin.restored@test.com','1111111111',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:43:29.747225','2025-11-27 09:43:29.816382'),(36,'API Test',NULL,'Client','apitest@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:49:56.015582','2025-11-27 10:23:28.722264'),(37,'Updated Frontend',NULL,'Test Client','updated.frontend@example.com','1111111111',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:53:29.591531','2025-11-27 09:53:29.656179'),(38,'Manager Test 3','343','Client 34','manager.test@212.com','345346346','','','Jaipur','Rajasthan','India','',NULL,'Homemaker',1,0,'','','','',1,1,1,'2025-11-27 09:53:29.696827','2025-11-27 10:25:42.697858'),(39,'Admin Updated',NULL,'Test','admin.updated@test.com','2222222222',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:57:09.418794','2025-11-27 09:57:09.478664'),(40,'Manager Updated',NULL,'Test','manager.updated@test.com','4444444444',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 09:57:09.520128','2025-11-27 10:23:30.551064'),(41,'Kevilsf w','sfs w','fssf w','sfsfw@gmail.com','1111111111','Manibaug Soc.,','26,','Gurgaon','Haryana','India','395004',NULL,'Student',1,0,'','','','',1,1,1,'2025-11-27 09:59:57.324423','2025-11-27 10:00:58.677013'),(42,'Frontend Updated',NULL,'Test','frontend.updated@test.com','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 10:20:52.366031','2025-11-27 10:20:52.450306'),(43,'Final Updated',NULL,'Test','final.updated@test.com','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 10:23:10.489399','2025-11-27 10:23:10.573351'),(44,'Admin Updated',NULL,'CRUD Test','admin.updated@test.com','2222222222',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 10:24:07.975050','2025-11-27 10:24:08.028917'),(45,'Frontend',NULL,'Test','frontend.test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-11-27 10:26:28.555348',NULL),(46,'Frontend','','Form Test','frontend.form@test.com','1234567890','','','','','','',NULL,'',1,0,'','','','',1,1,0,'2025-11-27 10:28:01.170226',NULL),(47,'Min',NULL,'Test','min@test.com','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-11-27 10:28:01.187354',NULL),(48,'API',NULL,'Test','api@test.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,0,'2025-11-27 10:28:40.175969',NULL),(49,'Frontend Updated',NULL,'Final Test','frontend.updated@test.com','8888888888',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 10:29:06.280750','2025-11-27 10:29:06.356565'),(50,'tert','ertdd','tre','ewr3@test.com','234324234','','','Tirunelveli','Tamil Nadu','India','',NULL,'',1,0,'','','','',1,1,1,'2025-11-27 10:37:28.748581','2025-11-29 06:25:47.585829'),(51,'Test','','User','test@example.com','1234567890','','','','','','',NULL,'',1,0,'','','','',1,1,1,'2025-11-27 10:46:39.476546','2025-11-27 11:11:20.871758'),(52,'TestUser','','Sample','testuser@example.com','9876543210','','','','','','',NULL,'',1,0,'','','','',1,1,1,'2025-11-27 10:57:00.642719','2025-11-27 11:11:15.975488'),(53,'John','Michael','Doe','john.doe@example.com','9876543210','123 Main Street','Suite 100','Mumbai','Maharashtra','India','12345',NULL,'Business Owner',1,1,'Business Partner','Partner','','Business',1,1,1,'2025-11-27 11:06:19.763365','2025-11-27 11:36:17.938406'),(54,'Fixedfs sf','fs sf','Clientfs fs','fixed.client@example.com','5555555555','','','','','','',NULL,'',1,0,'','','','',1,1,1,'2025-11-27 11:29:12.766660','2025-11-28 04:06:22.118374'),(55,'we5wy','eryery','eryyer','eryy.ty@example.com','9876543210','','','Gurgaon','Haryana','India','',NULL,'Homemaker',1,0,'','','','',1,1,1,'2025-11-27 11:31:12.339823','2025-11-27 12:16:36.904297'),(56,'Updated',NULL,'User','updated@example.com','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 12:13:10.670707','2025-11-27 12:13:10.792795'),(57,'123','123','123','123@gmail.com','123',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Consultant',1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 12:18:06.038928','2025-11-27 12:56:15.204515'),(58,'Test',NULL,'User','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 12:18:36.293537','2025-11-27 12:24:09.583837'),(59,'Test',NULL,'User','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 12:30:01.744182','2025-11-27 12:43:35.686173'),(60,'Test',NULL,'User','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 12:42:05.167986','2025-11-27 12:43:39.106843'),(61,'dfh',NULL,'fdh','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 12:50:54.986567','2025-11-27 13:10:12.591515'),(62,'Test',NULL,'User','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:01:43.711934','2025-11-27 13:09:33.065108'),(63,'UpdatedAPI',NULL,'User','updatedapi@example.com','9876543210',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:05:50.358611','2025-11-27 13:05:50.501604'),(64,'Test',NULL,'User','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:07:32.211167','2025-11-27 13:09:36.748863'),(65,'Kevil df',NULL,'Gandhi fg','kevil@gmail.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:09:06.423983','2025-11-27 13:09:27.956973'),(66,'Test',NULL,'User','test@example.com','1234567890',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:10:21.127681','2025-11-28 04:06:16.483564'),(67,'testk s',NULL,'testk s','sfsdfhf@gmail.com','77778',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:11:13.920951','2025-11-28 04:06:15.523420'),(68,'test s2',NULL,'test s 2','tests2@gmail.com','4567894522',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,2,0,NULL,NULL,NULL,NULL,1,1,1,'2025-11-27 13:20:58.338417','2025-11-27 13:26:33.805403'),(69,'test 12','test 12','test 12','test12@gmail.com','1234567822','12','12 2','Kurnool','Andhra Pradesh','India','112322',NULL,'Student',2,0,'','','','',1,1,1,'2025-11-27 13:27:35.987625','2025-11-28 04:06:14.676996'),(70,'Kevil 1234','34','Gandhi 1234','kevil1234@gmail.com','7485961234','Manibaug Soc.,2','26,2','Vadodara','Gujarat','India','21052',NULL,'Business Owner',3,1,'Friend','2','Kevil 2','2',1,1,1,'2025-11-27 13:31:54.444351','2025-11-28 04:06:13.648106'),(71,'Test final 2','Test Final 2','Test final 2','testfinal2@gmail.com','7418527422','test final 2','test final 2','Gandhinagar','Gujarat','India','124522',NULL,'Retired',1,0,'','','','',1,1,1,'2025-11-27 17:08:40.226658','2025-11-28 04:06:11.113658');
/*!40000 ALTER TABLE `Clients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Countries`
--

DROP TABLE IF EXISTS `Countries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Countries` (
  `CountryId` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) NOT NULL,
  `Code` varchar(10) NOT NULL,
  PRIMARY KEY (`CountryId`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Countries`
--

LOCK TABLES `Countries` WRITE;
/*!40000 ALTER TABLE `Countries` DISABLE KEYS */;
INSERT INTO `Countries` VALUES (1,'India','IN'),(2,'United States','US'),(3,'United Kingdom','UK'),(4,'Canada','CA'),(5,'Australia','AU'),(6,'Germany','DE'),(7,'France','FR'),(8,'Japan','JP'),(9,'China','CN'),(10,'Brazil','BR'),(11,'Mexico','MX'),(12,'Italy','IT'),(13,'Spain','ES'),(14,'Netherlands','NL'),(15,'Singapore','SG'),(16,'United Arab Emirates','AE'),(17,'South Africa','ZA'),(18,'Russia','RU'),(19,'South Korea','KR'),(20,'Thailand','TH');
/*!40000 ALTER TABLE `Countries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Departments`
--

DROP TABLE IF EXISTS `Departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Departments` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ManagerId` int DEFAULT NULL,
  `Status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) NOT NULL,
  PRIMARY KEY (`Id`),
  KEY `IX_Departments_ManagerId` (`ManagerId`),
  CONSTRAINT `FK_Departments_Employees_ManagerId` FOREIGN KEY (`ManagerId`) REFERENCES `Employees` (`Id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Departments`
--

LOCK TABLES `Departments` WRITE;
/*!40000 ALTER TABLE `Departments` DISABLE KEYS */;
INSERT INTO `Departments` VALUES (1,'Sales','Sales Department | Manager: Marcus Johnson (ID: 3)',NULL,'Active','2025-09-28 07:00:27.286882','2025-11-29 06:43:57.749978'),(2,'Marketing','Marketing Department',NULL,'Active','2025-09-28 07:00:27.286884','2025-09-28 07:00:27.286884'),(3,'IT','Information Technology',NULL,'Active','2025-09-28 07:00:27.286884','2025-11-25 04:29:17.609950'),(4,'HR','Human Resources',NULL,'Active','2025-09-28 07:00:27.286885','2025-11-29 06:43:46.234696'),(5,'Finance','Finance Department',NULL,'Active','2025-09-28 07:00:27.286885','2025-09-28 07:00:27.286885'),(6,'Research & Development','Innovation and product development department | Manager: Sarah Clark (ID: 9)',NULL,'Active','2025-09-28 12:41:48.000000','2025-11-25 04:28:53.684510'),(7,'Customer Support','Client service and technical support team | Manager: Daniel White (ID: 6)',NULL,'Active','2025-09-28 12:41:48.000000','2025-10-15 07:41:48.924548'),(8,'Legal & Compliance','Legal affairs and regulatory compliance',NULL,'Active','2025-09-28 12:41:48.000000','2025-09-28 12:41:48.000000'),(9,'Business Development','Strategic partnerships and growth initiatives',NULL,'Active','2025-09-28 12:41:48.000000','2025-09-28 12:41:48.000000'),(13,'Test Dept','da sdg sdg d',NULL,'Active','2025-10-12 06:55:18.166092','2025-10-12 06:55:18.166169'),(14,'few','ewtwet',NULL,'Active','2025-10-14 16:30:35.779009','2025-10-14 16:33:43.822076'),(16,'Test final 2','asdgfs afgd 2',NULL,'Active','2025-11-27 17:15:49.817229','2025-11-27 17:15:49.823028');
/*!40000 ALTER TABLE `Departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Employees`
--

DROP TABLE IF EXISTS `Employees`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Employees` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `FirstName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `LastName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Address` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `DateOfBirth` datetime(6) NOT NULL,
  `HireDate` datetime(6) NOT NULL,
  `Position` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `DepartmentId` int NOT NULL,
  `ManagerId` int DEFAULT NULL,
  `Salary` decimal(65,30) NOT NULL,
  `Status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) NOT NULL,
  PRIMARY KEY (`Id`),
  KEY `IX_Employees_DepartmentId` (`DepartmentId`),
  KEY `IX_Employees_ManagerId` (`ManagerId`),
  CONSTRAINT `FK_Employees_Departments_DepartmentId` FOREIGN KEY (`DepartmentId`) REFERENCES `Departments` (`Id`) ON DELETE RESTRICT,
  CONSTRAINT `FK_Employees_Employees_ManagerId` FOREIGN KEY (`ManagerId`) REFERENCES `Employees` (`Id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Employees`
--

LOCK TABLES `Employees` WRITE;
/*!40000 ALTER TABLE `Employees` DISABLE KEYS */;
INSERT INTO `Employees` VALUES (1,'Kevin','Anderson','kevin.anderson@company.com','555-3001','555 Innovation Dr, Austin, TX','1986-01-20 00:00:00.000000','2023-08-15 00:00:00.000000','DevOps Engineer',3,NULL,88000.000000000000000000000000000000,'Inactive','2025-09-28 12:41:00.000000','2025-10-14 17:04:40.593055'),(2,'Rachel TEST FRONTEND','Kim','rachel.kim@company.com','555-3002','123 Main St','0001-01-01 00:00:00.000000','2024-03-01 00:00:00.000000','Senior Accountant',5,NULL,75000.000000000000000000000000000000,'Active','2025-11-28 05:01:24.955216','2025-11-28 05:01:24.955389'),(3,'Marcus','Johnson','marcus.johnson@company.com','555-3003','777 Sales Plaza, Dallas, TX','1989-09-25 00:00:00.000000','2022-12-01 00:00:00.000000','Account Executive',1,NULL,71000.000000000000000000000000000000,'Active','2025-09-28 12:41:00.000000','2025-09-28 12:41:00.000000'),(4,'Sophie','Turner','sophie.turner@company.com','555-3004','888 HR Center, Atlanta, GA','1994-04-12 00:00:00.000000','2024-07-10 00:00:00.000000','Talent Acquisition Specialist',4,NULL,62000.000000000000000000000000000000,'Active','2025-09-28 12:41:00.000000','2025-09-28 12:41:00.000000'),(5,'Jennifer','Lee','jennifer.lee@company.com','555-4001','123 Research Blvd, San Jose, CA','1990-03-15 00:00:00.000000','2024-01-15 00:00:00.000000','Research Scientist',6,NULL,95000.000000000000000000000000000000,'Active','2025-09-28 12:46:39.000000','2025-09-28 12:46:39.000000'),(6,'Daniel','White','daniel.white@company.com','555-4002','456 Support Ave, Phoenix, AZ','1988-07-20 00:00:00.000000','2023-05-10 00:00:00.000000','Senior Support Engineer',7,NULL,76000.000000000000000000000000000000,'Active','2025-09-28 12:46:39.000000','2025-09-28 12:46:39.000000'),(7,'Amanda','Taylor','amanda.taylor@company.com','555-4003','789 Legal St, Washington, DC','1985-11-08 00:00:00.000000','2022-09-01 00:00:00.000000','Legal Counsel',8,NULL,110000.000000000000000000000000000000,'Active','2025-09-28 12:46:39.000000','2025-09-28 12:46:39.000000'),(8,'Ryan','Miller','ryan.miller@company.com','555-4004','321 Business Dr, Chicago, IL','1992-01-25 00:00:00.000000','2024-06-01 00:00:00.000000','Business Development Manager',9,NULL,82000.000000000000000000000000000000,'Active','2025-09-28 12:46:39.000000','2025-09-28 12:46:39.000000'),(9,'Sarah','Clark','sarah.clark@company.com','555-4005','654 Innovation Way, Austin, TX','1987-09-12 00:00:00.000000','2023-11-20 00:00:00.000000','Product Manager',6,NULL,88000.000000000000000000000000000000,'Active','2025-09-28 12:46:39.000000','2025-09-28 12:46:39.000000'),(10,'Thomas','Harris','thomas.harris@company.com','555-4006','987 Help Desk Ln, Denver, CO','1991-04-30 00:00:00.000000','2024-02-15 00:00:00.000000','Technical Support Specialist',7,NULL,58000.000000000000000000000000000000,'Active','2025-09-28 12:46:39.000000','2025-09-28 12:46:39.000000'),(11,'Arjun','Mehta','arjun.mehta@company.com','+91-9876501001','101 Linking Road, Mumbai','1990-05-15 00:00:00.000000','2024-01-15 00:00:00.000000','Senior Sales Executive',1,NULL,65000.000000000000000000000000000000,'Active','2025-09-28 12:54:10.000000','2025-09-28 12:54:10.000000'),(12,'Kavya','Reddy','kavya.reddy@company.com','+91-9876501002','202 Koramangala, Bangalore','1992-08-20 00:00:00.000000','2024-03-01 00:00:00.000000','Marketing Manager',2,NULL,75000.000000000000000000000000000000,'Active','2025-09-28 12:54:10.000000','2025-09-28 12:54:10.000000'),(13,'Rohit','Agarwal','rohit.agarwal@company.com','+91-9876501003','303 Cyber City, Gurgaon','1988-12-10 00:00:00.000000','2023-06-15 00:00:00.000000','Software Developer',3,NULL,80000.000000000000000000000000000000,'Active','2025-09-28 12:54:10.000000','2025-09-28 12:54:10.000000'),(14,'Neha','Joshi','neha.joshi@company.com','+91-9876501004','404 Salt Lake, Kolkata','1991-03-25 00:00:00.000000','2024-02-10 00:00:00.000000','HR Executive',4,NULL,55000.000000000000000000000000000000,'Active','2025-09-28 12:54:10.000000','2025-09-28 12:54:10.000000'),(20,'tyret','eter','ert@gmail.com','7845129865','srsrest','2000-10-10 00:00:00.000000','2020-10-10 00:00:00.000000','Executive',14,NULL,65000.000000000000000000000000000000,'Inactive','2025-10-14 16:31:20.205680','2025-10-14 17:05:56.442575'),(21,'se','erwter','kevilgandhi10@gmail.com','8965321452','Manibaug Soc.,\n26,','2005-10-06 00:00:00.000000','2025-12-05 00:00:00.000000','Senior Software Developer',3,NULL,5000.000000000000000000000000000000,'Inactive','2025-10-14 16:56:50.410511','2025-10-14 17:05:44.953185'),(22,'Updated','Employee','updated.employee@company.com','555-UPD','Updated Address','1990-01-01 00:00:00.000000','2025-10-14 00:00:00.000000','Updated Position',1,NULL,55000.000000000000000000000000000000,'Inactive','2025-10-14 17:08:49.184500','2025-10-14 17:08:53.119523'),(23,'Test','Test','kevilgandhi10@gmail.com','9985632014','Test Address.....','2000-10-05 00:00:00.000000','2023-01-01 00:00:00.000000','Senior Software Developer',3,NULL,45000.000000000000000000000000000000,'Active','2025-11-25 04:27:26.631311','2025-11-25 04:27:26.631365'),(24,'Test final','Test final','testfinal@gmail.com','1245124512','Test final','2015-10-10 00:00:00.000000','2020-06-15 00:00:00.000000','Content Marketing Manager',2,NULL,15000.000000000000000000000000000000,'Active','2025-11-27 17:14:12.032927','2025-11-27 17:14:12.033030'),(25,'Kevil','TestEmployee','kevilgandhi10@gmail.com','9876543210','','0001-01-01 00:00:00.000000','2024-01-01 00:00:00.000000','Tester',1,NULL,50000.000000000000000000000000000000,'Active','2025-11-28 10:14:06.132792','2025-11-28 10:14:06.132876');
/*!40000 ALTER TABLE `Employees` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `FileUploads`
--

DROP TABLE IF EXISTS `FileUploads`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `FileUploads` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `FileName` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `OriginalFileName` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ContentType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `FileSize` bigint NOT NULL,
  `FilePath` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `FileCategory` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ClientId` int DEFAULT NULL,
  `MeetingId` int DEFAULT NULL,
  `UploadedByUserId` int NOT NULL,
  `Description` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `UploadedAt` datetime(6) NOT NULL,
  `IsActive` tinyint(1) NOT NULL,
  PRIMARY KEY (`Id`),
  KEY `IX_FileUploads_ClientId` (`ClientId`),
  KEY `IX_FileUploads_MeetingId` (`MeetingId`),
  KEY `IX_FileUploads_UploadedByUserId` (`UploadedByUserId`),
  CONSTRAINT `FK_FileUploads_Clients_ClientId` FOREIGN KEY (`ClientId`) REFERENCES `Clients` (`ClientId`) ON DELETE RESTRICT,
  CONSTRAINT `FK_FileUploads_Meetings_MeetingId` FOREIGN KEY (`MeetingId`) REFERENCES `Meetings` (`MeetingId`) ON DELETE RESTRICT,
  CONSTRAINT `FK_FileUploads_Users_UploadedByUserId` FOREIGN KEY (`UploadedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `FileUploads`
--

LOCK TABLES `FileUploads` WRITE;
/*!40000 ALTER TABLE `FileUploads` DISABLE KEYS */;
INSERT INTO `FileUploads` VALUES (1,'aws_architecture.pdf','AWS_Cloud_Architecture.pdf','application/pdf',1024000,'/uploads/documents/aws_architecture.pdf','Document',5,NULL,1,'AWS cloud architecture diagram','2025-09-28 12:41:11.000000',1),(2,'profile_robert.jpg','Robert_Garcia_Profile.jpg','image/jpeg',256000,'/uploads/images/profile_robert.jpg','Profile Picture',6,NULL,1,'Client profile photo','2025-09-28 12:41:11.000000',1),(3,'google_analytics.xlsx','Google_Analytics_Report.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',768000,'/uploads/documents/google_analytics.xlsx','Document',7,NULL,1,'Q4 analytics performance report','2025-09-28 12:41:11.000000',1),(4,'security_policy.docx','Healthcare_Security_Policy.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document',345600,'/uploads/documents/security_policy.docx','Document',8,NULL,1,'Healthcare security compliance policy','2025-09-28 12:41:11.000000',1),(5,'rajesh_business_plan.pdf','Rajesh_Textile_Business_Plan.pdf','application/pdf',512000,'/uploads/documents/rajesh_business_plan.pdf','Document',9,NULL,1,'Business expansion plan for textile business','2025-09-28 12:54:43.000000',1),(6,'priya_company_profile.docx','Priya_IT_Company_Profile.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document',256000,'/uploads/documents/priya_company_profile.docx','Document',10,NULL,1,'IT consultancy company profile','2025-09-28 12:54:43.000000',1),(7,'amit_investment_docs.xlsx','Amit_Investment_Portfolio.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',128000,'/uploads/documents/amit_investment_docs.xlsx','Document',11,NULL,1,'Investment portfolio analysis','2025-09-28 12:54:43.000000',1),(8,'sunita_restaurant_license.jpg','Sunita_Restaurant_License.jpg','image/jpeg',345600,'/uploads/images/sunita_restaurant_license.jpg','Document',12,NULL,1,'Restaurant business license copy','2025-09-28 12:54:43.000000',1),(9,'1742a9a8-7367-4cff-b2a8-0bbdd6d79543.csv','titanic.csv','text/csv',60302,'/home/kevil-gandhi/CRM/backend/uploads/1742a9a8-7367-4cff-b2a8-0bbdd6d79543.csv','Document',NULL,NULL,1,'Test Doc....','2025-10-12 07:37:49.002923',1),(10,'cda0d90f-8455-4fc1-a5dd-d6aa4fd99e19.pdf','Title & Certificate.pdf','application/pdf',237106,'/home/kevil-gandhi/CRM/backend/uploads/cda0d90f-8455-4fc1-a5dd-d6aa4fd99e19.pdf','Document',24,NULL,1,'gkrthkjrhet','2025-10-15 05:37:56.564792',1);
/*!40000 ALTER TABLE `FileUploads` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `MeetingTypes`
--

DROP TABLE IF EXISTS `MeetingTypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `MeetingTypes` (
  `MeetingTypeId` int NOT NULL AUTO_INCREMENT,
  `TypeName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `IsActive` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  PRIMARY KEY (`MeetingTypeId`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `MeetingTypes`
--

LOCK TABLES `MeetingTypes` WRITE;
/*!40000 ALTER TABLE `MeetingTypes` DISABLE KEYS */;
INSERT INTO `MeetingTypes` VALUES (1,'Business','Business meeting',1,'2025-09-28 07:00:27.286876'),(2,'Follow-up','Follow-up meeting',1,'2025-09-28 07:00:27.286877'),(3,'Sales','Sales meeting',1,'2025-09-28 07:00:27.286877'),(4,'Consultation','Consultation meeting',1,'2025-09-28 07:00:27.286877');
/*!40000 ALTER TABLE `MeetingTypes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Meetings`
--

DROP TABLE IF EXISTS `Meetings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Meetings` (
  `MeetingId` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `MeetingDate` datetime(6) NOT NULL,
  `Duration` int NOT NULL,
  `Location` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ClientId` int NOT NULL,
  `MeetingTypeId` int NOT NULL,
  `CreatedByUserId` int NOT NULL,
  `Status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Notes` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`MeetingId`),
  KEY `IX_Meetings_ClientId` (`ClientId`),
  KEY `IX_Meetings_CreatedByUserId` (`CreatedByUserId`),
  KEY `IX_Meetings_MeetingTypeId` (`MeetingTypeId`),
  CONSTRAINT `FK_Meetings_Clients_ClientId` FOREIGN KEY (`ClientId`) REFERENCES `Clients` (`ClientId`) ON DELETE CASCADE,
  CONSTRAINT `FK_Meetings_MeetingTypes_MeetingTypeId` FOREIGN KEY (`MeetingTypeId`) REFERENCES `MeetingTypes` (`MeetingTypeId`) ON DELETE CASCADE,
  CONSTRAINT `FK_Meetings_Users_CreatedByUserId` FOREIGN KEY (`CreatedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=104 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Meetings`
--

LOCK TABLES `Meetings` WRITE;
/*!40000 ALTER TABLE `Meetings` DISABLE KEYS */;
INSERT INTO `Meetings` VALUES (2,'Updated Meeting','Updated description','2025-12-02 10:00:00.000000',90,'Updated Location',5,1,1,'Scheduled',NULL,1,'2025-09-28 12:40:36.000000','2025-11-27 10:05:38.153595'),(3,'Google Ads Campaign','Review Q4 advertising performance','2025-11-08 11:00:00.000000',60,'Google Campus',7,4,1,'Completed','Campaign exceeded expectations',1,'2025-09-28 12:40:36.000000',NULL),(4,'Healthcare System Upgrade','Discuss system modernization','2025-12-10 14:00:00.000000',120,'Department Office',8,3,1,'Scheduled','Security compliance required',0,'2025-09-28 12:40:36.000000',NULL),(5,'Business Consultation','Initial business consultation for Rajesh Sharma','2025-12-01 10:00:00.000000',60,'Mumbai Office',9,1,1,'Scheduled','Discuss business expansion plans',0,'2025-09-28 12:53:52.000000',NULL),(6,'Project Review','Monthly project review with Priya Patel','2025-12-03 14:30:00.000000',45,'Bangalore Office',10,2,1,'Scheduled','Review project milestones',0,'2025-09-28 12:53:52.000000',NULL),(7,'Investment Planning','Investment portfolio discussion with Amit Singh','2025-11-29 11:00:00.000000',90,'Delhi Office',11,1,1,'Completed','Successful investment planning session',0,'2025-09-28 12:53:52.000000',NULL),(8,'Tax Consultation','Annual tax planning with Sunita Gupta','2025-12-05 16:00:00.000000',75,'Kolkata Office',12,3,1,'Scheduled','Prepare tax documents',0,'2025-09-28 12:53:52.000000',NULL),(10,'dgdf','y8ty8ty','2025-11-08 07:20:00.000000',15,'dfg',13,1,1,'Scheduled','u0ui0',0,'2025-09-28 08:40:52.013418','2025-09-28 08:42:44.571876'),(11,'fgjf','dhhhhdfh','2025-09-30 14:50:00.000000',30,'',14,4,1,'Scheduled','dghdfhd',1,'2025-09-28 08:52:47.907387',NULL),(12,'jgh','fgj','2025-09-29 14:05:00.000000',60,'fg',10,4,1,'Scheduled',NULL,1,'2025-09-28 09:01:35.926737','2025-09-28 09:01:35.926753'),(13,'ghkgh','fghfgj','2025-10-03 07:00:00.000000',15,'',11,4,1,'In Progress','gfjgj',1,'2025-09-28 09:04:01.592339',NULL),(42,'fgjfgj','sdfyger','2025-10-29 05:30:00.000000',45,'Office',11,4,1,'Scheduled','eryrty',0,'2025-10-14 16:02:43.939751',NULL),(53,'dg','sr','2025-10-23 04:40:00.000000',45,'Office',10,4,1,'In Progress','wrwr',1,'2025-10-14 16:15:07.593938',NULL),(56,'Updated Test Meeting','Updated test meeting','2025-10-15 12:00:00.000000',45,NULL,3,1,1,'Scheduled',NULL,1,'2025-10-14 17:09:52.951595','2025-10-14 17:09:57.305664'),(58,'Valid Test Meeting','Testing with valid client','2025-10-15 10:00:00.000000',60,NULL,3,1,1,'Scheduled',NULL,0,'2025-10-14 17:15:26.588713',NULL),(59,'Final Test Meeting','Testing complete validation','2025-10-15 14:00:00.000000',45,'Conference Room A',3,2,1,'Scheduled','Test notes',0,'2025-10-14 17:19:14.102969',NULL),(60,'dsgfsd','rewr','2025-10-30 04:40:00.000000',45,'Office',10,2,1,'In Progress','we5t',1,'2025-10-14 17:21:05.834255',NULL),(61,'fsf','sdgngfk','2025-10-24 11:30:00.000000',60,'Office',24,1,1,'Scheduled',NULL,1,'2025-10-15 05:30:27.159482','2025-10-15 05:30:27.159508'),(62,'Test 123','Description for meeting...!!','2025-12-10 08:15:00.000000',30,'Test 1',25,2,1,'In Progress','Note for meeting...!!',1,'2025-11-24 17:06:55.912980','2025-11-24 17:07:42.422480'),(63,'Test 123','Description for meeting...!!','2025-12-10 13:45:00.000000',30,'Test 1',25,1,1,'Scheduled','Note for meeting...!!',1,'2025-11-24 17:06:55.910067',NULL),(64,'Test 1 1','dfg  1','2025-12-01 00:30:00.000000',30,'dfg  1',25,4,1,'In Progress','dfg  1',1,'2025-11-24 17:11:17.992366','2025-11-24 17:14:43.669848'),(65,'Updated Employee Meeting','Updated by employee','2025-12-01 11:00:00.000000',90,'Conference Room',5,1,1,'Scheduled',NULL,1,'2025-11-27 09:57:21.957451','2025-11-27 09:57:21.998431'),(66,'Admin Test Meeting','Test meeting','2025-12-01 10:00:00.000000',60,NULL,5,1,1,'Scheduled',NULL,0,'2025-11-27 10:05:01.364517',NULL),(67,'Updated CRUD Meeting','Updated description','2025-12-01 16:00:00.000000',90,NULL,5,1,1,'Scheduled',NULL,1,'2025-11-27 10:06:25.888156','2025-11-27 10:06:25.926589'),(68,'Employee Meeting','Created by employee','2025-12-01 14:00:00.000000',45,NULL,5,1,1,'Scheduled',NULL,0,'2025-11-27 10:06:38.474057',NULL),(69,'Admin Updated Meeting','Updated description','2025-12-01 16:00:00.000000',90,NULL,5,1,1,'Scheduled',NULL,1,'2025-11-27 10:24:08.211071','2025-11-27 10:24:08.259257'),(70,'Test Meeting','Test Description','2025-11-28 10:00:00.000000',60,NULL,5,1,1,'Scheduled',NULL,1,'2025-11-27 13:35:56.471186',NULL),(71,'Test Meeting','Test Description','2025-11-28 10:00:00.000000',60,NULL,5,1,1,'Scheduled',NULL,1,'2025-11-27 14:06:49.461096',NULL),(72,'Direct API Test','Testing direct API call','2025-11-28 10:00:00.000000',60,NULL,5,1,1,'Scheduled',NULL,1,'2025-11-27 14:31:58.394574',NULL),(73,'Test 12',' 1221','2025-12-06 04:40:00.000000',45,'Office 12',70,4,1,'In Progress','1212',1,'2025-11-27 14:58:24.588174','2025-11-27 14:59:51.677045'),(74,'hfgf 12',' xsss 12','2025-12-10 08:45:00.000000',15,'Abc',54,2,1,'In Progress','hgjhg 12',1,'2025-11-27 15:09:12.821591','2025-11-27 15:09:58.112880'),(75,'Test new 12','Test meeting 12','2025-12-09 06:30:00.000000',45,'Office 12',8,2,1,'In Progress','kjnkhn nk 12',1,'2025-11-27 15:41:17.652953','2025-11-27 15:42:15.618340'),(76,'af afs df','drtbd rtdrtrd','2025-12-03 05:45:00.000000',30,'gsdgrt',48,2,1,'In Progress','r',1,'2025-11-27 15:47:51.952348',NULL),(77,'Test final 2','Test final 2 2','2025-12-04 17:40:00.000000',45,'Office 2',71,3,1,'In Progress','TEst final 2 2',1,'2025-11-27 17:11:04.527025','2025-11-27 17:11:47.288333'),(79,'Test Meeting API 2','Testing API directly','2025-11-28 15:00:00.000000',60,'Test Room',5,1,1,'Scheduled',NULL,1,'2025-11-28 04:37:12.518425','2025-11-28 04:37:12.518425'),(84,'Test 2','test','2025-11-28 20:00:00.000000',60,'test',2,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.058110','2025-11-28 04:48:04.058110'),(85,'Test 3','test','2025-11-28 20:00:00.000000',60,'test',3,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.092263','2025-11-28 04:48:04.092263'),(86,'Test 4','test','2025-11-28 20:00:00.000000',60,'test',4,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.110942','2025-11-28 04:48:04.110942'),(87,'Test 5','test','2025-11-28 20:00:00.000000',60,'test',5,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.136128','2025-11-28 04:48:04.136128'),(88,'Test 6','test','2025-11-28 20:00:00.000000',60,'test',6,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.161985','2025-11-28 04:48:04.161986'),(89,'Test 7','test','2025-11-28 20:00:00.000000',60,'test',7,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.191226','2025-11-28 04:48:04.191226'),(90,'Test 8','test','2025-11-28 20:00:00.000000',60,'test',8,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.218744','2025-11-28 04:48:04.218744'),(91,'Test 9','test','2025-11-28 20:00:00.000000',60,'test',9,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.242082','2025-11-28 04:48:04.242082'),(92,'Test 10','test','2025-11-28 20:00:00.000000',60,'test',10,1,1,'Scheduled',NULL,1,'2025-11-28 04:48:04.261721','2025-11-28 04:48:04.261721'),(93,'Final Test Meeting','Testing with valid client ID','2025-11-28 19:00:00.000000',60,'Test Room',2,1,1,'Scheduled',NULL,1,'2025-11-28 04:49:05.676565','2025-11-28 04:49:05.676576'),(95,'Final Test Meeting','Testing from bash script','2025-11-28 21:00:00.000000',60,'Test Room',3,1,1,'Scheduled',NULL,1,'2025-11-28 04:49:32.168539','2025-11-28 04:49:32.168540'),(98,'d','sdg','2025-12-04 09:51:00.000000',60,'123',5,2,1,'Scheduled',NULL,0,'2025-11-28 04:57:21.969571','2025-11-28 04:57:21.969571'),(99,'sdgsd','sdgsdg','1970-01-01 07:45:00.000000',45,'12332',7,3,1,'Scheduled',NULL,0,'2025-11-28 04:58:09.234704','2025-11-28 04:58:09.234704'),(100,'sdg','sdgsdgsdg','2025-12-06 12:24:00.000000',60,'546',5,3,1,'Scheduled',NULL,0,'2025-11-28 04:58:31.683923','2025-11-28 04:58:31.683923'),(101,'sdgsd','khjkh','2025-12-04 13:00:00.000000',45,'Conference Room A',10,2,1,'Scheduled',NULL,0,'2025-11-28 04:59:53.286744',NULL),(102,'ea','dsfsdf','2025-11-28 05:45:00.000000',45,'asdfsd',4,3,1,'Scheduled',NULL,0,'2025-11-28 05:00:20.429080','2025-11-28 05:00:20.429081'),(103,'rurt','tut','2025-12-17 04:40:00.000000',60,'Conference Room A',11,2,1,'Scheduled',NULL,1,'2025-11-29 06:41:36.441076','2025-11-29 06:41:36.441103');
/*!40000 ALTER TABLE `Meetings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Notes`
--

DROP TABLE IF EXISTS `Notes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Notes` (
  `NoteId` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Content` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ClientId` int NOT NULL,
  `CreatedByUserId` int NOT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`NoteId`),
  KEY `IX_Notes_ClientId` (`ClientId`),
  KEY `IX_Notes_CreatedByUserId` (`CreatedByUserId`),
  CONSTRAINT `FK_Notes_Clients_ClientId` FOREIGN KEY (`ClientId`) REFERENCES `Clients` (`ClientId`) ON DELETE CASCADE,
  CONSTRAINT `FK_Notes_Users_CreatedByUserId` FOREIGN KEY (`CreatedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Notes`
--

LOCK TABLES `Notes` WRITE;
/*!40000 ALTER TABLE `Notes` DISABLE KEYS */;
INSERT INTO `Notes` VALUES (1,'AWS Migration Strategy','Client wants to migrate 50+ servers to AWS. Prefers gradual migration over 6 months. Budget approved for enterprise support.',5,1,0,'2025-09-28 12:41:21.000000','2025-09-28 12:41:21.000000'),(2,'Investment Goals','Robert is planning for retirement in 15 years. Risk tolerance is moderate. Interested in ESG investments and real estate.',6,1,0,'2025-09-28 12:41:21.000000','2025-09-28 12:41:21.000000'),(3,'Marketing Campaign  sdg','Google Ads campaign generated 300% ROI. Client wants to expand to YouTube and Display networks. sdg',7,1,1,'2025-09-28 12:41:21.000000','2025-11-27 13:12:28.818948'),(4,'Compliance Requirements','Healthcare system must meet HIPAA, SOX, and state regulations. Requires multi-factor authentication and encryption.',8,1,1,'2025-09-28 12:41:21.000000','2025-09-28 12:41:21.000000'),(6,'Budget Constraints','Client has limited budget for Q1. Prioritize essential features only. Consider phased implementation approach.',2,1,0,'2025-09-28 12:46:27.000000','2025-09-28 12:46:27.000000'),(7,'Technical Integration','Complex integration with legacy systems required. May need additional development time and specialized expertise.',3,1,0,'2025-09-28 12:46:27.000000','2025-09-28 12:46:27.000000'),(8,'Renewal Opportunity','Contract renewal coming up in 3 months. Client very satisfied with service. Opportunity to upsell premium features.',4,1,0,'2025-09-28 12:46:27.000000','2025-09-28 12:46:27.000000'),(9,'Performance Issues','Client reported slow response times during peak hours. Need to investigate server capacity and optimization options.',5,1,0,'2025-09-28 12:46:27.000000','2025-09-28 12:46:27.000000'),(10,'Training Requirements','Client team needs comprehensive training on new system. Schedule multiple sessions over 2 weeks.',6,1,0,'2025-09-28 12:46:27.000000','2025-09-28 12:46:27.000000'),(11,'Business Expansion Plans','Rajesh wants to expand his textile business to 3 new cities. Needs funding of 50 lakhs. Good credit history.',9,1,0,'2025-09-28 12:54:33.000000','2025-09-28 12:54:33.000000'),(12,'IT Services Requirements','Priya runs a small IT consultancy. Needs help with digital marketing and client acquisition strategies.',10,1,0,'2025-09-28 12:54:33.000000','2025-09-28 12:54:33.000000'),(13,'Investment Portfolio','Amit is a government employee looking to invest in mutual funds and real estate. Conservative risk appetite.',11,1,0,'2025-09-28 12:54:33.000000','2025-09-28 12:54:33.000000'),(14,'Tax Planning Strategy','Sunita owns a small restaurant chain. Needs help with GST compliance and tax optimization strategies.',12,1,0,'2025-09-28 12:54:33.000000','2025-09-28 12:54:33.000000'),(15,'Title','Note content for kevil',13,1,1,'2025-09-28 08:30:15.960019','2025-10-14 15:27:40.367248'),(16,'Test note sumeet','sdtg',11,1,1,'2025-09-28 08:50:00.359877','2025-10-14 15:40:49.239417'),(18,'sg gd','sdghdf fdhsf fd',24,1,1,'2025-10-15 05:28:46.318379','2025-10-15 05:29:03.948274'),(19,'Test','Test Content',14,1,1,'2025-11-25 06:35:21.952204','2025-11-25 06:35:21.952234'),(20,'Updated Note','Updated content',5,1,1,'2025-11-27 10:05:01.299670','2025-11-27 10:05:38.093276'),(21,'Updated CRUD Note','Updated content',5,1,1,'2025-11-27 10:06:25.804027','2025-11-27 10:06:25.843158'),(22,'Employee Note','Created by employee',5,1,0,'2025-11-27 10:06:38.425016','2025-11-27 10:06:38.425017'),(23,'Admin Updated Note','Updated content',5,1,1,'2025-11-27 10:24:08.060725','2025-11-27 10:24:08.143315'),(24,'dfhdf','dfhdfdfhdf',67,1,1,'2025-11-27 13:12:52.928661','2025-11-27 13:12:52.928675'),(25,'safgsdgh d','sdgsd sdg sdgs gsdg d',70,1,1,'2025-11-27 13:33:55.730047','2025-11-27 13:34:07.711221'),(26,'Test final 2222','TEst final 2 NOte 22222',71,1,1,'2025-11-27 17:09:45.955460','2025-11-27 17:10:05.992977');
/*!40000 ALTER TABLE `Notes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Permissions`
--

DROP TABLE IF EXISTS `Permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Permissions` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Module` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Action` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  PRIMARY KEY (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Permissions`
--

LOCK TABLES `Permissions` WRITE;
/*!40000 ALTER TABLE `Permissions` DISABLE KEYS */;
INSERT INTO `Permissions` VALUES (1,'Clients.Create','Clients','Create','Create Clients'),(2,'Clients.Read','Clients','Read','Read Clients'),(3,'Clients.Update','Clients','Update','Update Clients'),(4,'Clients.Delete','Clients','Delete','Delete Clients'),(5,'Meetings.Create','Meetings','Create','Create Meetings'),(6,'Meetings.Read','Meetings','Read','Read Meetings'),(7,'Meetings.Update','Meetings','Update','Update Meetings'),(8,'Meetings.Delete','Meetings','Delete','Delete Meetings'),(9,'ActionPlans.Create','ActionPlans','Create','Create ActionPlans'),(10,'ActionPlans.Read','ActionPlans','Read','Read ActionPlans'),(11,'ActionPlans.Update','ActionPlans','Update','Update ActionPlans'),(12,'ActionPlans.Delete','ActionPlans','Delete','Delete ActionPlans'),(13,'Reports.Create','Reports','Create','Create Reports'),(14,'Reports.Read','Reports','Read','Read Reports'),(15,'Reports.Update','Reports','Update','Update Reports'),(16,'Reports.Delete','Reports','Delete','Delete Reports'),(17,'Users.Create','Users','Create','Create Users'),(18,'Users.Read','Users','Read','Read Users'),(19,'Users.Update','Users','Update','Update Users'),(20,'Users.Delete','Users','Delete','Delete Users'),(21,'Files.Create','Files','Create','Create Files'),(22,'Files.Read','Files','Read','Read Files'),(23,'Files.Update','Files','Update','Update Files'),(24,'Files.Delete','Files','Delete','Delete Files');
/*!40000 ALTER TABLE `Permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Reminders`
--

DROP TABLE IF EXISTS `Reminders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Reminders` (
  `ReminderId` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ReminderDate` datetime(6) NOT NULL,
  `MeetingId` int DEFAULT NULL,
  `AssignedToUserId` int NOT NULL,
  `Type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CreatedByUserId` int NOT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) DEFAULT NULL,
  `EmailSentAt` datetime DEFAULT NULL,
  `EmailStatus` varchar(50) NOT NULL DEFAULT 'Pending',
  PRIMARY KEY (`ReminderId`),
  KEY `IX_Reminders_AssignedToUserId` (`AssignedToUserId`),
  KEY `IX_Reminders_CreatedByUserId` (`CreatedByUserId`),
  KEY `IX_Reminders_MeetingId` (`MeetingId`),
  CONSTRAINT `FK_Reminders_Meetings_MeetingId` FOREIGN KEY (`MeetingId`) REFERENCES `Meetings` (`MeetingId`),
  CONSTRAINT `FK_Reminders_Users_AssignedToUserId` FOREIGN KEY (`AssignedToUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT,
  CONSTRAINT `FK_Reminders_Users_CreatedByUserId` FOREIGN KEY (`CreatedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=110 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Reminders`
--

LOCK TABLES `Reminders` WRITE;
/*!40000 ALTER TABLE `Reminders` DISABLE KEYS */;
INSERT INTO `Reminders` VALUES (1,'AWS Migration Kickoff','Start AWS migration project for Amazon client. Prepare infrastructure checklist.','2025-12-04 08:00:00.000000',NULL,1,'Project','Pending',1,0,'2025-09-28 12:41:31.000000',NULL,NULL,'Pending'),(2,'Client Birthday','Send birthday wishes to Robert Garcia. Consider special offer or gift.','2025-12-15 10:00:00.000000',NULL,1,'Personal','Pending',1,0,'2025-09-28 12:41:31.000000',NULL,NULL,'Pending'),(3,'Campaign Review','Review Google Ads performance metrics and prepare monthly report.','2025-11-30 14:00:00.000000',NULL,1,'Review','Pending',1,0,'2025-09-28 12:41:31.000000',NULL,NULL,'Pending'),(4,'Security Training','Mandatory security training for healthcare project team members.','2025-12-01 09:00:00.000000',NULL,1,'Training','Pending',1,0,'2025-09-28 12:41:31.000000',NULL,NULL,'Pending'),(5,'Follow up with Rajesh','Call Rajesh Sharma to discuss loan approval status and next steps for business expansion','2025-12-02 10:00:00.000000',NULL,1,'Call','Pending',1,0,'2025-09-28 12:54:52.000000',NULL,NULL,'Pending'),(6,'Priya Website Demo','Schedule website demo presentation for Priya Patel IT consultancy project','2025-12-04 15:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 12:54:52.000000',NULL,NULL,'Pending'),(7,'Amit Investment Review','Review Amit Singh investment portfolio performance and suggest rebalancing','2025-12-06 11:00:00.000000',NULL,1,'Review','Pending',1,0,'2025-09-28 12:54:52.000000',NULL,NULL,'Pending'),(8,'Sunita GST Filing','Remind Sunita Gupta about upcoming GST filing deadline and required documents','2025-12-08 09:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 12:54:52.000000',NULL,NULL,'Pending'),(9,'Follow-up: e','Follow up on note \'e\' for Kevil Gandhi. Review and take necessary actions.','2025-10-05 08:30:16.024324',NULL,1,'Follow-up','Pending',1,0,'2025-09-28 08:30:16.072767',NULL,NULL,'Pending'),(10,'Schedule Reminder: cgdf','Scheduled activity \'cgdf\' starts tomorrow. Type: Event, Duration: Sep 29 - Oct 01','2025-09-28 00:00:00.000000',NULL,11,'Schedule','Pending',1,0,'2025-09-28 08:31:39.537383',NULL,NULL,'Pending'),(11,'Follow-up: Test note sumeet','Follow up on note \'Test note sumeet\' for Summet Patel. Review and take necessary actions.','2025-10-05 08:50:00.423119',NULL,1,'Follow-up','Pending',1,0,'2025-09-28 08:50:00.468962',NULL,NULL,'Pending'),(12,'Schedule Reminder: tt','Scheduled activity \'tt\' starts tomorrow. Type: Event, Duration: Oct 01 - Oct 04','2025-09-30 00:00:00.000000',NULL,1,'Schedule','Pending',1,0,'2025-09-28 08:50:48.156633',NULL,NULL,'Pending'),(13,'Meeting Reminder: FINAL REMINDER TEST','You have a meeting scheduled with Amazon Web Services tomorrow at 16:00. Location: TBD','2025-11-04 16:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:08:24.056271',NULL,NULL,'Pending'),(14,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: a','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:26.460524',NULL,NULL,'Pending'),(15,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:35.748597',NULL,NULL,'Pending'),(16,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:37.007904',NULL,NULL,'Pending'),(17,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:42.675762',NULL,NULL,'Pending'),(18,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:43.028171',NULL,NULL,'Pending'),(19,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:43.110532',NULL,NULL,'Pending'),(20,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:43.181249',NULL,NULL,'Pending'),(21,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:43.341234',NULL,NULL,'Pending'),(22,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:43.517771',NULL,NULL,'Pending'),(23,'Meeting Reminder: fguj','You have a meeting scheduled with Health Dept IT Division tomorrow at 06:00. Location: Abc','2025-10-02 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-09-28 09:10:43.685372',NULL,NULL,'Pending'),(24,'Action Plan Due: sdfh','Action plan \'sdfh\' for Sunita Gupta is due in 2 days. Priority: Medium','2025-09-22 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:23:02.102801',NULL,NULL,'Pending'),(25,'Action Plan Due: sdfh','Action plan \'sdfh\' for Sunita Gupta is due in 2 days. Priority: Medium','2025-09-22 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:23:04.420865',NULL,NULL,'Pending'),(26,'Action Plan Due: jhfg','Action plan \'jhfg\' for Kevil Gandhi is due in 2 days. Priority: Low','2025-10-06 00:00:00.000000',NULL,2,'Task','Pending',1,0,'2025-09-28 09:39:37.761769',NULL,NULL,'Pending'),(27,'Action Plan Due: vxcb','Action plan \'vxcb\' for Amit Singh is due in 2 days. Priority: Low','2025-09-27 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:59:52.323339',NULL,NULL,'Pending'),(28,'Action Plan Due: vxcb','Action plan \'vxcb\' for Amit Singh is due in 2 days. Priority: Low','2025-09-27 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:59:53.838266',NULL,NULL,'Pending'),(29,'Action Plan Due: vxcb','Action plan \'vxcb\' for Amit Singh is due in 2 days. Priority: Low','2025-09-27 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:59:54.176756',NULL,NULL,'Pending'),(30,'Action Plan Due: vxcb','Action plan \'vxcb\' for Amit Singh is due in 2 days. Priority: Low','2025-09-27 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:59:54.379315',NULL,NULL,'Pending'),(31,'Action Plan Due: vxcb','Action plan \'vxcb\' for Amit Singh is due in 2 days. Priority: Low','2025-09-27 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-09-28 09:59:54.529804',NULL,NULL,'Pending'),(32,'Action Plan Due: xcg','Action plan \'xcg\' for Health Dept IT Division is due in 2 days. Priority: Low','2025-10-01 00:00:00.000000',NULL,5,'Task','Pending',1,0,'2025-09-28 10:00:47.826273',NULL,NULL,'Pending'),(33,'Action Plan Due: dfghdf','Action plan \'dfghdf\' for Kevil Gandhi is due in 2 days. Priority: Low','2025-10-02 00:00:00.000000',NULL,2,'Task','Pending',1,0,'2025-09-28 10:07:59.155851',NULL,NULL,'Pending'),(34,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:08.669941',NULL,NULL,'Pending'),(35,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:10.624541',NULL,NULL,'Pending'),(36,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:11.086275',NULL,NULL,'Pending'),(37,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:11.323007',NULL,NULL,'Pending'),(38,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:11.504718',NULL,NULL,'Pending'),(39,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:11.693660',NULL,NULL,'Pending'),(40,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:11.869962',NULL,NULL,'Pending'),(41,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:12.101007',NULL,NULL,'Pending'),(42,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:13.172921',NULL,NULL,'Pending'),(43,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:13.358113',NULL,NULL,'Pending'),(44,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:13.519493',NULL,NULL,'Pending'),(45,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:13.654682',NULL,NULL,'Pending'),(46,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:16.357664',NULL,NULL,'Pending'),(47,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:16.894400',NULL,NULL,'Pending'),(48,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:17.012016',NULL,NULL,'Pending'),(49,'Meeting Reminder: Test','You have a meeting scheduled with Kevil Gandhi tomorrow at 04:40. Location: Office','2025-12-09 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 15:35:17.157792',NULL,NULL,'Pending'),(50,'Schedule Reminder: sdfds','Scheduled activity \'sdfds\' starts tomorrow. Type: Task, Duration: Oct 08 - Oct 10','2025-10-07 00:00:00.000000',NULL,2,'Schedule','Pending',1,0,'2025-10-14 15:36:19.154912',NULL,NULL,'Pending'),(51,'Action Plan Due: dasg','Action plan \'dasg\' for Kevil Gandhi is due in 2 days. Priority: Medium','2025-10-29 00:00:00.000000',NULL,10,'Task','Pending',1,0,'2025-10-14 15:37:49.722262',NULL,NULL,'Pending'),(52,'Action Plan Due: dasg','Action plan \'dasg\' for Kevil Gandhi is due in 2 days. Priority: Medium','2025-10-29 00:00:00.000000',NULL,10,'Task','Pending',1,0,'2025-10-14 15:37:50.687292',NULL,NULL,'Pending'),(53,'Follow-up: qwe','Follow up on note \'qwe\' for Updated Test Client Updated. Review and take necessary actions.','2025-10-21 15:40:38.578434',NULL,1,'Follow-up','Pending',1,0,'2025-10-14 15:40:38.583601',NULL,NULL,'Pending'),(54,'Meeting Reminder: rr','You have a meeting scheduled with Updated Test Client Updated tomorrow at 04:40. Location: ','2025-10-22 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:00:33.465678',NULL,NULL,'Pending'),(55,'Meeting Reminder: fgjfgj','You have a meeting scheduled with Amit Singh tomorrow at 05:30. Location: Office','2025-10-28 05:30:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:02:43.957296',NULL,NULL,'Pending'),(56,'Meeting Reminder: wrw','You have a meeting scheduled with Priya Patel tomorrow at 04:40. Location: Office','2025-10-29 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:07:13.733408',NULL,NULL,'Pending'),(57,'Meeting Reminder: wrw','You have a meeting scheduled with Priya Patel tomorrow at 04:40. Location: Office','2025-10-29 04:40:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:07:13.824168',NULL,NULL,'Pending'),(58,'Meeting Reminder: Test Meeting','You have a meeting scheduled with Priya Patel tomorrow at 10:00. Location: Office','2025-10-14 10:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:07:54.538325',NULL,NULL,'Pending'),(59,'Meeting Reminder: Test Meeting','You have a meeting scheduled with Priya Patel tomorrow at 10:00. Location: Office','2025-10-14 10:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:08:35.569167',NULL,NULL,'Pending'),(60,'Meeting Reminder: Test Meeting','You have a meeting scheduled with Priya Patel tomorrow at 10:00. Location: Office','2025-10-14 10:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:09:20.622398',NULL,NULL,'Pending'),(61,'Meeting Reminder: Test Meeting','You have a meeting scheduled with Priya Patel tomorrow at 10:00. Location: Office','2025-10-14 10:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:09:48.804102',NULL,NULL,'Pending'),(62,'Meeting Reminder: Test','You have a meeting scheduled with Priya Patel tomorrow at 10:00. Location: TBD','2025-10-14 10:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:09:55.278243',NULL,NULL,'Pending'),(63,'Meeting Reminder: hfgy','You have a meeting scheduled with Amit Singh tomorrow at 06:00. Location: ','2025-10-22 06:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:11:57.369109',NULL,NULL,'Pending'),(64,'Meeting Reminder: Test Meeting','You have a meeting scheduled with Priya Patel tomorrow at 10:00. Location: TBD','2025-10-14 10:00:00.000000',NULL,1,'Meeting','Pending',1,0,'2025-10-14 16:13:04.093366',NULL,NULL,'Pending'),(65,'Action Plan Due: ryreuit','Action plan \'ryreuit\' for Summet Patel is due in 2 days. Priority: Medium','2025-10-28 00:00:00.000000',NULL,13,'Task','Pending',1,0,'2025-10-15 05:27:23.626766',NULL,NULL,'Pending'),(66,'Action Plan Due: ryreuit','Action plan \'ryreuit\' for Summet Patel is due in 2 days. Priority: Medium','2025-10-28 00:00:00.000000',NULL,13,'Task','Pending',1,0,'2025-10-15 05:27:27.919555',NULL,NULL,'Pending'),(67,'Action Plan Due: ryreuit','Action plan \'ryreuit\' for Summet Patel is due in 2 days. Priority: Medium','2025-10-28 00:00:00.000000',NULL,13,'Task','Pending',1,0,'2025-10-15 05:27:34.409520',NULL,NULL,'Pending'),(68,'Follow-up: sg','Follow up on note \'sg\' for sdgsdg Gandhi. Review and take necessary actions.','2025-10-22 05:28:46.376250',NULL,1,'Follow-up','Pending',1,0,'2025-10-15 05:28:46.380713',NULL,NULL,'Pending'),(69,'Action Plan Due: jfgj','Action plan \'jfgj\' for sdgsdg Gandhi is due in 2 days. Priority: Medium','2025-02-27 00:00:00.000000',NULL,10,'Task','Pending',1,0,'2025-10-15 05:45:59.527765',NULL,NULL,'Pending'),(70,'Action Plan Due: Test','Action plan \'Test\' for sdgsdg Gandhi is due in 2 days. Priority: Medium','2025-10-27 00:00:00.000000',NULL,11,'Task','Pending',1,0,'2025-10-20 10:09:17.340695',NULL,NULL,'Pending'),(71,'Schedule Reminder: Test ','Scheduled activity \'Test \' starts tomorrow. Type: Event, Duration: Dec 21 - Dec 25','2025-12-20 00:00:00.000000',NULL,1,'Schedule','Pending',1,0,'2025-11-24 17:16:37.306962',NULL,NULL,'Pending'),(72,'Action Plan Due: Test ','Action plan \'Test \' for Test 1 24/11 1 is due in 2 days. Priority: Medium','2025-12-28 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-11-24 17:21:34.597929',NULL,NULL,'Pending'),(73,'Action Plan Due: Test','Action plan \'Test\' for Test 1 24/11 1 is due in 2 days. Priority: High','2025-11-27 00:00:00.000000',NULL,6,'Task','Pending',1,0,'2025-11-24 17:22:32.248281',NULL,NULL,'Pending'),(74,'Follow-up: Test','Follow up on note \'Test\' for Summet Patel. Review and take necessary actions.','2025-12-02 06:35:22.131539',NULL,1,'Follow-up','Pending',1,0,'2025-11-25 06:35:22.197638',NULL,NULL,'Pending'),(75,'Action Plan Due: rtu','Action plan \'rtu\' for Sunita Gupta is due in 2 days. Priority: Low','2025-11-16 00:00:00.000000',NULL,9,'Task','Pending',1,0,'2025-11-25 12:06:54.938582',NULL,NULL,'Pending'),(76,'Action Plan Due: Test Action Plan','Action plan \'Test Action Plan\' for Amazon Web Services is due in 2 days. Priority: Medium','2025-11-29 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-11-25 12:09:42.007002',NULL,NULL,'Pending'),(77,'Action Plan Due: xcgdf','Action plan \'xcgdf\' for Priya Patel is due in 2 days. Priority: Low','2025-11-25 00:00:00.000000',NULL,13,'Task','Pending',1,0,'2025-11-25 12:11:22.956683',NULL,NULL,'Pending'),(78,'Action Plan Due: xcgdf','Action plan \'xcgdf\' for Priya Patel is due in 2 days. Priority: Low','2025-11-25 00:00:00.000000',NULL,13,'Task','Pending',1,0,'2025-11-25 12:11:29.697185',NULL,NULL,'Pending'),(79,'Action Plan Due: Test Action Plan Debug','Action plan \'Test Action Plan Debug\' for Amazon Web Services is due in 2 days. Priority: Medium','2025-11-29 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-11-25 12:15:00.353252',NULL,NULL,'Pending'),(80,'Action Plan Due: Test Action Plan Fixed','Action plan \'Test Action Plan Fixed\' for Amazon Web Services is due in 2 days. Priority: Medium','2025-11-29 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-11-25 12:15:49.753531',NULL,NULL,'Pending'),(81,'Action Plan Due: Test Action Plan No Reminder','Action plan \'Test Action Plan No Reminder\' for Amazon Web Services is due in 2 days. Priority: Medium','2025-11-29 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-11-25 12:16:10.092447',NULL,NULL,'Pending'),(82,'Action Plan Due: Test Action Plan Simple','Action plan \'Test Action Plan Simple\' for Amazon Web Services is due in 2 days. Priority: Medium','2025-11-29 00:00:00.000000',NULL,1,'Task','Pending',1,0,'2025-11-25 12:16:30.627452',NULL,NULL,'Pending'),(83,'Test Reminder','This is a test reminder','2025-11-26 10:00:00.000000',NULL,1,'General','Active',1,0,'2025-11-25 12:48:55.492938',NULL,'2025-11-26 04:05:51','Sent'),(84,'fgyiyi','fgj fj ghj hj','2025-11-29 11:45:00.000000',NULL,8,'Meeting','Active',1,0,'2025-11-25 13:11:11.740186',NULL,NULL,'Pending'),(85,'Follow up with client John Doe','Call John Doe to discuss investment options','2025-11-26 10:00:00.000000',NULL,1,'Follow-up','Active',1,0,'2025-11-25 14:44:33.599751',NULL,'2025-11-26 04:05:53','Sent'),(86,'Prepare quarterly report','Complete the quarterly financial report','2025-11-27 14:35:00.000000',NULL,1,'Task','Active',1,0,'2025-11-25 14:44:38.032645','2025-11-27 09:05:52.372468','2025-11-27 03:37:30','Sent'),(87,'Review investment portfolio','Monthly portfolio review and rebalancing','2025-11-24 09:00:00.000000',NULL,1,'Review','Active',1,0,'2025-11-25 14:44:42.541837',NULL,'2025-11-25 14:45:38','Sent'),(88,'Test Meeting with Important Client','Quarterly review meeting with key stakeholder to discuss project progress and future roadmap','2025-11-25 21:00:00.000000',NULL,1,'Meeting','Active',1,0,'2025-11-25 14:55:18.719227',NULL,'2025-11-25 15:00:40','Sent'),(89,'🎂 Birthday: Test Birthday Client','It\'s Test Birthday Client\'s birthday today! Consider sending a birthday wish.','2025-11-25 00:00:00.000000',NULL,1,'Birthday','Completed',1,0,'2025-11-25 14:56:28.472119','2025-11-25 15:03:41.805789','2025-11-25 15:00:43','Sent'),(90,'🎂 Birthday: Test Birthday Client','It\'s Test Birthday Client\'s birthday today! Consider sending a birthday wish and special offer.','2025-11-25 09:00:00.000000',NULL,1,'Birthday','Active',1,0,'2025-11-25 14:56:33.926803',NULL,'2025-11-25 15:00:46','Sent'),(91,'Client Strategy Meeting','Quarterly business review with key stakeholder to discuss investment portfolio performance and future growth strategies.','2025-11-25 20:30:00.000000',NULL,1,'Meeting','Active',1,0,'2025-11-25 15:00:49.435071',NULL,'2025-11-25 15:07:40','Sent'),(92,'Birthday: Priya Sharma','Send birthday wishes to Priya Sharma and consider offering a special investment consultation or gift.','2025-11-25 10:00:00.000000',NULL,1,'Birthday','Active',1,0,'2025-11-25 15:00:57.233349',NULL,'2025-11-25 15:07:42','Sent'),(93,'Final System Test','Testing complete system functionality','2025-11-25 23:30:00.000000',NULL,1,'Task','Active',1,0,'2025-11-25 17:35:17.366371',NULL,'2025-11-26 04:05:55','Sent'),(95,'Test Reminder - 14:36','Testing timezone fix','2025-11-27 14:37:33.000000',NULL,1,'Task','Active',1,0,'2025-11-27 09:06:33.984230',NULL,'2025-11-27 14:38:24','Sent'),(96,'Follow-up: Test Note','Follow up on note \'Test Note\' for Amazon Web Services. Review and take necessary actions.','2025-12-04 10:05:01.317740',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 10:05:01.321603',NULL,NULL,'Pending'),(97,'Schedule Reminder: Test Schedule','Scheduled activity \'Test Schedule\' starts tomorrow. Type: Test, Duration: Dec 01 - Dec 01','2025-11-30 09:00:00.000000',NULL,1,'Schedule','Pending',1,0,'2025-11-27 10:05:24.035813',NULL,NULL,'Pending'),(98,'Follow-up: CRUD Test Note','Follow up on note \'CRUD Test Note\' for Amazon Web Services. Review and take necessary actions.','2025-12-04 10:06:25.813319',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 10:06:25.814175',NULL,NULL,'Pending'),(99,'Schedule Reminder: CRUD Test Schedule','Scheduled activity \'CRUD Test Schedule\' starts tomorrow. Type: Test, Duration: Dec 01 - Dec 01','2025-11-30 09:00:00.000000',NULL,1,'Schedule','Pending',1,0,'2025-11-27 10:06:25.974756',NULL,NULL,'Pending'),(100,'Follow-up: Employee Note','Follow up on note \'Employee Note\' for Amazon Web Services. Review and take necessary actions.','2025-12-04 10:06:38.435006',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 10:06:38.436761',NULL,NULL,'Pending'),(101,'Schedule Reminder: Employee Schedule','Scheduled activity \'Employee Schedule\' starts tomorrow. Type: Work, Duration: Dec 01 - Dec 01','2025-11-30 08:00:00.000000',NULL,2,'Schedule','Pending',1,0,'2025-11-27 10:06:38.509487',NULL,NULL,'Pending'),(102,'Follow-up: Admin Note','Follow up on note \'Admin Note\' for Amazon Web Services. Review and take necessary actions.','2025-12-04 10:24:08.078727',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 10:24:08.085783',NULL,NULL,'Pending'),(103,'Schedule Reminder: Admin Schedule','Scheduled activity \'Admin Schedule\' starts tomorrow. Type: Test, Duration: Dec 01 - Dec 01','2025-11-30 09:00:00.000000',NULL,1,'Schedule','Pending',1,0,'2025-11-27 10:24:08.341396',NULL,NULL,'Pending'),(104,'Follow-up: dfhdf','Follow up on note \'dfhdf\' for testk s testk s. Review and take necessary actions.','2025-12-04 13:12:52.950351',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 13:12:52.956946',NULL,NULL,'Pending'),(105,'Follow-up: safgsdgh','Follow up on note \'safgsdgh\' for Kevil 1234 Gandhi 1234. Review and take necessary actions.','2025-12-04 13:33:55.757830',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 13:33:55.758633',NULL,NULL,'Pending'),(106,'Schedule Reminder: Test new','Scheduled activity \'Test new\' starts tomorrow. Type: Event, Duration: Dec 01 - Dec 03','2025-11-30 00:00:00.000000',NULL,1,'Schedule','Pending',1,0,'2025-11-27 15:43:54.139703',NULL,NULL,'Pending'),(107,'Follow-up: Test final 2','Follow up on note \'Test final 2\' for Test final 2 Test final 2. Review and take necessary actions.','2025-12-04 17:09:46.016374',NULL,1,'Follow-up','Pending',1,0,'2025-11-27 17:09:46.064243',NULL,NULL,'Pending'),(108,'Test Reminder','This is a test reminder email','2025-11-28 10:15:09.000000',NULL,1,'Task','Active',1,0,'2025-11-28 10:15:10.009019',NULL,NULL,'Pending'),(109,'Test Task Reminder','This is a professional test reminder with the new KalpShree Investments branding','2025-11-28 10:21:07.000000',NULL,1,'Task','Active',1,0,'2025-11-28 10:21:07.132787',NULL,NULL,'Pending');
/*!40000 ALTER TABLE `Reminders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `RolePermissions`
--

DROP TABLE IF EXISTS `RolePermissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `RolePermissions` (
  `RoleId` int NOT NULL,
  `PermissionId` int NOT NULL,
  `GrantedAt` datetime(6) NOT NULL,
  PRIMARY KEY (`RoleId`,`PermissionId`),
  KEY `IX_RolePermissions_PermissionId` (`PermissionId`),
  CONSTRAINT `FK_RolePermissions_Permissions_PermissionId` FOREIGN KEY (`PermissionId`) REFERENCES `Permissions` (`Id`) ON DELETE CASCADE,
  CONSTRAINT `FK_RolePermissions_Roles_RoleId` FOREIGN KEY (`RoleId`) REFERENCES `Roles` (`Id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `RolePermissions`
--

LOCK TABLES `RolePermissions` WRITE;
/*!40000 ALTER TABLE `RolePermissions` DISABLE KEYS */;
INSERT INTO `RolePermissions` VALUES (1,1,'2025-11-27 09:40:41.154053'),(1,2,'2025-11-27 09:40:41.154053'),(1,3,'2025-11-27 09:40:41.154054'),(1,4,'2025-11-27 09:40:41.154054'),(1,5,'2025-11-27 09:40:41.154055'),(1,6,'2025-11-27 09:40:41.154055'),(1,7,'2025-11-27 09:40:41.154055'),(1,8,'2025-11-27 09:40:41.154055'),(1,9,'2025-11-27 09:40:41.154055'),(1,10,'2025-11-27 09:40:41.154055'),(1,11,'2025-11-27 09:40:41.154055'),(1,12,'2025-11-27 09:40:41.154055'),(1,13,'2025-11-27 09:40:41.154055'),(1,14,'2025-11-27 09:40:41.154055'),(1,15,'2025-11-27 09:40:41.154055'),(1,16,'2025-11-27 09:40:41.154055'),(1,17,'2025-11-27 09:40:41.154055'),(1,18,'2025-11-27 09:40:41.154055'),(1,19,'2025-11-27 09:40:41.154055'),(1,20,'2025-11-27 09:40:41.154055'),(1,21,'2025-11-27 09:40:41.154055'),(1,22,'2025-11-27 09:40:41.154056'),(1,23,'2025-11-27 09:40:41.154056'),(1,24,'2025-11-27 09:40:41.154056'),(2,1,'2025-11-27 09:20:22.448534'),(2,2,'2025-11-27 09:20:22.448535'),(2,3,'2025-11-27 09:20:22.448535'),(2,5,'2025-11-27 09:20:22.448535'),(2,6,'2025-11-27 09:20:22.448535'),(2,7,'2025-11-27 09:20:22.448535'),(2,9,'2025-11-27 09:20:22.448535'),(2,10,'2025-11-27 09:20:22.448535'),(2,11,'2025-11-27 09:20:22.448535'),(2,13,'2025-11-27 09:20:22.448535'),(2,14,'2025-11-27 09:20:22.448535'),(2,15,'2025-11-27 09:20:22.448535'),(2,17,'2025-11-27 09:20:22.448535'),(2,18,'2025-11-27 09:20:22.448535'),(2,19,'2025-11-27 09:20:22.448535'),(2,21,'2025-11-27 09:20:22.448535'),(2,22,'2025-11-27 09:20:22.448535'),(2,23,'2025-11-27 09:20:22.448535'),(3,2,'2025-11-27 09:20:22.479987'),(3,6,'2025-11-27 09:20:22.479987'),(3,10,'2025-11-27 09:20:22.479987'),(3,14,'2025-11-27 09:20:22.479987'),(3,18,'2025-11-27 09:20:22.479987'),(3,22,'2025-11-27 09:20:22.479987'),(4,1,'2025-10-10 08:37:12.949920'),(4,2,'2025-10-10 08:37:12.949960'),(4,3,'2025-10-10 08:37:12.949960'),(4,4,'2025-10-10 08:37:12.949960'),(4,8,'2025-10-10 08:37:12.949960'),(4,9,'2025-10-10 08:37:12.949960'),(4,10,'2025-10-10 08:37:12.949961'),(4,17,'2025-10-10 08:37:12.949961'),(4,19,'2025-10-10 08:37:12.949961'),(21,1,'2025-10-12 06:38:20.493347'),(21,2,'2025-10-12 06:38:20.493348'),(21,3,'2025-10-12 06:38:20.493348'),(22,3,'2025-10-14 16:55:26.435539'),(22,4,'2025-10-14 16:55:26.435539'),(22,5,'2025-10-14 16:55:26.435539'),(22,7,'2025-10-14 16:55:26.435539'),(22,14,'2025-10-14 16:55:26.435539'),(22,16,'2025-10-14 16:55:26.435539'),(22,17,'2025-10-14 16:55:26.435539'),(22,19,'2025-10-14 16:55:26.435539'),(22,21,'2025-10-14 16:55:26.435539'),(22,22,'2025-10-14 16:55:26.435539'),(22,23,'2025-10-14 16:55:26.435539'),(22,24,'2025-10-14 16:55:26.435539'),(23,2,'2025-10-14 16:21:32.794152'),(23,3,'2025-10-14 16:21:32.794189'),(23,5,'2025-10-14 16:21:32.794205'),(23,7,'2025-10-14 16:21:32.794189'),(23,9,'2025-10-14 16:21:32.794205'),(23,11,'2025-10-14 16:21:32.794189'),(23,18,'2025-10-14 16:21:32.794205'),(23,20,'2025-10-14 16:21:32.794206'),(23,24,'2025-10-14 16:21:32.794205'),(24,4,'2025-10-14 16:33:10.797704'),(24,6,'2025-10-14 16:33:10.797703'),(24,7,'2025-10-14 16:33:10.797704'),(24,9,'2025-10-14 16:33:10.797704'),(24,13,'2025-10-14 16:33:10.797704'),(24,19,'2025-10-14 16:33:10.797704'),(24,20,'2025-10-14 16:33:10.797704'),(24,21,'2025-10-14 16:33:10.797704'),(24,24,'2025-10-14 16:33:10.797704'),(28,1,'2025-10-14 16:35:20.261165'),(28,2,'2025-10-14 16:35:20.261166'),(28,3,'2025-10-14 16:35:20.261166'),(29,1,'2025-10-14 16:37:16.157628'),(29,5,'2025-10-14 16:37:16.157629'),(29,9,'2025-10-14 16:37:16.157629'),(29,14,'2025-10-14 16:37:16.157629'),(29,18,'2025-10-14 16:37:16.157629'),(29,22,'2025-10-14 16:37:16.157629'),(30,1,'2025-10-14 16:37:16.823553'),(30,5,'2025-10-14 16:37:16.823554'),(30,9,'2025-10-14 16:37:16.823554'),(30,14,'2025-10-14 16:37:16.823555'),(30,18,'2025-10-14 16:37:16.823555'),(30,22,'2025-10-14 16:37:16.823555'),(31,3,'2025-10-14 16:46:48.580897'),(31,7,'2025-10-14 16:46:48.580912'),(31,10,'2025-10-14 16:46:48.580912'),(31,14,'2025-10-14 16:46:48.580912'),(31,17,'2025-10-14 16:46:48.580912'),(31,21,'2025-10-14 16:46:48.580912'),(32,3,'2025-10-14 16:46:58.801460'),(32,7,'2025-10-14 16:46:58.801461'),(32,10,'2025-10-14 16:46:58.801461'),(32,14,'2025-10-14 16:46:58.801461'),(32,17,'2025-10-14 16:46:58.801461'),(32,21,'2025-10-14 16:46:58.801461'),(33,3,'2025-10-14 16:46:59.898077'),(33,7,'2025-10-14 16:46:59.898078'),(33,10,'2025-10-14 16:46:59.898078'),(33,14,'2025-10-14 16:46:59.898078'),(33,17,'2025-10-14 16:46:59.898078'),(33,21,'2025-10-14 16:46:59.898079'),(34,3,'2025-10-14 16:47:02.779274'),(34,7,'2025-10-14 16:47:02.779274'),(34,10,'2025-10-14 16:47:02.779274'),(34,14,'2025-10-14 16:47:02.779274'),(34,17,'2025-10-14 16:47:02.779274'),(34,21,'2025-10-14 16:47:02.779274'),(35,1,'2025-10-14 16:47:40.899943'),(35,2,'2025-10-14 16:47:40.899944'),(37,1,'2025-10-14 16:48:45.075890'),(40,2,'2025-10-15 05:17:04.906045'),(40,7,'2025-10-15 05:17:04.906034'),(40,10,'2025-10-15 05:17:04.906045'),(40,11,'2025-10-15 05:17:04.906044'),(40,19,'2025-10-15 05:17:04.906045'),(40,20,'2025-10-15 05:17:04.906045'),(40,22,'2025-10-15 05:17:04.906045'),(42,1,'2025-11-27 04:52:26.254084'),(42,5,'2025-11-27 04:52:26.254101'),(42,10,'2025-11-27 04:52:26.254101'),(43,1,'2025-11-27 04:55:29.536787'),(43,2,'2025-11-27 04:55:29.536788'),(43,7,'2025-11-27 04:55:29.536788'),(43,11,'2025-11-27 04:55:29.536788'),(43,17,'2025-11-27 04:55:29.536789'),(43,19,'2025-11-27 04:55:29.536788'),(43,21,'2025-11-27 04:55:29.536789'),(44,1,'2025-11-27 04:58:15.889656'),(44,5,'2025-11-27 04:58:15.889657'),(44,10,'2025-11-27 04:58:15.889657'),(45,1,'2025-11-27 04:59:47.788332'),(45,5,'2025-11-27 04:59:47.788332'),(45,10,'2025-11-27 04:59:47.788332'),(46,1,'2025-11-27 04:59:47.835051'),(46,5,'2025-11-27 04:59:47.835051'),(46,10,'2025-11-27 04:59:47.835052'),(47,1,'2025-11-27 05:00:13.055251'),(47,2,'2025-11-27 05:00:13.055251'),(47,5,'2025-11-27 05:00:13.055251'),(47,6,'2025-11-27 05:00:13.055251'),(47,7,'2025-11-27 05:00:13.055251'),(47,8,'2025-11-27 05:00:13.055251'),(47,10,'2025-11-27 05:00:13.055252'),(47,11,'2025-11-27 05:00:13.055252'),(48,1,'2025-11-27 05:12:12.088002'),(48,3,'2025-11-27 05:12:12.088003'),(48,5,'2025-11-27 05:12:12.088003'),(48,6,'2025-11-27 05:12:12.088003'),(49,1,'2025-11-27 05:16:17.102447'),(50,1,'2025-11-27 05:18:36.345991'),(51,1,'2025-11-27 05:20:33.993461'),(51,5,'2025-11-27 05:20:33.993462'),(52,1,'2025-11-27 05:21:35.523172'),(52,5,'2025-11-27 05:21:35.523173'),(52,11,'2025-11-27 05:21:35.523174'),(53,5,'2025-11-27 05:22:53.288437'),(54,1,'2025-11-27 05:33:55.913683'),(55,1,'2025-11-27 05:35:21.022117'),(56,1,'2025-11-27 05:35:55.944167'),(56,5,'2025-11-27 05:35:55.944167'),(57,1,'2025-11-27 05:57:49.814555'),(57,2,'2025-11-27 05:57:49.814556'),(57,5,'2025-11-27 05:57:49.814556'),(57,6,'2025-11-27 05:57:49.814556'),(58,1,'2025-11-27 05:58:53.055842'),(58,2,'2025-11-27 05:58:53.055843'),(59,1,'2025-11-27 05:59:40.730289'),(59,3,'2025-11-27 05:59:40.730290'),(59,6,'2025-11-27 05:59:40.730290'),(59,8,'2025-11-27 05:59:40.730290'),(60,1,'2025-11-27 06:02:59.637507'),(60,6,'2025-11-27 06:02:59.637512'),(60,11,'2025-11-27 06:02:59.637512'),(61,1,'2025-11-27 06:06:15.013615');
/*!40000 ALTER TABLE `RolePermissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Roles`
--

DROP TABLE IF EXISTS `Roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Roles` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `IsActive` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  PRIMARY KEY (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=62 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Roles`
--

LOCK TABLES `Roles` WRITE;
/*!40000 ALTER TABLE `Roles` DISABLE KEYS */;
INSERT INTO `Roles` VALUES (1,'Admin','Full system access',1,'2025-09-28 07:00:27.286890'),(2,'Manager','Department management access',1,'2025-09-28 07:00:27.286892'),(3,'Employee','Basic user access',1,'2025-09-28 07:00:27.286893'),(4,'My Role 1','asf asdf da s',1,'2025-10-10 08:37:12.907405'),(21,'Test Role','Test Description',1,'2025-10-12 06:38:20.480516'),(22,'My Role 2','',1,'2025-10-12 06:55:31.870862'),(23,'tt','tttttt',0,'2025-10-14 16:21:32.764070'),(24,'asrwe','twertre',0,'2025-10-14 16:33:10.782228'),(28,'Frontend Test Role','Role created from frontend test',0,'2025-10-14 16:35:20.249128'),(29,'ewt','rtreyery',0,'2025-10-14 16:37:16.143438'),(30,'ewt','rtreyery',0,'2025-10-14 16:37:16.803248'),(31,'dsag','sdgdf',0,'2025-10-14 16:46:48.532904'),(32,'dsag','sdgdf',0,'2025-10-14 16:46:58.781382'),(33,'dsag','sdgdf',0,'2025-10-14 16:46:59.877875'),(34,'dsag','sdgdf',0,'2025-10-14 16:47:02.761065'),(35,'New Test Role','Testing role creation',1,'2025-10-14 16:47:40.889829'),(36,'Simple Role','Simple test role',0,'2025-10-14 16:47:49.166088'),(37,'Debug Role','Debug test',0,'2025-10-14 16:48:45.064023'),(38,'Fixed Role','Role creation test',0,'2025-10-14 16:49:58.788648'),(39,'dsag','sdgdf',0,'2025-10-14 16:54:27.747585'),(40,'qwr','wet',0,'2025-10-14 16:55:04.688475'),(41,'Test Role','Test role for testing',0,'2025-10-14 17:10:09.103617'),(42,'New Test','Testing 27/11/25',0,'2025-11-27 04:52:26.228258'),(43,'sdrtg ','rdy dry dry',0,'2025-11-27 04:55:29.516607'),(44,'gg','gg',0,'2025-11-27 04:58:15.878389'),(45,'wert','wert',0,'2025-11-27 04:59:47.776787'),(46,'wert','wert',0,'2025-11-27 04:59:47.825111'),(47,'fdh','dg',0,'2025-11-27 05:00:13.043293'),(48,'sdg','sdg',0,'2025-11-27 05:12:12.076600'),(49,'ert','ert',0,'2025-11-27 05:16:17.090111'),(50,'adstfg','sdg',0,'2025-11-27 05:18:36.337705'),(51,'dfh','dfh',0,'2025-11-27 05:20:33.975422'),(52,'sgd','dfgh ',0,'2025-11-27 05:21:35.513454'),(53,'fghdfh','fjfgj',0,'2025-11-27 05:22:53.276350'),(54,'sdsd','sd',0,'2025-11-27 05:33:55.900966'),(55,'sdt','st',0,'2025-11-27 05:35:21.009393'),(56,'er','',0,'2025-11-27 05:35:55.931249'),(57,'Test Role Frontend','Testing frontend form',0,'2025-11-27 05:57:37.382380'),(58,'Test Complete Flow','Testing complete CRUD flow',0,'2025-11-27 05:58:53.044394'),(59,'sdg','gdf',0,'2025-11-27 05:59:40.716776'),(60,'sdfs','dfs',0,'2025-11-27 06:02:59.623565'),(61,'asdfgsdg','sdg',0,'2025-11-27 06:06:14.998456');
/*!40000 ALTER TABLE `Roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Schedules`
--

DROP TABLE IF EXISTS `Schedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Schedules` (
  `ScheduleId` int NOT NULL AUTO_INCREMENT,
  `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `StartDate` datetime(6) NOT NULL,
  `EndDate` datetime(6) NOT NULL,
  `AssignedToUserId` int NOT NULL,
  `Type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CreatedByUserId` int NOT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `UpdatedAt` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`ScheduleId`),
  KEY `IX_Schedules_AssignedToUserId` (`AssignedToUserId`),
  KEY `IX_Schedules_CreatedByUserId` (`CreatedByUserId`),
  CONSTRAINT `FK_Schedules_Users_AssignedToUserId` FOREIGN KEY (`AssignedToUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT,
  CONSTRAINT `FK_Schedules_Users_CreatedByUserId` FOREIGN KEY (`CreatedByUserId`) REFERENCES `Users` (`UserId`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Schedules`
--

LOCK TABLES `Schedules` WRITE;
/*!40000 ALTER TABLE `Schedules` DISABLE KEYS */;
INSERT INTO `Schedules` VALUES (1,'Updated Schedule','Updated description','2025-12-01 10:00:00.000000','2025-12-01 18:00:00.000000',1,'Updated','Active',1,0,'2025-09-28 12:41:41.000000','2025-11-27 10:05:24.070522'),(2,'Year-End Financial Review','Annual financial planning and tax preparation period','2025-12-15 08:00:00.000000','2025-12-31 18:00:00.000000',1,'Financial','Active',1,0,'2025-09-28 12:41:41.000000',NULL),(3,'Marketing Campaign Launch','Q1 2026 marketing campaign preparation and launch','2025-12-01 10:00:00.000000','2025-12-10 16:00:00.000000',1,'Marketing','Active',1,0,'2025-09-28 12:41:41.000000',NULL),(4,'Security Compliance Audit','Comprehensive security audit for healthcare systems','2025-12-08 09:00:00.000000','2025-12-12 17:00:00.000000',1,'Audit','Scheduled',1,0,'2025-09-28 12:41:41.000000',NULL),(5,'Updated Schedule','Updated description','2025-12-02 09:00:00.000000','2025-12-02 17:00:00.000000',1,'Updated','Active',1,1,'2025-09-28 12:55:04.000000','2025-11-27 10:05:38.201854'),(6,'Bangalore Tech Conference','Attend tech conference in Bangalore, meet with Priya and other IT clients','2025-12-10 08:00:00.000000','2025-12-12 20:00:00.000000',1,'Conference','Scheduled',1,0,'2025-09-28 12:55:04.000000',NULL),(7,'Delhi Investment Seminar','Conduct investment planning seminar for Delhi clients including Amit','2025-12-15 10:00:00.000000','2025-12-15 17:00:00.000000',1,'Seminar','Scheduled',1,0,'2025-09-28 12:55:04.000000',NULL),(8,'Kolkata Tax Workshop','Tax planning workshop for small business owners including Sunita','2025-12-20 09:00:00.000000','2025-12-20 16:00:00.000000',1,'Workshop','Scheduled',1,1,'2025-09-28 12:55:04.000000',NULL),(9,'cgdf','dfg','2025-09-29 00:00:00.000000','2025-10-01 00:00:00.000000',11,'Event','Scheduled',1,1,'2025-09-28 08:31:39.473353','2025-09-28 08:31:39.473380'),(10,'tt','dfyg eh','2025-10-01 00:00:00.000000','2025-10-04 00:00:00.000000',1,'Event','Scheduled',1,1,'2025-09-28 08:50:48.098263','2025-09-28 08:50:48.098291'),(11,'sdfds','Testing schedule','2025-10-08 00:00:00.000000','2025-10-10 00:00:00.000000',2,'Task','Scheduled',1,1,'2025-10-14 15:36:19.084587','2025-10-14 15:36:19.084613'),(12,'Test 1','xfgh dh d dfh dfgh d 1','2025-12-21 00:00:00.000000','2025-12-25 00:00:00.000000',16,'Task','Completed',1,1,'2025-11-24 17:16:37.239492','2025-11-24 17:17:09.975040'),(14,'Test Schedule','Test schedule description','2025-12-01 09:00:00.000000','2025-12-01 17:00:00.000000',1,'Test','Scheduled',1,0,'2025-11-27 10:05:24.018290','2025-11-27 10:05:24.018290'),(15,'Updated CRUD Schedule','Updated description','2025-12-01 10:00:00.000000','2025-12-01 18:00:00.000000',1,'Updated','Active',1,1,'2025-11-27 10:06:25.964074','2025-11-27 10:06:26.012766'),(16,'Employee Schedule','Created by employee','2025-12-01 08:00:00.000000','2025-12-01 16:00:00.000000',2,'Work','Scheduled',1,0,'2025-11-27 10:06:38.495942','2025-11-27 10:06:38.495942'),(17,'Admin Updated Schedule','Updated description','2025-12-01 10:00:00.000000','2025-12-01 18:00:00.000000',1,'Updated','Active',1,1,'2025-11-27 10:24:08.310396','2025-11-27 10:24:08.378786'),(18,'Test new 1','tAEvghd adjvaj 1','2025-12-01 00:00:00.000000','2025-12-05 00:00:00.000000',15,'Meeting','Completed',1,1,'2025-11-27 15:43:54.083915','2025-11-27 15:44:41.344102');
/*!40000 ALTER TABLE `Schedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `States`
--

DROP TABLE IF EXISTS `States`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `States` (
  `StateId` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) NOT NULL,
  `Code` varchar(10) NOT NULL,
  `CountryId` int NOT NULL,
  PRIMARY KEY (`StateId`),
  KEY `CountryId` (`CountryId`),
  CONSTRAINT `States_ibfk_1` FOREIGN KEY (`CountryId`) REFERENCES `Countries` (`CountryId`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `States`
--

LOCK TABLES `States` WRITE;
/*!40000 ALTER TABLE `States` DISABLE KEYS */;
INSERT INTO `States` VALUES (1,'Gujarat','GJ',1),(2,'Maharashtra','MH',1),(3,'Karnataka','KA',1),(4,'Tamil Nadu','TN',1),(5,'Delhi','DL',1),(6,'West Bengal','WB',1),(7,'Rajasthan','RJ',1),(8,'Uttar Pradesh','UP',1),(9,'Madhya Pradesh','MP',1),(10,'Bihar','BR',1),(11,'Odisha','OR',1),(12,'Punjab','PB',1),(13,'Haryana','HR',1),(14,'Andhra Pradesh','AP',1),(15,'Telangana','TG',1),(16,'Kerala','KL',1),(17,'Assam','AS',1),(18,'Jharkhand','JH',1),(19,'Chhattisgarh','CG',1),(20,'Himachal Pradesh','HP',1),(21,'California','CA',2),(22,'Texas','TX',2),(23,'Florida','FL',2),(24,'New York','NY',2),(25,'Pennsylvania','PA',2),(26,'Illinois','IL',2),(27,'Ohio','OH',2),(28,'Georgia','GA',2),(29,'North Carolina','NC',2),(30,'Michigan','MI',2),(31,'New Jersey','NJ',2),(32,'Virginia','VA',2),(33,'Washington','WA',2),(34,'Arizona','AZ',2),(35,'Massachusetts','MA',2),(36,'England','ENG',3),(37,'Scotland','SCT',3),(38,'Wales','WLS',3),(39,'Northern Ireland','NIR',3),(40,'Ontario','ON',4),(41,'Quebec','QC',4),(42,'British Columbia','BC',4),(43,'Alberta','AB',4),(44,'Manitoba','MB',4),(45,'Saskatchewan','SK',4),(46,'New South Wales','NSW',5),(47,'Victoria','VIC',5),(48,'Queensland','QLD',5),(49,'Western Australia','WA',5),(50,'South Australia','SA',5),(51,'Bavaria','BY',6),(52,'North Rhine-Westphalia','NW',6),(53,'Baden-Württemberg','BW',6),(54,'Lower Saxony','NI',6),(55,'Hesse','HE',6),(56,'Dubai','DU',16),(57,'Abu Dhabi','AZ',16),(58,'Sharjah','SH',16),(59,'Ajman','AJ',16),(60,'Fujairah','FU',16);
/*!40000 ALTER TABLE `States` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `UserRoles`
--

DROP TABLE IF EXISTS `UserRoles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `UserRoles` (
  `UserId` int NOT NULL,
  `RoleId` int NOT NULL,
  `AssignedAt` datetime(6) NOT NULL,
  `AssignedByUserId` int NOT NULL,
  PRIMARY KEY (`UserId`,`RoleId`),
  KEY `IX_UserRoles_RoleId` (`RoleId`),
  CONSTRAINT `FK_UserRoles_Roles_RoleId` FOREIGN KEY (`RoleId`) REFERENCES `Roles` (`Id`) ON DELETE CASCADE,
  CONSTRAINT `FK_UserRoles_Users_UserId` FOREIGN KEY (`UserId`) REFERENCES `Users` (`UserId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `UserRoles`
--

LOCK TABLES `UserRoles` WRITE;
/*!40000 ALTER TABLE `UserRoles` DISABLE KEYS */;
INSERT INTO `UserRoles` VALUES (1,1,'2025-09-28 07:00:27.286934',1),(2,3,'2025-09-28 12:47:17.000000',1),(3,3,'2025-09-28 12:47:17.000000',1),(4,2,'2025-09-28 12:47:17.000000',1),(5,2,'2025-09-28 12:47:17.000000',1),(6,3,'2025-09-28 12:47:17.000000',1),(7,3,'2025-09-28 12:47:17.000000',1),(8,3,'2025-09-28 12:54:25.000000',1),(9,2,'2025-09-28 12:54:25.000000',1),(10,3,'2025-09-28 12:54:25.000000',1),(11,2,'2025-11-27 09:22:58.078761',1),(12,3,'2025-10-10 08:18:25.287839',1),(13,21,'2025-11-25 07:23:50.681748',1),(14,3,'2025-10-10 08:18:25.819985',1),(15,3,'2025-10-10 08:18:26.074415',1),(16,4,'2025-11-24 17:35:19.760205',1);
/*!40000 ALTER TABLE `UserRoles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Users`
--

DROP TABLE IF EXISTS `Users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Users` (
  `UserId` int NOT NULL AUTO_INCREMENT,
  `FirstName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `LastName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `PasswordHash` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Role` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `IsActive` tinyint(1) NOT NULL,
  `IsDeleted` tinyint(1) NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  PRIMARY KEY (`UserId`),
  UNIQUE KEY `IX_Users_Email` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Users`
--

LOCK TABLES `Users` WRITE;
/*!40000 ALTER TABLE `Users` DISABLE KEYS */;
INSERT INTO `Users` VALUES (1,'Admin','User','kevilgandhi10@gmail.com','1234567890','$2a$11$35hEuJnlAKoTFDhc4Hb9fu96VJWX5XyjBYbn2RHoAUuSrNl.CKxc2','Admin',1,0,'2025-09-28 07:00:27.064151'),(2,'Jennifer','Lee','jennifer.lee@company.com','555-4001','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Employee',1,0,'2025-09-28 12:47:09.000000'),(3,'Daniel','White','daniel.white@company.com','555-4002','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Employee',1,0,'2025-09-28 12:47:09.000000'),(4,'Amanda','Taylor','amanda.taylor@company.com','555-4003','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Manager',1,0,'2025-09-28 12:47:09.000000'),(5,'Ryan','Miller','ryan.miller@company.com','555-4004','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Manager',1,0,'2025-09-28 12:47:09.000000'),(6,'Sarah','Clark','sarah.clark@company.com','555-4005','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Employee',1,0,'2025-09-28 12:47:09.000000'),(7,'Thomas','Harris','thomas.harris@company.com','555-4006','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Employee',1,0,'2025-09-28 12:47:09.000000'),(8,'Arjun','Mehta','arjun.mehta@company.com','+91-9876501001','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Employee',1,0,'2025-09-28 12:54:18.000000'),(9,'Kavya','Reddy','kavya.reddy@company.com','+91-9876501002','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Manager',1,0,'2025-09-28 12:54:18.000000'),(10,'Rohit','Agarwal','rohit.agarwal@company.com','+91-9876501003','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Employee',1,0,'2025-09-28 12:54:18.000000'),(11,'Neha','Joshi','neha.joshi@company.com','+91-9876501004','$2a$11$abcdefghijklmnopqrstuvwxyz123456789','Manager',1,0,'2025-09-28 12:54:18.000000'),(12,'Kevin','Anderson','kevin.anderson@company.com',NULL,'$2a$11$JZgXDyCuNGHRNCA3bNkArObewr9zf6gi6jQ.c/bQKXLpSXnmjjtLu','Employee',1,0,'2025-10-10 08:18:25.160536'),(13,'Rachel','Kim','rachel.kim@company.com',NULL,'$2a$11$Pcp8NWDJ/AEgoLgxzmi27O44u0pKTaI60In4XbUcjXvwKudylJhQK','Employee',1,0,'2025-10-10 08:18:25.545484'),(14,'Marcus','Johnson','marcus.johnson@company.com',NULL,'$2a$11$LIXuWAF3MFMR6Q2rgBd.ue5szNWgrLCNL/2gN5JA1/aE4S/Z7rhwS','Employee',1,0,'2025-10-10 08:18:25.808927'),(15,'Sophie','Turner','sophie.turner@company.com',NULL,'$2a$11$.YGtxSk7S4UbYM0LSqa2xOvPCPo/DMGIxXxBx9nFpdUWQGeMSv74O','Employee',1,0,'2025-10-10 08:18:26.052856'),(16,'Kevil','Gandhi','kevil@gmail.com',NULL,'$2a$11$aMukLKwYRo6oZI5IFendAOQtJKHu2RzsjmFIoTg7K9gX2Tjhccou6','Employee',1,0,'2025-10-12 07:23:38.918575');
/*!40000 ALTER TABLE `Users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'CrmSystem'
--

--
-- Dumping routines for database 'CrmSystem'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-02 11:21:41
