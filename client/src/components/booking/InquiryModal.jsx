import { useState, useEffect } from "react";
import axios from "axios";

const InquiryModal = ({
  isOpen,
  onClose,
}) => {

  // =====================================
  // FORM STATE
  // =====================================

  const [formData, setFormData] =
    useState({
      name: "",
      whatsapp: "",
      email: "",
      level: "",
      classType: "",
      country: "",
    });

  // =====================================
  // COUNTRIES
  // =====================================

  const [countries, setCountries] =
    useState([]);

  // =====================================
  // LOADING
  // =====================================

  const [loading, setLoading] =
    useState(false);

  // =====================================
  // FETCH COUNTRIES
  // =====================================

  useEffect(() => {

    const fetchCountries =
      async () => {

        try {

          const { data } =
            await axios.get(
              "http://localhost:5000/api/country"
            );

          setCountries(data);

        } catch (error) {

          console.log(error);
        }
      };

    fetchCountries();

  }, []);

  // =====================================
  // CLOSE MODAL
  // =====================================

  if (!isOpen) return null;

  // =====================================
  // HANDLE CHANGE
  // =====================================

  const handleChange =
    (e) => {

      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };

  // =====================================
  // HANDLE SUBMIT
  // =====================================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        // SAVE TO DATABASE

        await axios.post(
          "http://localhost:5000/api/inquiry",
          formData
        );

        alert(
          "Inquiry Sent Successfully!"
        );

        // RESET FORM

        setFormData({
          name: "",
          whatsapp: "",
          email: "",
          level: "",
          classType: "",
          country: "",
        });

        onClose();

      } catch (error) {

        console.log(
          error.response?.data ||
          error.message
        );

        alert(
          "Something went wrong"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4 py-6 overflow-y-auto">

      <div className="bg-[#111] border border-gold-500/20 rounded-3xl p-8 w-full max-w-xl max-h-[90vh] overflow-y-auto">

        {/* TITLE */}

        <h2 className="text-3xl text-gold-400 mb-8 font-display">
          Check Availability & Tuition
        </h2>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* NAME */}

          <div>

            <label className="block mb-2 text-white/70">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter Full Name"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
            />

          </div>

          {/* LEVEL */}

          <div>

            <label className="block mb-2 text-white/70">
              Current Musical Level
            </label>

            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
              required
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
            >

              <option value="">
                Select Level
              </option>

              <option value="Beginner">
                Beginner
              </option>

              <option value="Intermediate">
                Intermediate
              </option>

            </select>

          </div>

          {/* CLASS TYPE */}

          <div>

            <label className="block mb-2 text-white/70">
              Choose Class Type
            </label>

            <select
              name="classType"
              value={formData.classType}
              onChange={handleChange}
              required
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
            >

              <option value="">
                Select Class Type
              </option>

              <option value="One-on-One">
                One-on-One
              </option>

              <option value="Duo / Semi-Private">
                Duo / Semi-Private
              </option>

            </select>

          </div>

          {/* COUNTRY */}

          <div>

            <label className="block mb-2 text-white/70">
              Country / Timezone
            </label>

            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
            >

              <option value="">
                Select Country
              </option>

              {countries.map(
                (country) => (

                  <option
                    key={country._id}
                    value={country.name}
                  >
                    {country.name}
                  </option>
                )
              )}

            </select>

          </div>

          {/* WHATSAPP */}

          <div>

            <label className="block mb-2 text-white/70">
              WhatsApp Number
            </label>

            <input
              type="text"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              required
              placeholder="Enter WhatsApp Number"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
            />

          </div>

          {/* EMAIL */}

          <div>

            <label className="block mb-2 text-white/70">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter Email Address"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
            />

          </div>

          {/* BUTTONS */}

          <div className="flex gap-4 pt-4">

            <button
              type="submit"
              disabled={loading}
              className="bg-gold-500 text-black px-6 py-3 rounded-xl font-semibold"
            >
              {loading
                ? "Sending..."
                : "Submit Inquiry"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="border border-white/20 px-6 py-3 rounded-xl text-white"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default InquiryModal;