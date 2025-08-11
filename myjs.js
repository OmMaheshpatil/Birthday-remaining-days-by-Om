function find(event) {
    event.preventDefault();

    let dob = document.getElementById("dob");
    let msg = document.getElementById("msg");

    let birthDate = new Date(dob.value);
    let today = new Date();

    // Set birthday for this year
    let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

    // If birthday has passed this year, use next year
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    // Calculate remaining days
    let diffMs = nextBirthday - today;
    let res = diffMs / (24 * 60 * 60 * 1000);

    msg.innerHTML = res.toFixed(0) + " days remaining";
}
