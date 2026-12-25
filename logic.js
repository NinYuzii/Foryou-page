const file= document.getElementById("filebutton");
const winbutton= document.getElementById("winbutton");
const menu= document.getElementById("menu");
const vscode= document.getElementById("vscode");
const linux= document.getElementById("linux");
const algo= document.getElementById("algo");
const fondo= document.getElementById("fondo");


file.addEventListener("click", function() {
    window.location.href = "redirect/foryou.html";
});

winbutton.addEventListener("click", function(){
	menu.classList.toggle("escondido");
});

vscode.addEventListener("click", function(){
	window.open('https://github.com/NinYuzii/The-maze-page');
});
algo.addEventListener("click", function(){
	window.open('https://youtu.be/yKNxeF4KMsY?si=RR5XXw-93PgmRPZc');
 	alert("I wrote a program");
});
linux.addEventListener("click", function(){
	fondo.style.backgroundImage = 'url("https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.ccKrMRwVERl25GfB7rb34gHaEK%3Fpid%3DApi&f=1&ipt=4a0aa5a1a2b874175fdff3e51f05ef2562de6cd169ae8e17ab21083821dbcbc2&ipo=images")';
 	alert("No lo hagas, es una tortura :`(");
});

