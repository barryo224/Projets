<?php
$array = array("firstname" => "",
    "name" => "",
    "firstname" => "",
    "email" => "", 
    "phone" => "", 
    "message" => "",
    "firstnameError" => "", 
    "nameError" => "", 
    "emailError" => "", 
    "messageError" => "", 
    "isSuccess" => false);

// $firstname = $name = $email = $phone = $message = "";
// $firstnameError = $nameError = $emailError = $messageError = "";
// $isSuccess = false;

// Envoie de l'email
// On definie d'abord une variable pour dire a qui on envoie le mail
$emailTo = "ousmanebarrie224@gmail.com";

if ($_SERVER["REQUEST_METHOD"] == "POST") 
{
    $array["firstname"] = verifyinput($_POST["firstname"]);
    $array["name"] = verifyinput($_POST["name"]);
    $array["email"] = verifyinput($_POST["email"]);
    $array["phone"]= verifyinput($_POST["phone"]);
    $array["message"] = verifyinput($_POST["message"]);

    // Par défaut : on suppose que tout est bon
    $array["isSuccess"] = true;
    $emailText = "";

    if (empty($array["firstname"])) 
    {
        $array["firstnameError"] = "Ce champs est requis !";
        $array["isSuccess"]= false;
    }
    // Le else ici c'est si tout est succes, on concatene le contenue de chaque input dans la chaine de caractere vide
    else 
    {
        $emailText .= "Firstname: {$array["firstname"]}\n";
    }
    if (empty($array["name"])) 
    {
        $array["nameError"] = "Ce champs est requis !";
        $array["isSuccess"] = false;
    } 
    else 
    {
        $emailText .= "Name: {$array["name"]}\n";
    }
    if (!isEmail($array["email"])) 
    {
        $array["emailError"] = "Ce champs est requis !";
        $array["isSuccess"] = false;
    } 
    else 
    {
        $emailText .= "Email: {$array["email"]}\n";
    }
    if($array["phone"])
    {
        $emailText .= "Téléphone: {$array["phone"]}\n";
    }
    if (empty($array["message"])) 
    {
        $array["messageError"] = "Ce champs est requis !";
        $array["isSuccess"] = false;
    } 
    else 
    {
        $emailText .= "Message: {$array["message"]}\n";
    }

    if ($array["isSuccess"]) 
    {
        $headers = "From: \"{$array["firstname"]} {$array["name"]}\" <{$array["email"]}>\r\n";
        $headers .= "Reply-To: {$array["email"]}\r\n";
        $headers .= "Content-Type: text/plain; charset=utf-8\r\n";

        mail($emailTo, "Objet: Le contenu de votre message !", $emailText, $headers);

        // Réinitialisation des champs
        // $firstname = $name = $email = $phone = $message = "";
    }

    // Pour rendre le travail php a javaScript
    echo json_encode($array);
}

function isEmail($var)
{
    return filter_var($var, FILTER_VALIDATE_EMAIL);
}
// Securisé des données recuperer par POST contre les malveillants

function verifyinput($var)
{
    $var = trim($var);   //funcion pour supprimer les espaces
    $var = stripcslashes($var);  //funcion pour effacer les tabulations
    $var = htmlspecialchars($var); //funcion pour ela securité contre les scripts
    return $var;
}
?>