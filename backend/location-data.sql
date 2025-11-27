-- Comprehensive Location Data for CRM System
-- This script adds production-ready country, state, and city data

USE CrmSystem;

-- Clear existing location data (optional - remove if you want to keep existing data)
-- DELETE FROM Cities;
-- DELETE FROM States;
-- DELETE FROM Countries;

-- Insert Countries
INSERT IGNORE INTO Countries (CountryId, Name, Code) VALUES
(1, 'India', 'IN'),
(2, 'United States', 'US'),
(3, 'United Kingdom', 'UK'),
(4, 'Canada', 'CA'),
(5, 'Australia', 'AU'),
(6, 'Germany', 'DE'),
(7, 'France', 'FR'),
(8, 'Japan', 'JP'),
(9, 'China', 'CN'),
(10, 'Brazil', 'BR'),
(11, 'Mexico', 'MX'),
(12, 'Italy', 'IT'),
(13, 'Spain', 'ES'),
(14, 'Netherlands', 'NL'),
(15, 'Singapore', 'SG'),
(16, 'United Arab Emirates', 'AE'),
(17, 'South Africa', 'ZA'),
(18, 'Russia', 'RU'),
(19, 'South Korea', 'KR'),
(20, 'Thailand', 'TH');

-- Insert States for India
INSERT IGNORE INTO States (StateId, Name, Code, CountryId) VALUES
-- India States
(1, 'Gujarat', 'GJ', 1),
(2, 'Maharashtra', 'MH', 1),
(3, 'Karnataka', 'KA', 1),
(4, 'Tamil Nadu', 'TN', 1),
(5, 'Delhi', 'DL', 1),
(6, 'West Bengal', 'WB', 1),
(7, 'Rajasthan', 'RJ', 1),
(8, 'Uttar Pradesh', 'UP', 1),
(9, 'Madhya Pradesh', 'MP', 1),
(10, 'Bihar', 'BR', 1),
(11, 'Odisha', 'OR', 1),
(12, 'Punjab', 'PB', 1),
(13, 'Haryana', 'HR', 1),
(14, 'Andhra Pradesh', 'AP', 1),
(15, 'Telangana', 'TG', 1),
(16, 'Kerala', 'KL', 1),
(17, 'Assam', 'AS', 1),
(18, 'Jharkhand', 'JH', 1),
(19, 'Chhattisgarh', 'CG', 1),
(20, 'Himachal Pradesh', 'HP', 1),

-- United States States
(21, 'California', 'CA', 2),
(22, 'Texas', 'TX', 2),
(23, 'Florida', 'FL', 2),
(24, 'New York', 'NY', 2),
(25, 'Pennsylvania', 'PA', 2),
(26, 'Illinois', 'IL', 2),
(27, 'Ohio', 'OH', 2),
(28, 'Georgia', 'GA', 2),
(29, 'North Carolina', 'NC', 2),
(30, 'Michigan', 'MI', 2),
(31, 'New Jersey', 'NJ', 2),
(32, 'Virginia', 'VA', 2),
(33, 'Washington', 'WA', 2),
(34, 'Arizona', 'AZ', 2),
(35, 'Massachusetts', 'MA', 2),

-- United Kingdom
(36, 'England', 'ENG', 3),
(37, 'Scotland', 'SCT', 3),
(38, 'Wales', 'WLS', 3),
(39, 'Northern Ireland', 'NIR', 3),

-- Canada Provinces
(40, 'Ontario', 'ON', 4),
(41, 'Quebec', 'QC', 4),
(42, 'British Columbia', 'BC', 4),
(43, 'Alberta', 'AB', 4),
(44, 'Manitoba', 'MB', 4),
(45, 'Saskatchewan', 'SK', 4),

-- Australia States
(46, 'New South Wales', 'NSW', 5),
(47, 'Victoria', 'VIC', 5),
(48, 'Queensland', 'QLD', 5),
(49, 'Western Australia', 'WA', 5),
(50, 'South Australia', 'SA', 5),

-- Germany States
(51, 'Bavaria', 'BY', 6),
(52, 'North Rhine-Westphalia', 'NW', 6),
(53, 'Baden-Württemberg', 'BW', 6),
(54, 'Lower Saxony', 'NI', 6),
(55, 'Hesse', 'HE', 6),

-- UAE Emirates
(56, 'Dubai', 'DU', 16),
(57, 'Abu Dhabi', 'AZ', 16),
(58, 'Sharjah', 'SH', 16),
(59, 'Ajman', 'AJ', 16),
(60, 'Fujairah', 'FU', 16);

-- Insert Cities
INSERT IGNORE INTO Cities (CityId, Name, StateId) VALUES
-- Gujarat Cities
(1, 'Ahmedabad', 1),
(2, 'Surat', 1),
(3, 'Vadodara', 1),
(4, 'Rajkot', 1),
(5, 'Gandhinagar', 1),
(6, 'Bhavnagar', 1),
(7, 'Jamnagar', 1),
(8, 'Junagadh', 1),
(9, 'Anand', 1),
(10, 'Bharuch', 1),

-- Maharashtra Cities
(11, 'Mumbai', 2),
(12, 'Pune', 2),
(13, 'Nagpur', 2),
(14, 'Nashik', 2),
(15, 'Aurangabad', 2),
(16, 'Solapur', 2),
(17, 'Kolhapur', 2),
(18, 'Sangli', 2),
(19, 'Thane', 2),
(20, 'Navi Mumbai', 2),

-- Karnataka Cities
(21, 'Bangalore', 3),
(22, 'Mysore', 3),
(23, 'Hubli', 3),
(24, 'Mangalore', 3),
(25, 'Belgaum', 3),
(26, 'Gulbarga', 3),
(27, 'Davangere', 3),
(28, 'Bellary', 3),
(29, 'Bijapur', 3),
(30, 'Shimoga', 3),

-- Tamil Nadu Cities
(31, 'Chennai', 4),
(32, 'Coimbatore', 4),
(33, 'Madurai', 4),
(34, 'Tiruchirappalli', 4),
(35, 'Salem', 4),
(36, 'Tirunelveli', 4),
(37, 'Erode', 4),
(38, 'Vellore', 4),
(39, 'Thoothukudi', 4),
(40, 'Dindigul', 4),

-- Delhi Cities
(41, 'New Delhi', 5),
(42, 'Delhi', 5),
(43, 'Gurgaon', 5),
(44, 'Noida', 5),
(45, 'Faridabad', 5),

-- West Bengal Cities
(46, 'Kolkata', 6),
(47, 'Howrah', 6),
(48, 'Durgapur', 6),
(49, 'Asansol', 6),
(50, 'Siliguri', 6),

-- California Cities (US)
(51, 'Los Angeles', 21),
(52, 'San Francisco', 21),
(53, 'San Diego', 21),
(54, 'San Jose', 21),
(55, 'Sacramento', 21),
(56, 'Oakland', 21),
(57, 'Fresno', 21),
(58, 'Long Beach', 21),
(59, 'Santa Ana', 21),
(60, 'Anaheim', 21),

-- Texas Cities (US)
(61, 'Houston', 22),
(62, 'Dallas', 22),
(63, 'San Antonio', 22),
(64, 'Austin', 22),
(65, 'Fort Worth', 22),
(66, 'El Paso', 22),
(67, 'Arlington', 22),
(68, 'Corpus Christi', 22),
(69, 'Plano', 22),
(70, 'Lubbock', 22),

-- New York Cities (US)
(71, 'New York City', 24),
(72, 'Buffalo', 24),
(73, 'Rochester', 24),
(74, 'Yonkers', 24),
(75, 'Syracuse', 24),
(76, 'Albany', 24),
(77, 'New Rochelle', 24),
(78, 'Mount Vernon', 24),
(79, 'Schenectady', 24),
(80, 'Utica', 24),

-- England Cities (UK)
(81, 'London', 36),
(82, 'Birmingham', 36),
(83, 'Manchester', 36),
(84, 'Liverpool', 36),
(85, 'Leeds', 36),
(86, 'Sheffield', 36),
(87, 'Bristol', 36),
(88, 'Newcastle', 36),
(89, 'Nottingham', 36),
(90, 'Leicester', 36),

-- Scotland Cities (UK)
(91, 'Edinburgh', 37),
(92, 'Glasgow', 37),
(93, 'Aberdeen', 37),
(94, 'Dundee', 37),
(95, 'Stirling', 37),

-- Ontario Cities (Canada)
(96, 'Toronto', 40),
(97, 'Ottawa', 40),
(98, 'Hamilton', 40),
(99, 'London', 40),
(100, 'Windsor', 40),
(101, 'Kitchener', 40),
(102, 'Mississauga', 40),
(103, 'Brampton', 40),
(104, 'Markham', 40),
(105, 'Vaughan', 40),

-- New South Wales Cities (Australia)
(106, 'Sydney', 46),
(107, 'Newcastle', 46),
(108, 'Wollongong', 46),
(109, 'Central Coast', 46),
(110, 'Maitland', 46),

-- Victoria Cities (Australia)
(111, 'Melbourne', 47),
(112, 'Geelong', 47),
(113, 'Ballarat', 47),
(114, 'Bendigo', 47),
(115, 'Shepparton', 47),

-- Bavaria Cities (Germany)
(116, 'Munich', 51),
(117, 'Nuremberg', 51),
(118, 'Augsburg', 51),
(119, 'Würzburg', 51),
(120, 'Regensburg', 51),

-- Dubai Cities (UAE)
(121, 'Dubai City', 56),
(122, 'Deira', 56),
(123, 'Bur Dubai', 56),
(124, 'Jumeirah', 56),
(125, 'Downtown Dubai', 56),

-- Abu Dhabi Cities (UAE)
(126, 'Abu Dhabi City', 57),
(127, 'Al Ain', 57),
(128, 'Ruwais', 57),
(129, 'Madinat Zayed', 57),
(130, 'Liwa', 57),

-- Additional Indian States Cities
-- Rajasthan
(131, 'Jaipur', 7),
(132, 'Jodhpur', 7),
(133, 'Udaipur', 7),
(134, 'Kota', 7),
(135, 'Ajmer', 7),

-- Uttar Pradesh
(136, 'Lucknow', 8),
(137, 'Kanpur', 8),
(138, 'Agra', 8),
(139, 'Varanasi', 8),
(140, 'Meerut', 8),
(141, 'Allahabad', 8),
(142, 'Bareilly', 8),
(143, 'Aligarh', 8),
(144, 'Moradabad', 8),
(145, 'Ghaziabad', 8),

-- Punjab
(146, 'Chandigarh', 12),
(147, 'Ludhiana', 12),
(148, 'Amritsar', 12),
(149, 'Jalandhar', 12),
(150, 'Patiala', 12),

-- Haryana
(151, 'Faridabad', 13),
(152, 'Gurgaon', 13),
(153, 'Panipat', 13),
(154, 'Ambala', 13),
(155, 'Yamunanagar', 13),

-- Kerala
(156, 'Thiruvananthapuram', 16),
(157, 'Kochi', 16),
(158, 'Kozhikode', 16),
(159, 'Thrissur', 16),
(160, 'Kollam', 16),

-- Andhra Pradesh
(161, 'Visakhapatnam', 14),
(162, 'Vijayawada', 14),
(163, 'Guntur', 14),
(164, 'Nellore', 14),
(165, 'Kurnool', 14),

-- Telangana
(166, 'Hyderabad', 15),
(167, 'Warangal', 15),
(168, 'Nizamabad', 15),
(169, 'Karimnagar', 15),
(170, 'Ramagundam', 15);

-- Verify the data
SELECT 
    c.Name as Country,
    COUNT(DISTINCT s.StateId) as States,
    COUNT(DISTINCT ci.CityId) as Cities
FROM Countries c
LEFT JOIN States s ON c.CountryId = s.CountryId
LEFT JOIN Cities ci ON s.StateId = ci.StateId
GROUP BY c.CountryId, c.Name
ORDER BY c.Name;
