export function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    const isSecure = window.location.protocol === 'https:' ? ';secure' : '';
    document.cookie = `${name}=${value};${expires};path=/;samesite=strict${isSecure}`;
}

export function debounce(func, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer); // Clear any previous timer
        timer = setTimeout(() => func.apply(this, args), delay); // Set up a new timer
    };
}
export const getCookieValue = (key) => {
    return document?.cookie
      ?.split('; ')
      ?.find((row) => row.startsWith(`${key}=`))
      ?.split('=')[1] || null;
  };