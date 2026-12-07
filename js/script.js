// runs if the send request is submitted
function submitBooking() {
    var name = document.getElementById("name").value;

    var message = document.getElementById("form-message");

    //check if its empty
    if (name == "") {
        alert("Please type in your name!");
        return false;

    }

    // thank you message
    message.innerText = "Thank you, "+ name + "! We received your request and will contact you soon.";

    document.bookingForm.reset()

    return false;


}