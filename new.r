# What is R?
#   R is a programming language often used for statistical computing
#   and graphical presentation to analyze and visualize data

############## R Syntax #############
# To output text, it must be in single or double quotes e.g
"Hello World"

#To output numbers, just type without quotes e.g
5 + 10

####################   Variables   ###############
# To assign a value to a varaible, (use <- sign or = sign)

name <- "John"
age <- 40

name  #output "John"
age   #output 40


#####################     Concatenate Elements   ###################
# To concatenate, or join, two or more elements, by using paste() function
# To combine both text and a variable, R uses (,)

text <- "awesome"
paste("R is", text)   #output "R is awesome"

num1 <- 5
num2 <- 10
num1 + num2    #output 15

num <- 5
text <- "Some text"
num + text
#output "Error in num + text: non-numeric argument to binary operatior




##################    Data Types   #######################

numeric <- 5.5
integer <- 5L
character <- "Hello"
logical <- TRUE
complex <- 2 + 3i
# To check the data type of a variable, use class() function
class(numeric)    #output "numeric"
class(integer)    #output "integer"
class(character)  #output "character"

#######################   Math   #####################
10 + 5   #addition
10 - 5   #subtraction
10 * 5   #multiplication
10 / 5   #division

##################    Built in Math  #########################
max(5, 10, 15)   #output 15
min(5, 10, 15)   #output 5
abs(-5)         #output 5
sqrt(25)       #output 5
round(5.678, 2)  #output 5.68
floor(5.678)     #output 5 i.e round down
ceiling(5.678)   #output 6 # i.e round up




#######################   Vectors   ########################
# A vector is a sequence of data elements of the same basic type
# To create a vector, use c() function
# To create a numeric vector
numeric_vector <- c(1, 2, 3, 4, 5)
# To create a character vector
character_vector <- c("apple", "banana", "cherry")
# To create a logical vector
logical_vector <- c(TRUE, FALSE, TRUE)
# To create a complex vector
complex_vector <- c(1 + 2i, 3 + 4i, 5 + 6i)


###To create a vector with numberical values in a sequence, use the : operator

numbers <- (1:10)
numbers #output 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
#   OR
# Using seq() function
numbers <- seq(1, 10)
numbers #output 1, 2, 3, 4, 5, 6, 7, 8, 9, 10

###### To access elements of a vector, use square brackets []
# To access the first element of a vector
numbers[1]  #output 1
# To access the first three elements of a vector
numbers[1:3]  #output 1, 2, 3
# To access the last element of a vector
numbers[length(numbers)]  #output 10
# To access the last three elements of a vector
numbers[(length(numbers) - 2):length(numbers)]  #output 8, 9, 10


###############    Mean, Median   ##################

x <- c(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
mean(x)   #output 5.5
median(x) #output 5.5