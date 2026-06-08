 var d1;
var d2;
var total;
var count=10;
    

function win(){
    var dice1=Math.ceil(Math.random()*6)
    var dice2=Math.ceil(Math.random()*6)

    d1=dice1;
    d2=dice2
    total=dice1+dice2

   
    var img1=document.getElementById("img1");
    img1.setAttribute("src", d1 + ".png")
    
    
    var img2=document.getElementById("img2");
    img2.setAttribute("src",d2 + ".png")

    var val=document.getElementById("val");
    val.innerHTML=total;
    val.style.color="blue"

     var b1=document.getElementById("b1")
     b1.style.background="lightblue"
     b1.disabled=true 
}


function roll(){
    var dice1=Math.ceil(Math.random()*6);
    var dice2=Math.ceil(Math.random()*6);

    var ro=dice1+dice2
    
    var img1=document.getElementById("img1");
    img1.setAttribute("src",dice1+".png")
    var img2=document.getElementById("img2");
    img2.setAttribute("src",dice2+".png")

     if(total===undefined){
        alert("please first Click for Win Number")
     }
    else if(ro===total){
        document.getElementById("win").innerHTML="You Win"
        --count;
        document.getElementById("count").innerHTML=count;
        var b2=document.getElementById("b2");
        b2.style.backgroundColor="lightblue";
        b2.disabled=true

        // __________________________video_______________________________

        var vid=document.getElementById("vid");
        vid.style.display="block"

        var main= document.getElementById("main");
        main.style.backgroundColor="transparent"


    }else if(count===1){
        var bs=document.getElementById("b2");
        bs.style.backgroundColor="lightblue"
        bs.disabled=true
    }else  if(count<0){
        count=10
    }

    else if(ro>total ||ro<total){
        --count;
        document.getElementById("count").innerHTML=count;
    }

}




function reset(){
    var b1=document.getElementById("b1");
    b1.style.backgroundColor="blue"
    b1.disabled=false


    var b2=document.getElementById("b2");
    b2.style.backgroundColor="blue"
    b2.disabled=false

     var val=document.getElementById("val").innerHTML="_";
     val.style.color="white"


    var cou=document.getElementById("count").innerHTML="";

    var img1=document.getElementById("img1")
    img1.setAttribute("src","1.png")


    var img2=document.getElementById("img2")
    img2.setAttribute("src","1.png")


    d1=0
    d2=0

    count=10;
    total=0
}





// ________________________________mode____________________________


// function dark(){
//     var main=document.getElementById("main");
//     main.style.backgroundColor="black"
//     main.style.color="white";
// }

function light(){
    var main=document.getElementById("main");
    main.classList.toggle("light")
    document.getElementById("img1").style.border="2px solid black"
    document.getElementById("img2").style.border="2px solid black"
}





