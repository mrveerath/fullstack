/**
 * Update Password After OTP Verification
 * @param {string} email - User's email
 * @param {string} password - New password
 * @returns {Promise<Object>} Response data from the server
 * @throws {Error} If password update fails
 */
export const updatePassword = async (userId, password) => {
    const url = `${ApiUrl}/ChangeForgotPassword/${userId}`;
    try {
        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ password }),
        });

        if (!response.ok) {
            throw new Error(`Failed to update password. Status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating password:", error.message);
        throw error;
    }
};


export const changePassword = async (newPassword) => {
    console.log(newPassword);
    const accessToken = document.cookie
        .split("; ")
        .find(row => row.startsWith("accessToken="))
        ?.split("=")[1];

    if (!accessToken) {
        throw new Error("Authentication required. Please login first.");
    }

    try {
        const response = await fetch(`${API_URL}/ChangePassword`, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ newPassword })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Password change failed");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message || "Failed to change password");
    }
}


/**
 * Find Account by Email
 * @param {string} email - User's email
 * @returns {Promise<Object>} Response data from the server
 * @throws {Error} If the account is not found
 */
export const findAccount = async (query) => {
    try {
        const response = await fetch(`${ApiUrl}/FindAccount/?Query=${query}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch user. Status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in findAccount:", error.message);
        return null;
    }
};
