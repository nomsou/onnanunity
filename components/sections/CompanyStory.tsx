import { History } from "lucide-react";
import { Action, Label } from "@/components/layout/Editorial";
import Statement from "@/components/layout/Statement";
export default function CompanyStory({ about = false }) {
  return (
    <section className="band dark" id="mission">
      <div className="wrap split">
        <div>
          <Label icon={History}>Our story</Label>
          <h2>Established in 1999.</h2>
          <p>
            Onnan Unity is a Nigerian engineering and construction company based
            in Jabi, Abuja.
          </p>
          {!about && (
            <Action href="/about" look="outline">
              About our company
            </Action>
          )}
        </div>
        <div>
          <Statement>
            Our work extends from roads, bridges and water infrastructure to
            homes and commercial buildings in Abuja.
          </Statement>
          <dl className="milestones">
            <div>
              <dt>Company established</dt>
              <dd>1999</dd>
            </div>
            <div>
              <dt>Active project delivery</dt>
              <dd>2003</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
