$(function () 
{
    var $mainMenuItems = $("#main-menu ul").children("li");
    var totalMainMenuItems = $mainMenuItems.length; // Renommé pour éviter confusion
    var openedIndex = 2;

    // Fonction pour ouvrir
    var init = function () 
    {
       bindEvents();

       if(validIndex(openedIndex)){
            animateItem($mainMenuItems.eq(openedIndex), true, 1000);
       }
    };

    bindEvents = function(){
        $mainMenuItems.children(".images").click(function () {
            var newIndex = $(this).parent().index();
            var $item = $mainMenuItems.eq(newIndex); // Récupération directe

            if (openedIndex === newIndex) {
                animateItem($item, false, 250); // Ferme l'élément si déjà ouvert
                openedIndex = -1;
            } else {
                if (validIndex(newIndex)) {
                    animateItem($mainMenuItems.eq(openedIndex), false, 250); // Ferme l'ancien élément
                    openedIndex = newIndex;
                    animateItem($item, true, 250); // Ouvre le nouvel élément
                }
            }
        });
        $(".button").hover(function(){
            $(this).addClass("hovered");
        }, function(){
            $(this).removeClass("hovered");
        });

        $(".button").click(function(){
            var newIndex = $(this).index();
            var $item = $mainMenuItems.eq(newIndex); // Récupération directe

            if (openedIndex === newIndex) {
                animateItem($item, false, 250); // Ferme l'élément si déjà ouvert
                openedIndex = -1;
            } else {
                if (validIndex(newIndex)) {
                    animateItem($mainMenuItems.eq(openedIndex), false, 250); // Ferme l'ancien élément
                    openedIndex = newIndex;
                    animateItem($item, true, 250); // Ouvre le nouvel élément
                } 
            }
        })

    }
    var validIndex = function (indexToCheck) {
        return (indexToCheck >= 0) && (indexToCheck < totalMainMenuItems); // Utilise la variable renommée
    };

    // Fonction pour fermer/ouvrir
    var animateItem = function ($item, toOpen, speed) {
        var $colorImage = $item.find(".color");
        var itemParam = toOpen ? { width: "420px" } : { width: "140px" };
        var colorImageParam = toOpen ? { left: "0px" } : { left: "-140px" }; // Correction

        // Animation
        $colorImage.animate(colorImageParam, speed);
        $item.animate(itemParam, speed);
    };


    init();
});
