// let promise= new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let success=false;
//         if(success){
//             resolve("task completed");
//         }
//         else{

//             reject("task rejected");}
//         }
// ,1000)
// });
// promise.then(result=>{
//     console.log(result);
    
// }).catch(error=>{
//     console.log(error);
    
// })

function placeOrder(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{

            // console.log("order placed");
            resolve("ORDER PLACED");
        },1000);
        
    
})}
function processPayment(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{

            // console.log("process payment");
            resolve("PROCESS PAYMENT");
        },1000);
        
    
})}
function sendEmail(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            // console.log("email sent");
            
            resolve("EMAIL SENT");
        },1000)
    })
}
function inventoryUpdate(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            // console.log("email sent");
            
            resolve("INVENTORY UPDATED");
        },1000)
    })
}
placeOrder().then(result=>{
    console.log(result);
    return processPayment();
}).then(result=>{
    console.log(result);
    return inventoryUpdate();

    
}).then(result=>{
    console.log(result);
    return sendEmail();
    
}).then(result=>{
    console.log(result);
    
})

