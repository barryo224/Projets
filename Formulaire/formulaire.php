<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="Documentation/Jquery_371.js"></script>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-LN+7fdVzj6u52u30Kp6M/trliBMCMKTyK833zpbD+pXdCLuTusPj697FH4R/5mcr" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js" integrity="sha384-ndDqU0Gzau9qJ1lfW4pNLlhNTkCfHzAVBReH9diLvGRem5+R9g2FzA8ZGN954O5Q" crossorigin="anonymous"></script>
    <link rel="stylesheet" href="http://fonts.googleapis.com/css?family=Lato" type="text/css">
    <link rel="stylesheet" href="Css/formulaire.css">
    <title>Contactez-moi</title>
    <script src="Js/script.js"></script>
</head>

<body>
    <div class="container">
        <div class="divider"></div>
        <div class="heading">
            <h2>Contactez-moi</h2>
        </div>

        <div class="row">
            <div class="col-lg-10 mx-auto">
                <form id="contact-form" method="post" action="" role="form">
                    <div class="row">

                        <div class="col-md-6">
                            <label style="font-size: 20px; font-weight : bold;" for="firstname">Prénom<span class="blue"> *</span></label>
                            <input type="text" id="firstname" name="firstname" class="form-control" placeholder="Votre prénom">
                            <p class="comments"></p>
                        </div>

                        <div class="col-md-6">
                            <label style="font-size: 20px; font-weight : bold;" for="name">Nom<span class="blue"> *</span></label>
                            <input type="text" id="name" name="name" class="form-control" placeholder="Votre nom">
                            <p class="comments"></p>
                        </div>

                        <div class="col-md-6">
                            <label style="font-size: 20px; font-weight : bold;" for="email">Email<span class="blue"> *</span></label>
                            <input type="email" id="email" name="email" class="form-control" placeholder="Votre email">
                            <p class="comments"></p>
                        </div>

                        <div class="col-md-6">
                            <label style="font-size: 20px; font-weight : bold;" for="phone">Téléphone</label>
                            <input type="tel" id="phone" name="phone" class="form-control" placeholder="Votre téléphone">
                        </div>

                        <div class="col-md-12">
                            <label style="font-size: 20px; font-weight : bold;" for="message">Message<span class="blue"> *</span></label>
                            <textarea id="message" name="message" class="form-control" placeholder="Votre message" rows="4"></textarea>
                            <p class="comments"></p>
                        </div>

                        <div class="col-md-12">
                            <p style="font-weight: bold; font-size: 20px" class="blue">* Ces informations sont requise</p>
                        </div>

                        <div class="col-md-12">
                            <input type="submit" class="button1" value="Envoyer">
                        </div>

                    </div>

                </form>
            </div>
        </div>
    </div>
</body>

</html>