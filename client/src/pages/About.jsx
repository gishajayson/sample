import Container from "../components/Container.jsx";
import { Link } from "react-router-dom";

const sections = [
  {
    slug: "about-cfc-dubai",
    label: "CFC Dubai",
    preview:
      "CFC Dubai is a Christ-centered, Bible-believing church family committed to worship, discipleship, and building lives through God’s Word.",
  },
  {
    slug: "about-cfc-india",
    label: "CFC India",
    preview:
      "CFC India is involved in mission work across India—sharing the Gospel, strengthening believers, and serving communities in Christ’s name.",
  },
  {
    slug: "what-we-believe",
    label: "What We Believe",
    preview:
      "We believe in Jesus Christ as Lord and Savior, and in the Holy Bible as God’s true Word and our guide for faith and life.",
  },
  {
    slug: "our-vision",
    label: "Our Vision",
    preview:
      "Journeying together in Christ and His Word—building believers, strengthening families, and reaching more souls for the Lord.",
  },
];

export default function About() {
  return (
    <Container>
      <h1 className="pt-6 text-3xl font-bold">About Us</h1>

      <div className="mt-5 space-y-4 text-left leading-7 text-slate-700 md:text-justify">
        <p>
          Pr. K. E. Thomas, founder of Christ Followers Church came to Dubai with
          hopes of building a better life. Through the various experiences and
          challenges he encountered, he realized that God had a different purpose
          for him. This journey led him and his wife, Shirly, to accept Jesus
          Christ as their Lord and Savior, marking the beginning of a new chapter
          in their lives.
        </p>
        <p>
          Under the guidance of Evangelist Ambrose, K. E. Thomas dedicated his
          life to Christian ministry. He was later ordained by P. M. Thomas, In
          presence of Sr. Christy evangelist of Kashmir Evangelical Fellowship.
          A small fellowship gathering was established in his home in Bur Dubai
          under the name Followers Christian Fellowship. As the fellowship grew,
          it developed into a church and became known as Christ Followers Church.
        </p>
        <p>
          With the continued growth of the congregation, worship services were
          moved from the family home to Trinity Church in Dubai, and later to
          St. Martin Church in Sharjah, before eventually relocating to Union
          Church, Sharjah.
        </p>
        <p>
          As his health began to decline, K. E. Thomas ordained Philip Thomas
          and George Varghese as pastors to continue leading the ministry. He
          faithfully served the Lord until he was called home to be with Him in
          2009.
        </p>
        <p>
          Later church registered in Kerala as a charitable and religious trust
          in 2009. The church's ministry expanded beyond the UAE into India,
          where many people gathered to worship and grow in faith. During a
          mission trip to India, Pastor Philip Thomas fell ill and later passed
          away while serving in Rajasthan.
        </p>
        <p>
          Despite these losses, the ministry continued to flourish. New fellowship
          gatherings were established in Ras Al Khaimah and Dubai, along with
          Scripture classes for children and youth fellowship meetings. In India,
          churches were planted across Kerala, Tamil Nadu, Andhra Pradesh,
          Telangana, Odisha, and Madhya Pradesh, supported by more than 55
          evangelists serving alongside the church.
        </p>
        <p>
          As part of its mission to serve the community, the church established
          a school in Morena, Madhya Pradesh, where around 200 students receive
          education. The church is also doing different charity works for the
          needy people.
        </p>
        <p>
          To further strengthen the church's ministry, Ranjan Mathew was ordained
          as Pastor and works alongside Pr. George Varghese in providing
          leadership and pastoral care to the congregation.
        </p>
        <p>
          In 2026, the church commenced a monthly English service under the
          leadership of Br. Preeth Thomas, who also serves as the Headmaster of
          the Sunday school Scripture class. This initiative reflects the
          church's commitment to reaching a wider community while continuing to
          nurture believers through biblical teaching and discipleship.
        </p>
        <p>
          Through its various ministries and outreach programs, the church
          continues to support and uplift communities in both the UAE and India.
        </p>
        <p>
          By the grace of God, Christ Followers Church continues to grow,
          touching many lives and serving as a blessing to countless individuals
          and families. To God alone be all praise, honor, and glory.
        </p>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-5">
        {sections.map(({ slug, label, preview }) => (
          <Link
            key={slug}
            to={`/about/${slug}`}
            className="group rounded-2xl border border-cfc-callout/50 bg-cfc-card p-5 hover:shadow-md hover:border-cfc-cta/60 transition-colors flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold uppercase tracking-wide text-cfc-cta">
                  {label}
                </div>

                <div className="mt-1 h-0.5 w-10 rounded-full bg-cfc-cta/60 group-hover:w-16 group-hover:bg-cfc-cta transition-all" />
              </div>

              <div className="text-[11px] px-3 py-1.5 rounded-full bg-white/70 text-cfc-dark/80 border border-cfc-callout/60 group-hover:bg-white transition-colors">
                Learn more
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {preview}
            </p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
