// import { sendApplication, updateApplication } from "./application.api.js";

// let application;


// async function load() {

//     const data =
//         await chrome.storage.local.get(
//             "application"
//         );


//     application =
//         data.application;


//     document.querySelector("#company")
//         .value =
//         application.company;


//     document.querySelector("#role")
//         .value =
//         application.role;

//     document.querySelector("#recipientEmail").value =
//         application.recipientEmail ?? "";


//     document.querySelector("#email")
//         .value =
//         application.body;



//     document.querySelector("#resume").value =
//         application.resume?.title ?? "";

// }


// document
//     .querySelector("#save")
//     .addEventListener("click", async () => {

//         console.log("Save clicked");

//         try {

//             const payload = {
//                 company: document.querySelector("#company").value,
//                 role: document.querySelector("#role").value,
//                 recipientEmail: document.querySelector("#recipientEmail").value,
//                 body: document.querySelector("#email").value
//             };

//             console.log("Updating:", application.id);
//             console.log(payload);

//             const result = await updateApplication(
//                 application.id,
//                 payload
//             );

//             console.log(result);

//             alert("Saved");

//         } catch (err) {
//             console.error(err);
//             alert(err.message);
//         }

//     });



// document
//     .querySelector("#approve")
//     .addEventListener(
//         "click",
//         async () => {


//             await sendApplication(
//                 application.id
//             );


//             alert(
//                 "Application sent"
//             );


//         });



// load();


import {
    sendApplication,
    updateApplication,
    getResumes
} from "./application.api.js";

let application;
let resumes = [];

async function load() {

    const data = await chrome.storage.local.get("application");

    application = data.application;

    

    document.querySelector("#company").value =
        application.company ?? "";

    document.querySelector("#role").value =
        application.role ?? "";

    document.querySelector("#recipientEmail").value =
        application.recipientEmail ?? "";

    document.querySelector("#email").value =
        application.body ?? "";

    // Load all resumes
    const resumeData = await getResumes();

    resumes = resumeData;
    
    

    const select = document.querySelector("#resume");

    select.innerHTML = "";

    resumes.forEach(resume => {

        const option = document.createElement("option");

        option.value = resume.id;

        option.textContent = resume.title;

        if (resume.id === application.resume.id) {
            option.selected = true;
        }

        select.appendChild(option);

    });

    updateResumeLink();

}

function updateResumeLink() {

    const selectedId =
        document.querySelector("#resume").value;

    const resume =
        resumes.find(r => r.id === selectedId);

    const link =
        document.querySelector("#resumeLink");

    if (!resume) {

        link.removeAttribute("href");
        link.textContent = "Resume not found";

        return;
    }

    link.href = resume.fileUrl;
    link.textContent = "Open Resume";

}

document
    .querySelector("#resume")
    .addEventListener("change", updateResumeLink);

document
    .querySelector("#save")
    .addEventListener("click", async () => {

        try {

            const payload = {

                company:
                    document.querySelector("#company").value,

                role:
                    document.querySelector("#role").value,

                recipientEmail:
                    document.querySelector("#recipientEmail").value,

                body:
                    document.querySelector("#email").value,

                resumeId:
                    document.querySelector("#resume").value

            };

            const result = await updateApplication(
                application.id,
                payload
            );

            console.log(result);

            alert("Saved");

        } catch (err) {

            console.error(err);

            alert(err.message);

        }

    });

document
    .querySelector("#approve")
    .addEventListener("click", async () => {

        try {

            await sendApplication(application.id);

            alert("Application sent");

        } catch (err) {

            console.error(err);

            alert(err.message);

        }

    });

load();