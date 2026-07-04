
let groupList = [];
let count = 0;

const url =
    "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=";

const loadDrinks = () => {

    fetch(url)
        .then(res => res.json())
        .then(data => {
            displayDrinks(data.drinks.slice(0, 10));
        });

};

loadDrinks();

//DisplayDrinks
const displayDrinks = (drinks) => {

    const container = document.getElementById("drink-container");

    container.innerHTML = "";

    if (!drinks) {
        container.innerHTML =
            `<h3 class="text-danger text-center">Drink Not Found</h3>`;
        return;
    }

    drinks.forEach(drink => {

        const div = document.createElement("div");

        div.className = "col-md-4";

        div.innerHTML = `
        <div class="card">

            <img src="${drink.strDrinkThumb}" class="card-img-top">

            <div class="card-body">

                <h5>${drink.strDrink}</h5>

                <p><b>Category:</b> ${drink.strCategory}</p>

                <p>${drink.strInstructions.slice(0, 15)}...</p>

                <button class="btn btn-success"
                    onclick="addToGroup('${drink.strDrink}')">
                    Add
                </button>

                <button class="btn btn-primary"
                    onclick="showDetails('${drink.idDrink}')">
                    Details
                </button>

            </div>

        </div>
        `;

        container.appendChild(div);

    });

};

//SearchDrink
const searchDrink = () => {

    const value = document.getElementById("searchInput").value;

    fetch(`${url}${value}`)
        .then(res => res.json())
        .then(data => {
            displayDrinks(data.drinks);
        });

    document.getElementById("searchInput").value = "";

};

const addToGroup = (name) => {

    if (groupList.length >= 7) {
        alert("You cannot add more than 7 drinks!");
        return;
    }

    groupList.push(name);
    count++;

    document.getElementById("count").innerText = count;

    const list = document.getElementById("group-list");

    const li = document.createElement("li");

    li.classList.add("list-group-item");

    li.innerText = `${count}. ${name}`;

    list.appendChild(li);
};

const showDetails = (id) => {

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => {

            const drink = data.drinks[0];

            document.getElementById("modalTitle").innerText = drink.strDrink;
            document.getElementById("modalImage").src = drink.strDrinkThumb;
            document.getElementById("modalName").innerText = drink.strDrink;
            document.getElementById("modalCategory").innerText = drink.strCategory;
            document.getElementById("modalAlcoholic").innerText = drink.strAlcoholic;
            document.getElementById("modalGlass").innerText = drink.strGlass;
            document.getElementById("modalInstruction").innerText = drink.strInstructions;

            const modal = new bootstrap.Modal(
                document.getElementById("detailsModal")
            );

            modal.show();

        });

};