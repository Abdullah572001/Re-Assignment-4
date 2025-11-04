function checkDigitsInName(name) {

    if (typeof name !== 'string') {
        return "Invalid Input";
    }


    for (const part of name){
        if (!isNaN(part)) {
            return true;
        }
    }

    return false;
}
