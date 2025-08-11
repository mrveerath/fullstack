// src/components/ErrorPage.js
import { useRouteError } from "react-router-dom";

function ErrorPage() {
    const error = useRouteError();
    let errorMessage;
    if (error.status === 404) {
        errorMessage = "Sorry, the page you're looking for doesn't exist.";
    } else if (error.status === 500) {
        errorMessage = "There was an internal server error. Please try again later.";
    } else {
        errorMessage = error.statusText || "An unexpected error has occurred.";
    }

    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h1>Oops!</h1>
            <p>{errorMessage}</p>
            <p style={{ color: "gray" }}>
                {error.status && `Error Code: ${error.status}`}
            </p>
        </div>
    );
}

export default ErrorPage;
