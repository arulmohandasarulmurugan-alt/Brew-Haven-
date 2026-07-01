function changeTheme(){

    let colors=[
        "#f5ebe0",
        "#d4a373",
        "#faedcd",
        "#e9edc9",
        "#ccd5ae"
    ];

    let random=
        Math.floor(Math.random()*colors.length);

    document.body.style.backgroundColor=
        colors[random];
}