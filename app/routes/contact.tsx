import { Form, useLoaderData, useActionData } from "react-router";

export async function loader() {
  return { email: "support@example.com" };
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  return { message: `Message received: ${formData.get("msg")}` };
}

export default function Contact() {
  const { email } = useLoaderData() as { email: string };
  const actionData = useActionData() as { message?: string };

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6 p-8 bg-gradient-to-br from-green-50 to-teal-100 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-teal-700 mb-2">Contact Us</h2>
      <p className="text-lg text-gray-700 mb-2">
        We'd love to hear from you! Email us at{" "}
        <span className="font-semibold">{email}</span> or use the form below:
      </p>
      <Form method="post" className="flex flex-col gap-3 w-full max-w-md">
        <input
          type="text"
          name="msg"
          placeholder="Enter your message..."
          className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded bg-teal-600 text-white hover:bg-teal-700 transition"
        >
          Send Message
        </button>
      </Form>
      {actionData?.message && (
        <p className="text-green-700 font-medium">{actionData.message}</p>
      )}
    </div>
  );
}
