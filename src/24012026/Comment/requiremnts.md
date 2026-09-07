/*
While working on the website for a blog you decide to add a simple comment section. This comment section will allow users to make comments on posts, and edit those comments.

The requirements for the comment feature are:
- When run, the page should load 3 comments. The ability to load more than 3 comments is not required at this time.
- Users can click on a comment to open the edit feature.
- In edit mode, there is a "Save" button to the right of the comment.
- Clicking "Save" should return the comment to view mode with the edits applied.
- Only one comment can be editable at a time. Clicking to edit another comment should discard any unsaved changes to the previously edited comment.
- There should be a "Cancel" button to discard the current edit and return to view mode.

This endpoint can be used to fetch comments for a blog post to test your development: https://dummyjson.com/posts/1/comments?limit=3. Each comment has the following structure:
{
  "comments": [
    {
      "id": 1,
      "userId": 2,
      "body": "This is a comment."
    }
  ]
}
*/


const getPosts= async()=>{
 try{
    const response= await fetch('https://dummyjson.com/posts/1/comments?limit=3')
    const data= await response.json()
   
    const container= document.getElementById("comment-area")
    const comments= data.comments
  
  const output=comments.map((val,i)=>{
   return  `
   <div>
    <p key={val.id}>${val.body}</p> 
   <button>Edit</button>
   <div>
   `
  })
  container.innerHTML= output.join('')
  
 }
 catch (error){
  console.log(error)
  document.getElementById("comment-area").innerHTML= `
  <p>Failed To Load... </p>
  `
 }
}

getPosts()