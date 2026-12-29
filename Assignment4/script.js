function swapTheme() {

    const app = document.getElementById("app");
    const button = document.getElementById("swap");

    if (app.classList.contains("day")) {

        app.classList.replace("day", "night");

        button.classList.replace("button_day", "button_night");

    } else {

        app.classList.replace("night", "day");

        button.classList.replace("button_night", "button_day");

    }
}




function createNewDiv() {

    const width = Number(document.getElementById("width").value);
    const height = Number(document.getElementById("height").value);

    const text = document.getElementById("divText").value;

    if (width <= 0 || height <= 0) {
        alert("Please enter valid width and height.");
        return;
    }

    const newDiv = document.createElement("div");

    newDiv.className = "created-div";

    newDiv.style.width = width + "px";
    newDiv.style.height = height + "px";

    newDiv.textContent = text || "New Div";

    document.getElementById("container").appendChild(newDiv);

}




function toggleVisibility() {

    const paragraph = document.getElementById("useless-paragraph");

    if (paragraph.style.display === "none") {

        paragraph.style.display = "block";

    } else {

        paragraph.style.display = "none";

    }

}




const text = document.getElementById("text-container");




document.getElementById("colorchange").addEventListener("click", function() {

    const color = document.getElementById("colorbox").value.trim();

    if (!CSS.supports("color", color)) {
        alert("Enter a valid CSS color.");
        return;
    }

    text.style.color = color;

});




document.getElementById("fontsize").addEventListener("input", function() {

    text.style.fontSize = this.value + "px";

});




document.getElementById("underline").addEventListener("click", function() {

    text.style.textDecoration =
        text.style.textDecoration === "underline" ? "none" : "underline";

});




document.getElementById("italic").addEventListener("click", function() {

    text.style.fontStyle =
        text.style.fontStyle === "italic" ? "normal" : "italic";

});




document.getElementById("bold").addEventListener("click", function() {

    text.style.fontWeight =
        text.style.fontWeight === "bold" ? "normal" : "bold";

});




document.getElementById("list").addEventListener("change", function() {

    text.style.fontFamily = this.value;

});




document.getElementById("getstyle").addEventListener("click", function() {

    const styles = window.getComputedStyle(text);

    const result =
        "Color: " + styles.color + "\n" +
        "Font Size: " + styles.fontSize + "\n" +
        "Font Family: " + styles.fontFamily + "\n" +
        "Text Decoration: " + styles.textDecoration + "\n" +
        "Font Style: " + styles.fontStyle + "\n" +
        "Font Weight: " + styles.fontWeight;

    document.getElementById("css-props").textContent = result;

});