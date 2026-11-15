import { Outlet } from "react-router";
import { useUserSession } from "../hooks/useUserSession";

type Props = {
    loggedIn: boolean;
};

export default function AuthGuard({ loggedIn }: Props) {

    const { isLoggedIn } = useUserSession(loggedIn);
    if (!isLoggedIn)
        return (
            <div>You are not logged in.</div>
        )

    else {
        return <Outlet />;
    }
}

