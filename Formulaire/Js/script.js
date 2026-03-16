$(document).ready(function(){
    $('#contact-form').submit(function(e){
        e.preventDefault();
        $('.comments').empty();
        var postdata = $('#contact-form').serialize();

        $.ajax({
            type: "POST",
            url: "Php/contact.php",
            data: postdata,
            dataType: "json",
            success: function (result) {
                console.log(result); // ← voir la réponse JSON
                if(result.isSuccess)
                {
                    $("#contact-form").append("<p class='thank-you' style='color: #24D26D'>Votre message a bien été envoyé. Merci de m'avoir contacté :)</p>");
                    $("#contact-form")[0].reset();
                }
                else
                {
                    $("#firstname +.comments").html(result.firstnameError);
                    $("#name +.comments").html(result.nameError);
                    $("#email +.comments").html(result.emailError);
                    $("#message +.comments").html(result.messageError);
                }
            }
        });
    });
})