
const spinner = document.getElementById('spinner');




function hrCall(){ 
     
     //To handle asynchronous behaviour of promise we will use promise 
      spinner.classList.remove('d-none');
     return new Promise((resolve ,reject)=>{ 
                       
        setTimeout(() => {
              let success = Math.random() > .5 ;

              if(success){ 
                 let res="hr call is  successfully.....! ";
                 resolve(res);
              }else{ 
                 let err =`hr call is  failed.....!!!`
                 reject(err);
              }
               

           }, 400);

    })           
} 

function firstRound(){ 
     
     //To handle asynchronous behaviour of promise we will use promise 
      spinner.classList.remove('d-none');
     return new Promise((resolve ,reject)=>{ 
                       
        setTimeout(() => {
              let success = Math.random() > .5 ;

              if(success){ 
                 let res="first round is successfully.....! ";
                 resolve(res);
              }else{ 
                 let err =`first round is failed.....!!!`
                 reject(err);
              }
               

           }, 400);

    })           
} 

function secondRound(){ 
    return new Promise((resolve,reject)=>{
       let success = Math.random() > .5 ;
        
         setTimeout(() => {
            if(success){ 
                let res = 'second round is  fetched successfully...!'; 
                 resolve(res); 
             }else{
                 let err =`second round is  fetched failed`
                reject(err);
             } 
        
           },300);
        })

}





function finalRound(){ 
      return new Promise((resolve,reject)=>{ 
        let success =Math.random() > .5 ;
        setTimeout(() => {
           
            if(success){ 
             let res =`final round  is successfully...!`
             resolve(res) ;
            }else{ 
                let err= 'final round  is failed....!'
                 reject(err);
            }
            
        }, 200);    
         
       })
} 



//promise chaining......


fetchProductId() 
        .then((res)=>{ 
              console.log(res)
              
              return firstRound() ;
         })
         
        .then((res)=>{ 
              console.log(res); 
               return secondRound() ;
            })
        .then((res)=>{ 
              console.log(res); 
              swal.fire({ 
                 title:res , 
                 icon:'success', 
                 timer:2000
             })
              return finalRound() ;
              
        })
        .catch((err)=>{ 
             console.log(err);
             swal.fire({ 
                 title:err , 
                 icon:'error', 
                 timer:2000
             })
          })
        .finally(()=>{ 
           spinner.classList.add('d-none');
        }) 






