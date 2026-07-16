// console.log("Content script loaded");

// const WEBHOOK_URL = "http://localhost:5678/webhook-test/job-apply";

// function addButtons() {
//     document
//         .querySelectorAll("div.x1l90r2v.x1iorvi4.x1g0dm76.xpdmqnj")
//         .forEach(el => {

//             if (el.querySelector(".my-extension-btn")) return;

//             const btn = document.createElement("button");
//             btn.className = "my-extension-btn";
//             btn.textContent = "Apply";

//             btn.addEventListener("click", async (e) => {
//                 e.stopPropagation();

//                 const content = [...btn.parentElement.children]
//                     .find(child => child !== btn);

//                 const text = content?.textContent ?? "";

//                 console.log("Job Description:", text);

//                 try {
//                     const response = await fetch(WEBHOOK_URL, {
//                         method: "POST",
//                         headers: {
//                             "Content-Type": "application/json",
//                         },
//                         body: JSON.stringify({
//                             jobDescription: text,
//                             source: window.location.href,
//                             scrapedAt: new Date().toISOString(),
//                         }),
//                     });

//                     console.log(response.status);

//                     const raw = await response.text();
//                     console.log(raw);

//                     if (!response.ok) {
//                         throw new Error(raw);
//                     }

//                     const data = JSON.parse(raw);
//                     console.log(data);

//                     console.log("Sending message to background");

//                     chrome.runtime.sendMessage({
//                         type: "SHOW_VALIDATION",
//                         data: {
//                             applicationId: data.data.id
//                         }
//                     }, (response) => {

//                         console.log(
//                             "background response:",
//                             response
//                         );

//                         if (chrome.runtime.lastError) {
//                             console.error(
//                                 chrome.runtime.lastError
//                             );
//                         }

//                     });

//                 } catch (err) {
//                     console.error("Webhook Error:", err);
//                 }
//             });

//             el.appendChild(btn);
//         });
// }

// addButtons();

// const observer = new MutationObserver(addButtons);

// observer.observe(document.body, {
//     childList: true,
//     subtree: true,
// });


console.log("Content script loaded");

function addButtons() {
    document
        .querySelectorAll("div.x1l90r2v.x1iorvi4.x1g0dm76.xpdmqnj")
        .forEach(el => {

            if (el.querySelector(".my-extension-btn")) return;

            const btn = document.createElement("button");
            btn.className = "my-extension-btn";
            btn.textContent = "Apply";

            btn.addEventListener("click", (e) => {
                e.stopPropagation();

                const content = [...btn.parentElement.children]
                    .find(child => child !== btn);

                const text = content?.textContent ?? "";

                console.log("Job Description:", text);

                chrome.runtime.sendMessage({
                    type: "GENERATE_APPLICATION",
                    data: {
                        jobDescription: text,
                        source: window.location.href,
                        scrapedAt: new Date().toISOString(),
                    }
                });
            });

            el.appendChild(btn);
        });
}

addButtons();

const observer = new MutationObserver(addButtons);

observer.observe(document.body, {
    childList: true,
    subtree: true,
});