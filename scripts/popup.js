const btn = document.getElementById("toggleBtn");
const statusText = document.getElementById("statusText");

chrome.storage.local.get("enabled", (data) => {
    const enabled = data.enabled || false;
    updateUI(enabled);
});

btn.addEventListener("click", () => {
    chrome.storage.local.get("enabled", (data) => {
        const enabled = !(data.enabled || false);

        chrome.storage.local.set({
            enabled: enabled
        });

        updateUI(enabled);
    });
});

function updateUI(enabled){

    if(enabled){
        btn.textContent = "ON";
        btn.classList.remove("off");
        btn.classList.add("on");
        statusText.textContent = "ON";
    }else{
        btn.textContent = "OFF";
        btn.classList.remove("on");
        btn.classList.add("off");
        statusText.textContent = "OFF";
    }

}