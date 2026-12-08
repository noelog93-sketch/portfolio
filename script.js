console.log("famous OG Porfolio is running!");
//get thecurrent webpage name 
const currentPage = window.location.pathname.split("/").pop() || "index.html";
//select all navigation links
const navLink = document.querySelectorAll("nav a");
// Check eack navigation link 
navLink.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage===currentPage) {
        link.classList.add("active");
    }
});