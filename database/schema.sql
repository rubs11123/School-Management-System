-- School Management Database Schema

CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    contact VARCHAR(15) NOT NULL,
    image TEXT,
    email_id VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Add indexes for better performance
CREATE INDEX idx_city ON schools(city(50));
CREATE INDEX idx_state ON schools(state(50));
CREATE INDEX idx_email ON schools(email_id);

-- Sample data (optional)
INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES
('Springfield Elementary School', '123 School Street, Springfield', 'Springfield', 'Illinois', '5551234567', 'admin@springfield-elem.edu', NULL),
('Oakwood High School', '456 Oak Avenue, Oakwood', 'Oakwood', 'California', '5559876543', 'info@oakwood-high.edu', NULL),
('Riverside Middle School', '789 River Road, Riverside', 'Riverside', 'Texas', '5551122334', 'contact@riverside-middle.edu', NULL);
