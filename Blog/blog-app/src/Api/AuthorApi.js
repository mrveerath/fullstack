export const createAuthor = async (authorData) => {
    const accessToken = document.cookie
        .split('; ')
        .find((row) => row.startsWith('accessToken='))
        ?.split('=')[1];

    if (!accessToken) {
        throw new Error('Access token is missing or invalid');
    }

    const apiUrl = `http://localhost:2000/api/v1/Author/CreateProfile`;

    try {

        // Send the POST request
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${accessToken}`, // Authorization header
                // "Content-type": "multipart/form-data"
            },
            body: authorData, // FormData automatically sets the correct content type
        });

        // Check for response errors
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({})); // Avoid crash if json is invalid
            const errorMessage = errorData.message || response.statusText;
            throw new Error(`Failed to create author: ${errorMessage}`);
        }

        // Parse and return response
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        throw new Error('Failed to create author');
    }
};


export const UpdateAuthorDetail = async (authorData) => {
    const accessToken = document.cookie
        .split('; ')
        .find((row) => row.startsWith('accessToken='))
        ?.split('=')[1];

    if (!accessToken) {
        throw new Error('Access token is missing or invalid');
    }

    const apiUrl = `http://localhost:2000/api/v1/Author/UpdateAuthor`;

    try {
        // Send the POST request
        const response = await fetch(apiUrl, {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${accessToken}`, // Authorization header
                "Content-type": "Application/json"
            },
            body: JSON.stringify(authorData), // FormData automatically sets the correct content type
        });

        // Check for response errors
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({})); // Avoid crash if json is invalid
            const errorMessage = errorData.message || response.statusText;
            throw new Error(`Failed to create author: ${errorMessage}`);
        }

        // Parse and return response
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        throw new Error('Failed to create author');
    }
};
