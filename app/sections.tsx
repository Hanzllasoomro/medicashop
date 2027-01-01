"use client";
import { useState, useEffect } from "react";
import { HeartPlus, Tags, Headset } from "lucide-react";
import { img, photos, url, products, productUrl } from "./data";
import { backdrop, Banner, Benefits } from "./shared";
import { Grid } from "./catalog";

function Intro() {
  return (
    <section className="pattern" id="about">
      <div className="wrap intro">
        <div>
          <small>Who we are</small>
          <h2>With us, expect more than just a pharmacy.</h2>
          <p>
            From a thermometer for the family cupboard to a new shampoo for your
            daily routine, Medicashop brings everyday essentials together.
            Compare sizes, browse personal care products and find answers to
            common questions.
          </p>
          <div className="stats panel">
            {[
              ["14K+", "Happy Customers"],
              ["27K+", "Products Sold"],
              ["15+", "Years Experience"],
            ].map(([n, label]) => (
              <div key={n}>
                <strong>{n}</strong>
                {label}
              </div>
            ))}
          </div>
        </div>
        <img
          src={img(photos.about)}
          alt="Two pharmacists checking a product together"
        />
      </div>
    </section>
  );
}
export function Service({ learn = false }: { learn?: boolean }) {
  return (
    <section className="service cover" style={backdrop(photos.call)}>
      <div>
        <h2>A pharmacy with world-class service.</h2>
        <p>
          Get to know the people behind the counter and see what makes a visit
          to Medicashop feel personal.
        </p>
        <a className="btn large" href={url("team")}>
          {learn ? "Learn more" : "Discover more"}
        </a>
      </div>
    </section>
  );
}
export function Why() {
  return (
    <section className="wrap pair space why">
      <div>
        <small>Why choose us</small>
        <h2>Best services available for the best customers</h2>
        <img
          loading="lazy"
          src={img("Testimonial.png")}
          alt="Customer service illustration"
        />
      </div>
      <div className="stack">
        {[
          [
            HeartPlus,
            "Honesty & transparency",
            "Compare the original price with today’s offer and see the full total before checkout.",
          ],
          [
            Tags,
            "Extra Discount",
            "Enter WELCOME35 in your cart to save 35% on your first purchase.",
          ],
          [
            Headset,
            "24/7 Premium Support",
            "Visit the help center any time or send us a message if you need a hand.",
          ],
        ].map(([Icon, title, body]) => (
          <a
            key={String(title)}
            className="panel feature"
            href={url(Icon === Tags ? "shop" : "faq")}
          >
            <Icon />
            <div>
              <h4>{String(title)}</h4>
              {String(body)}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
export function Logos() {
  return (
    <div className="logos">
      <div className="wrap">
        {[1, 2, 3, 4, 5, 11].map((n) => (
          <img loading="lazy" key={n} src={img("logo-" + n + ".png")} alt="" />
        ))}
      </div>
    </div>
  );
}
export function Testimonials() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % 3), 6500);
    return () => clearInterval(timer);
  }, []);
  const quotes = [
    [
      "Harvey Powell",
      "0007_Layer-1",
      "I could see the price for the whole pack without having to open every item. That made comparing masks so much easier.",
    ],
    [
      "Maria Collins",
      "0006_Layer-2",
      "The photos helped me find the shampoo set I was looking for. I liked being able to check the bottle size too.",
    ],
    [
      "Livia Reynolds",
      "0001_Layer-7",
      "I needed a thermometer and had a short list of options in seconds. The search was simple to use on my phone.",
    ],
  ];
  return (
    <section className="cover quotes" style={backdrop(photos.shelves)}>
      <div className="wrap">
        <small>Testimonial</small>
        <h2>What they say about us</h2>
        <p>
          From comparing pack sizes to finding the right shampoo, the details
          matter.
        </p>
        <div className="trio">
          {quotes.map((_, i) => {
            const [name, file, quote] = quotes[(i + index) % 3];
            return (
              <div className="panel" key={name}>
                <em>{quote}</em>
                <div className="person">
                  <img
                    loading="lazy"
                    src={img("img__" + file + ".jpg")}
                    alt=""
                  />
                  <div>
                    <b>{name}</b>Business Manager
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="dots">
          {quotes.map(([name], i) => (
            <button
              key={name}
              className={index === i ? "current" : ""}
              onClick={() => setIndex(i)}
              aria-label={"Show " + name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
function Promotions() {
  return (
    <section className="wrap promos">
      <a href={productUrl(products[1])}>
        <span>Promo</span>
        <h4>Save up to $15 on select Digital Thermometers</h4>
        <p>Compare digital thermometers for your home.</p>
        <img src={img("img_1.png")} loading="lazy" alt="Digital thermometer" />
      </a>
      {[
        ["Banner-2.jpg", "N95 Face Mask", "Browse masks by pack size.", 2],
        [
          photos.herbal,
          "Daily Routine for Good Health",
          "Explore daily essentials.",
          6,
        ],
        [
          "Banner.jpg",
          "Natural Anti-age skin foam",
          "Explore our skin care collection.",
          8,
        ],
      ].map(([file, title, text, id]) => (
        <a
          key={title}
          style={backdrop(String(file))}
          href={productUrl(products[Number(id)])}
        >
          <div>
            <h5>{title}</h5>
            <p>{text}</p>
            <span className="btn">Shop now</span>
          </div>
        </a>
      ))}
    </section>
  );
}
export function Home() {
  return (
    <>
      <section className="hero cover" style={backdrop(photos.hero)}>
        <div>
          <small>Welcome to Medicashop</small>
          <h1>Our only priority is to keep you healthy.</h1>
          <p>
            Explore everyday health essentials, personal care and medical
            supplies for your family, all in one place.
          </p>
          <a className="btn large" href="#about">
            Discover more
          </a>
        </div>
      </section>
      <Intro />
      <section className="wrap space editors">
        <div className="panel">
          <h3 className="rule">Editor’s Choice</h3>
          <Grid items={[4, 5, 10, 12].map((i) => products[i])} />
        </div>
        <Benefits />
      </section>
      <Service />
      <section className="wrap space">
        <h3 className="rule">Latest Product</h3>
        <Grid items={products.slice(0, 10)} five />
      </section>
      <Promotions />
      <Why />
      <Logos />
      <Testimonials />
    </>
  );
}
export function About() {
  return (
    <>
      <Banner
        title="About us"
        subtitle="A pharmacy with world-class service."
      />
      <Intro />
      <section className="wrap space trio shops">
        {[
          [
            "Pharmacy Store",
            "pharmacy-store-or-drugstore-exterior-design-.jpg",
            "Find everyday personal care and household essentials.",
          ],
          [
            "Drug Store",
            "male-pharmacist-selling-medications-at-drugstore-to-a-senior-woman-customer.jpg",
            "Explore pharmacy supplies and health accessories.",
          ],
        ].map(([title, file, body]) => (
          <div className="panel center" key={title}>
            <img src={img(file)} alt={title} />
            <h4>{title}</h4>
            <p>{body}</p>
            <a className="btn" href={url("shop")}>
              Shop Now
            </a>
          </div>
        ))}
        <div className="panel hours">
          <h3>Opening hours</h3>
          {[
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ].map((day, i) => (
            <div className="row" key={day}>
              {day}
              <span>{i ? "10:00 AM to 7:00 PM" : "Closed"}</span>
            </div>
          ))}
        </div>
      </section>
      <Service />
      <Why />
      <Testimonials />
      <Logos />
    </>
  );
}
