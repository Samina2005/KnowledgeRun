create table Teachers(
     id int,
     course_id varchar(50),
     sec_id INT NOT NULL,
     semester VARCHAR(10) NOT NULL,
     year INT NOT NULL,
     primary key(id,course_id,sec_id,semester,year),
     foreign key(course_id) references Section(course_id),
     foreign key(sec_id) references Section(sec_id),
     foreign key(semester) references Section(semester),
     foreign key(year) references Section(year));


CREATE TABLE Teachers (
         id INT,
        course_id VARCHAR(50),
        sec_id INT NOT NULL,
         semester VARCHAR(10) NOT NULL,
         year INT NOT NULL,
         grade varchar(10),
         PRIMARY KEY(id, course_id, sec_id, semester, year),
		FOREIGN KEY (course_id, sec_id, semester, year)
             REFERENCES Section(course_id, sec_id, semester, year));
             
             
             
             
INSERT INTO Instructor (ID, name, dept_name, salary) VALUES
('1001', 'Dr. Alice Johnson', 'Computer Science', 75000.00),
('1002', 'Prof. Bob Smith', 'Mathematics', 70000.00),
('1003', 'Dr. Carol Williams', 'Physics', 72000.00),
('1004', 'Prof. David Brown', 'Chemistry', 68000.00),
('1005', 'Dr. Emma Davis', 'Biology', 69000.00),
('1006', 'Prof. Frank Miller', 'English', 65000.00),
('1007', 'Dr. Grace Wilson', 'History', 66000.00),
('1008', 'Prof. Henry Moore', 'Economics', 71000.00),
('1009', 'Dr. Ivy Taylor', 'Psychology', 67000.00),
('1010', 'Prof. Jack Anderson', 'Engineering', 78000.00);




INSERT INTO Student (ID, name, dept_name, tot_cred) VALUES
('9001', 'John Doe', 'Computer Science', 45),
('9002', 'Jane Smith', 'Mathematics', 60),
('9003', 'Mike Johnson', 'Physics', 30),
('9004', 'Sarah Brown', 'Chemistry', 75),
('9005', 'Tom Wilson', 'Biology', 40),
('9006', 'Lisa Davis', 'English', 55),
('9007', 'Chris Miller', 'History', 35),
('9008', 'Anna Moore', 'Economics', 50),
('9009', 'Kevin Taylor', 'Psychology', 65),
('9010', 'Maria Garcia', 'Engineering', 25);


INSERT INTO Advisor (s_id, i_id) VALUES
('9001', '1001'),
('9002', '1002'),
('9003', '1003'),
('9004', '1004'),
('9005', '1005'),
('9006', '1006'),
('9007', '1007'),
('9008', '1008'),
('9009', '1009'),
('9010', '1010');



INSERT INTO Section (course_id, sec_id, semester, year, building, room_number, time_slot_id) VALUES
('CS101', '01', 'Fall', 2023, 'Watson Hall', 101, 1),
('CS201', '01', 'Spring', 2024, 'Watson Hall', 102, 2),
('MATH101', '01', 'Fall', 2023, 'Euler Building', 201, 3),
('PHYS101', '01', 'Spring', 2024, 'Newton Hall', 301, 4),
('CHEM101', '01', 'Fall', 2023, 'Marie Curie Lab', 101, 5),
('BIO101', '01', 'Spring', 2024, 'Darwin Center', 205, 6),
('ENG101', '01', 'Fall', 2023, 'Shakespeare Hall', 110, 7),
('HIST101', '01', 'Spring', 2024, 'Lincoln Building', 150, 8),
('ECON101', '01', 'Fall', 2023, 'Smith Hall', 220, 9),
('ENGR101', '01', 'Spring', 2024, 'Tesla Building', 305, 10);



INSERT INTO Teachers (ID, course_id, sec_id, semester, year) VALUES
('7001', 'CS101', '01', 'Fall', 2023),
('7001', 'CS201', '01', 'Spring', 2024),
('7002', 'MATH101', '01', 'Fall', 2023),
('7003', 'PHYS101', '01', 'Spring', 2024),
('1004', 'CHEM101', '01', 'Fall', 2023),
('1005', 'BIO101', '01', 'Spring', 2024),
('1006', 'ENG101', '01', 'Fall', 2023),
('1007', 'HIST101', '01', 'Spring', 2024),
('1008', 'ECON101', '01', 'Fall', 2023),
('1010', 'ENGR101', '01', 'Spring', 2024);



INSERT INTO Takes (ID, course_id, sec_id, semester, year, grade) VALUES
('9001', 'CS101', '01', 'Fall', 2023, 'A'),
('9002', 'MATH101', '01', 'Fall', 2023, 'B+'),
('9003', 'PHYS101', '01', 'Spring', 2024, 'A-'),
('9004', 'CHEM101', '01', 'Fall', 2023, 'B'),
('9005', 'BIO101', '01', 'Spring', 2024, 'A'),
('9006', 'ENG101', '01', 'Fall', 2023, 'B+'),
('9007', 'HIST101', '01', 'Spring', 2024, 'A-'),
('9008', 'ECON101', '01', 'Fall', 2023, 'B'),
('9009', 'CS101', '01', 'Fall', 2023, 'A-'),
('9010', 'ENGR101', '01', 'Spring', 2024, 'B+');


SELECT Student.name, Takes.course_id FROM Student NATURAL JOIN Takes;

SELECT Instructor.name, course.title FROM Instructor INNER JOIN course ON Instructor.dept_name = course.dept_name;

SELECT course.course_id, course.title, prereq.prereq_id FROM course
LEFT OUTER JOIN prereq ON course.course_id = prereq.course_id;


ALTER TABLE Student
ADD CONSTRAINT chk_tot_cred_nonnegative
CHECK (tot_cred >= 0);



ALTER TABLE course ADD CONSTRAINT fk_dept_name FOREIGN KEY (dept_name)
REFERENCES department(dept_name) ON DELETE CASCADE;



CREATE INDEX idx_dept_name ON Instructor(dept_name);


CREATE USER 'Amit'@'localhost' IDENTIFIED BY 'hello@2005';

