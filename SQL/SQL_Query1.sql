select SYSTEM_USER as login_user

select 'Hello World'
select N'Hello World'
select N' मानव अधिकारों'

select @@VERSION as SQLServerVersion,
DB_Name() as current_database,
SYSTEM_USER  as login_name

CREATE DATABASE  TodoAppDB

CREATE TABLE Users(
UserID int IDENTITY(1,1) CONSTRAINT PK_Users PRIMARY KEY,
FullName nvarchar (100) NOT NULL,
Email nvarchar (150) NOT NULL,
CreatedAt datetime2
CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
CONSTRAINT UQ_Users_Email UNIQUE (Email))

CREATE TABLE dbo.Categories(
CategoriesID int IDENTITY(1,1) CONSTRAINT PK_Categories PRIMARY KEY,
CategoryName nvarchar (50) NOT NULL,
CONSTRAINT UQ_Categories_CategoryName UNIQUE (CategoryName)
);
  
CREATE TABLE dbo.Tasks(
 TaskID int IDENTITY(1,1) CONSTRAINT PK_Tasks PRIMARY KEY,
 Title nvarchar(150) NOT NULL,
 Description nvarchar(500) NULL,
 UserID int NOT NULL,
 CategoriesID int NOT NULL,
 Status nvarchar(20) CONSTRAINT DF_Tasks_Status DEFAULT N'Pending',
 DueDate date NULL,
 CreateAt datetime2  CONSTRAINT DF_Tasks_CreateAt DEFAULT GETDATE(),
 CONSTRAINT FK_Tasks_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
 CONSTRAINT FK_Tasks_Categories FOREIGN KEY (CategoriesID) REFERENCES dbo.Categories(CategoriesID),
 CONSTRAINT CK_Tasks_Status CHECK( Status IN(N'Pending', N'In Progress', N'Completed'))
);
INSERT INTO Users (FullName,Email)
VALUES (N'Vaishnavi Moolya', N'vaishnavi.moolya25@ds.sce.edu.in'),
       (N'Parisa Gaikwad', N'parisa.gaikwad25@ds.sce.edu.in'),
       (N'Manasvi Moily', N'manasvi.moily25@ds.sce.edu.in')
INSERT INTO Categories (CategoryName)
VALUES (N'Personal'),
       (N'Work'),
       (N'Learning'),
       (N'Shopping')

INSERT INTO Tasks(Title,Description,UserID,CategoriesID)
VALUES (N'Read a Book', N'Book is about Rework',1,1),
       (N'pay bill', N'Electricity bill',2,1),
       (N'Vehicle Service', N'Book Appointment',3,1),
       (N'send email', N'Apply for leave',1,2 ),
       (N'farewell', N'colleague farewell', 2,2),
       (N'team lunch', N'team lunch',3,2),
       (N'learn javascript', N'DOM concept',1,3),
       (N'learn HTML', N'Tag concept',2,3),
       (N'learn CSS', N'styling the page',3,3)
      
