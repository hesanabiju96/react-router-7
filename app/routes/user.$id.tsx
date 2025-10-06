import { useParams } from "react-router";

export default function UserPage() {
  const { id } = useParams();
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 p-8 bg-gradient-to-br from-yellow-50 to-orange-100 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-yellow-700 mb-2">User Profile</h2>
      <p className="text-lg text-gray-700">
        Viewing details for user{" "}
        <span className="font-semibold">ID: {id}</span>
      </p>
    </div>
  );
}
