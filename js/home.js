////////////////////////Dom Elements //////////////////////////////

let rowData = document.getElementById("rowData") ;
let openCloeIcon = document.querySelector(".open-close-icon") ;
let sideNavMenu = document.querySelector(".side-nav-menu") ;
let navLinks = document.querySelectorAll(".nav-links li") ; 
let submitBtn ; 
let searchSection = document.getElementById("searchSection") ;


/////////////////////// Home Meals //////////////////////////
async function getMeals () {
    try {
        let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
        let data = await res.json() ;
        displayMeals(data.meals) ;
    } catch (error) {
        console.log("Error" , error);
        
    }
}
getMeals() ;

function displayMeals(arr){
    let data = "" ;
    for(let i = 0 ; i < arr.length ; i++){
        data += `<div class="col-3">
                    <div class="meal overflow-hidden rounded-2 position-relative" data-id="${arr[i].idMeal}">
                        <img src="${arr[i].strMealThumb}" alt="" class="w-100">
                        <div class="meal-layer position-absolute d-flex align-items-center text-black fw-bolder fs-4 p-2">
                            <p>${arr[i].strMeal}</p>
                        </div>
                    </div> 
                 </div>`
    }
    rowData.innerHTML = data ;
    document.querySelectorAll(".meal").forEach(e1 => {
        e1.addEventListener("click" , () => {
            const mealID = e1.dataset.id ;
            if (mealID) getMealDetails(mealID) ;
        }) ;
    }) ;
}    

///////////////////////// Side Nav /////////////////////////////

let isOpen = false ;

function openSideNav(){
    sideNavMenu.style.left = "0px" ;
    navLinks.forEach(link => {
        link.classList.remove("animate__fadeOutBottomLeft") ;
        link.classList.add( "animate__animated" , "animate__fadeInUp") ;
    });
    openCloeIcon.classList.replace("fa-align-justify" , "fa-xmark") ;
    isOpen = true ;     
}
function closeSideNav(){
    navLinks.forEach(link => {
        link.classList.remove("animate__fadeInUp") ;
        link.classList.add( "animate__animated" , "animate__fadeOutBottomLeft") ;
    })
    setTimeout(() => {
        sideNavMenu.style.left = "-255px" ;
        openCloeIcon.classList.replace("fa-xmark" , "fa-align-justify") ;
    }, 200);
    isOpen = false ;
}

openCloeIcon.addEventListener("click" , function(){
    if(isOpen){
        closeSideNav() ;
    }else{
        openSideNav() ;
    }
})



//////////////////////// Categories /////////////////////////////

async function getCategories() {
    try {
        let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php") ;
        let data = await res.json() ;
        displayCategories(data.categories) ;
    } catch (error) {
        console.log("Error" , error);
    }
}
function displayCategories(arr){
    let data = "" ;
    for(let i = 0 ; i < arr.length ; i++){ 
        data += `<div class="col-3">
                    <div class="meal category-item position-relative overflow-hidden rounded-2" data-category="${arr[i].strCategory}">
                        <img class="w-100" src="${arr[i].strCategoryThumb}" alt="">
                        <div class="meal-layer position-absolute text-center text-black p-2">
                            <h3>${arr[i].strCategory}</h3>
                            <p>${arr[i].strCategoryDescription}</p>
                        </div>
                    </div>
                 </div>`
}
    rowData.innerHTML = data ;
    document.querySelectorAll(".category-item").forEach(e1 => {
        e1.addEventListener("click" ,() => {
            const category = e1.dataset.category ; ;
            getCategoryMeals(category) ;
            closeSideNav() ;     
        })
    })
}

navLinks[1].addEventListener("click" , function(){
    getCategories() ;
    closeSideNav() ;
}) ;



///////////////////////// Area /////////////////////////////


async function getArea() {
    try {
        let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list") ;
        let data = await res.json() ;
        displayArea(data.meals) ;
    } catch (error) {
        console.log("Error" , error);
    }
}

function displayArea(arr){
    let data = "" ;
    for(let i = 0 ; i<arr.length ; i++){
        data += `<div class="col-md-3">
                        <div class="area rounded-2 text-center cursor-pointer" data-area = "${arr[i].strArea}">
                                <i class="fa-solid fa-house-laptop fa-4x text-white fs-3"></i>
                                <h3 class="fs-3 text-white fw-bolder">${arr[i].strArea}</h3>
                        </div>
                </div>`
    }
    rowData.innerHTML = data ;
    document.querySelectorAll(".area").forEach(e1 => {
        e1.addEventListener("click" , () => {
            const area = e1.dataset.area ; 
            getAreaMeals(area) ;
            closeSideNav() ;
        } )
    })
}     

navLinks[2].addEventListener("click" , function(){
    getArea() ;
    closeSideNav() ;
})


////////////////////////// Ingredients /////////////////////////////



async function getIngredients() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list") ;
    let data = await res.json() ;
    displayIngredients(data.meals.slice(0,20)) ;
    console.log(data.meals.slice(0,20));
    
}

function displayIngredients(arr){
    let data = "" ;
    for(let i = 0 ; i < arr.length ; i++){
        data += `<div class="col-md-3">
                    <div class="ingredient-item rounded-2 p-3 text-center cursor-pointer" data-ingredient="${arr[i].strIngredient}">
                        <i class="fa-solid fa-drumstick-bite fa-4x text-white"></i>
                        <h3 class="fs-5 text-white fw-bolder">${arr[i].strIngredient}</h3>
                        <p class="text-white small">${arr[i].strDescription.split(" ").slice(0,20).join(" ")}</p>
                    </div>
                 </div>`
    }
    rowData.innerHTML = data ;
    document.querySelectorAll(".ingredient-item").forEach(e1 => {
        e1.addEventListener("click" , () => {
            const ingredient = e1.dataset.ingredient ;
            getIngredientMeals(ingredient) ;
            closeSideNav() ;
        })
    })
}

navLinks[3].addEventListener("click" , function(){
    getIngredients() ;
    closeSideNav() ;
})


////////////////////////////// contact /////////////////////////////////

let nameInputTouched = false;
let emailInputTouched = false;
let phoneInputTouched = false;
let ageInputTouched = false;
let passwordInputTouched = false;
let repasswordInputTouched = false;


function showContacts(){
    rowData.innerHTML = `<div class="col-6">
                    <input type="text" id="nameInput" onkeyup="inputsValidation()" class="form-control" placeholder="Enter Your Name">
                    <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none"> 
                        Special characters and numbers not allowed 
                    </div>
                 </div>
                 <div class="col-6">
                    <input type="email" id="emailInput" onkeyup="inputsValidation()" class="form-control" placeholder="Enter Your Email">
                    <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none"> 
                        Email not valid *exemple@yyy.zzz 
                    </div>
                 </div>
                 <div class="col-6">
                    <input type="text" id="phoneInput" onkeyup="inputsValidation()" class="form-control" placeholder="Enter Your Phone">
                    <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none"> 
                        Enter valid Phone Number
                    </div>
                 </div>
                 <div class="col-6">
                    <input type="number" id="ageInput" onkeyup="inputsValidation()" class="form-control" placeholder="Enter Your Age">
                    <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none"> 
                        Enter valid Age 
                    </div>
                 </div>
                 <div class="col-6">
                    <input type="password" id="passwordInput" onkeyup="inputsValidation()" class="form-control" placeholder="Enter Your Password">
                    <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none"> 
                        Enter valid password *Minimum eight characters, at least one letter and one number:*
                    </div>
                 </div>
                 <div class="col-6">
                    <input type="password" id="repasswordInput" onkeyup="inputsValidation()" class="form-control" placeholder="Repassword">
                    <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none"> 
                        Enter valid password
                    </div>
                </div>
            </div>
            <button id="submitBtn" class="btn btn-outline-danger px-2 mt-3 disabled"> Submit </button>`

    submitBtn = document.getElementById("submitBtn") ; 

    document.getElementById("nameInput").addEventListener("focus" , () => {
        nameInputTouched = true ; 
    })
    document.getElementById("emailInput").addEventListener("focus", () => {
        emailInputTouched = true
    })
    document.getElementById("phoneInput").addEventListener("focus", () => {
        phoneInputTouched = true
    })
     document.getElementById("ageInput").addEventListener("focus", () => {
        ageInputTouched = true
    })
    document.getElementById("passwordInput").addEventListener("focus", () => {
        passwordInputTouched = true
    })
    document.getElementById("repasswordInput").addEventListener("focus", () => {
        repasswordInputTouched = true
    })
}

navLinks[4].addEventListener("click" , function(){
    showContacts() ;
    closeSideNav() ;
}) ;



function inputsValidation(){
    if (nameInputTouched) {
        if (nameValidation()) {
            document.getElementById("nameAlert").classList.replace("d-block", "d-none")

        } else {
            document.getElementById("nameAlert").classList.replace("d-none", "d-block")

        }
    }
    if (emailInputTouched) {

        if (emailValidation()) {
            document.getElementById("emailAlert").classList.replace("d-block", "d-none")
        } else {
            document.getElementById("emailAlert").classList.replace("d-none", "d-block")

        }
    }

    if (phoneInputTouched) {
        if (phoneValidation()) {
            document.getElementById("phoneAlert").classList.replace("d-block", "d-none")
        } else {
            document.getElementById("phoneAlert").classList.replace("d-none", "d-block")

        }
    }

    if (ageInputTouched) {
        if (ageValidation()) {
            document.getElementById("ageAlert").classList.replace("d-block", "d-none")
        } else {
            document.getElementById("ageAlert").classList.replace("d-none", "d-block")

        }
    }

    if (passwordInputTouched) {
        if (passwordValidation()) {
            document.getElementById("passwordAlert").classList.replace("d-block", "d-none")
        } else {
            document.getElementById("passwordAlert").classList.replace("d-none", "d-block")

        }
    }
    if (repasswordInputTouched) {
        if (repasswordValidation()) {
            document.getElementById("repasswordAlert").classList.replace("d-block", "d-none")
        } else {
            document.getElementById("repasswordAlert").classList.replace("d-none", "d-block")

        }
    }

    if (nameValidation() &&
        emailValidation() &&
        phoneValidation() &&
        ageValidation() &&
        passwordValidation() &&
        repasswordValidation()) {
        submitBtn.classList.remove("disabled")
    } else {
        submitBtn.classList.add("disabled")
    }

}



function nameValidation(){
    return (/^[a-zA-Z ]+$/).test(document.getElementById("nameInput").value) ;
}

function emailValidation(){
    return(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(document.getElementById("emailInput").value) ;
}

function phoneValidation(){
    return (/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/).test(document.getElementById("phoneInput").value) ;
}

function ageValidation(){
    return (/^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/).test(document.getElementById("ageInput").value) ;
}

function passwordValidation(){
    return(/^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/).test(document.getElementById("passwordInput").value) ;
}

function repasswordValidation(){
    return document.getElementById("repasswordInput").value === document.getElementById("passwordInput").value ;
}

////////////////////// serach /////////////////////////

function showSearchInputs(){
    searchSection.innerHTML = `<div class="row py-5">
                <div class="col-md-6 mb-4"> 
                    <input onkeyup="searchByName(this.value)" type="text" class="form-control bg-transparent text-white" id="searchByName" placeholder="Search By name">
                </div>
                <div class="col-md-6 mb-4"> 
                    <input onkeyup="searchByFLetter(this.value)" type="text" class="form-control bg-transparent text-white" id="searchByLetter" placeholder="Search By First Letter" maxlength="1">
                </div>
            </div>`

    rowData.innerHTML = "" ;        
}

async function searchByName(term){
    closeSideNav() ;
    rowData.innerHTML = "" ;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`) ;
    res = await res.json() ;
    res.meals ? displayMeals(res.meals) : displayMeals([]) ; 
}

async function searchByFLetter(letter){
    closeSideNav() ;
    rowData.innerHTML = "" ;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`) ;
    res = await res.json() ;
    res.meals ? displayMeals(res.meals) : displayMeals([]) ; 
}

navLinks[0].addEventListener("click" , function(){
    showSearchInputs() ;
    closeSideNav() ;
}) ;


/////getcategoryMeals ////////////
async function getCategoryMeals(category){
    rowData.innerHTML = "" ;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`) ;
    res = await res.json() ;
    displayMeals(res.meals.slice(0,20)) ;
}

/////// getAreaMeals ////////////
async function getAreaMeals(area){
    rowData.innerHTML = "" ;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`) ;
    res = await res.json() ;
    displayMeals(res.meals.slice(0,20)) ;
}


/////// getIngredientMeals ////////////
async function getIngredientMeals(ingredient){
    rowData.innerHTML = "" ;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`) ;
    res = await res.json() ;
    displayMeals(res.meals.slice(0,20)) ;
}

/////////////get meal details ////////////
async function getMealDetails(mealID){
    rowData.innerHTML = "" ;
    searchSection.innerHTML = "" ;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`) ;
    res = await res.json() ;
     if (res.meals && res.meals[0]) displayMealDetails(res.meals[0]);
    else rowData.innerHTML = `<p class="text-white">Details of this meal does not exsits </p>`;
}

function displayMealDetails(meal){
    searchSection.innerHTML = "";
    rowData.innerHTML = "" ; 

    let ingredients = ``

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`] || ''} ${meal[`strIngredient${i}`]}</li>`
        }
    }

    let tags = meal.strTags? meal.strTags.split(",") : [] ; 

    let tagsStr = ''
    for (let i = 0; i < tags.length; i++) {
        tagsStr += `
        <li class="alert alert-danger m-2 p-1">${tags[i]}</li>`
    }
    let cartoona = `<div class="col-md-4">
                <img class="w-100 rounded-3" src="${meal.strMealThumb}"
                    alt="">
                    <h2 class="text-white fw-bolder">${meal.strMeal || ''}</h2>
            </div>
            <div class="col-md-8">
                <h2 class="text-white fw-bolder">Instructions</h2>
                <p class="text-white">${meal.strInstructions || ''}</p>
                <h3 class="text-white"><span class="text-white fw-bolder">Area : </span>${meal.strArea || ''}</h3>
                <h3 class="text-white"><span class="fw-bolder text-white">Category : </span>${meal.strCategory || ''}</h3>
                <h3 class="text-white fw-bolder">Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${ingredients}
                </ul>

                <h3 class="text-white fw-bolder">Tags :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${tagsStr}
                </ul>

                <a target="_blank" href="${meal.strSource}" class="btn btn-success fw-bolder">Source</a>
                <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger fw-bolder">Youtube</a>
            </div>`

    rowData.innerHTML = cartoona ;
}
     
 
