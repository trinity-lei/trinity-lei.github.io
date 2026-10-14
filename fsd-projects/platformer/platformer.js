$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
     toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(400, 600, 290, 50, "blue");
createPlatform(100, 700, 290, 50, "purple");
createPlatform(700, 500, 290, 50, "black");
createPlatform(1000, 400, 290, 50, "purple");
createPlatform(1200, 300, 250, 50, "blue");
createPlatform(300, 200, 200, 20, "orange", 0, 0, 0, 200, 400, 1)
 createPlatform(100, 300, 200, 20, "green", 100, 400, 2, 0, 0, 0)
 createPlatform(300, 200, 200, 20, "yellow", 0, 0, 0, 200, 400, 1)
 createBadPlatform(500, 400, 100, 20, "red")
    // TODO 3 - Create Collectables
createCollectable("database", 1350, 50);
createCollectable("database", 200, 200, 0.5, 0.7);    
createCollectable("database", 500, 500)
createCollectable("database", 1100, 300)  
    // TODO 4 - Create Cannons
createCannon("top", 200, 2000);
createCannon("right", 400, 2000);
createCannon("left", 500, 2000);
createCannon("right", 300, 2000);
createCannon("top", 200, 2000, 20, 10, 100, 400, 2)    
createProjectile("left", 100, 1000, 10, 5)
createProjectile("right", 400, 2000, 10, 5)    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
