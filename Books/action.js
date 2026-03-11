const dom = {
    search : document.querySelector("#booksearch"), 
    searchbtn : document.querySelector("#searchbtn"),
    tagCon : document.querySelector("#tag"),
    bookSec : document.querySelector(".bookSec"),
    userwant : document.querySelector("#booksearch"),
    searchbtn : document.querySelector("#searchbtn"), 
    displaysearch : document.querySelector(".displaySearch")
};



let genre = [
    { 
        type : "All",
        color : "#6490B7"
    }, 
    {
        type : "Romance",
        color : "#cc5295"
    }, 
    {
        type : "Novel",
        color: "#c4755d"
    },
    {
        type: "Self-help",
        color: "#a8bd55"
    },
    {
        type : "Myanmar",
        color : "#db97c0"
    },
    {
        type : "English",
        color: "#e0c055"
    },
    {
        type: "Children",
        color:"#738a7e"
    }, 
    
]; 


for ( let i= 0 ; i < genre.length ; i++){
    // console.log(genre[i]); 
    let li = document.createElement("li");
    li.innerHTML = genre[i].type; 
    li.classList.add("tagstyle");
    li.style.backgroundColor= genre[i].color; 
    dom.tagCon.appendChild(li); 

    li.addEventListener("click", () => {
        if(genre[i].type === "All"){
            dom.displaysearch.style.display = "none"; 
            dom.bookSec.style.display = "grid"; 
            

        }else{
            filtertag(genre[i].type); 
        }
        
    })

}




let books = [
    {
        name : "Coraline",
        author : "Neil Gaiman",
        tag : ["Children", "Novel"],
        img : "coraline.jfif"
    }, 
    {
        name : "Alice's Adventures in Wonderland",
        author : "Lewis Carroll",
        tag:["Children" , "Novel"],
        img:"alice.jfif"
    },

    {
        name: "The Alchemist",
        author : "Paulo Coelho",
        tag:["English" , "Novel"],
        img:"alchemist.jfif"
    },

    {
        name :  "အမှောင်ရိပ်ဝယ်",
        author : "မြသန်းတင့်", 
        tag: [ "Myanmar" , "Novel"],
        img: "darkness.jfif"
       
    }, 
    {
        name: "101 Essays that will change the way you think",
        author : "Brianna Wiest", 
        tag : ["Self-help" , "English"],
        img:"101.jfif"
    } , 
    {
        name: "Even If This Love Disappears Tonight", 
        author : "Misaki Ichijo",
        tag : ["Romance", "Novel"],
        img : "disappearLove.jfif"
    } , 

    {
        name : "Even If These Tears Disappear Tonight",
        author : "Misaki Ichijo",
        tag : ["Romance" , "Novel"],
        img : "disappearTear.jfif"
    }


]; 

function createBookCard(book , con ){
    let bookCon = document.createElement("div");
    let cover = document.createElement("img");
    let bookname = document.createElement("s");
    let bookauthor = document.createElement("s");

    bookCon.classList.add("constyle");

    cover.src = book.img;
    cover.classList.add("imgStyle");

    bookname.classList.add("booktext");
    bookauthor.classList.add("booktext");
    
    bookname.innerHTML = book.name; 
    bookauthor.innerHTML = book.author; 

    
    bookCon.appendChild(cover);
    bookCon.appendChild(bookname);
    bookCon.appendChild(bookauthor);
    con.appendChild(bookCon);

};

function clearBookCard(){
    
    dom.bookSec.style.display = "none"; 
    dom.displaysearch.innerHTML = "";
}; 

console.log(books); 

books.forEach(book => {
    createBookCard(book, dom.bookSec);
}
); 



function searchbook(keyword){
    return books.filter( book =>
        book.name.toLowerCase().includes(keyword.toLowerCase())  || 
        book.author.toLowerCase().includes(keyword.toLowerCase())
    )


}


searchbtn.addEventListener("click", () => {
    let search =  dom.userwant.value ; 
    let result = searchbook(search); 
    console.log(result); 
    clearBookCard(); 
    
    createBookCard(result, dom.displaysearch); 
}); 





searchbtn.addEventListener("click", () => {
    let search =  dom.userwant.value ; 
    let result = searchbook(search); 
    console.log(result); 
    console.log(result.length); 
    clearBookCard(); 
    
    dom.displaysearch.style.display = "grid";

    result.forEach(book => {
        createBookCard(book, dom.displaysearch); 
    })
}); 


function filtertag(tag){
    let filter = books.filter( book => book.tag.includes(tag)); 
    console.log(filter); 

    clearBookCard(); 
    
    dom.displaysearch.style.display = "grid";

    filter.forEach(book => {
        createBookCard(book, dom.displaysearch); 
    })


}

