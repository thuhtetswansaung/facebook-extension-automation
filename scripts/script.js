console.log("Content script loaded");

function addButtons() {
    document
        .querySelectorAll('div.x1l90r2v.x1iorvi4.x1g0dm76.xpdmqnj')
        .forEach(el => {

            if (el.querySelector(".my-extension-btn")) return;

            const btn = document.createElement("button");
            btn.className = "my-extension-btn";
            btn.textContent = "Apply";

            btn.addEventListener("click",(e)=>{
                e.stopPropagation() //prevent fb parent click issue
                alert('clicked apply')
            })

            el.appendChild(btn);
        });
}

addButtons();

// Watch for DOM changes (to work while scroll)
const observer = new MutationObserver(() => {
    addButtons();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});