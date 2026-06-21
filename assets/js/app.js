let base_url = `https://jsonplaceholder.typicode.com`; 
let post_url = `${base_url}/posts` ; 




const spinner = document.getElementById('spinner'); 

const titleControl= document.getElementById('title');
const bodyControl= document.getElementById('body');
const userIdControl= document.getElementById('userId');

const addPost= document.getElementById('addPost');
const updatePost= document.getElementById('updatePost');
const postForm= document.getElementById('postForm');

const postContainer= document.getElementById('postContainer');




function  snackbar(msg,icon){ 
     swal.fire({ 
           title:msg,
           icon:icon,
           timer:3000
     })
}



function makeApiCall(method,url,body=null,successCb,errorCb){
        body = body ? JSON.stringify(body): null;

          spinner.classList.remove('d-none');
        let xhr= new XMLHttpRequest() ;
            xhr.open(method,url);
            xhr.send(body); 

            xhr.onload= function(){
                let res = JSON.parse(xhr.response);
                 if(xhr.status>=200 && xhr.status<=299){ 
                     if(method === 'GET'){
                         successCb(res);
                         $(function () {
                            $('[data-toggle="tooltip"]').tooltip()
                            })
                     }else if(method === 'POST'){ 
                          let obj = {...JSON.parse(body), id:res.id};
                          successCb(obj);
                            
                           $(function () {
                            $('[data-toggle="tooltip"]').tooltip()
                            })

                     }else if(method==='PATCH'||method==='PUT'){
                          successCb(JSON.parse(body));
                         $(function () {
                            $('[data-toggle="tooltip"]').tooltip()
                            })

                     }else{ 
                         successCb();
                     }
                     spinner.classList.add('d-none');

                 }else{ 
                     spinner.classList.add('d-none');
                    
                     errorCb(res);      
                  }
            };

            xhr.onerror= function(){
                 errorCb(xhr)
            };


}



function  createCards(arr){ 
      let res =" "; 
      arr.forEach(ele=>{ 
             res +=`<div class="col-md-4 mb-4" id=${ele.id}>
                        <div class="card postCard" data-toggle="tooltip" data-placement="top" title="${ele.title}">
                             <div class="card-header">
                                    <h5>${ele.title}</h5>

                             </div>
                             <div class="card-body">
                               <h5>Content:</h5>
                                <h5>${ele.body}</h5>
                             </div>
 
                               <div class="card-footer d-flex justify-content-between bg-warning">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-light">Edit</button>
                                    <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>

                               </div>
                        </div>
                    </div>`
      });
      postContainer.innerHTML= res ;

}


makeApiCall('GET',post_url,null,createCards,snackbar);



function onSubmit(eve){
             eve.preventDefault();
           let newObj={ 
                 title:titleControl.value ,
                 body:bodyControl.value ,
 
           }
           makeApiCall('POST',post_url,newObj,createSingleCard,snackbar);
           snackbar('added successfully', 'success');   
}


function createSingleCard(newObj){ 
          let div = document.createElement('div');
             div.id= newObj.id ;
             div.className = 'col-md-4 mb-5';
             div.innerHTML= `<div class="card postCard" data-toggle="tooltip" data-placement="top" title="${newObj.title}">
                             <div class="card-header">
                                    <h5>${newObj.title}</h5>

                             </div>
                             <div class="card-body">
                                <h5>Content:</h5>
                                <h5>${newObj.body}</h5>
                             </div>
 
                               <div class="card-footer d-flex justify-content-between bg-warning">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-light">Edit</button>
                                    <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>

                               </div>
                        </div>
                               `

        postContainer.prepend(div);

  }



function onRemove(ele){ 
        let removeId= ele.closest('.col-md-4').id;
          localStorage.setItem('removeId',removeId);
        let removeUrl = `${post_url}/${removeId}`; 

         Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => {
            if (result.isConfirmed) {
                makeApiCall('DELETE',removeUrl,null,removePost,snackbar);
                snackbar('deleted successfully','success');
               }
            });

}
  
function removePost(){
      let remove = localStorage.getItem('removeId');
      document.getElementById(remove).remove();
} 

function onEdit(ele){ 
     let editId =  ele.closest('.col-md-4').id;
        localStorage.setItem('editId',editId);
      let editUrl= `${post_url}/${editId}`;
      makeApiCall('GET',editUrl,null,editPost,snackbar);
      window.scrollTo({top:0,behavior:'smooth'});
}

function editPost(editObj){
       titleControl.value = editObj.title;
       bodyControl.value = editObj.body;
 
       addPost.classList.add('d-none');
       updatePost.classList.remove('d-none');

}

function onUpdate(){
     let updateId= localStorage.getItem('editId');
     let updateUrl =`${post_url}/${updateId}`;
     let updateObj = { 
           title:titleControl.value,
           body:bodyControl.value,

     }
      makeApiCall('PATCH',updateUrl,updateObj,updatedPost,snackbar);
      snackbar('post updated sucessfully','success');

    }

    function updatedPost(updateObj){ 
           let update = localStorage.getItem('editId');
         let div=  document.getElementById(update);
              div.innerHTML  =`<div class="card postCard" data-toggle="tooltip" data-placement="top" title="${updateObj.title}">
                             <div class="card-header">
                                    <h5>${updateObj.title}</h5>

                             </div>
                             <div class="card-body">
                                <h5>Content:</h5>
                                <h5>${updateObj.body}</h5>
                             </div>
 
                               <div class="card-footer d-flex justify-content-between bg-warning">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-light">Edit</button>
                                    <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>

                               </div>
                            </div>`

          div.scrollIntoView({block:'center', behavior:'smooth'})

       addPost.classList.remove('d-none');
       updatePost.classList.add('d-none');
        postForm.reset();   
    }



postForm.addEventListener('submit', onSubmit);

updatePost.addEventListener('click',onUpdate);