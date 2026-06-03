
const spinner = document.getElementById('spinner');




function fetchProductId(){ 
     
     //To handle asynchronous behaviour of promise we will use promise 
      spinner.classList.remove('d-none');
     return new Promise((resolve ,reject)=>{ 
                       
        setTimeout(() => {
              let success = Math.random() > .5 ;

              if(success){ 
                 let res="Product Id fetched successfully.....! ";
                 resolve(res);
              }else{ 
                 let err =`Product Id fetched failed.....!!!`
                 reject(err);
              }
               

           }, 400);

    })           
} 

function fetchProductById(){ 
     
     //To handle asynchronous behaviour of promise we will use promise 
      spinner.classList.remove('d-none');
     return new Promise((resolve ,reject)=>{ 
                       
        setTimeout(() => {
              let success = Math.random() > .5 ;

              if(success){ 
                 let res="Product Id fetched successfully.....! ";
                 resolve(res);
              }else{ 
                 let err =`Product Id fetched failed.....!!!`
                 reject(err);
              }
               

           }, 400);

    })           
} 

function fetchProductDetails(){ 
    return new Promise((resolve,reject)=>{
       let success = Math.random() > .5 ;
        
         setTimeout(() => {
            if(success){ 
                let res = 'Product Details fetched successfully...!'; 
                 resolve(res); 
             }else{
                 let err =`Product Details fetched failed`
                reject(err);
             } 
        
           },300);
        })

}





function fetchProductReview(){ 
      return new Promise((resolve,reject)=>{ 
        let success =Math.random() > .5 ;
        setTimeout(() => {
           
            if(success){ 
             let res =`Product Review fetched successfully...!`
             resolve(res) ;
            }else{ 
                let err= 'Product Review fetched failed....!'
                 reject(err);
            }
            
        }, 200);    
         
       })
} 



//promise chaining......


fetchProductId() 
        .then((res)=>{ 
              console.log(res)
              return fetchProductDetails()
         })
         
        .then((res)=>{ 
              console.log(res); 
              return fetchProductById() ;
        })
        .then((res)=>{ 
              console.log(res); 
              return fetchProductReview() ;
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






