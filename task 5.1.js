fetch("https://jsonplaceholder.typicode.com/comments?_limit=5")

.then(response => response.json())

.then(data => {

    let output="";

    data.forEach(item => {

        output += `
        <div>
            <h3>${item.name}</h3>
            <p>${item.body}</p>
        </div>
        <hr>
        `;
    });

    document.getElementById("reviews").innerHTML=
        output;
});