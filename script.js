const accesskey = "mnnIJxEMizjeTngc4dgx0_vwn9a50uNkHjWCb2E1fDw";
const searchForm = document.getElementById("search-form")
const searchBox = document.getElementById("search-box")
const Searchresult = document.getElementById("Search-result")
const showMoreBtn = document.getElementById("show-more-btn")

let keyword = "";
let page = 1;

async function searchImages() {
    keyword = searchBox.value;
    try {
        if(keyword.toLowerCase() == "girl") {
            throw new Error("you can't access")
        }
        const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;
        const response = await fetch(url);
        const data = await response.json()
        const results = data.results;
        if(page === 1) {
            Searchresult.innerHTML = "";
        }
        results.map((result) => {
            const image = document.createElement("img");
            image.src = result.urls.small;
            const imageLink = document.createElement("a");
            imageLink.href = result.links.html;
            imageLink.target = "_blank";
            imageLink.appendChild(image)
            Searchresult.appendChild(imageLink);
        })
        showMoreBtn.style.display = "block"

    } catch(error) {
        console.log(error.message)
    }




}
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;
    searchImages();
})
showMoreBtn.addEventListener("click", () => {
    page++;
    searchImages();
})
