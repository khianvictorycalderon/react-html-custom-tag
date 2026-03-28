window.Components = {

    renderMyCustomTag: () => {
        const myTag = document.querySelectorAll(".my-tag");
        myTag.forEach(item => {
            const title = item.getAttribute("data-title") || "";
            const description = item.getAttribute("data-desc") || "";
            item.innerHTML = `
                <h2 class="text-red-600">${title}</h2>
                <p class="text-blue-600">${description}</p>
            `;
        });
    }
    
};