import { layoutTypes } from "../../../data/builderDemo";
import { categoryColors, formatPrice, products } from "../../../data/orderDemo";
import Icon from "../Icon";
import Hero from "./Hero";
import { storeButton, storeIcon } from "./storeStyles";

const categoryIcons = {
  Pantry: "jar",
  Staples: "sack",
  "Oils and ghee": "bottle",
  Fresh: "apple",
};

const benefits = [
  { icon: "truck", name: "Same day delivery" },
  { icon: "back", name: "Easy returns" },
  { icon: "clock", name: "Open till late" },
];

const testimonials = [
  { name: "John", text: "The vegetables are always fresh and on time." },
  { name: "Kabir", text: "I order on my phone and it arrives by evening." },
];

const questions = [
  "How fast is the delivery?",
  "Can I change an order later?",
  "How do returns work?",
];

const deal =
  "flex min-h-[7.5em] items-center justify-between gap-[1em] rounded-store px-[1.5em] py-[1.2em] slim:min-h-[6em]";
const dealText = "text-[1.45em] font-bold leading-[1.15] tracking-[-0.02em]";
const formBox =
  "rounded-[calc(var(--round)*0.7)] border border-[#d9d9d5] px-[1em] py-[0.7em] text-soft";

const findProduct = (name) => products.find((product) => product.name === name);

const Heading = ({ children }) =>
  children && (
    <h5 className="mb-[0.75em] text-[1.35em] font-bold leading-[1.2] tracking-[-0.02em]">
      {children}
    </h5>
  );

const Products = ({ names, display, cards }) => (
  <ul
    className={`grid gap-[1em] ${display === "Scroller" ? "auto-cols-[27%] grid-flow-col overflow-hidden slim:auto-cols-[42%]" : "grid-cols-4 slim:grid-cols-2"}`}
  >
    {names.map((name) => {
      const { size, price, icon, category } = findProduct(name);
      return (
        <li
          key={name}
          className={`grid ${cards === "Centre" ? "text-center" : ""}`}
          style={categoryColors[category]}
        >
          <i className="mb-[0.7em] grid h-[7.5em] place-items-center rounded-store bg-tint text-deep">
            <Icon name={icon} className="size-[3.4em] stroke-[1.3]" />
          </i>
          <b className="whitespace-nowrap font-semibold">{name}</b>
          <small className="text-[0.9em] text-soft">{size}</small>
          <p
            className={`mt-[0.4em] flex items-center font-semibold ${cards === "Centre" ? "justify-center gap-[1em]" : "justify-between"}`}
          >
            {formatPrice(price)}{" "}
            <span className="rounded-[calc(var(--round)*0.7)] px-[0.95em] py-[0.35em] text-main shadow-[inset_0_0_0_1px_var(--main)]">
              Add
            </span>
          </p>
        </li>
      );
    })}
  </ul>
);

const ProductSection = ({ layout, draft }) => (
  <>
    <Heading>{layout.title}</Heading>
    <Products
      names={layoutTypes[layout.type].products}
      display={layout.display}
      cards={draft.design.cards}
    />
  </>
);

const Categories = ({ layout }) => (
  <>
    <Heading>{layout.title}</Heading>
    <ul className="grid grid-cols-4 gap-[1em] text-center font-semibold slim:gap-[0.6em] slim:text-[0.86em]">
      {Object.entries(categoryIcons).map(([name, icon]) => (
        <li key={name}>
          <i className="mb-[0.5em] grid h-[5.6em] place-items-center rounded-store bg-wash text-main">
            <Icon name={icon} className="size-[2.6em] stroke-[1.6]" />
          </i>
          {name}
        </li>
      ))}
    </ul>
  </>
);

const CategoryProducts = ({ layout, draft }) => (
  <>
    <Heading>{layout.title}</Heading>
    <p className="mb-[1.2em] flex flex-wrap gap-[0.5em] text-[0.92em] font-semibold leading-none">
      {["All", "Coffee", "Dairy", "Fruit"].map((name, index) => (
        <span
          key={name}
          className={`rounded-full px-[1.1em] py-[0.65em] ${index ? "bg-wash" : "bg-main text-white"}`}
        >
          {name}
        </span>
      ))}
    </p>
    <Products
      names={layoutTypes[layout.type].products}
      display={layout.display}
      cards={draft.design.cards}
    />
  </>
);

const ProductDetails = ({ layout }) => {
  const { size, price, oldPrice, icon, category } =
    findProduct("Filter coffee");

  return (
    <div
      className="grid grid-cols-2 items-center gap-[2em] slim:grid-cols-1 slim:gap-[1.1em]"
      style={categoryColors[category]}
    >
      <i className="grid h-[19em] place-items-center rounded-store bg-tint text-deep slim:h-[15em]">
        <Icon name={icon} className="size-[9em] stroke-[1.1]" />
      </i>
      <div>
        <h5 className="text-[2em] font-bold leading-[1.1] tracking-[-0.03em]">
          {layout.title}
        </h5>
        <p className="mt-[0.5em] text-soft">{size}</p>
        <p className="mb-[1em] mt-[0.8em] text-[1.35em] font-bold">
          {formatPrice(price)}{" "}
          <s className="text-[0.75em] font-medium text-soft">
            {formatPrice(oldPrice)}
          </s>
        </p>
        <p className="mb-[1.5em]">{layout.text}</p>
        <span className={storeButton}>Add to cart</span>
      </div>
    </div>
  );
};

const CartItems = ({ layout }) => {
  const items = ["Apples", "Olive oil"].map(findProduct);
  const total = items.reduce((sum, { price }) => sum + price, 0);

  return (
    <>
      <Heading>{layout.title}</Heading>
      <div className="grid grid-cols-[1.6fr_1fr] items-start gap-[1.6em] slim:grid-cols-1 slim:gap-[1em]">
        <ul className="border-t border-line">
          {items.map(({ name, size, price, icon, category }) => (
            <li
              key={name}
              className="flex items-center gap-[1em] border-b border-line py-[0.9em] font-semibold"
              style={categoryColors[category]}
            >
              <i className="grid size-[4em] place-items-center rounded-store bg-tint text-deep">
                <Icon name={icon} className="size-[2.2em] stroke-[1.4]" />
              </i>
              <span>
                {name}
                <small className="block text-[0.9em] font-normal text-soft">
                  {size}
                </small>
              </span>
              <span className="ml-auto">{formatPrice(price)}</span>
            </li>
          ))}
        </ul>
        <div className="grid gap-[0.7em] rounded-store bg-wash p-[1.4em]">
          <p className="flex justify-between">
            Delivery <span>Free</span>
          </p>
          <p className="flex justify-between text-[1.15em] font-bold">
            Total <span>{formatPrice(total)}</span>
          </p>
          <span className={`${storeButton} mt-[0.4em] text-center`}>
            Checkout
          </span>
        </div>
      </div>
    </>
  );
};

const Deals = ({ layout }) => (
  <>
    <Heading>{layout.title}</Heading>
    <div className="grid grid-cols-2 gap-[1em] slim:grid-cols-1">
      <p className={`${deal} bg-second`}>
        <b className={dealText}>20% off pantry</b>
        <Icon name="jar" className="size-[4em] stroke-[1.2]" />
      </p>
      <p className={`${deal} bg-main text-white`}>
        <b className={dealText}>Buy 2 breads, get 1 free</b>
        <Icon name="bread" className="size-[4em] stroke-[1.2]" />
      </p>
    </div>
  </>
);

const SearchBanner = ({ layout }) => (
  <div className="grid justify-items-center rounded-store bg-wash px-[1.5em] pb-[2.4em] pt-[2.2em] text-center">
    <Heading>{layout.title}</Heading>
    <p className="flex w-[min(26em,100%)] items-center gap-[0.6em] rounded-store bg-white px-[1.1em] py-[0.8em] text-soft">
      <Icon name="search" className={storeIcon} /> Search for products
    </p>
  </div>
);

const Announcement = ({ layout }) => (
  <p className="rounded-[calc(var(--round)*0.7)] bg-main px-[1em] py-[0.75em] text-center font-semibold text-white">
    {layout.title}
  </p>
);

const ImageWithText = ({ layout }) => (
  <div className="grid grid-cols-2 items-center gap-[2em] slim:grid-cols-1 slim:gap-[1.1em]">
    <i className="flex h-[13em] items-center justify-center gap-[1em] rounded-store bg-wash text-main">
      <Icon name="apple" className="size-[5em] stroke-[1.2]" />
      <Icon name="leaf" className="size-[5em] stroke-[1.2]" />
    </i>
    <div>
      <Heading>{layout.title}</Heading>
      <p className="mb-[1.1em]">{layout.text}</p>
      <span className={storeButton}>Shop now</span>
    </div>
  </div>
);

const Benefits = ({ layout }) => (
  <>
    <Heading>{layout.title}</Heading>
    <ul className="grid grid-cols-3 gap-[1em] slim:gap-[0.5em] slim:text-[0.88em]">
      {benefits.map(({ icon, name }) => (
        <li
          key={name}
          className="grid justify-items-center gap-[0.6em] rounded-store bg-wash px-[0.6em] py-[1.3em] text-center font-semibold"
        >
          <Icon name={icon} className="size-[2.3em] stroke-[1.6] text-main" />
          {name}
        </li>
      ))}
    </ul>
  </>
);

const RichText = ({ layout }) => (
  <div className="py-[1em] text-center">
    <Heading>{layout.title}</Heading>
    <p>{layout.text}</p>
  </div>
);

const Testimonials = ({ layout }) => (
  <>
    <Heading>{layout.title}</Heading>
    <ul className="grid grid-cols-2 gap-[1em] slim:grid-cols-1">
      {testimonials.map(({ name, text }) => (
        <li key={name} className="rounded-store bg-wash p-[1.4em]">
          <p className="text-[1.1em] leading-[1.4]">{text}</p>
          <b className="mt-[0.7em] block font-semibold text-main">{name}</b>
        </li>
      ))}
    </ul>
  </>
);

const Accordion = ({ layout }) => (
  <>
    <Heading>{layout.title}</Heading>
    <ul className="border-t border-line">
      {questions.map((question) => (
        <li
          key={question}
          className="flex justify-between border-b border-line py-[0.85em] font-semibold"
        >
          {question} <span className="text-main">+</span>
        </li>
      ))}
    </ul>
  </>
);

const ContactForm = ({ layout }) => (
  <div className="mx-auto grid max-w-[30em] gap-[0.7em]">
    <Heading>{layout.title}</Heading>
    <p className={formBox}>Your name</p>
    <p className={formBox}>Phone or email</p>
    <p className={`${formBox} pb-[2.6em]`}>Message</p>
    <span className={`${storeButton} justify-self-start`}>Send</span>
  </div>
);

const sections = {
  "Hero Banner": Hero,
  "Category Collection": Categories,
  "Category Products": CategoryProducts,
  "Product Details": ProductDetails,
  "Cart Items": CartItems,
  "Marketing Banners": Deals,
  "Search Banner": SearchBanner,
  "Announcement Bar": Announcement,
  "Image With Text": ImageWithText,
  Benefits,
  "Rich Text": RichText,
  Testimonials,
  Accordion,
  "Contact Form": ContactForm,
};

const StoreLayout = ({ layout, ...props }) => {
  const StoreSection = sections[layout.type] || ProductSection;
  return <StoreSection layout={layout} {...props} />;
};

export default StoreLayout;
