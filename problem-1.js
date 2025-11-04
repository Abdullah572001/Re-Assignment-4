function calculateTax(income, expenses) {

    if (typeof income !== "number" || typeof expenses !== "number") {
        return "give number"
    }
    else if (income < 0 || expenses < 0 || expenses > income) {
        return "Invalid Input"
    }

    const saving = income - expenses;
    const tex = saving * 0.20;

    return tex
}
