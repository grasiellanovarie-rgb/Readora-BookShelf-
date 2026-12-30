$(document).ready(function () {
    $("#email").on("focus", function () {
        $(this).css("border", "2px solid green");
        $("#emailHint").show();
        $("#emailError").hide();
    });

    $("#password").on("focus", function () {
        $(this).css("border", "2px solid green");
        $("#passwordHint").show();
        $("#passwordError").hide();
    });

    $("#showPassword").on("change", function () {
        if ($(this).is(":checked")) {
            $("#password").attr("type", "text");
        } else {
            $("#password").attr("type", "password");
        }
    });

    $("#loginForm").on("submit", function (e) {
        e.preventDefault();

        var email = $("#email").val().trim();
        var password = $("#password").val().trim();
        var valid = true;

        if (email === "") {
            $("#emailError").text("Email is required").show();
            valid = false;
        } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            $("#emailError").text("Please enter a valid email address").show();
            valid = false;
        } else {
            $("#emailError").hide();
        }

        if (password === "") {
            $("#passwordError").text("Password is required").show();
            valid = false;
        } else if (password.length < 6) {
            $("#passwordError").text("Password must be at least 6 characters").show();
            valid = false;
        } else {
            $("#passwordError").hide();
        }

        if (valid) {
            $("#statusMsg").css("color", "green").text("Login successful!");
            setTimeout(function () {
                window.location.href = "index.html";
            }, 1000);
        } else {
            $("#statusMsg").css("color", "red").text("Please check your input.");
        }
    });
});
