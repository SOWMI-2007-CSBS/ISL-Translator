function convert() {
    let text = document.getElementById("textInput").value.toLowerCase();
    let result = document.getElementById("result");

    result.innerHTML = "";

    let words = text.split(" ");

    words.forEach(word => {
        let img = document.createElement("img");

        // ONLY ONE CLEAN PATH
        img.src = "/static/images/" + word + ".png";
        img.style.width="700px";
        img.style.height="auto";

        img.onerror = function () {
            console.log("Not found:", word);
            img.style.display = "none";
        };

        result.appendChild(img);
    });
}