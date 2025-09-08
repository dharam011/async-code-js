// // // // // // let p1=new Promise((res,rej)=>{
// // // // // // console.log("instagram data not found");
// // // // // // rej();
// // // // // // })
// // // // // // p1.then(()=>{
// // // // // //     console.log("data is resolved");
// // // // // // }).catch(()=>{
// // // // // //     console.log("data is rejected");
// // // // // // });

// // // // // function stepOne(){
// // // // //     return new Promise((res,rej)=>{
// // // // //         console.log("step one is resolved")
// // // // //         res();
// // // // //     })
// // // // // }

// // // // // function stepTwo(){
// // // // //     return new Promise((res, rej)=>{
// // // // //        console.log("step two is resolved")
// // // // //        res();
// // // // //     })
// // // // // }  

// // // // // function stepThree(){
// // // // //     return new Promise((res, rej)=>{
// // // // //         console.log("step three is resolved");
// // // // //         res();
// // // // //     })
// // // // // }

// // // // // stepOne().then(stepTwo).then(stepThree).then(()=>{
// // // // //     console.log("all steps are resolved");
// // // // // });


// // // // function stepOne(){
// // // //     return new Promise((res)=>{
// // // //         setTimeout(()=>{
// // // //             console.log("stepone resolved ");
// // // //         },1000)
// // // //         res();
// // // //     })
// // // // }

// // // // function stepTwo(){
// // // //     return new Promise((res)=>{
// // // //         setTimeout(()=>{
// // // //             console.log("steptwo resoved");
// // // //             res();
// // // //         },2000)
// // // //     })
// // // // }

// // // // function stepThree (){
// // // //     return new Promise((res)=>{
// // // //         setTimeout(()=>{
// // // //             console.log("step three resolved ")
// // // // res();
// // // //         },3000)
// // // //     })
// // // // }
// // // // stepOne().then(stepTwo).then(stepThree).then(()=>{
// // // //     console.log("all steps are done")
// // // // }).catch(()=>{
// // // //     console.log("something went wrong")
// // // // })




// // // ///login check
 
// // // function Login(Username, Password){
// // //     return new Promise((res,rej)=>{
// // //         setTimeout(()=>{
           
// // //             if(Username ==="Dharam" && Password==="7556"){
// // //                 res("login successfull");

// // //             }
// // //             else{
// // //                 rej("Dharam ko bhej");
// // //             }
// // //         },1000)
// // //     })
// // // }


// // // Login("Dharam" , "7576")
// // // .then((msg) =>console.log(msg))
// // // .catch((msg) =>console.log(msg));



// // // pizza delivery 
// // let success= Math.random()>0.5;
// // function deliver(success){
// //     return new Promise ((res, rej)=>{
// //         setTimeout(()=>{
// //             if(success){
// //                 res("delivered")
// //             }
// //             else{
// //                 rej("lagta h leke bhag gya delivery valal");
// //             }
// //         },2000 )
// //     })
// // }
// // deliver(success).then((msg)=>{
// //     console.log(msg);
// // }).catch((msg)=>{
// //     console.log(msg);
// // })


// function getUser(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             res({id:1, name:"dharam"})
//         },2000)
//     })
// }

// function getPosts(userId){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//                 res(["tittle 1", "title 2"]);
//         },1000);
//     })

// }

// function getComments(postId){
//               return new Promise((res,rej)=>{
//                 setTimeout(()=>{
//                     res(["nice", "chutitye"]);
//                 },1000)
//               })
// }

// getUser().then(function(data){
//     console.log(data);
//     return getPosts(data.id);

// }).then(function(titles){
//     console.log(titles)
//     return getComments("kuch bhi");
// }).then(function(cmts){
//     console.log(cmts);
  
    
// }).finally(()=>{
//     console.log("everything is executed ")
// })



function fakeApiCall (endpoints){
    const data ={
        users:["dharam","daksh","raj"],
        posts:["hey buddy","meri shadi", "uski suhagrat"],
    };
    let delay = Math.random()*2000+1000;
    return new Promise(function(res,rej){
        setTimeout(function(){
            res(data[endpoints])
        },delay);
    })

}

fakeApiCall("users").then(function(data){
    console.log(data);
    return fakeApiCall("posts");
})

fakeApiCall("posts").then(function(data){
    console.log(data);
    return fakeApiCall("posts");
})