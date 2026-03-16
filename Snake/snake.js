// une fonction js qui vas être lancée lorsque la fenetre va s'afficher

window.onload = function () 
{
  var canvasWidth = 900;
  var canvasHeight = 600;
  var blockSize = 30;
  var ctx;
  var delay = 100;
  //   var xCoord = 0; // Ajout de var pour les variables
  //   var yCoord = 0;
  var snakee;
  var applee;
  var widthInblocks = canvasWidth / blockSize;
  var heightInblocks = canvasHeight / blockSize;
  var score;
  var timeout;

  init();

  function init() 
  {
    var canvas = document.createElement("canvas"); // Pas de redéclaration ici si non refreshCanvas ne pourra pas l'avoir donc pas d'affichage
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    canvas.style.border = "30px solid gray";
    canvas.style.margin = "20px auto";
    canvas.style.display = "block";
    canvas.style.backgroundColor = "#F7F6CF";
    document.body.appendChild(canvas); // appendChild pour accrocher le canvas au body

    // Obtenir le contexte pour dessiner
    ctx = canvas.getContext("2d");

    snakee = new Snake(
      [
        [6, 4],
        [5, 4],
        [4, 4],
        [3, 4],
        [2, 4],
      ],
      "right"
    );

    applee = new Apple([10, 10]);

    score = 0;
    refreshCanvas();
  }

  function refreshCanvas() 
  {
    snakee.advance();

    if (snakee.checkCollision()) 
    {
      // Game Over
      gameOver();
    } 
    else 
    {
      if (snakee.isEatingApple(applee)) 
      {
        score++;
        snakee.ateApple = true;
        do 
        {
          applee.setnNewPosition();
        } 
        while (applee.isOnSnake(snakee));
      }
      ctx.clearRect(0, 0, canvasWidth, canvasHeight); // efface tout avant de recommencer
      drawScore();
      snakee.draw();
      applee.draw();
      timeout = setTimeout(refreshCanvas, delay);
    }
    // xCoord += 5;
    // yCoord += 5;
    // ctx.fillStyle = "#ff0000";

    // ctx.fillRect(xCoord, yCoord, 100, 50); // x, y, largeur, hauteur
  }

  function gameOver()
  {
    ctx.save();
    ctx.font = "bold 70px sans-serif";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;
    var centreX = canvasWidth / 2;
    var centreY = canvasHeight / 2;
    ctx.strokeText("Game Over", centreX, centreY - 180);
    ctx.fillText("Game Over", centreX, centreY - 180);
    ctx.font = "bold 30px sans-serif";
    ctx.strokeStyle = "white";
    ctx.strokeText("Appuyez sur la touche espace pour rejouer", centreX, centreY - 120);
    ctx.fillText("Appuyez sur la touche espace pour rejouer", centreX, centreY - 120);
    ctx.restore();
  }

  function restart()
  {
    snakee = new Snake(
      [
        [6, 4],
        [5, 4],
        [4, 4],
        [3, 4],
        [2, 4],
      ],
      "right"
    );

    applee = new Apple([10, 10]);
    score = 0;
    clearTimeout(timeout);
    refreshCanvas();
  }

  function drawScore()
  {
    ctx.save();
    ctx.font = "bold 80px sans-serif";
    ctx.fillStyle = "gray";
    ctx.textAlign = "center";
    var centreX = canvasWidth / 2;
    var centreY = canvasHeight / 2;

    ctx.fillText(score.toString(), centreX, 80);
    ctx.restore();
  }

  function drawBlock(ctx, position) {
    var x = position[0] * blockSize;
    var y = position[1] * blockSize;
    ctx.fillRect(x, y, blockSize, blockSize);
  }

  function Snake(body, direction) 
  {
    this.body = body;
    this.direction = direction;
    this.ateApple = false;

    // Dessiner le serpent
    this.draw = function () 
    {
      ctx.save();
      ctx.fillStyle = "#ff0000";

      // for(var i = 0; i < this.body.length; i++)
      //   {
      //     if(i === 0 || i === body[0])
      //     {
      //       ctx.fillStyle = "#7C4C53"
      //     }
      //     else
      //     {
      //       ctx.fillStyle = "#ff0000"
      //     }
      //     ctx.fillRect(this.body[i][0] * blockSize, this.body[i][1] * blockSize, blockSize, blockSize);
      //   }

      for (var i = 0; i < this.body.length; i++) {
        drawBlock(ctx, this.body[i]);
      }
      ctx.restore();
    };

    // Faire avancer le serpent
    this.advance = function () {
      var nextPosition = this.body[0].slice(); // Copie de la position de la tête
      switch (this.direction) {
        case "left":
          nextPosition[0] -= 1;
          break;
        case "right":
          nextPosition[0] += 1;
          break;
        case "down":
          nextPosition[1] += 1;
          break;
        case "up":
          nextPosition[1] -= 1;
          break;
        default:
          throw "invalid direction";
      }
      this.body.unshift(nextPosition); // Ajoute la nouvelle position au début
      if (this.ateApple) {
        // Le serpent a mangé une pomme, il grandit
        this.ateApple = false; // Réinitialise après avoir mangé
      } else {
        // Pas de pomme mangée, on retire la dernière position pour maintenir la taille
        this.body.pop();
      }
    };

    this.setDirection = function (newDirection) {
      var allowedDirections;
      switch (this.direction) {
        case "left":
        case "right":
          allowedDirections = ["up", "down"];
          break;
        case "down":
        case "up":
          allowedDirections = ["left", "right"];
          break;
        default:
          throw "invalid direction";
      }
      if (allowedDirections.indexOf(newDirection) > -1) {
        this.direction = newDirection;
      }
    };
    this.checkCollision = function () {
      var wallcollision = false;
      var snakecollison = false;
      var head = this.body[0];
      var rest = this.body.slice(1);
      var snakeX = head[0];
      var snakeY = head[1];
      var minX = 0;
      var minY = 0;
      var maxX = widthInblocks - 1;
      var maxY = widthInblocks - 1;
      var isNotbetweenHorizontalWalls = snakeX < minX || snakeX > maxX;
      var isNotbetweenVerticalWalls = snakeY < minY || snakeY > maxY;

      if (isNotbetweenHorizontalWalls || isNotbetweenVerticalWalls) {
        wallcollision = true;
      }

      for (var i = 0; i < rest.length; i++) {
        if (snakeX === rest[i][0] && snakeY === rest[i][1]) {
          snakecollison = true;
        }
      }

      return wallcollision || snakecollison;
    };

    // Pour manger la pomme

    this.isEatingApple = function (appleToEat) 
    {
      var head = this.body[0];
      if (head[0] === appleToEat.position[0] && head[1] === appleToEat.position[1]) 
      {
        return true;
      } 
      else {
        return false;
      }
    };
  }

  function Apple(position) 
  {
    this.position = position;
    this.draw = function () {
      ctx.save();
      ctx.fillStyle = "#33cc33";
      ctx.beginPath();
      var radius = blockSize / 2;
      var x = this.position[0] * blockSize + radius;
      var y = this.position[1] * blockSize + radius;
      ctx.arc(x, y, radius, 0, Math.PI * 2, false);
      ctx.fill();
      ctx.restore();
    };

    // Position de la pomme de façon aléatoire et arrondi en entier
    this.setnNewPosition = function () {
      var newX = Math.round(Math.random() * (widthInblocks - 1));
      var newY = Math.round(Math.random() * (heightInblocks - 1));
      this.position = [newX, newY];
    };

    this.isOnSnake = function (snakeToCheck) {
      var isOnSnake = false;
      for (var i = 0; i < snakeToCheck.body.length; i++) {
        if (
          this.position[0] ===
          (snakeToCheck.body[i][0] && snakeToCheck.body[i][1])
        ) {
          isOnSnake = true;
        }
      }

      return isOnSnake;
    };
  }

  // Événement pour gérer les touches
  document.onkeydown = function (e) {
    var key = e.keyCode; // Récupère le code de la touche appuyée
    var newDirection;
    switch (key) {
      case 37: // Flèche gauche
        newDirection = "left";
        break;
      case 38: // Flèche haut
        newDirection = "up";
        break;
      case 39: // Flèche droite
        newDirection = "right";
        break;
      case 40: // Flèche bas
        newDirection = "down";
        break;
       case 32: // Button espace
        restart();
        return;
      default:
        return;
    }
    snakee.setDirection(newDirection);
  };
};
