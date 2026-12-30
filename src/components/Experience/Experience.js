import Numbers from "../Numbers";
import Section from "../Section";
import TechList from "../Skill/TechList";
import BuilderDemo from "./Builder/BuilderDemo";
import DemoPeek from "./DemoPeek";
import OrderDemo from "./OrderDemo";
import ProductDemo from "./Product/ProductDemo";
import StoreDemo from "./StoreDemo";
import {
  MessagePreview,
  OffersPreview,
  PackingPreview,
  StockPreview,
} from "./previews";

const techNames = [
  "React",
  "Next.js",
  "TypeScript",
  "Redux",
  "REST APIs",
  "SSR",
  "Docker",
  "Grafana",
];

const smallCards = [
  {
    title: "Catalogue and stock",
    intro: "Product details and stock levels for every store.",
    points: [
      "Shopify and third-party product sync",
      "Shared stock for products sold by weight",
      "SEO settings with a Google preview",
    ],
    Preview: StockPreview,
  },
  {
    title: "Packing and delivery",
    intro: "Getting orders packed and out to customers.",
    points: [
      "Packing labels for every box and item",
      "Printable pick lists",
      "Daily capacity planning",
    ],
    Preview: PackingPreview,
  },
  {
    title: "Offers and rewards",
    intro: "Discounts and rewards that a store can set up.",
    points: [
      "Bulk upload for offers",
      "Wallet plans with cashback limits",
      "Membership discounts and statistics",
    ],
    Preview: OffersPreview,
  },
  {
    title: "Customer messages",
    intro: "Email and SMS editor with a message preview.",
    points: [
      "Placeholders for customer and order details",
      "Image uploads and an HTML code editor",
      "Abandoned cart reminders with history",
    ],
    Preview: MessagePreview,
  },
];

const numbers = [
  { number: "25+", label: "reusable React components" },
  { number: "20+", label: "REST APIs designed with the backend team" },
  { number: "130+", label: "bug fixes" },
  { number: "18%", label: "smaller bundle size" },
];

const bigCard =
  "col-span-full rounded-[22px] px-5.5 pt-7 lg:rounded-card lg:px-8 lg:pb-8 lg:pt-11";
const lead =
  "mb-5.5 grid items-start gap-6 lg:mb-8.5 lg:grid-cols-2 lg:gap-14 lg:[&_li:first-child]:border-t-0";
const bigTitle =
  "text-[clamp(28px,3.5vw,52px)] font-bold leading-[1.04] tracking-[-0.04em] font-wide";
const bigIntro = "mt-4.5 text-pretty text-lg leading-[1.45] lg:text-xl";
const point =
  "relative border-t font-medium leading-[1.35] before:absolute before:box-content before:h-3 before:w-1.5 before:rotate-[42deg] before:border-b-[2.2px] before:border-r-[2.2px] before:border-current";
const bigPoint = "py-3 pl-8 before:left-[5px] before:top-3.5";
const smallPoint =
  "border-line py-2.5 pl-[27px] text-md before:left-1 before:top-[11px]";

const Points = ({ items, className, itemClass }) => (
  <ul className={className}>
    {items.map((item) => (
      <li key={item} className={`${point} ${itemClass}`}>
        {item}
      </li>
    ))}
  </ul>
);

const JobFact = ({ label, children }) => (
  <div>
    <dt className="text-sm text-soft">{label}</dt>
    <dd className="mt-1 text-lg font-semibold leading-[1.3] lg:text-[19px]">
      {children}
    </dd>
  </div>
);

const Experience = () => (
  <Section id="experience" title="Experience">
    <div className="mt-7 grid grid-cols-1 gap-6 rounded-[22px] bg-white px-5.5 pb-6.5 pt-7.5 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:gap-10 lg:rounded-card lg:px-8 lg:pb-8 lg:pt-10">
      <h3 className="text-[clamp(30px,3.9vw,58px)] leading-none tracking-[-0.04em]">
        Zopping
      </h3>
      <p className="text-pretty text-[clamp(19px,1.7vw,25px)] leading-[1.42]">
        I build features end to end for an{" "}
        <span className="whitespace-nowrap">e-commerce</span> platform used by
        retailers, across the admin dashboard and the customer storefronts, from
        UI architecture to REST API integration.
      </p>
      <dl className="col-span-full grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line pt-5.5 sm:grid-cols-3 lg:grid-cols-[calc((100%-40px)*5/12)_1fr_1fr] lg:gap-x-10 lg:pt-6.5">
        <JobFact label="Role">Software Development Engineer I</JobFact>
        <JobFact label="Dates">November 2024 to present</JobFact>
        <JobFact label="Location">Bengaluru</JobFact>
      </dl>
      <TechList
        className="col-span-full flex flex-wrap gap-2 lg:gap-2.5"
        itemClass="flex items-center gap-2.5 rounded-xl bg-ground py-2.5 pl-[11px] pr-[13px] text-sm font-semibold leading-none lg:py-[11px] lg:pl-3.5 lg:pr-[17px] lg:text-md"
        iconClass="size-[21px]"
        names={techNames}
      />
    </div>
    <div className="mt-14 px-2 lg:mt-20 lg:px-0">
      <h3 className="text-[clamp(28px,3.5vw,52px)] leading-[1.04] tracking-[-0.04em]">
        Key work at Zopping
      </h3>
      <p className="mt-3 text-pretty text-lg leading-[1.45] text-soft lg:text-xl">
        The biggest features, with small demos you can try.
      </p>
    </div>
    <div className="mt-6 grid grid-cols-12 gap-3.5 lg:mt-8.5 lg:gap-4.5">
      <article className={`${bigCard} bg-[#e8dfcf] pb-5`}>
        <div className={lead}>
          <div>
            <h4 className={bigTitle}>Order creation</h4>
            <p className={`${bigIntro} text-[#48402f]`}>
              I rebuilt the order form that store staff use to place orders for
              customers. I added product browsing, offers, coupons and wallet
              payment, connected them to REST APIs, and redesigned the flow from
              adding items to payment.
            </p>
          </div>
          <Points
            itemClass={`${bigPoint} border-[#cfc3ab]`}
            items={[
              "Browse and add products from past orders or the full catalogue",
              "Offers, coupons and tier pricing applied to the cart",
              "Free gift progress bar, barcode scanning and wallet payment",
              "One 2,762-line component split into small, reusable parts",
            ]}
          />
        </div>
        <DemoPeek name="order creation">
          <OrderDemo />
        </DemoPeek>
      </article>
      <article className={`${bigCard} bg-[#bfe1dc] pb-5`} id="website-builder">
        <div className={lead}>
          <div>
            <h4 className={bigTitle}>Website builder</h4>
            <p className={`${bigIntro} text-[#25453f]`}>
              A no-code editor where shop owners design their whole online store
              on one screen and see every change live before they publish it.
              They start from a ready theme, match it to their brand and build
              each page section by section. Everything is saved as a draft, so
              customers see it only after it is published.
            </p>
          </div>
          <Points
            itemClass={`${bigPoint} border-[#94c5be]`}
            items={[
              "Themes, colour presets, fonts and product card styles",
              "Drag and drop 50+ ready-made sections, like banners and product lists",
              "Every page of the store, plus its navigation and footer",
              "Live preview on desktop, mobile web, Android and iOS",
              "Drafts, scheduled layouts and publishing in one place",
            ]}
          />
        </div>
        <DemoPeek name="website builder">
          <BuilderDemo />
        </DemoPeek>
      </article>
      <article className={`${bigCard} bg-[#dce5d6] pb-5`} id="product-page">
        <div className={lead}>
          <div>
            <h4 className={bigTitle}>Product editor</h4>
            <p className={`${bigIntro} text-[#3b4634]`}>
              Store staff keep every product up to date here. Each part of a
              product is edited and saved on its own, so a price or a photo can
              be changed without going through one long form.
            </p>
          </div>
          <Points
            itemClass={`${bigPoint} border-[#bccab3]`}
            items={[
              "Details, variants, photos, pricing and stock in their own tabs",
              "Each tab saves by itself and warns before changes are lost",
              "Nested variant tabs, and one view of all variant photos",
              "Prices and pricing tiers shown for one store at a time",
              "One 4,100-line file split into small files, each with one job",
            ]}
          />
        </div>
        <DemoPeek name="product page">
          <ProductDemo />
        </DemoPeek>
      </article>
      <article
        className={`${bigCard} grid grid-cols-1 items-center gap-6 bg-[#cfe0f7] pb-5 lg:grid-cols-2 lg:gap-14`}
      >
        <div>
          <h4 className={bigTitle}>Storefront theme migration</h4>
          <p className={`${bigIntro} text-[#26354a]`}>
            Independently moved a complete store theme from Next.js to a
            TypeScript platform with server-side rendering.
          </p>
          <Points
            className="pt-6"
            itemClass={`${bigPoint} border-[#a9c3e6]`}
            items={[
              "Complete store design, with the header, menus and footer",
              "Checkout, orders, address and account pages",
              "Search suggestions, delivery or pickup, and time slot selection",
            ]}
          />
        </div>
        <StoreDemo />
      </article>
      <div className="col-span-full -mx-3.5 flex snap-x snap-mandatory scroll-px-3.5 gap-3 overflow-x-auto px-3.5 [scrollbar-width:none] sm:contents">
        {smallCards.map(({ title, intro, points, Preview }) => (
          <article
            key={title}
            className="flex flex-[0_0_85%] snap-start flex-col rounded-[22px] bg-white px-5.5 pb-4 pt-6 sm:col-span-6 lg:rounded-card lg:px-6 lg:pb-4.5 lg:pt-6.5 2xl:col-span-3"
          >
            <Preview />
            <h4 className="text-[19px] font-bold leading-[1.12] tracking-[-0.035em] font-wide">
              {title}
            </h4>
            <p className="mt-2 text-pretty text-md leading-[1.45] text-soft">
              {intro}
            </p>
            <Points className="pt-4.5" itemClass={smallPoint} items={points} />
          </article>
        ))}
      </div>
    </div>
    <p className="mt-3 px-2 text-xs text-soft lg:px-0">
      Simplified demos with sample data, inspired by the real screens.
    </p>
    <Numbers
      items={numbers}
      className="mt-4.5 rounded-[22px] lg:rounded-card lg:px-6"
    />
  </Section>
);

export default Experience;
