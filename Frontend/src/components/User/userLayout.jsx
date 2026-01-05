import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";

export default function UserLayout({
  userName = "Paityn Calzo",
  userRole = "User",
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <Header userName={userName} userRole={userRole} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
