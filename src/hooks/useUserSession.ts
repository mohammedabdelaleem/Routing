
export function useUserSession(loggedIn: boolean) {
    return loggedIn ? {
        isLoggedIn: true,
        user: {
            id: 1,
            name: "John Doe",
            email: ""
        }
    } : {
        isLoggedIn: false,
        user: null
    };
}