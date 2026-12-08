import { useUser } from "../Context/userContext";

export default function WelcomeCard() {

  const { user } = useUser();
  console.log("user", user);

    return (


        <div>
                Welcome Back, <span className="font-semibold">{user?.firstName} {user?.lastName}</span>!

            <h1 className="text-4xl font-bold">
            </h1>

            <p className="text-gray-500 mt-2">
                Your blood donation continues to make a real difference.
            </p>

        </div>

    )

}