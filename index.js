fetch("https://www.thecolorapi.com/scheme?hex=24B1E0&mode=triad&count=6")
    .then(res => res.json())
    .then(data => {
        console.log(data);

        data.colors.forEach(color => {
            const div = document.createElement("div");

            div.style.width = "10vw";
            div.style.height = "100vh";
            div.style.display = "inline-block";
            div.style.backgroundColor = color.hex.value;
            document.getElementById("container").appendChild(div);
        });
    })
    .catch(err => console.log(err));