-- Insert all 23 lessons with intro video IDs
INSERT INTO lessons (title, description, videoId, orderIndex, category, createdAt) VALUES
('What is a Fraction?', 'Learn the basics of fractions and how to identify them', '7cb39632-b8ab-461b-bba4-9d981721f770', 1, 'Mathematics', NOW()),
('Equivalent Fractions', 'Understand equivalent fractions and how to find them', 'e6a919c0-9d3e-43ec-8b12-38751d2a2d8e', 2, 'Mathematics', NOW()),
('Addition and Subtraction of Fractions', 'Master adding and subtracting fractions with same and different denominators', '852e229d-b96a-49ed-b092-4dc23d8eaec4', 3, 'Mathematics', NOW()),
('Multiplication of Fractions', 'Learn how to multiply fractions step by step', 'a3f6b333-6002-4fb6-a1a8-75bc8a6d1ac4', 4, 'Mathematics', NOW()),
('Division of Fractions', 'Master division of fractions using the keep-change-flip method', '57bd365b-6b61-4084-8d00-529fb0db1dc4', 5, 'Mathematics', NOW()),
('BODMAS', 'Learn the order of operations: Brackets, Orders, Division, Multiplication, Addition, Subtraction', '1bf31a0d-0f5e-4c16-b4aa-96f4577b766c', 6, 'Mathematics', NOW()),
('What is a Decimal?', 'Introduction to decimal numbers and place values', '5cecbb18-98e5-4a5a-a57b-11d0a7df6129', 7, 'Mathematics', NOW()),
('Adding Decimals', 'Learn to add decimal numbers accurately', '7c06eade-a6a5-4a79-b164-5b8bd3a2933b', 8, 'Mathematics', NOW()),
('Subtraction of Decimals', 'Master subtracting decimal numbers', 'a0cc02f1-8355-4afa-b89c-3d3508241607', 9, 'Mathematics', NOW()),
('Ordering Decimals', 'Learn to compare and order decimal numbers', 'b3433d9b-5d2f-4d83-a571-5d5651a56159', 10, 'Mathematics', NOW()),
('Changing Fractions to Decimals', 'Convert fractions to decimal form', '9da0183e-911e-40ec-ba16-946c55c46f52', 11, 'Mathematics', NOW()),
('Percentages are Special Fractions', 'Understand percentages as fractions out of 100', '05f0ff76-892d-4c75-8845-ac7d10dac24d', 12, 'Mathematics', NOW()),
('Factors and Multiples', 'Learn about factors and multiples of numbers', 'e9e61563-4825-44b5-9dbc-fe2073c95e51', 13, 'Mathematics', NOW()),
('The Factor Tree', 'Use factor trees to find prime factorization', '8db02d8e-d9a1-46ab-b7a5-ef127a1e00bd', 14, 'Mathematics', NOW()),
('Highest Common Factor (HCF)', 'Find the HCF of two or more numbers', '191857b2-c0d5-4b5b-be86-429acbfef425', 15, 'Mathematics', NOW()),
('Lowest Common Multiple (LCM)', 'Find the LCM of two or more numbers', 'c08ddcf4-65c1-4e96-a032-08633595e21d', 16, 'Mathematics', NOW()),
('HCF and LCM of Large Numbers', 'Find HCF and LCM using prime factorization for large numbers', '04ee6ac4-2503-4c41-91b4-f3f4010ae9c9', 17, 'Mathematics', NOW()),
('Square and Cube Roots', 'Understand and calculate square and cube roots', 'f863006b-0b1b-43da-a536-75458f6ee5ce', 18, 'Mathematics', NOW()),
('Prime and Composite Numbers', 'Identify and classify prime and composite numbers', '306b7570-8e9c-4225-b421-8944379ada3b', 19, 'Mathematics', NOW()),
('Directed Numbers', 'Work with positive and negative numbers on a number line', 'd6384b26-3f39-4011-a46d-5f374dd2fb94', 20, 'Mathematics', NOW()),
('Multiplication of Directed Numbers', 'Master multiplication with positive and negative numbers', 'f098b391-0070-4885-8624-f88bb430d18a', 21, 'Mathematics', NOW()),
('The Number Line', 'Use number lines to understand integers and operations', '1546dfa1-03d9-477e-b4d0-9b703ac8fb0b', 22, 'Mathematics', NOW()),
('Multiplication by Two Digits', 'Learn efficient methods for multiplying by two-digit numbers', '3916da3d-78aa-46c2-8893-68b5ebb47bcf', 23, 'Mathematics', NOW());

-- Create sample exercises for each lesson (30 per lesson - 10 easy, 10 medium, 10 challenging)
-- This is a template - actual exercises would be imported from lesson HTML files

SELECT 'Lessons imported successfully!' as status;
