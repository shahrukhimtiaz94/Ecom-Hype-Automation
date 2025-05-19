'use client';
import React from 'react'
import Navbar from '../../components/Navbar'
import { motion } from 'framer-motion'
import Link from 'next/link';
import Image from 'next/image';
import AnimatedStats from '../../components/AnimatedStats';
import { StatsHeroSection } from '../../components/StatsSection';
import Accordion from '../../components/Accordion';
import { StatsHero } from '../../components/StatsBG';


const SupplierDirectory = () => {

  //    { animated stats data}
  const statsData = [
    { endValue: 1430, label: 'Happy Clients', suffix: '+' },
    { endValue: 250, label: 'Revenue', suffix: '+' },
    { endValue: 1810, label: 'Reviews', suffix: '+' },
    { endValue: 10253, label: 'Brands Catalog', suffix: '+' }
  ];

  const accordionItems = [
    {
      title: 'How do I find suppliers on Amazon?',
      content:
        "You can find suppliers on Amazon by searching for specific products or categories and checking the Ships from and Sold by sections on the product listing page. You can also use Amazon's Supplier Directory or third-party tools like Jungle Scout to find suppliers.",
    },
    {
      title: 'Does Amazon have a supplier?',
      content:
        "Yes, Amazon has its own supplier network for products sold on its platform. These suppliers are usually Amazon vendors or partners that work directly with Amazon to provide products for sale on Amazon's marketplace.",
    },
    {
      title: 'How to buy bulk items on Amazon?',
      content:
        "To buy bulk items on Amazon, simply search for the product you want to purchase and select the quantity you wish to buy. You can also filter search results by bulk buying to find items sold in larger quantities. Some products may also have bulk discounts or tiered pricing based on the quantity purchased.",
    },
    {
      title: 'How do I contact Amazon about a supplier?',
      content:
        "You can contact Amazon's customer support team and provide them with the name or details of the supplier you want to inquire about. Amazon's customer support team will then provide you with the necessary information or forward your inquiry to the appropriate department.",
    },
    
  ];

  return (

    <>
      < Navbar />

      <div className='overflow-x-hidden'>
        <div
          className="w-full min-h-screen flex items-center justify-center relative px-4 "
          style={{
            backgroundImage: 'url("/images/hero-cover.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="max-w-6xl w-full flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
            {/* Animated Text Section */}
            <motion.div
              className="flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h1 className="text-white font-semibold leading-tight text-left text-shadow-lg/40 text-[40px] sm:text-[60px] md:text-[70px] lg:text-[87px]">
                Relax and See Your Business Grow with Our 
                {" "}
                <span className="text-[#f7a51e] inline-block relative z-10 px-2">
                  Amazon 
                </span>{" "}
               
                <span className="text-[#f7a51e] inline-block relative z-10 px-2">
                Supplier Directory
                </span>{" "}
              </h1>
              <p className="mt-4 text-[#cdd8dd] font-medium text-left text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] leading-relaxed max-w-full ">
               Are you an Amazon FBA seller looking for profitable products to sell? Do you want to maximize your profits without doing all the work yourself? Look no further than our EcomHyped! With our comprehensive list of Amazon-approved wholesalers and authorized suppliers, we'll do all the work for you, so you can relax and see your business grow.</p>
              <Link href="#">
                <button className="mt-[20px] px-[48px] py-[14px] sm:px-[56px] sm:py-[16px] border border-[#F7A51E] text-[16px] sm:text-[18px] text-[#F7A51E] font-semibold rounded-md 
        hover:bg-[#F7A51E] hover:text-white hover:shadow-lg 
        active:scale-95 active:ring-2 active:ring-[#F7A51E] active:ring-offset-2 
        transition-all duration-300 ease-out">
                  Schedule a Call
                </button>
              </Link>
            </motion.div>
          </div>
        </div>


        {/* text section    */}

        <div className="flex justify-center items-center my-[80px] px-4 mx-[120px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="max-w-[1200px] w-full flex flex-col lg:flex-row justify-between items-start gap-10"
          >
            {/* Left Section */}
            <div className="flex flex-col items-start max-w-[400px]">
              <h2 className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] bg-gradient-to-b from-[#3CB5CF] via-[#42DEA6] to-[#37A5C8] bg-clip-text text-transparent font-semibold tracking-wide mb-2">
                ABOUT US
              </h2>
              <p className="text-[#334047] text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-semibold leading-none mb-2 ">
               The Ultimate Solution for Amazon FBA Sellers
              </p>
            </div>

            {/* Right Section */}
            <p className="mt-10 text-[#45565F] text-[15px] sm:text-[16px] md:text-[17px] lg:text-[18px] leading-relaxed max-w-[700px] text-left ">
            The Amazon Supplier Directory is the ultimate solution for Amazon FBA sellers who want to maximize their profits without doing all the work themselves. With our constantly updated list of Amazon-approved wholesalers and authorized suppliers, you can find the right supplier for your business needs quickly and easily. And with our services, you can sit back, relax, and watch your business grow.
            </p>
          </motion.div>
        </div>


        {/* About us section start*/}

        <section className="my-[80px] px-4 sm:px-8 md:px-[60px] lg:px-[120px] flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* Left Text Content */}
          <motion.div
            className="max-w-xl lg:max-w-[588px] w-full"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className=" text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] bg-gradient-to-b from-[#3CB5CF] via-[#42DEA6] to-[#37A5C8] bg-clip-text text-transparent font-semibold tracking-wide mb-4">
            
            </h2>
            <p className=" text-[#334047]  text-[32px] sm:text-[36px] md:text-[42px] lg:text-[40px] font-semibold leading-tight mb-4">
              Let Us Do the Work for You
            </p>
            <p className="text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed mb-6">
             There are many benefits to using our Amazon Supplier Directory, including:
            </p>
            <ul className="list-disc list-inside text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] space-y-2 mb-6">
              <li>Access to a comprehensive list of Amazon-approved wholesalers and authorized suppliers.</li>
              <li>The ability to find the right supplier for your business needs quickly and easily.</li>
              <li>Reduced risk exposure when sourcing products from reliable suppliers.</li>
              <li>Potential for faster returns with short-term investments in profitable products.</li>
              <li>No need to spend time and effort sourcing products yourself – we'll do all the work for you.</li>
            </ul>
            <p className="text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed mb-6">
             By using our Amazon Supplier Directory, you can relax and see your business grow with our services.
            </p>

          </motion.div>

          {/* Right Image */}
          <motion.div
            className="w-full max-w-[588px] h-auto"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Image
              src="/images/wrench-illustration.png" // replace with your image path
              alt="illustration"
              width={588}
              height={607}
              className="w-full h-auto"
            />
          </motion.div>
        </section>

        {/* Animated Stats Started */}
        <div
          className="w-full  my-[60px] py-[40px] sm:py-[60px] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("/images/stats-cover.png")',
          }}
        >
          <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[60px] lg:px-[120px] flex flex-col md:flex-row justify-between items-start gap-10 md:gap-20">
            {/* Left Side: Heading */}
            <motion.p
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="text-white text-[46px] sm:text-[40px] lg:text-[46px] font-semibold leading-tight md:max-w-[45%]"
            >
              Work with a Team <br className="hidden sm:inline" />
              of Experts
            </motion.p>

            {/* Right Side: Services + Description */}
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col gap-2 items-start text-left md:max-w-[50%]"
            >
              <p className="text-[20px] sm:text-[22px] md:text-[24px] bg-gradient-to-b from-[#3CB5CF] via-[#42DEA6] to-[#37A5C8] bg-clip-text text-transparent font-semibold tracking-wide">
                OUR STATS
              </p>
              <p className="text-[#FFFFFF] text-[18px] sm:text-[18px] font-semibold leading-relaxed">
                At Ecom Hyped, we are dedicated to helping you succeed on
                <br className="hidden sm:block" />
                Amazon.
              </p>
            </motion.div>
          </div>

          {/* Stats Section */}
          <div className="mt-10">
            <AnimatedStats statsData={statsData} />
          </div>
        </div>

        {/* Animated Stats Ended */}


        <div className="flex flex-col lg:flex-row-reverse justify-between items-center gap-[16px] px-4 py-16 max-w-7xl mx-auto">
          {/* Image Section */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div
              className="w-full max-w-[588px] h-auto sm:h-[695px] rounded-2xl overflow-hidden relative flex flex-col justify-center items-center gap-4 px-4"
              style={{
                background: `
          radial-gradient(circle at top left, rgba(2, 111, 114, 0.75) 0%, transparent 50%),
          radial-gradient(circle at bottom right, rgba(247, 165, 30, 0.55) 0%, transparent 60%),
          radial-gradient(circle at top right, white 0%, white 100%),
          radial-gradient(circle at bottom left, white 0%, white 100%)
        `,
              }}
            >
              {/* Static Image */}
              <div className="relative w-full max-w-[500px] h-[300px] sm:h-[552px]">
                <Image
                  src="/images/static-amazon-frame.png"
                  alt="Static Amazon Image"
                  fill
                  className="object-contain rounded-lg"
                  sizes="(max-width: 640px) 90vw, 500px"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* <h2 className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] bg-gradient-to-b from-[#3CB5CF] via-[#42DEA6] to-[#37A5C8] bg-clip-text text-transparent font-semibold tracking-wide mb-4">
              
            </h2> */}

            <p className="text-[#334047] text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-semibold leading-snug mb-6">
             Sourcing Products from Reliable Suppliers

            </p>

            <p className="text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed mb-6">
             Sourcing from Amazon-approved wholesalers ensures quality and reliability for your FBA business. Our services handle all sourcing tasks, letting you focus on growing your business.
            </p>
            <ul className="list-disc list-inside text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] space-y-2 mb-6">
              <li><b>Vetted Suppliers:</b>  Amazon-approved wholesalers meet strict standards for quality, reliability, and pricing.</li>
              <li><b>Risk Reduction:  </b>Sourcing from authorized suppliers minimizes risks for your FBA business.</li>
              <li><b>Optimal Pricing:</b> Access the best prices through trusted, Amazon-vetted suppliers.</li>
              <li><b>High-Quality Products: </b> Ensure consistent product quality with authorized suppliers.</li>
              <li><b> Hassle-Free Sourcing:</b> We manage the entire sourcing process, saving you time and effort.</li>
            </ul>
          </motion.div>
        </div>


        <div className="flex flex-col lg:flex-row justify-between items-center gap-[16px] px-4 py-16 max-w-7xl mx-auto">

          {/* Image Section */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div
              className="w-full max-w-[588px] h-auto sm:h-[695px] rounded-2xl overflow-hidden relative flex flex-col justify-center items-center gap-4 px-4"
              style={{
                background: `
          radial-gradient(circle at top left, rgba(2, 111, 114, 0.75) 0%, transparent 50%),
          radial-gradient(circle at bottom right, rgba(247, 165, 30, 0.55) 0%, transparent 60%),
          radial-gradient(circle at top right, white 0%, white 100%),
          radial-gradient(circle at bottom left, white 0%, white 100%)
        `,
              }}
            >
              {/* Static Image */}
              <div className="relative w-full max-w-[500px] h-[300px] sm:h-[552px]">
                <Image
                  src="/images/static-amazon-frame.png"
                  alt="Static Amazon Image"
                  fill
                  className="object-contain rounded-lg"
                  sizes="(max-width: 640px) 90vw, 500px"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] bg-gradient-to-b from-[#3CB5CF] via-[#42DEA6] to-[#37A5C8] bg-clip-text text-transparent font-semibold tracking-wide mb-4">
              SERVICES
            </h2>

            <p className="text-[#334047] text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-semibold leading-snug mb-6">
             Find the Right Supplier for Your Business Needs
            </p>

            <p className="text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed mb-6">
              EcomHyped provides transparent, reliable sourcing for Amazon FBA sellers with vetted suppliers. We guide you to affordable, high-value suppliers, ensuring your business thrives.
            </p>
            <ul className=" text-[#45565F] text-[16px] sm:text-[17px] md:text-[18px] space-y-2 mb-6">
              <li><b>Tailored Supplier Matching:</b>   We help you find the perfect Amazon-approved supplier for your specific business needs.</li>
              <li><b>Transparent Service: </b> Our sourcing process is clear, trustworthy, and designed for your success.</li>
              <li><b> Updated Supplier List:</b> Access a constantly refreshed database of authorized, Amazon-vetted wholesalers.</li>
              <li><b> Cost-Effective Solutions: </b>We secure the most affordable prices to maximize your value.</li>
              <li><b> Dedicated Support:  </b> Our team works closely with you at every step to ensure seamless sourcing.</li>
            </ul>
          </motion.div>
        </div>



        <div className='my-[80px]'>
          <StatsHeroSection heading={"Revolutionize Your Amazon Business with FBA Automation: Benefits You Can't Afford to Miss!"}
            description={"At Ecom Hyped, we offer the most affordable and reliable FBA automation services in the market. With our gold and elite packages, we provide a range of benefits that you can't afford to miss. With our FBA automation services, we revolutionize your Amazon business and help you achieve financial success. You can trust us to be a transparent and reliable partner in your journey."} />
        </div>


        <div className="flex flex-col justify-center items-center gap-6">
          <div className="flex justify-center items-center my-10 px-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="max-w-[900px] w-full flex flex-col justify-center items-center text-center"
            >
              <h2 className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] bg-gradient-to-b from-[#3CB5CF] via-[#42DEA6] to-[#37A5C8] bg-clip-text text-transparent font-semibold tracking-wide mb-4">
                ASK SOMETHING
              </h2>
              <p className="text-[#334047] text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-semibold leading-snug mb-4">
                Frequently Asked Questions
              </p>
            </motion.div>
          </div>

          <Accordion accordionItems={accordionItems} />

          <Link href="">
            <button
              className="my-7 px-12 py-[14px] sm:px-14 sm:py-4 border border-[#F7A51E] text-[16px] sm:text-[18px] text-[#F7A51E] font-semibold rounded-md
        hover:bg-[#F7A51E] hover:text-white hover:shadow-lg
        active:scale-95 active:ring-2 active:ring-[#F7A51E] active:ring-offset-2
        transition-all duration-300 ease-out"
            >
              Schedule a Call
            </button>
          </Link>
        </div>

        <StatsHero heading={'Lets Connect - Get in Touch Ecom Hyped!'}
          description={'At EcomHyped, we are always happy to connect with new and potential clients. If you are interested in learning more about our services or how we can help you succeed in the world of e-commerce, we encourage you to get in touch. You can contact us by phone, email, or through our website, and we will be happy to answer any questions you may have. Lets connect and start working together to achieve your e-commerce goals.'} />

        <div className="flex flex-wrap justify-around items-center gap-6 sm:gap-10 py-[55px] px-4 bg-[#ecf9f9]">
          {[
            '/images/company-logo1.png',
            '/images/company-logo2.png',
            '/images/company-logo3.png',
            '/images/company-logo4.png',
            '/images/company-logo5.png',
          ].map((src, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                ease: 'easeOut',
                delay: index * 0.15,
              }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Image
                src={src}
                alt={`Review logo ${index + 1}`}
                width={168}
                height={64}
                className="object-contain w-[120px] sm:w-[150px] md:w-[168px] h-auto"
              />
            </motion.div>
          ))}
        </div>

        {/* Companies Logo  */}

      </div >
    </>
  )
}

export default SupplierDirectory