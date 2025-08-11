
const url_to_short = document.querySelector("#url");
const generate_url_btn = document.querySelector(".short-url");
const url_field = document.querySelector("#shorted-url");
const copy_shorted_url_btn = document.querySelector(".url-copy-btn");
const modale_container = document.querySelector(".modale-container");

copy_shorted_url_btn.addEventListener("click", () => {
    navigator.clipboard.writeText(url_field.value)
        .then(() => {
            showModale("success", "Url Copied Successfully");
        })
        .catch((error) => {
            showModale("error", "Failed to Copy Url");
        });
});

generate_url_btn.addEventListener("click", () => {
    url_field.value = ""
    const url = url_to_short.value;
    if (!url || url.trim() === "") {
        showModale("error", "Please Provide A URL");
        return;
    }
    if (!urlValidator(url)) {
        showModale("error", "Please Provide A Valid URL");
        return;
    }
    showModale("process", "Url Shorting Started")
    short_url(url);
});

async function short_url(url_to_short) {
    try {
        const shorted_url_from_server = await create_url(url_to_short);
        if (shorted_url_from_server) {
            showModale("success", "Url Has Been Shorted")
            show_url(shorted_url_from_server);
        }
    } catch (error) {
        showModale("error", "Failed to Shorten URL");
    }
}

async function create_url(url) {
    const server_url = "http://localhost:4444/mbmlsurl/short"; // Update this with your actual server URL
    try {
        const response = await fetch(server_url, {
            method: "POST", // Use POST for sending data
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url })
        });

        if (!response.ok) {
            throw new Error("Failed To Short The Url");
        }
        const data = await response.json();
        return data.shortened_url;
    } catch (error) {
        throw new Error("Failed to shorten URL");
    }
}

function show_url(url) {
    url_to_short.value = ""
    url_field.value = url;
}

function urlValidator(url) {
    const urlPattern = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;
    return urlPattern.test(url);
}

function showModale(type, message) {
    const modale = document.createElement("div");
    modale.className = `${type} modale-box`;
    const icon = type === "error" ? `<ion-icon name="close-circle-outline"></ion-icon>` :
        type === "process" ? `<ion-icon name="information-circle-outline"></ion-icon>` :
            type === "success" ? `<ion-icon name="checkmark-outline"></ion-icon>` : "";

    const closeBtn = `<ion-icon name="close-outline"></ion-icon>`;
    const messageHTML = `<p>${message}</p>`;
    const progress = `<span class="progress"></span>`
    modale.innerHTML = `${icon}${messageHTML}${closeBtn}${progress}`;
    modale_container.appendChild(modale);
    setTimeout(() => {
        modale_container.removeChild(modale);
    }, 10000);
    modale.addEventListener("click", (event) => {
        if (event.target.name === "close-outline") {
            modale_container.removeChild(modale);
            return
        }
    })

}