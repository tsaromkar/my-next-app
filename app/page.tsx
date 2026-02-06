import { redirect } from "next/navigation";

export default function Home() {



  return (
    <div>
      <p><a href="/login">Login</a>/<a href="/register">Register</a> to create and see your contacts</p>
    </div>
  );
}
