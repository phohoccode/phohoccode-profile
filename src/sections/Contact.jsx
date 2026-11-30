import { useRef, useState } from "react";
import { FiAlertTriangle, FiArrowUpRight } from "react-icons/fi";
import Typewriter from "typewriter-effect";
import { motion } from 'framer-motion';
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { CONTACT_DETAILS_DATA } from "@/config/data";

const WEB3FORMS_HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

const Contact = () => {

  const formRef = useRef(null);
  const captchaRef = useRef(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "",
    message: "",
  });


  /* Handle Change function --------> */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };


  /* Form Submit Code -------->*/
  const submitForm = async (e) => {
    e.preventDefault();

    const accessKey = import.meta.env.VITE_WEB3FORMS_TOKEN;
    if (!accessKey) {
      setStatus("error");
      setMessage("Biểu mẫu chưa được cấu hình Web3Forms Access Key.");
      setTimeout(() => { setMessage("") }, 4000);
      return;
    }

    if (!captchaToken) {
      setStatus("error");
      setMessage("Vui lòng xác nhận Captcha trước khi gửi tin nhắn.");
      setTimeout(() => { setMessage("") }, 4000);
      return;
    }

    setLoading(true);

    try {

      const formDataToSend = new FormData(formRef.current);

      formDataToSend.append("access_key", accessKey);
      formDataToSend.append("h-captcha-response", captchaToken);
      formDataToSend.append("subject", "Xác nhận liên hệ Portfolio | phohoccode");
      formDataToSend.append("from_name", "Website Portfolio");
      formDataToSend.append("replyto", formData?.email);


      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      }
      );


      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setMessage("Gửi tin nhắn thành công!");
        setFormData({ name: "", email: "", inquiryType: "", message: "" });
        setCaptchaToken("");
        captchaRef.current?.resetCaptcha();
      } else {
        setStatus("error");
        setMessage(data.message || "Đã có lỗi xảy ra");
      }


    } catch (error) {
      setStatus("error");
      setMessage("Đã có lỗi xảy ra");
    }
    finally {
      setLoading(false);
      setTimeout(() => { setMessage("") }, 4000);
    }

  };


  return (
    <section id="contact" className="min-h-screen bg-stone-950 px-4 pt-20 mt-2">
      <div className="cotact-page-heading relative">

        <span
          className="absolute -top-5 right-10 text-gray-400 text-7xl font-bebas font-bold  opacity-20 pointer-events-none select-none hidden lg:block">
          LIÊN HỆ
          <span className="block text-2xl leading-tight tracking-[0.3em] text-center">TRAO ĐỔI TỰ DO</span>
        </span>

        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-mono font-bold text-white mb-5"
        >
          KẾT NỐI <span className="text-lime-300">CÙNG TÔI</span>
        </motion.h1>

        <div className="text-white mb-5 text-xs font-mono w-full">
          <Typewriter
            options={{
              strings: ["HIỆN ĐANG TÌM KIẾM CƠ HỘI NGHỀ NGHIỆP. HÃY KẾT NỐI NGAY!", "SẴN SÀNG NHẬN DỰ ÁN FREELANCE. LIÊN HỆ ĐỂ TRAO ĐỔI!"],
              autoStart: true,
              loop: true,
              delay: 80,
              deleteSpeed: 60,
            }}
          />
        </div>
      </div>

      <div className="w-full md:p-8 mx-auto grid lg:grid-cols-2 gap-8">

        {/* Contact Details */}
        <div className="contact-info order-2 lg:order-1 w-full py-5 flex flex-col justify-center">
          {CONTACT_DETAILS_DATA.map((cont, idx) => {
            const Icon = cont?.icon;
            return (
              <div
                key={idx}
                className="contact-details flex gap-5 mb-8"
              >
                <div className="contact-icon-box flex items-center">
                  <Icon className="text-lime-300" />
                </div>
                <div className="contact-label-box flex flex-col">
                  <span className="contact-label inline-block text-gray-400 text-xs font-mono mb-2">{cont?.label}</span>
                  <span
                    className="contact-href inline-flex items-center gap-1.5 text-white text-sm font-mono hover:text-lime-300 hover:cursor-pointer"
                  >
                    {cont.href} <FiArrowUpRight className="text-lime-300" />
                  </span>
                </div>
              </div>
            )
          })}


          <p className="relative text-xs text-lime-400 tracking-wide font-mono mt-5">
            <span className="inline-block w-2 h-2 bg-lime-400 rounded-full animate-[pulse_1s_linear_infinite] shadow-[0_0_8px_#84cc16] mr-2"></span>
            SẴN SÀNG LÀM VIỆC - ĐỪNG NGẦN NGẠI LIÊN HỆ VỚI TÔI
          </p>

        </div>

        {/* Form Container */}
        <div className="order-1 lg:order-2 shadow-xl  w-full">

          <form
            ref={formRef}
            onSubmit={submitForm}
            className="flex flex-col gap-3 sm:p-3"
          >
            <div>
              <label className="block text-xs font-mono text-lime-200 mb-1">
                {'>'} HỌ TÊN
              </label>
              <input
                type="text"
                name="name"
                autoComplete="off"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Tên của bạn"
                className="w-full border font-mono text-gray-300 text-sm py-4 border-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-lime-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-lime-200 mb-1">
                {'>'} EMAIL 
              </label>
              <input
                type="email"
                name="email"
                autoComplete="off"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="email@gmail.com"
                className="w-full border font-mono text-gray-300 py-4 text-xs border-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-lime-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-lime-200 mb-1">
               {'>'} LOẠI YÊU CẦU 
              </label>

              <select
                name="inquiryType"
                required
                value={formData?.inquiryType}
                onChange={handleChange}
                className="w-full border text-gray-500 font-mono py-3 text-sm border-gray-800 px-3 bg-stone-950 focus:outline-none focus:ring-2 focus:ring-lime-400"
              >
                <option value="">Chọn một tùy chọn</option>
                <option value="Tuyển dụng / Nhân sự">
                  Tuyển dụng / Nhân sự
                </option>
                <option value="Khách hàng / Dự án Freelance">
                  Khách hàng / Dự án Freelance
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-lime-200 mb-1">
                {'>'} NỘI DUNG 
              </label>
              <textarea
                rows="4"
                name="message"
                autoComplete="off"
                value={formData.message}
                onChange={handleChange}
                placeholder="Viết tin nhắn của bạn tại đây..."
                className="w-full border border-gray-800 font-mono text-gray-300 text-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-lime-400"
              ></textarea>
            </div>

            <div className="my-1 flex justify-center md:justify-start overflow-x-auto">
              <HCaptcha
                ref={captchaRef}
                sitekey={WEB3FORMS_HCAPTCHA_SITEKEY}
                reCaptchaCompat={false}
                theme="dark"
                onVerify={(token) => setCaptchaToken(token)}
                onExpire={() => setCaptchaToken("")}
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-lime-400 font-mono  text-black py-2  hover:shadow-[0_0_15px_#84ff00] transition duration-200  cursor-pointer"
            >
              {loading ? 'ĐANG GỬI...' : 'GỬI TIN NHẮN'}
            </button>
            <p className="mt-2 text-xs font-mono text-gray-400 text-center">
              Nếu bạn gặp sự cố khi gửi biểu mẫu liên hệ, vui lòng liên hệ trực tiếp với tôi qua
              <a
                className="text-lime-300 underline ml-2 "
                href="https://mail.google.com/mail/?view=cm&fs=1&to=phodev.test@gmail.com&su=Li%C3%AAn%20h%E1%BB%87%20tuy%E1%BB%83n%20d%E1%BB%A5ng&body=Xin%20ch%C3%A0o%20phohoccode%2C%0A%0AT%C3%B4i%20mu%E1%BB%91n%20trao%20%C4%91%E1%BB%95i%20v%E1%BB%81%20m%E1%BB%99t%20c%C6%A1%20h%E1%BB%99i%20h%E1%BB%A3p%20t%C3%A1c%20c%C3%B9ng%20b%E1%BA%A1n.">Email</a>.</p>
          </form>

          {message && (
            <div
              className={`text-xs mt-3 text-center leading-relaxed tracking-wide flex items-start justify-center gap-1 max-w-sm mx-auto ${status === "success" ? "text-lime-400" : "text-red-600"
                }`}
            >
              <FiAlertTriangle size={15} className="shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;

