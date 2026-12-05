import LoginForm from "@/components/login-form";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center px-6 py-12">
            <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Sign In
                    </h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Enter your credentials to access the dashboard.
                    </p>
                </div>

                <LoginForm />
            </div>
        </main>
    );
}