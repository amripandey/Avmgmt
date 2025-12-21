function TwoCol({ children }: { children: React.ReactNode }) {
    return <div className="grid grid-cols-1 gap-6 md:grid-cols-2">{children}</div>;
}

function Input({ label, required, ...props }: any) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium">
                {label} {required && <span className="text-blue-500">*</span>}
            </label>
            <input
                {...props}
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
            />
        </div>
    );
}

function FileInput({ label, required }: any) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium">
                {label} {required && <span className="text-blue-500">*</span>}
            </label>
            <input
                type="file"
                className="w-full rounded-lg border px-4 py-3"
            />
        </div>
    );
}

function Textarea({ label, required, ...props }: any) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium">
                {label} {required && <span className="text-blue-500">*</span>}
            </label>
            <textarea
                {...props}
                rows={4}
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
            />
        </div>
    );
}

function SubmitButton() {
    return (
        <button
            type="submit"
            className="rounded-lg bg-orange-500 px-6 py-3 font-medium text-black hover:bg-orange-400"
        >
            Submit
        </button>
    );
}

export { TwoCol, Input, FileInput, Textarea, SubmitButton };