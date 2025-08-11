export async function ChangeImage(image, imageId) {

    const accessToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("accessToken="))
        ?.split("=")[1];
    if (!accessToken) {
        throw new Error("Access token is missing or invalid");
    }
    try {
        const response = await fetch(`http://localhost:2000/api/v1/Image/ChangeImage/${imageId}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
            body: image,
        });
        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(errorMessage);
        }
        const data = await response.json();
        return data.Data;
    } catch (error) {
        console.error(error);
    }
}
