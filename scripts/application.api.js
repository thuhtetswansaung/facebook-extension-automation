const API_URL = "http://localhost:8080/api/v1";

export async function getApplication(id) {
    const res = await fetch(`${API_URL}/applications/${id}`);

    if (!res.ok) {
        throw new Error("Failed to fetch application");
    }

    return res.json();
}

export async function updateApplication(id, data) {
    const res = await fetch(`${API_URL}/applications/${id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error("Failed to update application");
    }

    return res.json();
}

export async function sendApplication(id) {
    const res = await fetch(`${API_URL}/applications/${id}/send`, {
        method: "POST",
    });

    if (!res.ok) {
        throw new Error("Failed to send application");
    }

    return res.json();
}

export async function getResumes() {
    const res = await fetch(`${API_URL}/resumes`);

    if (!res.ok) {
        throw new Error("Failed to fetch resumes");
    }

    return res.json();
}