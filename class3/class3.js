//--------------------------Dictonary------------------------
//Dictonary means where we can store lot of data. But here along with data we also store keys(means variables where all data are stored seperately).
//Reasaon for key :if we want to use any particular data we can get that using variable(key).
//mention the meaning of the data or variables tells the menaing of the data.all
//syntax for dictonary : var dictonaryname={
//"key1": data1,  // key means variable not only data is stored in key1 but also it tells the meaning of that data
//"key2":data2  //keyname can be anything as its variable
//}

//on left side variable comes and on right side data comes
//Example : create dictonary where we store the details of an employee
//Dictonary are also called as object
var employee={
   "name" : "John",//John data is stored in anme variable but if we give relevant name to key it also tells the meaning like real time dictonary
   "Emp_id": "1",
   "Salary": 123334
}

//get name John data with key 
//syntax to get data : dictonaryname[keyname]
document.write(employee["name"]+"<br>")

//----------------------------Arrays------------------------------
//Arrays are same as list in python where we can store lot of data. Arrays does stores keys.. It only stores data.
//[] is used to store data.
//To get certain data:
//We use index value(position number). Every data has been by default given the index value which starts from zero.
// so data which comes first has zero index value, followed by 1 and so on....
//Whenver we need to gte sny specific data just write there index value
//syntax : var arrayname=[data1, data2, data3, data4, data5.....]. Different data can be stored together string, number, boolean
//no limit to store data in array and dictonary
//Example

var arr=[100, "hello",True, "World"]

//Get world
document.write(arr[3])

//------------------------------Functions--------------------------------
//Functions is to do some work. There are two types of function. 
//1. Inbuilt Function : These are those function which are already there in Javascript, we just need to call, there names and we can use it. 
//Each function is doing some thing for us. eg : document.write(), console.log() etc..all
// Function has a name() with them. 

//2 User-defined Functions : These functions are created by user or coder itself.
//Reason
//1. if we are lookig for a functions but that is not there then we can try creating our own function.
//2. Own function means we create a group  where we store all,code together. 
//Whenver we want to use that code we can use by calling the function.
//copy and paste can be done but it will make our code bigger. so if we store our cdoe in function and later whenver we want to msue just write the functioname

//syntax : function functioname(){code blocks}

//create a function witn the anme math and inside that create variable to store valuye and 
function math(){
var num=10
if(num>10){
 document.write("its greter");
}
else{
 document.write("its smaller");
}
}
// First way : if want to ue the code three we have copy and paste.
//second way : store in function and call math function three times
math()
math()
math()

//create a function with the name student. create an array and dictonary inside them and print there third element of array. call the function later.

function student(){
   var arr1 =[11,12,13,14,15,16]
   document.write(arr1[2])

   var dict={
   "name":"John1",
   "marks":100,
   "age":13
   }
 document.write(dict["age"])
}

student()

 //ASSIGNMENT
        //create a function with the name of hello. inside that create variable number and store marks in that. pint the variable. call the function
        //create an array with where you need to store any 10 numbers. get the 9 element and print it on screen.

   function hello(){
   var num = 100
   document.write(num)
   }
   
   hello()
   var arr1=[1,2,3,4,5,6,7,8,9,10]
   document.write(arr1[8])

