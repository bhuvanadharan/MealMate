
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";

const featuredDishes = [
  {
    id: 1,
    name: "Hyderabadi Chicken Biryani",
    description:
      "Aromatic long-grain basmati rice layered with saffron, caramelised onions, and tender spiced chicken, slow-cooked on dum.",
    price: 249,
    category: "Biryani",
    isVeg: false,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrByHWxXzzxMiYundoIzrsQfrN3eZXQSo9HMoAx5zQID3ZfXDOSntNedkx00qvnoTjzrv9bx49hDq5eTMaNMonxJQB8yy5a_DqUEKl4cDCSJIoiAM23L9reNVHgId9K6W0XzadX8O9w5Z7XHVy0GbT766NReDk_bD6CwkprzOq1KY6aqKWO8AVqdKrKLWzHNFXgGIl1Put2WiGfapleLN3RH8Q6Rk1mQb4NQ3SyofuoKt6DrbHuwa9y0Wizgb8qT",
  },
  {
    id: 12,
    name: "Butter Chicken",
    description:
      "Char-grilled chicken tikka simmered in a rich, velvety vine-ripened tomato, butter, and kasuri methi gravy.",
    price: 279,
    category: "Main Course",
    isVeg: false,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCoXF1fkz9wXKaGt7N7tBdTmnq8Y1eH86DS4ZxQe9AbNoM80wvV9MuGwBQZXeRPpF74PknGZ5A_IA8nT6SWho1hnMOr_t9E2C67xtFLPUR7rjdnmIpOCamuUVGBDq4zOLcxBjUa0ZGAadr_-BJrqhTvH-EXdTgIHcyA7XWk-hE-VbrvARoUPvCfgoFV5XP-VN3ieFV2_vAoGiiGq6YOdzlXg7Hiot4yVx5A-u70seecQt2nlObojzqijqKkMQ",
  },
  {
    id: 8,
    name: "Paneer Tikka",
    description:
      "Soft Indian cottage cheese marinated in spiced hung curd and roasted over glowing charcoal with peppers and mint chutney.",
    price: 199,
    category: "Starters",
    isVeg: true,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAwQzJDjtk5YGDOmVxuu28RTkwuox8ok_2_4aF2K3YbO_HxBtyuxsm1wgun0gl8oPvKj9SB2w9wx5YAURkl1iCJQJ0XcH9BYzSYdNkd51jdxuJSf_cV84tCN_dCPSQaCVR3ladfk1RxncVSaY32ep_VFKAPAqlkTYxLZzqR5leMw0uYwQnM5gKf8k6WISeizrBZfXb-npWiyjAeuBylgqE0kShCIS7TizwTH2pQ64fAAJDihI3XYVYWNod2",
  },
  {
    id: 2,
    name: "Mutton Dum Biryani",
    description:
      "Succulent slow-braised mutton sealed with fragrant basmati, whole garam masala, ghee, and saffron strands.",
    price: 329,
    category: "Biryani",
    isVeg: false,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBjkldFBKVVbhT7yH6od-jfQvei_NnTn6MUOQomNKOOhWu3EdmE5OmRT5pgLVgSRSgzDJaAL6axlxOecQhKzltCBcALYwFKGPXAm5AY3lOrzN3-T1fOH7aWk5bCPIzQVwOf-Ew7Q1rGxwioLCAhi39KCWPy8agKh4aFLj0qWb9d9IjXX8Z-xFpFRJJIzxg3kY1HNNxSWtDKJf7PxIhASX-4rgfUI4kbs4s59OpDIFfZ5tJpY3Jyv4FXX2eJsQog6tqf",
  },
];

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-gold"
    >
      <div className="w-10 h-10 border border-warm-gold rounded-sm flex items-center justify-center bg-surface-container">
        <span className="font-display text-headline-sm text-light-gold leading-none">
          M
        </span>
      </div>

      <div className="flex flex-col">
        <span className="font-display text-title-lg text-on-surface tracking-wider leading-none">
          MEALMATE
        </span>
        <span className="font-label text-label-sm text-light-gold uppercase tracking-widest mt-1">
          Modern Indian Kitchen
        </span>
      </div>
    </Link>
  );
}

function Home() {
  const { addToCart } = useCart();
  const [addedDish, setAddedDish] = useState("");

  const handleAddToCart = (dish) => {
    addToCart(dish);
    setAddedDish(dish.name);

    window.setTimeout(() => {
      setAddedDish("");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative bg-surface overflow-hidden border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col gap-6 z-10">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-warm-gold" />
                  <span className="font-label text-label-sm text-light-gold uppercase">
                    Authentic Indian Cuisine
                  </span>
                </div>

                <h1 className="font-display text-display-xl text-on-surface text-balance">
                  FLAVOURS THAT FEEL LIKE HOME.
                </h1>

                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                  Experience the richness of Indian flavours, crafted with
                  passion and served with love.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to="/menu"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-7 py-4 rounded-sm uppercase tracking-widest transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg uppercase">
                      Order Online
                    </span>
                  </Link>

                  <Link
                    to="/reservations"
                    className="inline-flex items-center justify-center gap-2 bg-transparent border border-warm-gold text-warm-white hover:bg-surface-container-high px-7 py-4 rounded-sm uppercase tracking-widest transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg uppercase">
                      Book a Table
                    </span>
                  </Link>
                </div>
              </div>

              {/* Hero Food Image */}
              <div className="lg:col-span-6 relative">
                <div className="relative aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrBV3LZDOfSpsRiG0N7gi965ZGHig6o7qcyZk8I5LQ4m3pDpJRLy28up48nGmte8c7k1GS5DqfT8RpcjITUcpWY4p-p0skl2DgiL1aLyuUZxDFumQVDHBdmijDaTMd6r5qL_2TkC3NPLLyqOUJLaXx4WpW-JZQiIfTPcQxaS6_AS74T83nmpbD4dpNmXGCZy6ZcC6irzdi86DGEEBC5xO3tS9Pl7R5HlG3nfawWlsyF7TjZwMbx-"
                    alt="Authentic Hyderabadi Chicken Biryani garnished with saffron, crispy onions, and fresh mint"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/95 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 bg-deep-charcoal/80 px-4 py-3 rounded-sm border border-outline-variant">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-sm text-light-gold uppercase">
                        Signature Dum Craft
                      </span>
                      <span className="font-title text-title-lg text-warm-white">
                        Hyderabadi Chicken Biryani
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-on-surface-variant hidden sm:inline">
                      Good food. Great moments.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Restaurant Story Section */}
        <section
          id="story"
          className="bg-surface-container border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrCYa73y5s8MNAXauEiPo0GD-U-mxsVOqbDVkWWmU7qAe6kRbkk_jrCT0bvJSQLAmH-eDECNFzxA3gm5OirR6itywL0jiKkMNgINqjEHlpBf3DkkEz2Gd0Pu6fHh6EVsqu9-hBbK8y39irdBeNqO-qG1aNIYXrhqE52SR_agW_7B38avGs2gIBeCYfVRx-t9iMwueTSRoT4hh_Y1NYr_iJGBECe5aiDBGroyl1c5J-dmKTfkHXoU"
                    alt="MealMate modern Indian kitchen pass with warm brass vessels and freshly baked naan"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-warm-gold" />
                  <span className="font-label text-label-sm text-light-gold uppercase">
                    The MealMate Philosophy
                  </span>
                </div>

                <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                  A LITTLE SPICE. A LOT OF SOUL.
                </h2>

                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                  MealMate is a modern Indian kitchen bringing traditional
                  Indian flavours and contemporary dining together. Every
                  spice blend is roasted in-house, every curry is simmered
                  patiently, and every table is set for unhurried conversation.
                </p>

                <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                  From slow-sealed dum biryanis to charcoal-kissed tandoor
                  plates, we honour classic recipes while welcoming guests
                  into a warm, composed dining room.
                </p>

                <div className="pt-2">
                  <a
                    href="#story"
                    className="inline-flex items-center gap-2 text-light-gold hover:text-warm-white transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg uppercase">
                      Explore Our Story
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Dishes */}
        <section
          id="menu"
          className="bg-surface border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant pb-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-warm-gold" />
                  <span className="font-label text-label-sm text-light-gold uppercase">
                    Chef's Selection
                  </span>
                </div>

                <h2 className="font-headline text-headline-lg text-on-surface">
                  FAVOURITES FROM OUR KITCHEN.
                </h2>
              </div>

              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 self-start md:self-auto bg-transparent border border-warm-gold text-warm-white hover:bg-surface-container-high px-7 py-4 rounded-sm uppercase tracking-widest transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg uppercase">
                  View Full Menu
                </span>
              </Link>
            </div>

            {/* Dish Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {featuredDishes.map((dish) => (
                <article
                  key={dish.id}
                  className="group h-full bg-surface-container border border-outline-variant hover:border-warm-gold rounded-sm overflow-hidden flex flex-col transition-colors duration-state-change ease-state-change"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container-low">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                    />
                  </div>

                  <div className="p-7 flex flex-col flex-1 justify-between gap-5">
                    <div className="flex flex-col gap-2.5">
                      <header className="flex items-baseline justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex items-center justify-center w-3.5 h-3.5 border rounded-sm shrink-0 ${
                              dish.isVeg
                                ? "border-veg-indicator"
                                : "border-nonveg-indicator"
                            }`}
                            title={dish.isVeg ? "Vegetarian" : "Non-vegetarian"}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                dish.isVeg
                                  ? "bg-veg-indicator"
                                  : "bg-nonveg-indicator"
                              }`}
                            />
                          </span>

                          <h3 className="font-title text-title-lg text-on-surface">
                            {dish.name}
                          </h3>
                        </div>

                        <span className="font-mono text-mono-md text-light-gold tabular-nums shrink-0">
                          ₹{dish.price}
                        </span>
                      </header>

                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {dish.description}
                      </p>
                    </div>

                    <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(dish)}
                        className="inline-flex items-center gap-2 text-light-gold hover:text-warm-white transition-colors duration-state-change ease-state-change"
                      >
                        <span className="font-label text-label-lg uppercase">
                          {addedDish === dish.name ? "Added ✓" : "Order Now"}
                        </span>
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Dining Experiences */}
        <section
          id="experiences"
          className="bg-surface-container border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24 flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-warm-gold" />
                <span className="font-label text-label-sm text-light-gold uppercase">
                  Two Ways to Enjoy
                </span>
              </div>

              <h2 className="font-headline text-headline-lg text-on-surface">
                GOOD FOOD, YOUR WAY.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Delivery */}
              <Link
                to="/menu"
                className="group h-full bg-surface border border-outline-variant hover:border-warm-gold rounded-sm p-8 flex flex-col justify-between gap-6 transition-colors duration-state-change ease-state-change"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-sm border border-outline-variant bg-surface-container flex items-center justify-center text-light-gold">
                    <span className="material-symbols-outlined text-[22px]">
                      delivery_dining
                    </span>
                  </div>

                  <h3 className="font-title text-title-lg text-on-surface group-hover:text-light-gold transition-colors duration-state-change">
                    Home Delivery
                  </h3>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Enjoy your favourite dishes delivered fresh to your
                    doorstep.
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 font-label text-label-lg text-light-gold uppercase">
                  Order Delivery
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </span>
              </Link>

              {/* Dine In */}
              <Link
                to="/reservations"
                className="group h-full bg-surface border border-outline-variant hover:border-warm-gold rounded-sm p-8 flex flex-col justify-between gap-6 transition-colors duration-state-change ease-state-change"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-sm border border-outline-variant bg-surface-container flex items-center justify-center text-light-gold">
                    <span className="material-symbols-outlined text-[22px]">
                      restaurant
                    </span>
                  </div>

                  <h3 className="font-title text-title-lg text-on-surface group-hover:text-light-gold transition-colors duration-state-change">
                    Dine With Us
                  </h3>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Experience authentic Indian flavours in our welcoming
                    restaurant.
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 font-label text-label-lg text-light-gold uppercase">
                  Reserve a Table
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Reservation Section */}
        <section
          id="reservation"
          className="relative bg-surface overflow-hidden border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
            <div className="relative rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col gap-6 z-10 bg-surface-container">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-px bg-warm-gold" />
                    <span className="font-label text-label-sm text-light-gold uppercase">
                      Your Table Awaits
                    </span>
                  </div>

                  <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                    MAKE IT A MEAL TO REMEMBER.
                  </h2>

                  <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                    Gather your favourite people and enjoy a wonderful dining
                    experience with flavours you'll love.
                  </p>

                  <div className="pt-2">
                    <Link
                      to="/reservations"
                      className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-7 py-4 rounded-sm uppercase tracking-widest transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-label text-label-lg uppercase">
                        Book Your Table
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[440px] w-full overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrBP9DDHZkrqB4iNtSNCqRNwYLkgngxq1VKCH68i84_UKlOPh3z7LW9qBPjIxBBM2Moz6yUF_byutD1FXWh3ThSuk32ikZ4dov2JipNQ2v7OCRoa2-pv9j_ybEZkLADFkeoQTa1iF8E8Vmdsohsr41Wg49Ukgpk6bi9KKhY7XZA1oMjTfLlsiEnzyVod1stYE9ht726ZtclcvZmk5wCiOqcUX-5FUrBH2MMSj0WeS6XHYS5hoRMP3pE-IMoDjipS"
                    alt="Warm, candlelit modern Indian dining room at MealMate"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-surface-container-low text-on-surface"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-outline-variant">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <Logo />

              <p className="font-title text-title-lg text-light-gold">
                Good food. Great moments.
              </p>

              <p className="font-body text-body-sm text-on-surface-variant max-w-sm text-pretty">
                Authentic Indian cuisine prepared fresh daily for doorstep
                delivery and memorable dine-in experiences.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="font-label text-label-sm text-light-gold uppercase">
                Explore
              </h3>

              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link
                    to="/menu"
                    className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    Our Menu
                  </Link>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="font-label text-label-sm text-light-gold uppercase">
                Dining
              </h3>

              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link
                    to="/menu"
                    className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    Order Online
                  </Link>
                </li>
                <li>
                  <Link
                    to="/reservations"
                    className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    Table Reservations
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="font-label text-label-sm text-light-gold uppercase">
                Visit & Connect
              </h3>

              <p className="font-body text-body-sm text-on-surface-variant">
                Restaurant address placeholder
              </p>

              <p className="font-body text-body-sm text-on-surface-variant">
                Phone & enquiries placeholder
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-sm border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-warm-gold hover:text-light-gold transition-colors"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-2.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-sm border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-warm-gold hover:text-light-gold transition-colors"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-body-sm text-on-surface-variant">
              MealMate Modern Indian Kitchen
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Good food. Great moments.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
