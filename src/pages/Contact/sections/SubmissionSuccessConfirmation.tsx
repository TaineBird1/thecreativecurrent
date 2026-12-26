import { Link } from "react-router-dom";
import { BookCallLink, secondaryButton } from "../../../components/CtaLinks";
import { responseTime } from "../../../data/siteCopy";

export function SubmissionSuccessConfirmation() {
  return (
    <section role="status" className="border-t border-white/15 px-6 py-24 text-center sm:px-10">
      <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Request received</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
        Thanks for the details. {responseTime} Want to talk sooner? Pick a time now.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <BookCallLink placement="enquiry_success" />
        <Link to="/pricing" className={secondaryButton}>See pricing</Link>
      </div>
    </section>
  );
}
