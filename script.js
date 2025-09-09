
document.getElementById("calculateBtn").addEventListener("click", calculateResult)

function calculateResult() {

    const billAmount = parseInt(document.getElementById("billAmount").value)
    const serviceRating = document.getElementById("serviceRating").value
    const numberOfPeople = parseInt(document.getElementById("amountPeople").value)
    const mealType = document.getElementById("mealType").value

    let tip;

    if (isNaN(billAmount) || isNaN(numberOfPeople)) {
        alert("The Bill Amount and The Number of People has must filled.")
    } else {

        if (serviceRating == 'poor') {
            tip = 5
        } else if (serviceRating == 'average') {
            tip = 6
        } else if (serviceRating == 'good') {
            tip = 7
        } else if (serviceRating == 'excellent') {
            tip = 8
        }

        if (mealType == 'breakfast') {
            tip += 5
        } else if (mealType == 'lunch') {
            tip += 6
        } else if (mealType == 'dinner') {
            tip += 7
        }

        const tipAmount = tip * numberOfPeople
        const totalAmount = billAmount + tipAmount
        const amountPerPerson = totalAmount / numberOfPeople

        const tipAmountDiv = document.getElementById("tipAmount")
        const totalAmountDiv = document.getElementById("totalAmount")
        const amountPerPersonDiv = document.getElementById("amountPerPerson")

        tipAmountDiv.textContent = `Tip Amount: $${tipAmount}`
        totalAmountDiv.textContent = `Total Amount: $${totalAmount}`
        amountPerPersonDiv.textContent = `Amount Per Person: $${amountPerPerson.toFixed(1)}`

        document.getElementById("billAmount").value = ''
        document.getElementById("amountPeople").value = ''
    }
}
