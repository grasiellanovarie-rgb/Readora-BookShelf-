
$(document).ready(function () {

    // Demo verification code
    var demoCode = "123456";
    var requestedEmail = "";
    var isVerified = false;


    // Function to display messages
    function showMessage(element, message, type) {
        $(element)
            .removeClass("success error-status")
            .addClass(type)
            .text(message)
            .show();
    }


    // Function to reset verification when email changes
    function resetVerification() {

        requestedEmail = "";
        isVerified = false;

        $("#verificationCode").val("").prop("disabled", true);
        $("#verifyCodeBtn").prop("disabled", true);

        $("#newPassword").val("").prop("disabled", true);
        $("#confirmPassword").val("").prop("disabled", true);

        $("#showPassword").prop("checked", false).prop("disabled", true);

        $("#newPassword, #confirmPassword").attr("type", "password");

        $("#resetPasswordBtn").prop("disabled", true);

        $("#sendCodeMessage").hide();
        $("#verificationMessage").hide();
    }


    // =====================================
    // 1. FOCUS EVENT
    // Show hints when an input is focused
    // =====================================

    $("#email").on("focus", function () {

        $(this).css("border", "2px solid #087b62");

        $("#emailHint").show();
        $("#emailError").hide();

    });


    $("#verificationCode").on("focus", function () {

        $("#codeHint").show();
        $("#codeError").hide();

    });


    $("#newPassword").on("focus", function () {

        $("#passwordHint").show();
        $("#passwordError").hide();

    });


    $("#confirmPassword").on("focus", function () {

        $("#confirmError").hide();

    });


    // =====================================
    // 2. MOUSEMOVE EVENT
    // Create a highlight effect on the form
    // =====================================

    $(".forgot-box").on("mousemove", function (event) {

        var position = $(this).offset();

        var x = event.pageX - position.left;
        var y = event.pageY - position.top;

        var mouseX = (x / $(this).outerWidth()) * 100;
        var mouseY = (y / $(this).outerHeight()) * 100;

        this.style.setProperty("--pointer-x", mouseX + "%");
        this.style.setProperty("--pointer-y", mouseY + "%");

        $(this).css(
            "background",
            "radial-gradient(circle at var(--pointer-x) var(--pointer-y), #ffffff, #f9f9f6 75%)"
        );

    });


    // =====================================
    // 3. INPUT EVENT
    // Reset verification if email changes
    // =====================================

    $("#email").on("input", function () {

        var currentEmail = $(this).val().trim();

        if (requestedEmail !== "" &&
            currentEmail.toLowerCase() !== requestedEmail.toLowerCase()) {

            resetVerification();

            $("#emailError").hide();

        }

    });


    // =====================================
    // 4. CLICK EVENT
    // Send verification code
    // =====================================

    $("#sendCodeBtn").on("click", function () {

        var email = $("#email").val().trim();

        $("#emailError").hide();
        $("#statusMsg").hide();

        // Validate email
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            $("#emailError")
                .text("Email address is required.")
                .show();

            return;

        } else if (!emailPattern.test(email)) {

            $("#emailError")
                .text("Please enter a valid email address.")
                .show();

            return;

        }

        // Save email used for verification
        requestedEmail = email;
        isVerified = false;

        // Enable verification code input
        $("#verificationCode")
            .prop("disabled", false)
            .val("");

        $("#verifyCodeBtn").prop("disabled", false);

        // Keep password inputs disabled
        $("#newPassword").prop("disabled", true);
        $("#confirmPassword").prop("disabled", true);
        $("#showPassword").prop("disabled", true);
        $("#resetPasswordBtn").prop("disabled", true);

        // Demo message
        showMessage(
            "#sendCodeMessage",
            "Demo verification code: 123456. No actual email is sent.",
            "success"
        );

        $("#verificationMessage").hide();

    });


    // =====================================
    // 5. KEYPRESS EVENT
    // Only allow numbers in verification code
    // =====================================

    $("#verificationCode").on("keypress", function (event) {

        var key = event.which;

        // Allow control keys and numbers only
        if (
            key !== 0 &&
            key !== 8 &&
            (key < 48 || key > 57)
        ) {

            event.preventDefault();

        }

    });


    // =====================================
    // 6. CLICK EVENT
    // Verify verification code
    // =====================================

    $("#verifyCodeBtn").on("click", function () {

        var email = $("#email").val().trim();
        var enteredCode = $("#verificationCode").val().trim();

        $("#codeError").hide();

        if (email.toLowerCase() !== requestedEmail.toLowerCase() ||
            requestedEmail === "") {

            $("#codeError")
                .text("Please request a new verification code.")
                .show();

            resetVerification();

            return;

        }

        if (enteredCode === "") {

            $("#codeError")
                .text("Please enter the verification code.")
                .show();

            return;

        }

        if (enteredCode.length !== 6 || enteredCode !== demoCode) {

            $("#codeError")
                .text("Incorrect verification code. Please try again.")
                .show();

            return;

        }

        // Verification successful
        isVerified = true;

        // Enable password inputs
        $("#newPassword").prop("disabled", false);
        $("#confirmPassword").prop("disabled", false);

        $("#showPassword").prop("disabled", false);
        $("#resetPasswordBtn").prop("disabled", false);

        $("#verificationCode").prop("disabled", true);
        $("#verifyCodeBtn").prop("disabled", true);

        showMessage(
            "#verificationMessage",
            "Email verified successfully! You can now create a new password.",
            "success"
        );

    });


    // =====================================
    // 7. CHANGE EVENT
    // Show or hide passwords
    // =====================================

    $("#showPassword").on("change", function () {

        if ($(this).is(":checked")) {

            $("#newPassword, #confirmPassword").attr("type", "text");

        } else {

            $("#newPassword, #confirmPassword").attr("type", "password");

        }

    });


    // =====================================
    // 8. SUBMIT EVENT
    // Reset password validation
    // =====================================

    $("#forgotPasswordForm").on("submit", function (event) {

        event.preventDefault();

        var newPassword = $("#newPassword").val();
        var confirmPassword = $("#confirmPassword").val();

        var valid = true;

        $(".error").hide();
        $("#statusMsg").hide();

        // Check verification
        if (!isVerified) {

            showMessage(
                "#statusMsg",
                "Please verify your email first.",
                "error-status"
            );

            return;

        }

        // Validate new password
        if (newPassword === "") {

            $("#passwordError")
                .text("New password is required.")
                .show();

            valid = false;

        } else if (newPassword.length < 6) {

            $("#passwordError")
                .text("Password must be at least 6 characters.")
                .show();

            valid = false;

        }

        // Validate confirm password
        if (confirmPassword === "") {

            $("#confirmError")
                .text("Please confirm your new password.")
                .show();

            valid = false;

        } else if (newPassword !== confirmPassword) {

            $("#confirmError")
                .text("Passwords do not match.")
                .show();

            valid = false;

        }

        // Reset successful
        if (valid) {

            showMessage(
                "#statusMsg",
                "Password reset successfully! Please login with your new password.",
                "success"
            );

            // Disable the form after successful demo reset
            $("#resetPasswordBtn").prop("disabled", true);

            isVerified = false;

        } else {

            showMessage(
                "#statusMsg",
                "Please check your password information.",
                "error-status"
            );

        }

    });

});
