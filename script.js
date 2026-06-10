const bouquet = document.getElementById("bouquet");
const delivery = document.getElementById("delivery");
const previewBox = document.getElementById("previewBox");
const userName = document.getElementById("customerName");
const quantity = document.getElementById("quantity");
const babysBreath = document.getElementById("babysBreath");
const fernFillers = document.getElementById("fernFillers");
const delDate = document.getElementById("orderDate");
const specialRemarks = document.getElementById("note");
const giftWrapping = document.getElementById("giftWrapping");
const customNoteCard = document.getElementById("customNoteCard");

bouquet.addEventListener("change", updatePreview);
delivery.addEventListener("change", updatePreview);
userName.addEventListener("input", updatePreview);
quantity.addEventListener("input", updatePreview);
babysBreath.addEventListener("change", updatePreview);
fernFillers.addEventListener("change", updatePreview);
delDate.addEventListener("change", updatePreview);
specialRemarks.addEventListener("input", updatePreview);
giftWrapping.addEventListener("change", updatePreview);
customNoteCard.addEventListener("change", updatePreview);

function updatePreview (){
    let selectedBouquet = bouquet.value || "Not Selected";
    let selectedDelivery = delivery.value || "Not Selected";
    let selectedUserName = userName.value || "Please Enter Name";
    let selectedQuantity = quantity.value || "Please Enter Required Quantity";
    let selectedAddOns = [];
    if (babysBreath.checked){
        selectedAddOns.push(babysBreath.value);
    }

    if (fernFillers.checked){
        selectedAddOns.push(fernFillers.value);
    }
    if (giftWrapping.checked){
    selectedAddOns.push(giftWrapping.value);
    }

    if (customNoteCard.checked){
        selectedAddOns.push(customNoteCard.value);
    }
    let addonsText = selectedAddOns.join(", ") || "No Add-Ons Selected";
    let selectedDelDate = delDate.value || "Delivery Date Not Specified";
    let specRemarks = specialRemarks.value;

    previewBox.textContent = `Customer : ${selectedUserName}\nQuantity : ${selectedQuantity}\nBouquet : ${selectedBouquet}\nDelivery Method : ${selectedDelivery}\nAdd-Ons : ${addonsText}\nRequired Delivery Date : ${selectedDelDate}\n\n${specRemarks}`;
}