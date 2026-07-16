// import { getApplication } from "./application.api.js";

// console.log("background loaded");


// chrome.runtime.onMessage.addListener(
//     (message) => {

//         console.log(
//             "message received:",
//             message
//         );


//         if (message.type === "SHOW_VALIDATION") {

//             const applicationId =
//                 message.data.applicationId;


//             console.log(
//                 "Application ID:",
//                 applicationId
//             );


//             getApplication(applicationId)
//             .then(response => {

//                 // unwrap API response
//                 const application =
//                     response.data;


//                 console.log(
//                     "Application:",
//                     application
//                 );


//                 chrome.storage.local.set({
//                     application
//                 });


//                 chrome.windows.create({

//                     url: chrome.runtime.getURL(
//                         "html/validation.html"
//                     ),

//                     type: "popup",

//                     width: 600,

//                     height: 700

//                 });

//             })
//             .catch(err => {

//                 console.error(
//                     "Get application error:",
//                     err
//                 );

//             });

//         }

//     }
// );

import { getApplication } from "./application.api.js";

console.log("Background loaded");

const WEBHOOK_URL =
    "http://localhost:5678/webhook/job-apply";

chrome.runtime.onMessage.addListener((message) => {

    console.log("Message received:", message);

    if (message.type === "GENERATE_APPLICATION") {
        generateApplication(message.data);
    }

});

async function generateApplication(payload) {

    try {

        console.log("Calling webhook...");

        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const raw = await response.text();

        console.log(raw);

        if (!response.ok) {
            throw new Error(raw);
        }

        const data = JSON.parse(raw);

        console.log("Webhook Response:", data);

        const result =
            await getApplication(data.data.id);

        const application =
            result.data;

        console.log(application);

        await chrome.storage.local.set({
            application
        });

        chrome.windows.create({

            url: chrome.runtime.getURL(
                "html/validation.html"
            ),

            type: "popup",

            width: 600,

            height: 700

        });

    } catch (err) {

        console.error(err);

    }

}