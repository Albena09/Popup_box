let popup = document.getElementById("popup");

//creating a finction to visible the popup
function openPopup() {
  popup.classList.add("open_popup"); //adding a classname (open_popup)in the css
}

//creating a finction to invisible the popup using remove classlist instead of add
function closePopup() {
  popup.classList.remove("open_popup");
}
