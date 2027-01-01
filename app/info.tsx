"use client";
import { useState } from "react";
import {
  Phone,
  MapPin,
  Mail,
  Users,
  Medal,
  BookOpen,
  ChevronDown,
  Search,
} from "lucide-react";
import { Banner, Social, MessageForm, Share } from "./shared";
import { Service } from "./sections";
import {
  tel,
  phone,
  email,
  whatsapp,
  url,
  img,
  photos,
  posts,
  postUrl,
  type Post,
} from "./data";

export function Contact() {
  return (
    <>
      <Banner
        title="Contact us"
        subtitle="Get in touch and let us know how we can help."
        image={photos.call}
      />
      <div className="wrap pair space contact">
        <section className="panel">
          <small>Get in touch</small>
          <h2>Let’s start a conversation.</h2>
          <hr />
          <a className="feature" href="#map">
            <MapPin />
            <div>
              <h5>Location</h5>Pakistan · Online
            </div>
          </a>
          <a className="feature" href={tel}>
            <Phone />
            <div>
              <h5>Call us</h5>
              {phone}
            </div>
          </a>
          <a className="feature" href={"mailto:" + email}>
            <Mail />
            <div>
              <h5>Email us</h5>
              {email}
            </div>
          </a>
          <Social />
        </section>
        <MessageForm />
      </div>
      <iframe
        id="map"
        title="Regional map of Pakistan"
        loading="lazy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=60.2%2C23.2%2C78.2%2C37.5&layer=mapnik"
      />
    </>
  );
}
const common = [
  [
    "How do I find a product?",
    "Choose Shop and type a name or category into the search bar. Sort the results by price to compare similar products.",
  ],
  [
    "Can I change a quantity?",
    "Open the basket, edit the number beside a product and choose Update cart. Use the × to remove it.",
  ],
  [
    "Where can I find past orders?",
    "Open My Account and select Orders to see the order summaries saved in this tab.",
  ],
  [
    "Do you offer international delivery?",
    "Shipping is currently unavailable. You can still save a list of products and print the total.",
  ],
  [
    "How does the 30-day warranty work?",
    "Saving an order summary does not start a warranty. For questions about coverage or returns, contact the seller listed on your receipt.",
  ],
];
const payment = [
  [
    "Will I be charged?",
    "No. Checkout saves an order summary in this tab. It does not collect card details or take payment.",
  ],
  [
    "Which payment methods can I select?",
    "Choose cash on delivery or check payments. Your selection appears on the order summary.",
  ],
  [
    "How do I apply a coupon?",
    "Enter WELCOME35 in the cart or checkout to see 35% deducted from your subtotal.",
  ],
  [
    "What currency are the prices in?",
    "All prices are in US dollars. Sale prices appear next to the crossed-out list price.",
  ],
  [
    "Can I print my order summary?",
    "After checkout you can print the purchase summary or save it as a PDF using your browser.",
  ],
];
function Questions({ billing = false }: { billing?: boolean }) {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap questions space">
      <div>
        <small>{billing ? "Payment" : "Common"} questions</small>
        <h2>Most Popular Questions.</h2>
        <p>
          {billing
            ? "Find out how to apply a coupon and print your order summary."
            : "Find your way around the shop, basket and account pages."}
        </p>
        <img
          loading="lazy"
          src={img(billing ? "payment.png" : "FAQ.png")}
          alt=""
        />
      </div>
      <div>
        {(billing ? payment : common).map(([q, a], i) => (
          <div className="panel question" key={q}>
            <button
              aria-expanded={i === active}
              onClick={() => setActive(i === active ? -1 : i)}
            >
              {q}
              <ChevronDown />
            </button>
            {active === i && <p>{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <>
      <Banner
        title="FAQ"
        subtitle="Frequently Asked Questions"
        image={photos.about}
      />
      <Questions />
      <Service learn />
      <Questions billing />
      <section className="wrap pair bottom" id="support">
        <MessageForm mode="support" />
        <div className="stack">
          {[
            [
              "Customer support",
              "staff.png",
              "Send us your question on WhatsApp.",
              "Chat now",
              whatsapp,
            ],
            [
              "Knowledge Base",
              "faq-1.png",
              "Explore the latest articles from our blog.",
              "Read now",
              url("blog"),
            ],
          ].map(([title, image, text, label, href]) => (
            <div className="panel" key={title}>
              <img width="96" src={img(image)} alt="" />
              <h5>{title}</h5>
              <p>{text}</p>
              <a className="btn" href={href}>
                {label}
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export function Team() {
  return (
    <>
      <Banner
        title="Team"
        subtitle="It takes two flints to make a fire"
        image={photos.team}
      />
      <section className="wrap space center">
        <small>Meet our team</small>
        <h2>Teamwork makes the dream work.</h2>
        <div className="grid team">
          {[
            "Dexter Griffiths",
            "Maya Lin",
            "Oliver Brooks",
            "Daniel Cruz",
            "Marcus Ellis",
            "Emily Quinn",
            "Clara Evans",
            "Noah Hart",
          ].map((name, i) => (
            <div key={name} className="panel">
              <img
                src={img(
                  "doctor_000" +
                    [
                      "0_img_1",
                      "7_Layer-1",
                      "6_img_7",
                      "5_img_6",
                      "4_img_5",
                      "3_img_4",
                      "2_img_3",
                      "1_img_2",
                    ][i] +
                    ".jpg",
                )}
                alt={name}
              />
              <h5>{name}</h5>
              {
                [
                  "Founder",
                  "Pharmacist",
                  "Operations",
                  "Pharmacist",
                  "Clinical Lead",
                  "Customer Care",
                  "Pharmacist",
                  "Store Manager",
                ][i]
              }
              <Social />
            </div>
          ))}
        </div>
      </section>
      <section className="values pattern">
        <div>
          <small>Our value</small>
          <h2>It takes two flints to make a fire.</h2>
          <p>
            Our team works together to make it easier to find and compare
            everyday essentials.
          </p>
          <div className="feature">
            <Medal />
            <div>
              <h5>Certified Pharmacist</h5>Attention to the details on every
              shelf.
            </div>
          </div>
          <div className="feature">
            <Users />
            <div>
              <h5>Solid Teamwork</h5>Cooperation across the counter and behind
              the scenes.
            </div>
          </div>
          <div className="feature">
            <BookOpen />
            <div>
              <h5>Professional Pharmacist</h5>Clear explanations in everyday
              language.
            </div>
          </div>
        </div>
        <div>
          <img src={img(photos.value)} alt="Pharmacist reviewing a product" />
          <a className="panel feature" href={tel}>
            <Phone />
            <div>
              Need Help? Call us<h4>{phone}</h4>
            </div>
          </a>
        </div>
      </section>
      <section className="space center pattern" id="careers">
        <small>Join team</small>
        <h2>Interested in joining our team?</h2>
        <p>
          Get in touch to tell us about yourself and the role you’re interested
          in.
        </p>
        <a className="btn large" href={url("contact-us")}>
          Contact us
        </a>
      </section>
    </>
  );
}
const stories = [
  [
    "A parent, a grandparent and a school nurse may all have questions about the same medicine.",
    "Who will be the main contact for the family? Where can everyone find the latest instructions? Which questions are still unanswered?",
  ],
  [
    "The journey from home to school can involve parents, classroom staff and a school nurse. Each has a different part in the day.",
    "Who has a copy of the current school plan? How will a change be shared with substitute teachers? What should staff pass along at the end of the day?",
  ],
  [
    "Parents often have a story to tell about a sound they heard at home. Describing it in a quiet consulting room can be difficult.",
    "When did you first notice the sound? What was your child doing at the time? What would you like the clinician to explain about the next appointment?",
  ],
  [
    "The children’s medicine shelf can be a confusing place. A familiar name can appear on several different boxes.",
    "What does the label say about this particular product? Can a pharmacist explain the markings on the measuring device? Who can answer follow-up questions?",
  ],
  [
    "A transplant appointment can fill a family notebook with names, unfamiliar words and dates. A page for each conversation can make the next visit easier to prepare for.",
    "Who coordinates the appointments? What might a typical hospital day look like? How can siblings stay in touch, and who can help coordinate schoolwork?",
  ],
  [
    "A first visit to an eye clinic can feel unfamiliar to a child. A conversation about what the room looks like can help them picture the visit.",
    "Which activities will be part of the appointment? Can a parent stay nearby? How will the findings be explained to the child and shared with the school?",
  ],
];
const date = "September 16, 2022";
export function Blog() {
  return (
    <>
      <Banner title="Blog" subtitle="Archives" image="medicine.jpg" />
      <section className="wrap pair archive">
        {posts.map((p, i) => (
          <a key={p.slug} className="panel" href={postUrl(p)}>
            <img src={img(p.image)} alt="" />
            <small>{p.category}</small>
            <h4>{p.title}</h4>
            <p>{stories[i][0]}</p>
            <div>{date} · No Comments</div>
          </a>
        ))}
      </section>
    </>
  );
}
export function Article({ post }: { post: Post }) {
  const [term, setTerm] = useState(""),
    [comment, setComment] = useState("");
  const results = posts.filter((p) =>
    p.title.toLowerCase().includes(term.toLowerCase()),
  );
  const [intro, questions] =
    stories[posts.findIndex((p) => p.slug === post.slug)];
  return (
    <>
      <Banner title={post.title} image={post.image}>
        <small>{post.category}</small>
        {date} · {comment ? "1 Comment" : "No Comments"}
      </Banner>
      <div className="wrap article">
        <article className="panel">
          <p>{intro}</p>
          <p>
            What would you like to know by the time you leave the appointment?
            Putting that question first gives the conversation a starting point.
            A second list can hold the smaller details you want to come back to.
          </p>
          <figure>
            <img
              src={img("medicine.jpg")}
              alt="Medicine bottles and blister packs"
            />
            <figcaption>Medicine</figcaption>
          </figure>
          <h4>Questions for the care team</h4>
          <p>{questions}</p>
          <p>
            Leave a little room under each question for notes. Before you head
            home, read back the points that matter most to your family and ask
            who you can contact if another question comes up.
          </p>
          <p>
            Use these questions to guide your next appointment. For individual
            advice, speak with a qualified clinician.
          </p>
          <Share />
          <div className="author">
            <img width="90" src={img("img__0006_Layer-2.jpg")} alt="" />
            <div>
              <h5>Emily Quinn</h5>Medicashop editorial team · Family
              perspectives and questions for the next appointment.
            </div>
          </div>
          <h2>Leave a Reply</h2>
          {comment && <p role="status">Your comment · {comment}</p>}
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              setComment(String(new FormData(e.currentTarget).get("reply")));
              e.currentTarget.reset();
            }}
          >
            <label>
              Comment · visible on this page until refreshed
              <textarea required rows={7} name="reply" />
            </label>
            <button className="btn">Post Comment</button>
          </form>
        </article>
        <aside className="panel">
          <form
            className="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (results[0]) location.href = postUrl(results[0]);
            }}
          >
            <input
              type="search"
              placeholder="Search…"
              aria-label="Search posts"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            <button aria-label="Search" className="btn">
              <Search />
            </button>
          </form>
          <h4>Latest Posts</h4>
          {results.map((p) => (
            <a href={postUrl(p)} key={p.slug}>
              <img width="84" src={img(p.image)} alt="" />
              <div>
                {p.title}
                <div>{date}</div>
              </div>
            </a>
          ))}
          {!results.length && "No posts found."}
        </aside>
      </div>
    </>
  );
}
export function Legal() {
  return (
    <section className="wrap space">
      <h1>Legal notices</h1>
      <p>
        Medicashop uses the MoxCreative template. Staff profiles, reviews and
        customer stories are fictional. Prices, statistics, hours and policies
        are for illustration only. This site does not provide medical advice,
        dispense medicines, accept payments or ship orders.
      </p>
      <p>
        Your cart, profile and order summaries stay in this browser tab. Keep
        personal and payment details private. Email links open your mail app.
        Messages are sent only when you send the draft. The contact page embeds
        OpenStreetMap.
      </p>
      <a className="btn" href={url("contact-us")}>
        Contact us
      </a>
    </section>
  );
}
