$(function () {
  console.log("Readora is ready!");
});

$(function () {
  const subtotal = 240000; // 4 books x Rp60.000 (sample cart)
  let discount = 0;

  function rupiah(number) {
    return "Rp" + number.toLocaleString("id-ID");
  }

  function updateTotal() {
    const shipping = Number($("#shipping").val());
    $("#subtotal").text(rupiah(subtotal));
    $("#shipping-cost").text(rupiah(shipping));
    $("#discount").text(rupiah(discount));
    $("#total").text(rupiah(subtotal + shipping - discount));
  }

  // 1. Focus: highlight the field and show a hint
  $("#checkout-form").find("input[type=text], textarea")
    .on("focus", function () {
      $(this).addClass("focused");
      $("#hint").text($(this).data("hint"));
    })
    .on("blur", function () {
      $(this).removeClass("focused");
    });

  // 2. Keypress: block numbers in the name field
  $("#name").on("keypress", function (e) {
    if (/[0-9]/.test(e.key)) {
      e.preventDefault();
      $("#name-error").text("Numbers are not allowed.");
    } else {
      $("#name-error").text("");
    }
  });

  // 3. Change: update shipping cost and total
  $("#shipping").on("change", updateTotal);

  // 4. Click: apply promo code
  $("#apply").on("click", function () {
    const code = $("#promo").val().trim().toUpperCase();
    discount = code === "READ10" ? subtotal * 0.1 : 0;
    $("#promo-message").text(
      code === "" ? "" : discount ? "Promo applied: 10% off." : "Invalid promo code."
    );
    updateTotal();
  });

  // 5. Mouse move: tilt the Place Order button
  $(".checkout-btn")
    .on("mousemove", function (e) {
      const x = e.offsetX / $(this).outerWidth() - 0.5;
      $(this).css("transform", "rotate(" + x * 3 + "deg)");
    })
    .on("mouseleave", function () {
      $(this).css("transform", "none");
    });

  // Validate on submit
  $("#checkout-form").on("submit", function (e) {
    e.preventDefault();
    $(".error").text("");
    $("#success").text("");
    let valid = true;

    function fail(id, message) {
      $(id).text(message);
      valid = false;
    }

    const name = $("#name").val().trim();
    if (!/^[A-Za-z .'-]{3,}$/.test(name)) fail("#name-error", "Enter at least 3 letters.");
    if ($("#address").val().trim().length < 10) fail("#address-error", "Enter at least 10 characters.");
    if (!$("#shipping").val()) fail("#shipping-error", "Choose a shipping method.");
    if (!$("input[name=payment]:checked").length) fail("#payment-error", "Choose a payment method.");

    if (valid) {
      $("#success").text("Thank you, " + name + "! Your order has been placed. Total: " + $("#total").text());
    }
  });

  updateTotal();
});
