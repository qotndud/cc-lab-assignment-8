function setup() {
	createCanvas(400,400);
	background(20,25,35);
	noStroke();
}

function draw() {
	fill(35,45,60);

	quad(0,400,100,240,300,240,400,400);

	//room
	fill(70,50,35);
	rect(100,80,200,160);

	//shelf
	fill(50,35, 25);
	rect(130,110,140,50);
	rect(130,170,140,50)

	//book
	push();
	fill("beige");   
	rect(134,131,11,30);
	fill("grey");    
	rect(146,128,13,33);
	fill("yellow");  
	rect(160,130,12,31);
	fill("green");   
	rect(173,126,14,35);
	fill("maroon");  
	rect(188,131,11,30);
	fill("orange");  
	rect(200,129,13,32);
	fill("skyblue"); 
	rect(214,127,12,34);
	fill("purple");  
	rect(227,130,14,31);
	fill("red");     
	rect(242,129,11,32);
	fill("brown");   
	rect(254,128,12,33);
	pop();

	push();
	fill("red");     
	rect(134,191,12,30);
	fill("yellow");  
	rect(147,189,13,32);
	fill("blue");    
	rect(161,192,11,29);
	fill("beige");   
	rect(173,188,14,33);
	fill("green");   
	rect(188,191,12,30);
	fill("grey");    
	rect(201,190,13,31);
	fill("maroon");  
	rect(215,192,11,29);
	fill("orange");  
	rect(227,188,14,33);
	fill("purple");  
	rect(242,190,12,31);
	fill("navy");    
	rect(255,189,11,32);
	pop();

	//light
	push();
	translate(160,170);
	fill(0);
	rect(-1,-90,2,93);
	
	fill(210,160,60);
	ellipse(0,12,32,18);
	blendMode(ADD);
	fill(255,180,50,45);
	ellipse(0,12,110,110);
	fill(255,220,100,90);
	ellipse(0,12,50,50);
	blendMode(BLEND);

	fill(255,200,90,25);
	quad(-20,12, 20,12,90,90,-90,90);
	blendMode(BLEND);
	pop();

	
	//chair
	push();
	translate(200,290);
	fill(90,65,45);
	rect(7,-25,10,45,6);   
	fill(100,75,50);
	rect(-18,20,36,10,3);    
	rect(-14,30,6,35);        
	rect(8,30,6,35);         
	pop();

	//desk
	push();
	translate(60,244);
	fill(65,45,30);
	rect(0,76,8,30);
	rect(90,76,8,30);
	rect(120,0,8,50);
	quad(47,0,126,0,96,76,0,76);
	pop();
	stroke()

	//vines
	push();
	translate(140,82);
	fill(45,85,40);
	rect(-2,0,4,90);
	rect(-2,20,-14,3);
	rect(-2,45,16,3);
	rect(-2,68,-14,3);

	fill(70,130,60);
	ellipse(0,8,13,7);
	ellipse(-14,22,12,7);
	ellipse(14,47,12,7);
	ellipse(-14,70,12,7);
	ellipse(2,40,13,8);
	ellipse(-6,85,13,8);
	ellipse(6,90,11,6);
	ellipse(0,60,11, 6);
	pop();

	push();
	translate(258,82);          
	rect(-2,0,4,85);
	rect(-2,18,14,3);
	rect(-2, 42,-16,3);
	rect(-2,65,14,3);

	fill(70,130,60);
	ellipse(0,8,13,7);
	ellipse(14,20,12,7);
	ellipse(-14,44,12,7);
	ellipse(14,67,12,7);
	ellipse(-2,38,13,8);
	ellipse(6,80,13,8);
	ellipse(-6,85,11,6);
	ellipse(0,58,11,6);
	pop();
}

//Locating Place|Space by August