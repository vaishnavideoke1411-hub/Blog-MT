const cl = console.log;

const blogForm = document.getElementById('blogForm')
const titleControl= document.getElementById('title') ;
const contentControl =document.getElementById('content')
const blogContainer = document.getElementById('blogContainer')


let blogArr = [
 
                   {
                        title:'Async JS using Promise',
                        content:"A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. " 
                   } ,
                    
                   {
                      title:"Async JS using Async and Await ",
                      content:'A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. '
                   } , 

                   {
                     title:'Async JS using modulation',
                     content:'A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. '
                   }

              ] 

function snackbar(msg , icon){
    swal.fire({
        title : msg ,
        icon : icon ,
        timer : 3000
    })

    
}

function onBlogContent(eve){ 
      
     eve.preventDefault(); 
        
 let newObj = { 
             title:titleControl.value ,
             content:contentControl.value
           }
  
        createBlog(newObj)
}


function createCard(arr){ 
       let res = " "; 
       arr.forEach(ele=>{ 
           res +=`<div class="col-md-6 mt-5">
               <div class="card">
                 <div class="card-header">
                    ${ele.title}  
                 </div>
                <div class="card-body"> 
                     ${ele.content}
                </div>
               </div>
              </div>`
       }); 
   blogContainer.innerHTML=res;  
}


function createBlog(newObj){
        return new Promise((resolve , reject)=>{
            setTimeout(()=>{ 
          let success = Math.random() > .5

          if(success){
            let res = "Content will create Successfully...!"
                blogArr.push(newObj)
                    resolve(res)
               
          }else{
                let err = "something went wrong...!"
                    reject(err)
          }

        },900)   
        } )    
  }


function FetchBlog(){ 
    return new Promise ((resolve , reject) => {
        setTimeout(() => {
             let success = Math.random() > .5
    
                if(success){ 
                    let res = "Data is fetched successfully...."
                        resolve(res)
           
     }else{
        let err = "Data is not fetched....!"
            reject(err)
     }         
        }, 800);

    })

} 

async function init(){
    try{
        let res1 = await createBlog() 
            cl(res1)
                snackbar(res1 , 'success') 

            let res2 = await FetchBlog()
                cl(res2)
                    snackbar(res2 , 'success')

                
    }catch(err){
        cl(err)
        snackbar(err , 'error')
    }
}
init()








blogForm.addEventListener('submit', onBlogContent)

