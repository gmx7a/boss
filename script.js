$(document).ready(function(){

    // Smooth scrolling
    $('a[href^="#"]').on('click', function(e){
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top - 80
        }, 800);
    });

    // Form Validation
    $('#registerForm').on('submit', function(e){
        let fullname = $('#fullname').val().trim();
        let email = $('#email').val().trim();
        let gender = $('input[name="gender"]:checked').length;
        let goal = $('#goal').val();

        if(fullname === "" || email === "" || gender === 0 || goal === "") {
            alert("All fields are required!");
            e.preventDefault();
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert("Please enter a valid email address!");
            e.preventDefault();
        } else {
            alert("Registration successful! Welcome to FitForge Elite!");
            location.reload();
        }
    });

    // Live Date & Time (Malaysia format)
    function updateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            timeZone: 'Asia/Kuala_Lumpur'
        };
        document.getElementById('datetime').innerHTML = 
            "<strong>Current Date & Time:</strong><br>" + 
            now.toLocaleDateString('en-MY', options) + " " + 
            now.toLocaleTimeString('en-MY', {hour: '2-digit', minute: '2-digit', second: '2-digit'});
    }
    updateTime();
    setInterval(updateTime, 1000);
});