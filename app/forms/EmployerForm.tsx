import { TwoCol, Input, FileInput, Textarea, SubmitButton } from "./dist";

function RequestWorkerForm() {
    return (
        <form className="space-y-6">

            <TwoCol>
                <Input label="Company Name" placeholder="ABC Pvt. Ltd." required />
                <Input label="Company Address" placeholder="Kathmandu, Nepal" required />
            </TwoCol>

            <TwoCol>
                <Input type="email" label="Email" placeholder="someone@example.com" required />
                <Input label="Contact No" placeholder="+977 87879879" required />
            </TwoCol>

            <TwoCol>
                <Input label="Job Title" placeholder="Hiring Manager" required />
                <Input label="No of Workers" placeholder="20" required />
            </TwoCol>

            <Textarea label="Job Description" placeholder="Type your description here" required />
            <Textarea label="Additional Information" placeholder="Start date, stipend range, duration" />

            <SubmitButton />
        </form>
    );
}

export default RequestWorkerForm;