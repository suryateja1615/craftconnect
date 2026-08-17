// src/pages/Requirements.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  X,
  Send,
  CheckCircle,
  ImagePlus,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Available craft categories
const categories = [
  "Woodwork",
  "Pottery & Ceramics",
  "Jewelry",
  "Textiles & Fiber Art",
  "Wall Art & Prints",
  "Home Decor",
  "Candles & Bath",
  "Leather Goods",
];

export default function Requirements() {
  // Controls whether the user is creating a request
  // or adding their own craft.
  const [mode, setMode] = useState("request");

  // Store form information
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    budget: "",
    deadline: "",
    price: "",
    stock: "",
  });

  // Store selected image
  const [image, setImage] = useState(null);

  // Store image preview URL
  const [imagePreview, setImagePreview] = useState("");

  // Show success screen after submission
  const [submitted, setSubmitted] = useState(false);

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Handle image upload
  const handleImageChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    // Only allow image files
    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    // Save selected image
    setImage(selectedFile);

    // Create preview
    const previewUrl = URL.createObjectURL(selectedFile);
    setImagePreview(previewUrl);
  };

  // Remove selected image
  const removeImage = () => {
    setImage(null);
    setImagePreview("");
  };

  // Submit the form
  const handleSubmit = (event) => {
    event.preventDefault();

    // Creator mode requires an image
    if (mode === "creator" && !image) {
      alert("Please upload an image of your craft.");
      return;
    }

    // Temporary frontend submission
    // Backend/database connection can be added later.
    console.log("Submitted data:", {
      mode,
      ...formData,
      image,
    });

    setSubmitted(true);
  };

  // Reset the complete form
  const resetForm = () => {
    setSubmitted(false);

    setMode("request");

    setFormData({
      category: "",
      title: "",
      description: "",
      budget: "",
      deadline: "",
      price: "",
      stock: "",
    });

    removeImage();
  };

  return (
    <div className="min-h-screen bg-cream font-body text-ink">

      {/* Main navigation */}
      <Navbar />

      <main>

        {/* ============================= */}
        {/* PAGE HEADER */}
        {/* ============================= */}

        <section className="border-b border-border">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-amber-dark transition-colors"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <div className="max-w-3xl mt-8">

              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-dark">
                CraftConnect Studio
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mt-3">
                Bring handmade ideas
                <br />
                <span className="italic text-amber-dark">
                  to life.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-ink-soft leading-relaxed mt-5 max-w-2xl">
                Request something special from a creator or share your
                own handmade craft with the CraftConnect community.
              </p>

            </div>

          </div>

        </section>

        {/* ============================= */}
        {/* SUCCESS MESSAGE */}
        {/* ============================= */}

        {submitted ? (

          <section className="py-16">

            <div className="max-w-2xl mx-auto px-4 sm:px-6">

              <div className="bg-white border border-border rounded-3xl p-8 sm:p-12 text-center shadow-sm">

                <div className="w-16 h-16 mx-auto rounded-full bg-forest/10 flex items-center justify-center">

                  <CheckCircle
                    size={32}
                    className="text-forest"
                  />

                </div>

                <h2 className="font-display text-3xl sm:text-4xl mt-6">
                  {mode === "creator"
                    ? "Your craft is ready!"
                    : "Your request has been received."}
                </h2>

                <p className="text-ink-soft leading-relaxed mt-4">

                  {mode === "creator"
                    ? "Your craft details and image have been prepared for publishing."
                    : "Your custom requirement has been prepared and can be connected to a suitable creator."}

                </p>

                <div className="flex flex-wrap justify-center gap-3 mt-8">

                  <Link
                    to="/creators"
                    className="px-6 py-3 rounded-full bg-ink text-cream text-sm font-medium hover:bg-amber-dark transition-colors"
                  >
                    Browse creators
                  </Link>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 rounded-full border border-border bg-white text-ink text-sm font-medium hover:border-amber transition-colors"
                  >
                    Create another
                  </button>

                </div>

              </div>

            </div>

          </section>

        ) : (

          <section className="py-12 sm:py-16">

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

              {/* ============================= */}
              {/* MODE SELECTOR */}
              {/* ============================= */}

              <div className="max-w-2xl mx-auto mb-10">

                <div className="bg-white border border-border rounded-2xl p-2 flex gap-2">

                  {/* Custom request option */}
                  <button
                    type="button"
                    onClick={() => setMode("request")}
                    className={`
                      flex-1
                      px-4
                      py-3
                      rounded-xl
                      text-sm
                      font-medium
                      transition-all
                      ${
                        mode === "request"
                          ? "bg-ink text-cream shadow-sm"
                          : "text-ink-soft hover:text-ink hover:bg-cream"
                      }
                    `}
                  >
                    Request a custom craft
                  </button>

                  {/* Creator upload option */}
                  <button
                    type="button"
                    onClick={() => setMode("creator")}
                    className={`
                      flex-1
                      px-4
                      py-3
                      rounded-xl
                      text-sm
                      font-medium
                      transition-all
                      ${
                        mode === "creator"
                          ? "bg-amber-dark text-white shadow-sm"
                          : "text-ink-soft hover:text-ink hover:bg-cream"
                      }
                    `}
                  >
                    Add my craft
                  </button>

                </div>

              </div>

              {/* ============================= */}
              {/* MAIN FORM */}
              {/* ============================= */}

              <form
                onSubmit={handleSubmit}
                className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-10"
              >

                {/* ============================= */}
                {/* LEFT INFORMATION / IMAGE */}
                {/* ============================= */}

                <div className="space-y-6">

                  {mode === "creator" ? (

                    <div className="bg-white border border-border rounded-3xl p-6 sm:p-8">

                      <div className="flex items-center justify-between mb-5">

                        <div>

                          <p className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
                            Product photo
                          </p>

                          <h2 className="font-display text-2xl mt-1">
                            Show your work
                          </h2>

                        </div>

                        <ImagePlus
                          size={24}
                          className="text-amber-dark"
                        />

                      </div>

                      {imagePreview ? (

                        <div className="relative aspect-square rounded-2xl overflow-hidden bg-cream">

                          <img
                            src={imagePreview}
                            alt="Uploaded craft preview"
                            className="w-full h-full object-cover"
                          />

                          <button
                            type="button"
                            onClick={removeImage}
                            aria-label="Remove uploaded image"
                            className="
                              absolute
                              top-4
                              right-4
                              w-10
                              h-10
                              rounded-full
                              bg-white/95
                              text-ink
                              flex
                              items-center
                              justify-center
                              shadow-md
                              hover:bg-rose
                              hover:text-white
                              transition-colors
                            "
                          >
                            <X size={18} />
                          </button>

                        </div>

                      ) : (

                        <label
                          htmlFor="craft-image"
                          className="
                            aspect-square
                            rounded-2xl
                            border-2
                            border-dashed
                            border-border
                            bg-cream/60
                            flex
                            flex-col
                            items-center
                            justify-center
                            text-center
                            cursor-pointer
                            hover:border-amber
                            hover:bg-amber/5
                            transition-all
                          "
                        >

                          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">

                            <Upload
                              size={25}
                              className="text-amber-dark"
                            />

                          </div>

                          <h3 className="font-medium mt-5">
                            Upload your craft image
                          </h3>

                          <p className="text-sm text-ink-soft mt-2 px-6">
                            Choose a clear photo of your handmade product.
                          </p>

                          <span className="mt-5 px-5 py-2.5 rounded-full bg-ink text-cream text-sm font-medium">
                            Choose image
                          </span>

                          <input
                            id="craft-image"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                          />

                        </label>

                      )}

                      <p className="text-xs text-ink-soft mt-4">
                        JPG, PNG and WEBP images are supported.
                      </p>

                    </div>

                  ) : (

                    <div className="bg-ink rounded-3xl p-7 sm:p-9 text-cream">

                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-amber">
                        How it works
                      </p>

                      <h2 className="font-display text-3xl mt-3">
                        Your idea, made by hand.
                      </h2>

                      <div className="space-y-6 mt-8">

                        <div>
                          <span className="text-amber font-display text-2xl">
                            01
                          </span>

                          <h3 className="font-semibold mt-2">
                            Tell us your idea
                          </h3>

                          <p className="text-sm text-cream/70 leading-relaxed mt-1">
                            Describe the handmade piece you want,
                            including your preferred style and details.
                          </p>
                        </div>

                        <div>
                          <span className="text-amber font-display text-2xl">
                            02
                          </span>

                          <h3 className="font-semibold mt-2">
                            Find a suitable creator
                          </h3>

                          <p className="text-sm text-cream/70 leading-relaxed mt-1">
                            Your request can be matched with creators
                            who work in the required craft.
                          </p>
                        </div>

                        <div>
                          <span className="text-amber font-display text-2xl">
                            03
                          </span>

                          <h3 className="font-semibold mt-2">
                            Discuss and create
                          </h3>

                          <p className="text-sm text-cream/70 leading-relaxed mt-1">
                            Work with the creator to finalize your
                            handmade piece.
                          </p>
                        </div>

                      </div>

                    </div>

                  )}

                </div>

                {/* ============================= */}
                {/* RIGHT FORM */}
                {/* ============================= */}

                <div className="bg-white border border-border rounded-3xl p-6 sm:p-8">

                  <div className="mb-6">

                    <p className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">

                      {mode === "creator"
                        ? "Craft information"
                        : "Custom requirement"}

                    </p>

                    <h2 className="font-display text-2xl mt-1">

                      {mode === "creator"
                        ? "Tell buyers about your craft"
                        : "Tell us what you need"}

                    </h2>

                  </div>

                  <div className="space-y-5">

                    {/* Category */}
                    <div>

                      <label
                        htmlFor="category"
                        className="block text-sm font-medium mb-2"
                      >
                        Craft category
                      </label>

                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="
                          w-full
                          px-4
                          py-3
                          rounded-xl
                          border
                          border-border
                          bg-cream
                          outline-none
                          focus:border-amber
                          transition-colors
                        "
                      >

                        <option value="">
                          Select a category
                        </option>

                        {categories.map((category) => (
                          <option
                            key={category}
                            value={category}
                          >
                            {category}
                          </option>
                        ))}

                      </select>

                    </div>

                    {/* Title / Craft name */}
                    <div>

                      <label
                        htmlFor="title"
                        className="block text-sm font-medium mb-2"
                      >
                        {mode === "creator"
                          ? "Craft name"
                          : "What would you like made?"}
                      </label>

                      <input
                        id="title"
                        name="title"
                        type="text"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder={
                          mode === "creator"
                            ? "Example: Hand-carved wooden bowl"
                            : "Example: Custom wooden study table"
                        }
                        required
                        className="
                          w-full
                          px-4
                          py-3
                          rounded-xl
                          border
                          border-border
                          bg-cream
                          outline-none
                          focus:border-amber
                          transition-colors
                        "
                      />

                    </div>

                    {/* Creator price and stock */}
                    {mode === "creator" && (

                      <div className="grid sm:grid-cols-2 gap-5">

                        <div>

                          <label
                            htmlFor="price"
                            className="block text-sm font-medium mb-2"
                          >
                            Price (₹)
                          </label>

                          <div className="relative">

                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
                              ₹
                            </span>

                            <input
                              id="price"
                              name="price"
                              type="number"
                              min="0"
                              value={formData.price}
                              onChange={handleChange}
                              placeholder="2500"
                              required
                              className="
                                w-full
                                pl-9
                                pr-4
                                py-3
                                rounded-xl
                                border
                                border-border
                                bg-cream
                                outline-none
                                focus:border-amber
                              "
                            />

                          </div>

                        </div>

                        <div>

                          <label
                            htmlFor="stock"
                            className="block text-sm font-medium mb-2"
                          >
                            Available quantity
                          </label>

                          <input
                            id="stock"
                            name="stock"
                            type="number"
                            min="1"
                            value={formData.stock}
                            onChange={handleChange}
                            placeholder="10"
                            required
                            className="
                              w-full
                              px-4
                              py-3
                              rounded-xl
                              border
                              border-border
                              bg-cream
                              outline-none
                              focus:border-amber
                            "
                          />

                        </div>

                      </div>

                    )}

                    {/* Budget for custom request */}
                    {mode === "request" && (

                      <div>

                        <label
                          htmlFor="budget"
                          className="block text-sm font-medium mb-2"
                        >
                          Budget (₹)
                        </label>

                        <div className="relative">

                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
                            ₹
                          </span>

                          <input
                            id="budget"
                            name="budget"
                            type="number"
                            min="0"
                            value={formData.budget}
                            onChange={handleChange}
                            placeholder="5000"
                            required
                            className="
                              w-full
                              pl-9
                              pr-4
                              py-3
                              rounded-xl
                              border
                              border-border
                              bg-cream
                              outline-none
                              focus:border-amber
                            "
                          />

                        </div>

                      </div>

                    )}

                    {/* Description */}
                    <div>

                      <label
                        htmlFor="description"
                        className="block text-sm font-medium mb-2"
                      >
                        Description
                      </label>

                      <textarea
                        id="description"
                        name="description"
                        rows="6"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder={
                          mode === "creator"
                            ? "Tell buyers about the materials, process, inspiration and special details..."
                            : "Tell the creator about size, colour, material, design, personalization and other details..."
                        }
                        required
                        className="
                          w-full
                          px-4
                          py-3
                          rounded-xl
                          border
                          border-border
                          bg-cream
                          outline-none
                          focus:border-amber
                          transition-colors
                          resize-none
                        "
                      />

                    </div>

                    {/* Deadline */}
                    {mode === "request" && (

                      <div>

                        <label
                          htmlFor="deadline"
                          className="block text-sm font-medium mb-2"
                        >
                          Preferred deadline
                        </label>

                        <input
                          id="deadline"
                          name="deadline"
                          type="date"
                          value={formData.deadline}
                          onChange={handleChange}
                          className="
                            w-full
                            px-4
                            py-3
                            rounded-xl
                            border
                            border-border
                            bg-cream
                            outline-none
                            focus:border-amber
                          "
                        />

                      </div>

                    )}

                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="
                      mt-7
                      w-full
                      flex
                      items-center
                      justify-center
                      gap-2
                      px-6
                      py-3.5
                      rounded-full
                      bg-ink
                      text-cream
                      text-sm
                      font-medium
                      hover:bg-amber-dark
                      hover:-translate-y-0.5
                      transition-all
                    "
                  >

                    {mode === "creator"
                      ? "Publish my craft"
                      : "Send requirement"}

                    {mode === "creator" ? (
                      <Upload size={16} />
                    ) : (
                      <Send size={16} />
                    )}

                  </button>

                  <p className="text-xs text-ink-soft mt-4 text-center">
                    {mode === "creator"
                      ? "Your image and craft details are currently prepared for frontend publishing."
                      : "Your requirement can be used to connect you with relevant CraftConnect creators."}
                  </p>

                </div>

              </form>

            </div>

          </section>

        )}

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}