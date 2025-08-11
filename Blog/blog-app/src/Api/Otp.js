// Reset Password for a User
export const GetOtp = async (userId, purpose, body) => {
    console.log(body);
    try {
        const options = {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        };
        const accessToken = document.cookie
            .split("; ")
            .find((row) => row.startsWith("accessToken="))
            ?.split("=")[1];
        if (body) {
            options.method = 'POST';
            if (accessToken) {
                options.headers['Authorization'] = `Bearer ${accessToken}`;
            } else {
                throw new Error('Access token not found');
            }
            options.body = JSON.stringify({ oldPassword: body });
        }
        const response = await fetch(`http://localhost:2000/api/v1/Otp/SendOtp/${userId}?purpose=${purpose}`, options);
        if (!response.ok) {
            throw new Error(`Failed to send OTP. Status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error in GetOtp:", error.message);
        throw error;
    }
};


// Verify OTP for Password Reset
// Verify OTP for Password Reset
export const VerifyOtp = async (purpose, otp, userId) => {
    try {
        const options = {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ otp }),
        };

        // Get access token from cookies if exists
        const accessToken = document.cookie
            .split("; ")
            .find((row) => row.startsWith("accessToken="))
            ?.split("=")[1];

        if (accessToken) {
            options.headers['Authorization'] = `Bearer ${accessToken}`;
        }
        const url = `http://localhost:2000/api/v1/Otp/VerifyOtp/${userId}?purpose=${purpose}`;
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Failed to verify OTP. Status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error verifying OTP:", error.message);
        throw error;
    }
};
