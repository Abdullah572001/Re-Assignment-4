function sendNotification(email) {

    if (!email.includes("@")) {
        return "Invalid Email"
    }

    const array = email.split('@');
    const name = array[0];
    const last = array[1];
    const notification = name + ' sent you an email from ' + last;

    return notification;
}

