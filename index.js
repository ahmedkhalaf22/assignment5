const express= require("express")
const app= express()
const mysql=require("mysql2")

const connection=mysql.createConnection({
    host:"localhost",
    port:3306,
    database:"retail_store",
    user:"root",
    password:""
})

// const query2 = "ALTER TABLE Products ADD COLUMN Category VARCHAR(200)"

// connection.execute(query2,(err,result)=>{
//     if(err){
//         console.log(err);
        
//     }else{
//         console.log(result);
        
//     }
// })

// const query3 = "ALTER TABLE Products DROP COLUMN Category"

// connection.execute(query3,(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
        
//      }

// })


// const query4 = "ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)"


// connection.execute(query4,(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
        
//      }

// })



// const query5 = "ALTER TABLE Products MODIFY COLUMN ProductName text  NOT NULL"

// connection.execute(query5,(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
        
//      }

// })


// const query6_1 = "INSERT INTO Suppliers  VALUES (null,'FreshFoods', '01001234567')"


// connection.execute(query6_1(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
        
//      }

// })

//  const query6_2 = "INSERT INTO Products  VALUES (null,'Milk', 15.00, 50, 1),(null,'Bread', 10.00, 30, 1),(null,'Eggs', 20.00, 40, 1)"


// connection.execute(query6_2,(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
        
//      }
// })



//  const query6_3 = "INSERT INTO Sales  VALUES (null,(SELECT ProductID FROM Products WHERE ProductName = 'Milk'),2, '2025-05-20')"


// connection.execute(query6_3,(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
        
//      }
// })



// const query7 = "UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'"

// connection.execute(query7,(err,result)=>{
//          if(err){
//          console.log(err);
        
//      }else{
//          console.log(result);
//      }
        
//      })


// const query8="DELETE FROM products WHERE ProductName = 'Eggs'"
// connection.execute(query8,(err,result)=>{
//     if(err){
//           console.log(err);
        
//       }else{
//           console.log(result);
//       }
// })



// const query9="SELECT ProductID, SUM(QuantitySold) AS TotalSold FROM Sales GROUP BY ProductID"


// connection.execute(query9,(err,result)=>{
//     if(err){
//           console.log(err);
        
//       }else{
//           console.log(result);
//       }
// })



// const query11="SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"

//  connection.execute(query11,(err,result)=>{
//      if(err){
//            console.log(err);
        
//        }else{
//            console.log(result);
//        }
//  })


// const query12="SELECT * FROM Products WHERE ProductID NOT IN (SELECT ProductID FROM Sales)"

//  connection.execute(query12,(err,result)=>{
//      if(err){
//            console.log(err);
        
//        }else{
//            console.log(result);
//        }
//  })

// const query14_1 = "CREATE USER 'store_manager'@'localhost' IDENTIFIED BY '1234'"

//   connection.execute(query14_1,(err,result)=>{
//       if(err){
//             console.log(err);
        
//         }else{
//             console.log(result);
//         }
//   })

// const query14_2 = "GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost'"
//   connection.execute(query14_2,(err,result)=>{
//       if(err){
//             console.log(err);
        
//         }else{
//             console.log(result);
//         }
//   })


// const query15 = "REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost'";

//    connection.execute(query15,(err,result)=>{
//        if(err){
//              console.log(err);
        
//          }else{
//              console.log(result);
//          }
//    })



// const query16 = "GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost'"

//     connection.execute(query16,(err,result)=>{
//         if(err){
//               console.log(err);
        
//           }else{
//               console.log(result);
//           }
//     })


const port=3000
app.listen(port,()=>{
    console.log("application is running on port",port);
    
})