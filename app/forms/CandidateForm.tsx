import { TwoCol, Input, FileInput, Textarea, SubmitButton } from "./dist";


function ApplyForJobForm() {
    return (
        <form className="space-y-6">

            <TwoCol>
                <Input label="Full Name" placeholder="John Doe" required />
                <Input label="Address" placeholder="Kathmandu, Nepal" required />
            </TwoCol>

            <TwoCol>
                <Input type="email" label="Email" placeholder="someone@example.com" required />
                <Input label="Phone" placeholder="+977 9812129812" required />
            </TwoCol>

            <TwoCol>
                <FileInput label="Resume / CV" required />
                <FileInput label="Cover Letter" required />
            </TwoCol>

            <Textarea label="Message (Optional)" placeholder="Type your message here" />

            <SubmitButton />
        </form>
    );
}

export default ApplyForJobForm;